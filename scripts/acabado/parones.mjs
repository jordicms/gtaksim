// En qué se van los cuadros que se paran al ir deprisa por la ciudad. Recorre
// unos tramos en el navegador frenado y, de los peores cuadros, dice cuánto
// duran y qué funciones los llenan (tiempo con lo que llaman dentro).
//   npm run build && node scripts/acabado/parones.mjs [pc|movil] [tramo,tramo] [freno] [&parametros]
import {abrir} from './navegador.mjs'
const [,,tipo='movil',cuales='kinesis,ferrandis,casco,montornes',freno='4',mas='']=process.argv
// x, z, rumbo, m/s y segundos.
export const tramos={kinesis:[-1018,900,0,14,16],ferrandis:[-196,1330,Math.PI-.05,18,14],casco:[-966,-100,.03,14,14],montornes:[-3120,3050,3.1,16,14],paseo:[-60,-1500,Math.PI-.1,18,14]}
const {p,ctx,avisos,cerrar}=await abrir({movil:tipo!=='pc',libre:true,legible:true,mas:'&alivio=no'+mas})
const cdp=await ctx.newCDPSession(p)
await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:400})
// Las que envuelven el cuadro entero no dicen nada.
const sobra=/^\((root|program|idle)\)$|^(pasa|loop|next2|draw|view\d*\.draw|render2|conLoVisto|(WebGLRenderer|renderer)\.render|·:229\d+|renderObjects?|renderScene|renderer\.renderBufferDirect|light|tick|advance)$/
for(const k of cuales.split(',')){
 // Se llega sin freno y se espera; el tramo se hace frenado.
 await p.evaluate(async([x,z,a])=>{const {s,view}=ensayo;for(let i=0;i<500;i++){s.time=708;s.car[0]=x;s.car[1]=z;s.angle=a;s.speed=0;s.foot=null;await new Promise(requestAnimationFrame);const q=view.stream.stats();if(i>90&&!(q.queued+q.pending+q.waiting)&&!acabadoPiloto.pendientes)break}},tramos[k])
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:+freno});await cdp.send('Profiler.start')
 const r=await p.evaluate(async([x,z,a,v,seg])=>{
   const {s}=ensayo,L=[],t0=performance.now();let d=0,t=t0
   while(t-t0<seg*1000){
     const e=performance.now()
     s.time=708;s.car[0]=x+Math.sin(a)*d;s.car[1]=z-Math.cos(a)*d;s.angle=a;s.speed=v;s.foot=null
     await new Promise(requestAnimationFrame);const n=performance.now();L.push([t-t0,n-t,Math.round(s.car[0]),Math.round(s.car[1])]);d+=Math.min(n-t,60)/1000*v;t=n
   }
   return {L,t0}
 },tramos[k])
 const {profile:{nodes,samples,timeDeltas,startTime}}=await cdp.send('Profiler.stop')
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:1})
 const de=new Map(nodes.map(v=>[v.id,v])),padre=new Map();for(const v of nodes)for(const h of v.children||[])padre.set(h,v.id)
 // El reloj del perfil y el de la página no empiezan a la vez: se casan por el final.
 let T=startTime;const S=samples.map((id,i)=>[T+=timeDeltas[i],id,timeDeltas[i]]),fin=S.at(-1)[0]/1000,desfase=fin-(r.L.at(-1)[0]+r.L.at(-1)[1])
 const orden=[...r.L].sort((a,b)=>b[1]-a[1]),todos=r.L.map(l=>l[1]).sort((a,b)=>a-b)
 console.log(`== ${k}: ${r.L.length} cuadros, mediana ${todos[todos.length>>1].toFixed(0)} ms, de más de 33 ms ${todos.filter(v=>v>33).length}, de más de 50 ${todos.filter(v=>v>50).length}`)
 for(const [en,dura,x,z] of orden.slice(0,7)){
   const total=new Map();let suma=0
   for(const [t,id,dt] of S){const m=t/1000-desfase;if(m<en||m>en+dura)continue;suma+=dt;const ya=new Set();for(let i=id;i;i=padre.get(i)){const c=de.get(i).callFrame,n=(c.functionName||'·')+(c.functionName?'':':'+c.lineNumber);if(!ya.has(n)){ya.add(n);total.set(n,(total.get(n)||0)+dt)}}}
   console.log(`  ${dura.toFixed(0)} ms en ${x},${z} · `+[...total].filter(([n])=>!sobra.test(n)).sort((a,b)=>b[1]-a[1]).slice(0,16).map(([n,v])=>n+' '+(v/1000).toFixed(0)).join(', '))
 }
}
console.log(avisos().join('\n').slice(0,300));await cerrar()
