// Tiempo de procesador por cuadro del acabado ligero, contado por el propio hilo
// de la página: no engaña aunque el ordenador esté ocupado con otras cosas.
//   node scripts/ligero/cpu.mjs <movil|pc> [tandas] [sitios] [acortas]
// `acortas`, por ejemplo 1.5,2: prueba otras distancias en vez de la de la ficha.
// Compara: sin lo ligero, con él, con él pero sin sus fachadas, y otra vez sin él
// (`control`: lo que se equivoca la medida). Necesita npm run build.
import {copyFileSync,unlinkSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {abrir} from '../acabado/navegador.mjs'
const [,,tipo='pc',tandas='10',cuales='',acortas='']=process.argv,movil=tipo==='movil'
export const SITIOS={fleming:[-80,3007,-140,2991],ribalta:[-53,2900,-76,3010],torres:[794,4036,761,4056],oeste:[-613,2904,-672,2885],palmeral:[-209,2470,-202,2439]}
const inicio=()=>{try{localStorage.setItem('brisa-nitidez-1','sharp')}catch{}
 const real=requestAnimationFrame.bind(window);let cola=[];window.__para=false
 window.requestAnimationFrame=f=>window.__para?(cola.push(f),0):real(f)
 window.__sigue=v=>{window.__para=!v;if(v){const c=cola;cola=[];for(const f of c)real(f)}}}
const {p,ctx,cerrar}=await abrir({movil,libre:true,ancho:1440,alto:900,antes:p=>p.addInitScript(inicio)})
const copia=join(process.env.BRISA_CAPTURAS||join(tmpdir(),'brisa-acabado'),'cpu-'+process.pid+'.html')
copyFileSync(await p.evaluate(()=>location.pathname),copia);await p.close()
const abre=async mas=>{
 const o=await ctx.newPage();await o.addInitScript(inicio)
 const c=await ctx.newCDPSession(o);await c.send('Performance.enable',{timeDomain:'threadTicks'})
 await o.goto('file://'+copia+'?acabado'+mas,{waitUntil:'commit'})
 await o.waitForFunction(()=>window.ensayo?.ready&&document.querySelector('#load')?.hidden,null,{timeout:400000,polling:200})
 await o.addStyleTag({content:'#hud,#acabadoKey{visibility:hidden!important}'});await o.waitForTimeout(3000);await o.evaluate(()=>__sigue(false));o.c=c;return o
}
const cuenta=async o=>{const {metrics:m}=await o.c.send('Performance.getMetrics');return m.find(q=>q.name==='TaskDuration').value*1e3}
const corre=async(o,[x,z,u,w],n,{quieta=false,casas=true,corto}={})=>{
 const pasa=(n,quieta)=>o.evaluate(async([x,z,u,w,n,quieta,casas,corto])=>{
   const {s,view}=ensayo,cuadro=()=>new Promise(requestAnimationFrame),pon=()=>{s.traffic.length=0;s.people.length=0;s.time=655;s.car[0]=x;s.car[1]=z;s.angle=Math.atan2(u-x,z-w);s.speed=0}
   __sigue(true);acabadoPiloto.casas.activar(casas)
   if(corto)for(const c of acabadoPiloto.casas.casas)if(c.f.calles.every(c=>c.ligera))c.corto=corto
   if(quieta){let q=0;for(let i=0;i<4000&&q<150;i++){pon();await cuadro();const {pending,queued,waiting}=view.stream.stats();q=pending||queued||waiting||acabadoPiloto.pendientes?0:q+1}}
   for(let i=0;i<n;i++){pon();await cuadro()}
   __sigue(false)
   return [__ctx.renderer.info.render.calls,acabadoPiloto.casas.casas.filter(c=>c.nivel>=0&&!c.oculta).length]
 },[x,z,u,w,n,quieta,casas,corto])
 await pasa(quieta?150:corto?60:25,quieta||!!corto)
 if(quieta)return
 const a=await cuenta(o),r=await pasa(n,false),b=await cuenta(o);await o.evaluate(()=>__sigue(false))
 return [(b-a)/n,...r]
}
const sin=await abre('&ligero=no'),con=await abre(''),otra=await abre('&ligero=no')
const med=a=>[...a].sort((x,y)=>x-y)[a.length>>1],n=v=>(v>0?'+':'')+v.toFixed(2),total={}
for(const [k,v] of Object.entries(SITIOS)){
 if(cuales&&!cuales.split(',').includes(k))continue
 for(const o of [sin,con,otra])await corre(o,v,0,{quieta:true})
 const variantes=acortas?acortas.split(',').map(k=>['x'+k,con,{corto:+k}]):[['con',con],['suelo',con,{casas:false}]],R=Object.fromEntries(['sin','control',...variantes.map(v=>v[0])].map(k=>[k,[]]))
 for(let i=0;i<+tandas;i++){
   const pasos=[['sin',sin],...variantes,['control',otra]]
   for(const [q,o,mas] of i%2?pasos.reverse():pasos)R[q].push(await corre(o,v,60,mas))
 }
 const d=q=>med(R[q].map((r,i)=>r[0]-R.sin[i][0]))
 const nombres={con:'ligero',suelo:'sin sus fachadas'},otros=[...variantes.map(v=>v[0]),'control']
 for(const q of otros)(total[q]??=[]).push(d(q))
 console.log(`${tipo} ${k}: ${med(R.sin.map(r=>r[0])).toFixed(2)} ms · llamadas ${R.sin.at(-1)[1]}`+otros.map(q=>` · ${nombres[q]??q} ${n(d(q))} (${R[q].at(-1)[1]} llamadas, ${R[q].at(-1)[2]} casas)`).join(''))
}
console.log(tipo+' media: '+Object.entries(total).map(([k,v])=>k+' '+n(v.reduce((a,b)=>a+b,0)/v.length)).join(' · '))
await cerrar();unlinkSync(copia)
