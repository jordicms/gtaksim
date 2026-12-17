import {chromium} from 'playwright-core'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {gzipSync} from 'node:zlib'

export async function launch(){
 const executablePath=process.env.BRISA_CHROME
 return chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
}

export function watch(page){
 const errors=[]
 const record=message=>{console.error(message);errors.push(message)}
 page.on('pageerror',err=>record(err.stack||String(err)))
 page.on('console',m=>{
   if(m.type()==='error'||/GL_INVALID|CONTEXT_LOST|GL_OUT_OF_MEMORY|VALIDATE_STATUS/.test(m.text()))record(m.text().slice(-800))
 })
 page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url().slice(0,120))})
 return ()=>{if(errors.length)throw Error(errors.join('\n'))}
}

const types={webp:'image/webp',gz:'application/gzip',ktx2:'image/ktx2',glb:'model/gltf-binary',html:'text/html; charset=utf-8'}
// Only serve generated game assets on loopback. Never expose the checkout.
export async function serve(page,port=0,entry='Brisa-Graphics.html'){
 const server=createServer(async(req,res)=>{
   const path=req.url.split('?')[0]
   if(path==='/favicon.ico')return res.writeHead(204).end()
   const home=['/','/index.html','/'+entry].includes(path)
   const asset=/^\/(?:[a-z0-9-]+\.webp|detalle\.ktx2|rapier\.gz|zones\/[a-f0-9]{64}\.gz|graphics\/[a-z0-9-]+\.glb)$/.test(path)
   if(req.method!=='GET'||(!asset&&!home))return res.writeHead(404).end()
   try{
     const body=home?page:await readFile((path.startsWith('/graphics/')?'.graphics':'web')+path)
     const gzip=path.endsWith('.glb')&&/\bgzip\b/.test(req.headers['accept-encoding']??'')
     const headers={'Content-Type':home?types.html:types[path.split('.').at(-1)],'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}
     if(gzip)Object.assign(headers,{'Content-Encoding':'gzip',Vary:'Accept-Encoding'})
     res.writeHead(200,headers).end(gzip?gzipSync(body,{level:9}):body)
   }catch{res.writeHead(404).end()}
 })
 await new Promise((ok,fail)=>server.once('error',fail).listen(port,'127.0.0.1',ok))
 return {url:'http://127.0.0.1:'+server.address().port+'/',close:()=>server.close()}
}
