// Cuánto se para el juego al viajar de golpe a un sitio lejano: los peores
// cuadros, cuándo está el sitio completo y, con `perfil`, en qué se va el tiempo.
//   npm run build && node scripts/acabado/viaje.mjs [pc|movil] [perfil]
import {abrir} from './navegador.mjs'
const movil=process.argv[2]==='movil',perfil=process.argv.includes('perfil')
const mas=process.argv.find(a=>a.startsWith('&'))||''
const {p,ctx,avisos,cerrar}=await abrir({movil,libre:true,legible:perfil,mas})
const cdp=await ctx.newCDPSession(p)
if(perfil){await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:500})}
// Sitios repartidos: Heliòpolis, el casco, Voramar, Montornés, Castelló y vuelta.
const viajes=[['heliopolis',-196,2600],['casco',-966,-420],['voramar',-560,-1500],['montornes',-2500,1500],['castello',-1010,300]]
for(const [n,[sitio,x,z]] of viajes.entries()){
 if(perfil)await cdp.send('Profiler.start')
 const r=await p.evaluate(async([x,z])=>{
   const {s,view}=ensayo,cuadro=()=>new Promise(requestAnimationFrame),L=[],P=window.acabadoPiloto,velo=document.getElementById('velo')
   const stats=()=>{const q=view.stream.stats();return q.queued+q.pending+q.waiting+(P?.pendientes||0)}
   s.free();s.time=708
   const t0=performance.now();let t=t0,fin=0,seVe=0,peorSeVe=0
   s.travel(s.net.snap([x,z],true,true))
   const salto=performance.now()-t0
   while(t-t0<5000&&!(fin&&seVe&&t-t0-Math.max(fin,seVe)>500)){await cuadro();const n=performance.now();L.push(n-t);const tapado=velo?.classList.contains('puesto');if(!tapado){seVe||=n-t0;if(n-t0>seVe)peorSeVe=Math.max(peorSeVe,n-t)};t=n;if(!fin&&L.length>3&&!stats())fin=t-t0;else if(stats())fin=0}
   const O=[...L].sort((a,b)=>b-a)
   return {salto:Math.round(salto),primeros:L.slice(0,4).map(Math.round),peor:Math.round(O[0]),segundo:Math.round(O[1]),masDe50:L.filter(v=>v>50).length,seVe:Math.round(seVe),peorSeVe:Math.round(peorSeVe),completo:Math.round(fin),...view.stream.stats()&&{bloques:view.stream.stats().blocks}}
 },[x,z])
 console.log(movil?'móvil':'pc',String(n+1),sitio.padEnd(11),JSON.stringify(r))
 if(perfil){
   const {profile:{nodes,samples,timeDeltas}}=await cdp.send('Profiler.stop'),de=new Map(nodes.map(v=>[v.id,v])),padre=new Map()
   for(const v of nodes)for(const h of v.children||[])padre.set(h,v.id)
   const total=new Map(),propio=new Map()
   // Solo los tres primeros segundos.
   let u=0
   samples.forEach((id,i)=>{
     const d=timeDeltas[i]/1000;u+=d;if(u>3000)return
     const vistos=new Set(),nom=v=>{const f=de.get(v).callFrame;return (f.functionName||'·')+':'+(f.lineNumber+1)}
     propio.set(nom(id),(propio.get(nom(id))||0)+d)
     for(let v=id;v;v=padre.get(v)){const k=nom(v);if(!vistos.has(k)){vistos.add(k);total.set(k,(total.get(k)||0)+d)}}
   })
   const top=(m,n)=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>k+' '+v.toFixed(0)).join(' · ')
   console.log('   total:',top(total,45));console.log('   propio:',top(propio,20))
 }
}
if(avisos().length)console.log(avisos().join('\n').slice(0,600))
await cerrar()
