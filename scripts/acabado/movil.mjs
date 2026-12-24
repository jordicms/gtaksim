// En qué se va cada cuadro en un teléfono: perfil móvil con el procesador
// frenado, en marcha por varios sitios. Usa el medidor de ?diagnostico=1.
//   npm run build && node scripts/acabado/movil.mjs [freno] [sitio,sitio] [segundos] [funciones]
// Con `funciones` saca además las que más pesan, solo lo suyo y con lo que llaman.
// Con el ordenador ocupado los tiempos suben: compara siempre antes y después.
import {abrir} from './navegador.mjs'
const [,,freno='4',cuales='todos',segundos='6']=process.argv,funciones=process.argv.includes('funciones')
// x, z, rumbo y metros por segundo.
const sitios={tomas:[-966,-420,.043+Math.PI,6],castello:[-994,30,.05+Math.PI,6],ferrandis:[-166,1350,-.1+Math.PI,9],playa:[-196,1870,Math.PI-.1,6],villas:[-300,500,.4,6]}
const lista=(cuales==='todos'?Object.keys(sitios):cuales.split(',')).filter(k=>sitios[k])
const {p,ctx,avisos,cerrar}=await abrir({movil:true,legible:funciones,mas:'&diagnostico=1'+(process.env.BRISA_MAS||''),extra:"window.medidor=()=>diagnostic.crono\n"})
const cdp=await ctx.newCDPSession(p)
if(funciones){await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:500})}
const frena=rate=>cdp.send('Emulation.setCPUThrottlingRate',{rate})
for(const k of lista){
 const [x,z,a,v]=sitios[k]
 await frena(1)
 await p.evaluate(async([x,z,a])=>{
   const {s}=ensayo,cuad=()=>new Promise(requestAnimationFrame),P=acabadoPiloto
   s.time=708;s.car[0]=x;s.car[1]=z;s.angle=a;s.speed=0;s.foot=null
   for(let i=0;i<120;i++)await cuad()
   for(let i=0;i<150&&P.pendientes;i++)await cuad()
 },[x,z,a])
 await frena(+freno)
 if(funciones)await cdp.send('Profiler.start')
 const r=await p.evaluate(async([x,z,a,v,ms])=>{
   const {s,view}=ensayo,cuad=()=>new Promise(requestAnimationFrame),m=medidor(),t=[]
   for(let i=0;i<20;i++)await cuad()
   const copia=()=>({n:m.total.n,...m.total.cuenta}),antes=copia(),i=performance.now();let b=i
   while(b-i<ms){
     await cuad();const n=performance.now();t.push(n-b);b=n
     const d=v*(n-i)/1000;s.car[0]=x+Math.sin(a)*d;s.car[1]=z-Math.cos(a)*d;s.angle=a;s.speed=v
   }
   const luego=copia(),n=luego.n-antes.n,o=t.sort((a,b)=>a-b),q=f=>+o[Math.min(o.length-1,Math.floor(o.length*f))].toFixed(1)
   const c=Object.fromEntries(Object.keys(luego).filter(k=>k!=='n').map(k=>[k,(luego[k]-antes[k])/n]))
   return {n,fps:1000*t.length/t.reduce((a,b)=>a+b),juego:Object.entries(c).reduce((a,[k,v])=>a+(k==='espera'?0:v),0),mediana:q(.5),p95:q(.95),peor:q(1),parones:t.filter(x=>x>50).length,c,quien:m.parones.slice(-3).map(p=>Math.round(p.ms)+': '+Object.entries(p.cuenta).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v])=>k+' '+Math.round(v)).join(' ')+' '+p.nuevo),llamadas:ensayo.view.renderer.info.render.calls}
 },[x,z,a,v,+segundos*1000])
 console.log(`${k.padEnd(10)}${r.fps.toFixed(1)} img/s · juego ${r.juego.toFixed(2)} ms · entre cuadros ${r.mediana} / ${r.p95} / ${r.peor} · ${r.parones} parones · `+Object.entries(r.c).filter(([k,v])=>k!=='espera'&&v>.04).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' '+v.toFixed(2)).join(' · '))
 if(r.parones)console.log('   '+r.quien.join(' | '))
 if(!funciones)continue
 const {profile}=await cdp.send('Profiler.stop')
 const nodos=new Map(profile.nodes.map(n=>[n.id,n])),propio=new Map(),total=new Map(),nom=c=>(c.functionName||'·')+':'+(c.lineNumber+1)
 const tiempo=new Map();profile.samples.forEach((id,i)=>tiempo.set(id,(tiempo.get(id)||0)+(profile.timeDeltas[i]||0)))
 ;(function baja(n,arriba){
   const q=nom(n.callFrame),camino=arriba.includes(q)?arriba:[...arriba,q],t=(tiempo.get(n.id)||0)/1000/r.n
   if(t){propio.set(q,(propio.get(q)||0)+t);for(const c of camino)total.set(c,(total.get(c)||0)+t)}
   for(const h of n.children||[])baja(nodos.get(h),camino)
 })(profile.nodes[0],[])
 const top=(m,n)=>[...m].filter(([k])=>!/^\((root|program|idle)/.test(k)).sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>k+' '+v.toFixed(2)).join(' · ')
 console.log('   propio:',top(propio,30));console.log('   con lo que llama:',top(total,80))
}
if(process.argv.includes('informe')){await frena(1);await p.click('#mobileMeter',{force:true});await p.waitForTimeout(200);console.log(await p.evaluate(()=>document.querySelector('#mobileReport pre').textContent));await p.click('#mobileReport button');await p.waitForTimeout(300);console.log('botón:',await p.evaluate(()=>document.querySelector('#mobileReport button').textContent))}
if(avisos().length)console.log(avisos().join('\n').slice(0,800))
await cerrar()
