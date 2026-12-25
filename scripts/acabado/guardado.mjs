// Cuánta memoria deja libre guardar comprimido lo que queda lejos, y si algo
// llega tarde al cruzar la ciudad deprisa o al saltar de punta a punta.
//   npm run build && node scripts/acabado/guardado.mjs [si|no] [freno]
import {abrir} from './navegador.mjs'
const [,,que='si',freno='4']=process.argv
const {p,ctx,avisos,cerrar}=await abrir({movil:true,libre:true,mas:que==='no'?'&guardado=no':''})
const cdp=await ctx.newCDPSession(p),estado=()=>p.evaluate(()=>ensayo.view.guarda.estado)
await cdp.send('HeapProfiler.enable')
const memoria=async cuando=>{
 await cdp.send('HeapProfiler.collectGarbage')
 const u=await cdp.send('Runtime.getHeapUsage'),e=await estado(),M=n=>(n/1048576).toFixed(0)
 console.log(`${que} · ${cuando}: montón ${M(u.usedSize)} MB, datos sueltos ${M(u.backingStorageSize)} MB, juntos ${M(u.usedSize+u.backingStorageSize)} · guardadas ${e.guardadas} de ${e.mallas}, ahorro ${M(e.ahorro)} MB, tarde ${e.tarde}`)
}
await memoria('al arrancar')
let antes=-1
for(let i=0;i<70&&que!=='no';i++){await p.waitForTimeout(2000);const {guardadas:g}=await estado();if(g&&g===antes)break;antes=g}
await memoria('al rato')
await cdp.send('Emulation.setCPUThrottlingRate',{rate:+freno})
const anda=(x,z,a,v,seg)=>p.evaluate(async([x,z,a,v,seg])=>{
 const {s}=ensayo,t0=performance.now(),L=[];let d=0,t=t0
 while(t-t0<seg*1000){s.time=708;s.car[0]=x+Math.sin(a)*d;s.car[1]=z-Math.cos(a)*d;s.angle=a;s.speed=v;s.foot=null
   await new Promise(requestAnimationFrame);const n=performance.now();L.push(n-t);d+=(n-t)/1000*v;t=n}
 L.sort((a,b)=>a-b);return `${L.length} cuadros, mediana ${L[L.length>>1].toFixed(0)} ms, peor ${L.at(-1).toFixed(0)}, ${d.toFixed(0)} m`
},[x,z,a,v,seg])
// Un salto, y desde ahí a la velocidad máxima.
for(const [n,...r] of [['paseo al sur',-60,-1500,Math.PI-.1,30,16],['Montornés',-3120,3050,3.1,30,12]]){console.log(n+':',await anda(...r));await memoria(n)}
console.log(avisos().join('\n').slice(0,400));await cerrar()
