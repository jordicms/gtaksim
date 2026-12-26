// Procesador que gastan el juego y el proceso de la gráfica en cada cuadro, con
// dos direcciones del mismo juego por turnos. No cuenta las esperas, así que sirve
// aunque el ordenador esté cargado; `pareja.mjs` da lo que tarda de verdad.
//   npm run build && node scripts/acabado/gasto.mjs [pc|movil] '&comunes=no' [sitio,sitio] [vueltas]
// Compara esa dirección (antes) con la normal (después).
import {unlink} from 'node:fs/promises'
import {chromium} from 'playwright-core'
import {pagina,exe} from './navegador.mjs'
import {sitios} from './sitios.mjs'
const [,,tipo='movil',sin='',cuales='tomas,torre,ferrandis',vueltas='12']=process.argv,movil=tipo==='movil',CUADROS=150
const file=await pagina(process.cwd(),'gasto'),pags=[]
const b=await chromium.launch({executablePath:exe,headless:true,args:['--enable-gpu','--use-angle=metal','--disable-gpu-vsync','--disable-frame-rate-limit']}),cdp=await b.newBrowserCDPSession()
for(const mas of [sin,'']){
 const ctx=await b.newContext(movil?{viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true}:{viewport:{width:1440,height:900}}),p=await ctx.newPage()
 p.on('pageerror',e=>console.error('ERROR',mas,e.message))
 await p.addInitScript(()=>{
   try{localStorage.setItem('brisa-nitidez-1','original')}catch{}
   const raf=requestAnimationFrame.bind(window),cola=[];window.__pausa=false
   window.requestAnimationFrame=f=>{const g=t=>__pausa?(cola.push(f),0):f(t);return raf(g)}
   window.__sigue=()=>{__pausa=false;for(const f of cola.splice(0))requestAnimationFrame(f)};window.__raf=raf
 })
 await p.goto('file://'+file+'?alivio=no'+mas);await p.waitForFunction(()=>window.ensayo?.ready&&document.querySelector('#load')?.hidden,null,{timeout:240000,polling:200})
 pags.push(p);await p.evaluate(()=>{__pausa=true})
}
const gasto=async()=>{const {processInfo:l}=await cdp.send('SystemInfo.getProcessInfo'),s=t=>l.filter(q=>q.type===t).reduce((n,q)=>n+q.cpuTime,0)*1000;return [s('renderer'),s('GPU')]}
const med=l=>[...l].sort((a,b)=>a-b)[l.length>>1]
for(const k of cuales.split(',')){
 for(const p of pags){await p.evaluate(async([x,z,a,v])=>{
   const {s,view}=ensayo,cuad=()=>new Promise(__raf);s.free?.();__sigue()
   window.__pon=d=>{s.time=708;s.car[0]=x+Math.sin(a)*d;s.car[1]=z-Math.cos(a)*d;s.angle=a;s.speed=v;s.foot=null}
   for(let i=0;i<900;i++){__pon(i%60*.3);await cuad();const q=view.stream.stats();if(i>150&&!(q.queued+q.pending+q.waiting)&&!acabadoPiloto.pendientes)break}
   __pausa=true
 },sitios[k])}
 const D=[[[],[]],[[],[]]]
 for(let v=0;v<+vueltas;v++)for(const i of v%2?[1,0]:[0,1]){
   const p=pags[i],corre=n=>p.evaluate(async([v,n])=>{__sigue();for(let i=0;i<n;i++){__pon(v*i/60);await new Promise(__raf)}__pausa=true},[sitios[k][3],n])
   await corre(12);const A=await gasto();await corre(CUADROS);const B=await gasto()
   for(const q of [0,1])D[i][q].push((B[q]-A[q])/CUADROS)
 }
 const linea=q=>{const d=D[0][q].map((x,j)=>D[1][q][j]-x).sort((a,b)=>a-b);return `${med(D[0][q]).toFixed(2)} → ${med(D[1][q]).toFixed(2)} (${med(d)>=0?'+':''}${med(d).toFixed(2)}; la mitad entre ${d[d.length>>2].toFixed(2)} y ${d[d.length*3>>2].toFixed(2)})`}
 console.log(`${tipo} ${k.padEnd(10)} juego ${linea(0)} · gráfica ${linea(1)} ms por cuadro`)
}
await b.close();await unlink(file).catch(()=>{})
