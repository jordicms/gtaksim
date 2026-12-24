// En qué se va el tiempo desde que se abre el juego hasta que se puede jugar.
//   npm run build && node scripts/acabado/arranque.mjs [pc|movil] [veces] [perfil]
import {abrir} from './navegador.mjs'
const movil=process.argv[2]==='movil',perfil=process.argv.includes('perfil'),veces=perfil?1:+process.argv[3]||2
for(let n=0;n<veces;n++){
 let cdp
 const {p,avisos,cerrar}=await abrir({movil,legible:perfil,async antes(p,ctx){
   // Apunta cuándo cambia el rótulo de la carga, cuándo se cierra y las tareas largas.
   await p.addInitScript(()=>{
     const H=window.__hitos=[],L=window.__largas=[]
     new PerformanceObserver(l=>{for(const e of l.getEntries())L.push(e.duration)}).observe({type:'longtask',buffered:true})
     document.addEventListener('DOMContentLoaded',()=>{
       H.push(['guion leído',performance.now()])
       const e=document.querySelector('#load [role=status]'),load=document.getElementById('load')
       new MutationObserver(()=>H.push([e.textContent,performance.now()])).observe(e,{childList:true,characterData:true,subtree:true})
       new MutationObserver(()=>{if(load.hidden&&!window.__fin)H.push(['se juega',window.__fin=performance.now()])}).observe(load,{attributes:true})
     })
   })
   if(perfil){cdp=await ctx.newCDPSession(p);await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:1000});await cdp.send('Profiler.start')}
 }})
 const r=await p.evaluate(()=>({hitos:__hitos.map(([k,t])=>k+' '+Math.round(t)),largas:__largas.map(Math.round).sort((a,b)=>b-a).slice(0,8),memoria:Math.round(performance.memory.usedJSHeapSize/1048576)}))
 console.log(movil?'móvil':'pc',JSON.stringify(r))
 if(perfil){
   const {profile:{nodes,samples,timeDeltas}}=await cdp.send('Profiler.stop'),de=new Map(nodes.map(v=>[v.id,v])),padre=new Map()
   for(const v of nodes)for(const h of v.children||[])padre.set(h,v.id)
   const total=new Map(),propio=new Map(),nom=v=>{const f=de.get(v).callFrame;return (f.functionName||'·')+':'+(f.lineNumber+1)}
   samples.forEach((id,i)=>{
     const d=timeDeltas[i]/1000,vistos=new Set();propio.set(nom(id),(propio.get(nom(id))||0)+d)
     for(let v=id;v;v=padre.get(v)){const k=nom(v);if(!vistos.has(k)){vistos.add(k);total.set(k,(total.get(k)||0)+d)}}
   })
   const top=(m,n)=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>k+' '+v.toFixed(0)).join(' · ')
   console.log('total:',top(total,110));console.log('propio:',top(propio,40))
 }
 if(avisos().length)console.log(avisos().join('\n').slice(0,400))
 await cerrar()
}
