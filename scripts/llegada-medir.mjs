// Mide la carga de una o varias compilaciones web por turnos, con la
// compresión de GitHub Pages y la red limitada.
//   node scripts/llegada-medir.mjs [escritorio|movil] [vueltas] carpeta?consulta …
import {writeFile,mkdir} from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
import {browse} from './bici-pagina.mjs'
import {serve} from './llegada-red.mjs'

const [profile='escritorio',rounds='3',...targets]=process.argv.slice(2)
const phone=profile==='movil',shots=process.env.BRISA_CAPTURAS
const net=phone?{latency:60,downloadThroughput:20e6/8,uploadThroughput:5e6/8}:{latency:20,downloadThroughput:100e6/8,uploadThroughput:20e6/8}
if(shots)await mkdir(shots,{recursive:true})
const rows=[]
for(let turn=0;turn<Number(rounds);turn++)for(const target of targets.length?targets:['web?llegada=0','web?llegada=1']){
 const [folder,query='']=target.split('?'),server=await serve(folder),browser=await browse()
 try{
   const context=await browser.newContext({serviceWorkers:'block',...(phone?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:3}:{viewport:{width:1280,height:720}})})
   const page=await context.newPage(),cdp=await context.newCDPSession(page)
   await cdp.send('Network.enable');if(profile!=='local')await cdp.send('Network.emulateNetworkConditions',{offline:false,...net})
   if(phone)await cdp.send('Emulation.setCPUThrottlingRate',{rate:2})
   let peak=0,failed=[]
   page.on('pageerror',e=>failed.push(e.message))
   await page.addInitScript(()=>{
     const look=()=>{const ui=document.getElementById('gameUI');if(ui&&!ui.inert){window.jugable=performance.now();window.despues=[];let last=window.jugable;const run=t=>{window.despues.push(t-last);last=t;if(t-window.jugable<6000)requestAnimationFrame(run)};requestAnimationFrame(run)}else setTimeout(look,30)};look()
   })
   const pid=process.pid,weigh=setInterval(()=>{
     try{
       const all=execFileSync('ps',['-axo','pid=,ppid=,rss='],{encoding:'utf8'}).trim().split('\n').map(l=>l.trim().split(/\s+/).map(Number))
       const family=new Set([pid]);let grew=true
       while(grew){grew=false;for(const [p,q] of all)if(family.has(q)&&!family.has(p)){family.add(p);grew=true}}
       peak=Math.max(peak,all.reduce((n,[p,,r])=>n+(family.has(p)&&p!==pid?r:0),0)/1024)
     }catch{}
   },500)
   // Las imágenes salen del compositor: no esperan a la página.
   if(shots&&turn===0){
     let start,next=0
     cdp.on('Page.screencastFrame',({data,sessionId,metadata})=>{
       cdp.send('Page.screencastFrameAck',{sessionId}).catch(()=>{})
       start??=metadata.timestamp
       const at=metadata.timestamp-start
       if(at<next)return
       next=at+.3
       writeFile(`${shots}/${profile}-${query.replace(/\W/g,'')}-${at.toFixed(1).padStart(4,'0')}.jpg`,Buffer.from(data,'base64')).catch(()=>{})
     })
     await cdp.send('Page.startScreencast',{format:'jpeg',quality:72,maxWidth:phone?420:960,maxHeight:900})
   }
   await page.goto(server.url+(query?'?'+query:''),{waitUntil:'commit',timeout:60000})
   await page.waitForFunction(()=>window.jugable,null,{timeout:180000,polling:100})
   // Se cuenta en el servidor: la página no ve lo que descarga el vuelo.
   const before=server.sent
   await page.waitForFunction(()=>document.getElementById('load')?.hidden,null,{timeout:30000,polling:100})
   const got=await page.evaluate(()=>({portada:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,aire:performance.getEntriesByName('brisa-llegada')[0]?.startTime,calle:performance.getEntriesByName('brisa-suelo')[0]?.startTime,jugable:window.jugable,html:performance.getEntriesByType('navigation')[0].responseEnd}))
   await page.waitForTimeout(3000)
   // Memoria ya asentada, después de recoger lo que sobra.
   await cdp.send('HeapProfiler.collectGarbage')
   got.heap=(await cdp.send('Runtime.getHeapUsage')).usedSize/1048576
   const after=await page.evaluate(()=>window.despues.slice(1).sort((a,b)=>a-b))
   clearInterval(weigh)
   const s=v=>v==null?'—':+(v/1000).toFixed(2)
   const row={caso:target.split('/').at(-1),portada:s(got.portada),'aire 3D':s(got.aire),'html completo':s(got.html),jugable:s(got.jugable),'en la bici':s(got.calle??got.jugable),MB:+(before/1048576).toFixed(2),'JS MB':Math.round(got.heap),'pico MB':Math.round(peak),'imagen ms':+(after[after.length>>1]||0).toFixed(1)}
   rows.push(row);console.log(JSON.stringify(row),failed.join()||'')
 }finally{await browser.close();server.close()}
}
console.log(profile);console.table(rows)
