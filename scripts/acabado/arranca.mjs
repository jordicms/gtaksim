// Segundos hasta poder jugar con el trazado leído y con el trazado calculado al abrir,
// alternando. Usa Brisa.html, sin red: la descarga se mira aparte, por tamaño.
//   npm run build && node scripts/acabado/arranca.mjs [vueltas]
import {unlink} from 'node:fs/promises'
import {chromium} from 'playwright-core'
import {pagina,exe} from './navegador.mjs'
const vueltas=+process.argv[2]||3,file=await pagina(process.cwd(),'arranca'),filas={}
const args=['--enable-gpu','--use-angle=metal','--enable-precise-memory-info']
for(const movil of [false,true])for(let v=0;v<vueltas;v++)for(const calcula of v%2?[true,false]:[false,true]){
 const b=await chromium.launch({executablePath:exe,headless:true,args})
 const ctx=await b.newContext(movil?{viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true}:{viewport:{width:1200,height:750}})
 const p=await ctx.newPage(),avisos=[],cdp=await ctx.newCDPSession(p)
 p.on('pageerror',e=>avisos.push(e.message));p.on('console',m=>/razado/.test(m.text())&&avisos.push(m.text()))
 if(movil)await cdp.send('Emulation.setCPUThrottlingRate',{rate:4})
 await p.goto('file://'+file+(calcula?'?trazado=calcula':''),{waitUntil:'commit'})
 await p.waitForFunction(()=>window.ensayo?.ready&&document.querySelector('#load')?.hidden,null,{timeout:240000,polling:50})
 const listo=await p.evaluate(()=>performance.now()/1000)
 await p.waitForTimeout(4000)
 await cdp.send('HeapProfiler.collectGarbage')
 const r=await p.evaluate(()=>({partes:performance.getEntriesByType('measure').filter(m=>m.name.startsWith('trazado-')).map(m=>[m.name.slice(8),Math.round(m.duration),m.detail]),mb:performance.memory.usedJSHeapSize/1048576}))
 const k=(movil?'móvil ×4':'ordenador')+' · '+(calcula?'calculado':'leído')
 ;(filas[k]??=[]).push(listo)
 console.log(k,'· vuelta',v+1,'· jugar a los',listo.toFixed(1),'s ·',r.partes.map(([n,ms,m])=>n+' '+ms+' ms ('+m+')').join(' · '),'· memoria',r.mb.toFixed(0),'MB',avisos.join(' | '))
 await b.close()
}
for(const [k,l] of Object.entries(filas))console.log(k,'· mediana',l.sort((a,b)=>a-b)[l.length>>1].toFixed(1),'s')
await unlink(file)
