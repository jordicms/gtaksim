// Móvil a 60 por segundo, en marcha por un sitio, desde que arranca hasta pasados dos
// minutos: lo publicado y la unión por turnos, cada vez con el navegador recién abierto.
//   node scripts/acabado/marcha.mjs <carpeta publicada,carpeta unión> <sitio,sitio> [vueltas] [segundos]
// Las dos carpetas, con su Brisa.html hecho. Unos 150 s por versión, sitio y vuelta.
import {unlink} from 'node:fs/promises'
import {chromium} from 'playwright-core'
import {pagina,exe} from './navegador.mjs'
import {sitios} from './sitios.mjs'
const [,,dirs,cuales,vueltas='2',seg='135']=process.argv,D=dirs.split(','),files=[];for(const [i,d] of D.entries())files.push(await pagina(d,'marcha'+i))
if(new Set(files).size<files.length)throw Error('las dos versiones comparten archivo')
const med=(l,n=.5)=>l.length?[...l].sort((a,b)=>a-b)[Math.min(l.length-1,Math.floor(l.length*n))].toFixed(1):'-'
for(const k of cuales.split(','))for(let v=0;v<+vueltas;v++)for(const i of v%2?[1,0]:[0,1]){
 const b=await chromium.launch({executablePath:exe,headless:true,args:['--enable-gpu','--use-angle=metal']})
 const p=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true})).newPage()
 await p.addInitScript(()=>{
  try{localStorage.setItem('brisa-nitidez-1','original')}catch{}
  const raf=requestAnimationFrame.bind(window);window.__ms=0;window.__raf=raf
  window.requestAnimationFrame=f=>raf(t=>{const a=performance.now();f(t);window.__ms+=performance.now()-a})
 })
 await p.goto('file://'+files[i]+'?alivio=no');await p.waitForFunction(()=>window.ensayo?.ready&&document.querySelector('#load')?.hidden,null,{timeout:150000,polling:200})
 const {q:r,n}=await p.evaluate(async([x,z,a,vel,seg])=>{
  const {s,view}=ensayo,gl=view.renderer.getContext(),px=new Uint8Array(4),q=[],ini=performance.now();s.free?.();let antes=ini
  while(performance.now()-ini<seg*1000){
   // De ida y vuelta por un tramo de 60 m, sin saltos.
   const t0=(performance.now()-ini)/1000*vel%120,d=t0<60?t0:120-t0
   s.time=708;s.car[0]=x+Math.sin(a)*d;s.car[1]=z-Math.cos(a)*d;s.angle=a;s.speed=vel;s.foot=null;__ms=0
   await new Promise(__raf);const cpu=__ms,t=performance.now();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);const f=performance.now()
   q.push([t-ini,cpu,f-t,f-antes]);antes=f}
  return {q,n:view.renderer.info.programs.length}
 },[...sitios[k].slice(0,4),+seg])
 console.log(`${k} · ${i?'unión':'publicado'} · pasada ${v+1} · ${n} sombreadores`)
 for(const [de,a] of [[0,15],[15,45],[45,90],[+seg-30,+seg]]){const l=r.filter(q=>q[0]>=de*1000&&q[0]<a*1000),c=n=>l.map(q=>q[n]),t=l.map(q=>q[1]+q[2])
  console.log(`  ${(de+' a '+a+' s').padEnd(12)} juego ${med(c(1))} · gráfica ${med(c(2))} · total ${med(t)} / 5 % ${med(t,.95)} / 1 % ${med(t,.99)} / peor ${med(t,1)} ms · cuadros perdidos ${l.filter(q=>q[3]>25).length} de ${l.length}`)}
 await b.close()
}
for(const f of files)await unlink(f).catch(()=>{})
