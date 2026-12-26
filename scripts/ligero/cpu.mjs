// Tiempo por cuadro del acabado ligero en el hilo del juego. De cada tanda cuenta
// la mitad más rápida de los cuadros: los otros son los que interrumpe el resto
// del ordenador. Las tandas son cortas y se alternan, y se comparan por parejas.
//   node scripts/ligero/cpu.mjs <movil|pc> [tandas] [sitios] [acortas]
// `acortas`, por ejemplo 1.5,2: prueba otras distancias en vez de la de la ficha.
// Compara: sin lo ligero, con él, con él pero sin sus fachadas, y otra vez sin él
// (`control`: lo que se equivoca la medida). Necesita npm run build.
import {copyFileSync,unlinkSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {abrir} from '../acabado/navegador.mjs'
const [,,tipo='pc',tandas='10',cuales='',acortas='']=process.argv,movil=tipo==='movil'
export const SITIOS={fleming:[-80,3007,-140,2991],ribalta:[-53,2900,-76,3010],torres:[794,4036,761,4056],oeste:[-613,2904,-672,2885],palmeral:[-209,2470,-202,2439],
 tajo:[-2810,3146,-2911,3284],ample:[-3166,2993,-3132,2922],cerves:[-2411,2466,-2409,2431]}
const inicio=()=>{try{localStorage.setItem('brisa-nitidez-1','sharp')}catch{}
 const real=requestAnimationFrame.bind(window);let cola=[],cuadro=-1;window.__para=false;window.__ms=[]
 // Lo que gastan juntas todas las funciones de un mismo cuadro.
 const mide=f=>t=>{const a=performance.now();f(t);const d=performance.now()-a;if(t===cuadro)__ms[__ms.length-1]+=d;else{cuadro=t;__ms.push(d)}}
 window.requestAnimationFrame=f=>window.__para?(cola.push(f),0):real(mide(f))
 window.__sigue=v=>{window.__para=!v;if(v){const c=cola;cola=[];for(const f of c)real(mide(f))}}}
const {p,ctx,cerrar}=await abrir({movil,libre:true,ancho:1440,alto:900,antes:p=>p.addInitScript(inicio)})
const copia=join(process.env.BRISA_CAPTURAS||join(tmpdir(),'brisa-acabado'),'cpu-'+process.pid+'.html')
copyFileSync(await p.evaluate(()=>location.pathname),copia);await p.close()
const abre=async mas=>{
 const o=await ctx.newPage();await o.addInitScript(inicio)
 await o.goto('file://'+copia+'?acabado'+mas,{waitUntil:'commit'})
 await o.waitForFunction(()=>window.ensayo?.ready&&document.querySelector('#load')?.hidden,null,{timeout:400000,polling:200})
 await o.addStyleTag({content:'#hud,#acabadoKey{visibility:hidden!important}'});await o.waitForTimeout(3000);await o.evaluate(()=>__sigue(false));return o
}
const corre=async(o,[x,z,u,w],n,{quieta=false,casas=true,corto}={})=>{
 const pasa=(n,quieta)=>o.evaluate(async([x,z,u,w,n,quieta,casas,corto])=>{
   const {s,view}=ensayo,cuadro=()=>new Promise(requestAnimationFrame),pon=()=>{s.traffic.length=0;s.people.length=0;s.time=655;s.car[0]=x;s.car[1]=z;s.angle=Math.atan2(u-x,z-w);s.speed=0}
   __sigue(true);acabadoPiloto.casas.activar(casas)
   if(corto)for(const c of acabadoPiloto.casas.casas)if(c.f.calles.every(c=>c.ligera))c.corto=corto
   if(quieta){let q=0;for(let i=0;i<1500&&q<100;i++){pon();await cuadro();const {pending,queued,waiting}=view.stream.stats();q=pending||queued||waiting||acabadoPiloto.pendientes?0:q+1}}
   __ms.length=0;for(let i=0;i<n;i++){pon();await cuadro()}
   __sigue(false)
   const t=__ms.slice(1,-1).sort((a,b)=>a-b),mitad=t.slice(0,t.length>>1)
   return [mitad.reduce((a,b)=>a+b,0)/mitad.length,__ctx.renderer.info.render.calls,acabadoPiloto.casas.casas.filter(c=>c.nivel>=0&&!c.oculta).length]
 },[x,z,u,w,n,quieta,casas,corto])
 await pasa(quieta?150:corto?60:25,quieta||!!corto)
 if(quieta)return
 return pasa(n,false)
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
