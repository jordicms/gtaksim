// Cuánto tarda en poderse jugar la versión web en un móvil con la red lenta: la
// sirve desde aquí como lo hace la publicada (el HTML comprimido, 10 minutos de
// validez) y reparte entre todas las peticiones la velocidad que se le diga.
//   npm run build && node scripts/acabado/red.mjs [Mbit/s] [freno] [veces] [carpeta]
import http from 'node:http'
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import {readFile} from 'node:fs/promises'
import {join} from 'node:path'
import {chromium} from 'playwright-core'
const [,,mega='9',freno='4',veces='2',carpeta='web']=process.argv,LATENCIA=70
const cola=[],hechos=[];let t0=0
// Un trozo de cada petición por turno, hasta gastar lo que cabe en 10 ms.
let ultimo=performance.now()
const reparto=setInterval(()=>{
 const ahora=performance.now();let quedan=+mega*125*(ahora-ultimo);ultimo=ahora
 while(cola.length&&quedan>0){const q=cola.shift(),n=Math.min(q.cuerpo.length-q.en,4096);q.res.write(q.cuerpo.subarray(q.en,q.en+=n));quedan-=n
   if(q.en<q.cuerpo.length)cola.push(q);else{q.res.end();hechos.push([q.ruta,q.cuerpo.length,q.pide-t0,ahora-t0])}}
},10)
const hechosDe=new Map()
async function archivo(ruta){
 if(!hechosDe.has(ruta)){
   let b=await readFile(join(carpeta,ruta));const texto=/\.(html|js|webmanifest|json)$/.test(ruta)
   if(texto)b=gzipSync(b,{level:6})
   hechosDe.set(ruta,{b,texto,etag:'"'+createHash('sha1').update(b).digest('hex')+'"'})
 }
 return hechosDe.get(ruta)
}
const tipos={html:'text/html; charset=utf-8',js:'text/javascript',webp:'image/webp',png:'image/png',gz:'application/gzip',webmanifest:'application/manifest+json'}
let cortada=false
const servidor=http.createServer((req,res)=>setTimeout(async()=>{
 if(cortada)return req.socket.destroy()
 const ruta=req.url.split('?')[0].slice(1)||'index.html',pide=performance.now()
 try{
   const {b,texto,etag}=await archivo(ruta),cab={'Content-Type':tipos[ruta.split('.').pop()]||'application/octet-stream','Cache-Control':'max-age=600',ETag:etag,...texto?{'Content-Encoding':'gzip'}:{}}
   if(req.headers['if-none-match']===etag)return res.writeHead(304,cab).end()
   res.writeHead(200,{...cab,'Content-Length':b.length});cola.push({res,cuerpo:b,en:0,ruta,pide})
 }catch{res.writeHead(404).end()}
},LATENCIA)).listen(0,'127.0.0.1')
await new Promise(r=>servidor.once('listening',r))
const url='http://127.0.0.1:'+servidor.address().port+'/'
await archivo('index.html')
const {exe}=await import('./navegador.mjs').then(m=>({exe:m.exe}))
const b=await chromium.launch({executablePath:exe,headless:true,args:['--enable-gpu','--use-angle=metal']})
for(let n=0;n<+veces;n++){
 const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true})
 for(const visita of ['primera','vuelve','sin red']){
   const p=await ctx.newPage(),cdp=await ctx.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:+freno})
   p.on('pageerror',e=>console.error('ERROR',e.message))
   await p.addInitScript(()=>{const H=window.__hitos=[]
     document.addEventListener('DOMContentLoaded',()=>H.push(['guion',performance.now()]))
     const mira=()=>{const e=document.querySelector('#load [role=status]'),l=document.getElementById('load');if(!e||!l)return setTimeout(mira,50)
       H.push(['portada',performance.now()])
       new MutationObserver(()=>H.push([e.textContent,performance.now()])).observe(e,{childList:true,characterData:true,subtree:true})
       new MutationObserver(()=>{if(l.hidden&&!window.__fin)H.push(['SE JUEGA',window.__fin=performance.now()])}).observe(l,{attributes:true})};mira()})
   cortada=visita==='sin red';hechos.length=0;t0=performance.now()
   await p.goto(url,{waitUntil:'commit'})
   await p.waitForFunction(()=>window.__fin,null,{timeout:170000,polling:100})
   const juega=performance.now()-t0,H=await p.evaluate(()=>__hitos.map(([k,t])=>k+' '+(t/1000).toFixed(1)))
   console.log(`${mega} Mbit/s, freno ×${freno}, ${visita}: ${(juega/1000).toFixed(1)} s · ${H.join(' · ')}`)
   console.log('   '+hechos.filter(h=>h[1]>60000).map(([r,l,a,z])=>`${r.replace(/zones\/(.{5}).*/,'zona $1')} ${(l/1024).toFixed(0)} KB ${(a/1000).toFixed(1)}–${(z/1000).toFixed(1)}`).join(' · ')+` · en total ${(hechos.reduce((t,h)=>t+h[1],0)/1048576).toFixed(1)} MB en ${hechos.length}`)
   await p.waitForTimeout(4000);await p.close()
 }
 cortada=false;await ctx.close()
}
await b.close();clearInterval(reparto);servidor.close();servidor.closeAllConnections()
