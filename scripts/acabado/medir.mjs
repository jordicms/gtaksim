// Coste del acabado con la bici avanzando 60 m. Necesita npm run build antes.
//   node scripts/acabado/medir.mjs [fachadas|locales|suelo|gente|vida|coches|farolas|todo] [movil]
// Compara el juego con y sin la parte indicada: ms por cuadro, triángulos y
// llamadas. «farolas» se mide de noche. Tres pares alternos; con el ordenador cargado solo sirve comparar.
import {abrir} from './navegador.mjs'

const [,,que='todo',movil]=process.argv
const {p,avisos,cerrar}=await abrir({movil:!!movil,libre:true,ancho:1440,alto:900})
const r=await p.evaluate(async que=>{
 const {s}=ensayo,{renderer}=__ctx,out=[],pausa=ms=>new Promise(f=>setTimeout(f,ms)),cuadro=()=>new Promise(requestAnimationFrame)
 const luz=acabadoPiloto.farolas?.farolasLuz.value,por=luz?.multiplyScalar
 const poner=v=>{if(que==='farolas')luz.multiplyScalar=function(k){return por.call(this,v?k:0)};else if(que==='todo')acabadoPiloto.poner(v);else (que==='fachadas'?acabadoPiloto.casas:acabadoPiloto.partes[que]).activar(v)}
 async function tramo(ms){
   const t=[],i=performance.now()
   let a=i
   while(performance.now()-i<ms){
     await cuadro()
     const b=performance.now();t.push(b-a);a=b
     s.car[1]=-190-(b-i)/ms*60;s.car[0]=-977.3+(b-i)/ms*4;s.angle=.073;s.speed=0
   }
   t.sort((x,y)=>x-y)
   return [+(t.reduce((x,y)=>x+y)/t.length).toFixed(2),+t[Math.floor(t.length*.95)].toFixed(1)]
 }
 async function contar(){
   let t=0,c=0
   const u=renderer.info.update
   renderer.info.update=(n,m,k)=>{t+=n/3*k;c++;return u(n,m,k)}
   for(let i=0;i<60;i++)await cuadro()
   renderer.info.update=u
   return [Math.round(t/60),Math.round(c/60)]
 }
 s.time=que==='farolas'?1330:708
 for(const v of [false,true]){poner(v);await tramo(1000)}
 for(const v of [false,true,true,false,false,true]){poner(v);await pausa(400);out.push([v?'con':'sin',...await tramo(3500)])}
 const cuenta=[]
 for(const v of [false,true]){poner(v);await pausa(500);cuenta.push([v?'con':'sin',...await contar()])}
 return {out,cuenta}
},que)
const media=k=>(r.out.filter(o=>o[0]===k).reduce((t,o)=>t+o[1],0)/3).toFixed(2)
console.log(`${que}${movil?' · móvil':''} · ms por cuadro: sin ${media('sin')}, con ${media('con')}`)
console.log('tandas [ms, peor 5 %]:',r.out.map(o=>o.join(' ')).join(' | '))
console.log('triángulos y llamadas:',r.cuenta.map(o=>o.join(' ')).join(' | '))
if(avisos().length)console.log('AVISOS\n'+avisos().join('\n').slice(0,3000))
await cerrar()
