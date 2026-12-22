// Sirve una compilación web como GitHub Pages: la página, comprimida.
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {gzipSync} from 'node:zlib'

const types={html:'text/html; charset=utf-8',webp:'image/webp',js:'text/javascript',png:'image/png',webmanifest:'application/manifest+json'}
export async function serve(folder,missing=[]){
 const page=gzipSync(await readFile(folder+'/index.html'),{level:6})
 let sent=0
 const server=http.createServer(async(req,res)=>{
   const path=req.url.split('?')[0].slice(1)||'index.html'
   if(path.includes('..')||missing.includes(path))return res.writeHead(404).end()
   try{
     const body=path==='index.html'?page:await readFile(folder+'/'+path)
     sent+=body.length
     res.writeHead(200,{'Content-Type':types[path.split('.').at(-1)]||'application/octet-stream','Content-Length':body.length,...(path==='index.html'?{'Content-Encoding':'gzip'}:{})}).end(body)
   }catch{res.writeHead(404).end()}
 })
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 return {url:'http://127.0.0.1:'+server.address().port+'/',get sent(){return sent},close(){server.close();server.closeAllConnections()}}
}
