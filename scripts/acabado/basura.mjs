// Qué crea objetos en cada cuadro mientras se circula, y cuánto para la limpieza
// de memoria. Recorre la calle a paso de bici con el juego en marcha.
//   npm run build && node scripts/acabado/basura.mjs [pc|movil] [segundos] [pausas|fijo]
// Con `fijo` va y viene por el mismo sitio, sin levantar calles nuevas.
// Con `pausas` solo cuenta las limpiezas, desde que se abre la página.
import {abrir} from './navegador.mjs'
const movil=process.argv[2]==='movil',segundos=+process.argv[3]||12
const soloPausas=process.argv.includes('pausas'),limpiezas=[]
let cdp
const traza=()=>cdp.send('Tracing.start',{categories:'devtools.timeline,disabled-by-default-v8.gc,v8',transferMode:'ReportEvents'})
const {p,ctx,avisos,cerrar}=await abrir({movil,legible:true,async antes(p,ctx){
 cdp=await ctx.newCDPSession(p)
 cdp.on('Tracing.dataCollected',({value})=>{for(const e of value)if(e.name==='MajorGC'&&e.dur)limpiezas.push([e.ts/1e3,e.dur/1e3,e.args])
   for(const e of value)if(e.name==='FunctionCall'||e.name==='navigationStart')limpiezas.inicio=Math.min(limpiezas.inicio??Infinity,e.ts/1e3)})
 if(soloPausas)await traza()
}})
if(soloPausas){
 const listo=await p.evaluate(()=>performance.now()),r=await anda(segundos)
 const cerrada=new Promise(f=>cdp.once('Tracing.tracingComplete',f));await cdp.send('Tracing.end');await cerrada
 console.log(movil?'móvil':'pc',JSON.stringify(r),'listo a los',Math.round(listo),'ms')
 for(const [t,d,a] of limpiezas.sort((a,b)=>a[0]-b[0]))if(d>4)console.log(` a los ${Math.round(t-limpiezas.inicio)} ms: ${d.toFixed(0)} ms ${a?.usedHeapSizeBefore?`de ${(a.usedHeapSizeBefore/1048576).toFixed(0)} a ${(a.usedHeapSizeAfter/1048576).toFixed(0)} MB`:''}`)
 await cerrar();process.exit()
}
const fijo=process.argv.includes('fijo')
function anda(s){return p.evaluate(({s,fijo})=>new Promise(fin=>{
 const {s:j}=ensayo,desde=performance.now(),x=j.car[0],z=j.car[1],T=[];let antes=desde
 // Castelló de sur a norte: gente, coches, locales y casas del acabado.
 const paso=t=>{
   const u=(t-desde)/1000;T.push(t-antes);antes=t
   j.car[0]=-1003+18*Math.sin(u/9);j.car[1]=fijo?300+20*Math.sin(u*.3):330-6*u;j.speed=6;j.time=708
   if(u<s)requestAnimationFrame(paso)
   else{j.car[0]=x;j.car[1]=z;j.speed=0;T.sort((a,b)=>b-a);fin({cuadros:T.length,peores:T.slice(0,5).map(Math.round)})}
 }
 requestAnimationFrame(paso)
}),{s,fijo})}
await anda(fijo?9:4)
// Cuánto se crea y qué paran las limpiezas.
const pausas=[];cdp.on('Tracing.dataCollected',({value})=>{for(const e of value)if(/^(MinorGC|MajorGC|V8\.GC(Scavenger|MarkCompactor|.*Finalize.*))$/.test(e.name)&&e.dur)pausas.push([e.name,e.dur/1000])})
await traza()
const r=await anda(segundos)
const cerrada=new Promise(f=>cdp.once('Tracing.tracingComplete',f));await cdp.send('Tracing.end');await cerrada
const por=new Map();for(const [n,d] of pausas){const v=por.get(n)||[0,0,0];v[0]++;v[1]+=d;v[2]=Math.max(v[2],d);por.set(n,v)}
console.log(movil?'móvil':'pc',JSON.stringify(r));for(const [n,[c,t,m]] of por)console.log(` ${n}: ${c} veces, ${t.toFixed(0)} ms en total, la peor ${m.toFixed(1)} ms`)
await cdp.send('HeapProfiler.enable')
await cdp.send('HeapProfiler.startSampling',{samplingInterval:16384,includeObjectsCollectedByMajorGC:true,includeObjectsCollectedByMinorGC:true})
const h=await anda(segundos),{profile}=await cdp.send('HeapProfiler.stopSampling')
const propio=new Map(),total=new Map(),nom=c=>(c.functionName||'·')+':'+(c.lineNumber+1);let suma=0
;(function baja(v,arriba){
 // Lo de dentro del navegador (next, push, sort) se apunta a quien lo llama.
 const k=v.callFrame.url||!arriba.length?nom(v.callFrame):v.callFrame.functionName+' en '+arriba.at(-1).replace(/^.* en /,''),b=v.selfSize,camino=arriba.includes(k)?arriba:[...arriba,k];suma+=b
 if(b){propio.set(k,(propio.get(k)||0)+b);for(const q of camino)total.set(q,(total.get(q)||0)+b)}
 for(const c of v.children)baja(c,camino)
})(profile.head,[])
const top=(m,n)=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>k+' '+(v/1024/h.cuadros).toFixed(1)).join(' · ')
console.log(`crea ${(suma/1024/h.cuadros).toFixed(0)} KB por cuadro (${h.cuadros} cuadros)`)
console.log('propio:',top(propio,45));console.log('total:',top(total,60))
if(avisos().length)console.log(avisos().join('\n').slice(0,400))
await cerrar()
