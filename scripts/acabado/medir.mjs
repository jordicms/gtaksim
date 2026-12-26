// Coste del acabado con la bici avanzando 60 m. Necesita npm run build antes.
//   node scripts/acabado/medir.mjs [fachadas|locales|suelo|gente|vida|coches|farolas|todo] [movil|pc] [sitio]
// Compara el juego con y sin la parte indicada: ms por cuadro, triángulos y
// llamadas. Sitios: tomas (el de siempre) y los de RUTAS. «farolas» se mide de noche. Tres pares alternos; con el ordenador cargado solo sirve comparar.
import {abrir} from './navegador.mjs'

const [,,que='todo',tipo,sitio='tomas']=process.argv,movil=tipo==='movil'
// Recorridos rectos: de [x,z] a [x,z].
const RUTAS={maritim:[-41.7,-300,-44.6,-360],coloma:[-30.5,-1100,-23.4,-1160],tomas:[-977.3,-190,-973.3,-250],creus:[-944,-234,-905,-224],bocas:[-992,151,-934,157],ilustracio:[-1020,287,-1078,299],'ferrandis-sud':[-95,2355,-79,2415],'ferrandis-nord':[-166,1350,-172,1410],bayer:[-902.6,-160,-908,-220],torre:[-110,-54.6,-170,-58.6],corte:[-116,-576,-108,-638],peris:[-802,90,-805,30],sarthou:[-790,-609.5,-730,-604.4],clot:[-833,-443,-824,-384],barcelona:[-287,-1351.5,-251.7,-1400],bisbe:[-223.8,-1080.2,-164.7,-1070.3],vell:[-347.2,-1055.8,-360.3,-997.2],comin:[-297.8,-756.8,-357.7,-760.2],sanchis:[-412.1,-1511.2,-352.7,-1502.5],estacio:[-856,-190,-853.5,-130],'perez-bayer':[-859.5,-330,-867.5,-390],ferrocarril:[-773,400,-765.5,460],'jaume-nord':[-459.5,-400,-455,-340],'jaume-mig':[-425,1560,-436,1620],'jaume-sud':[-754.5,2540,-772,2600],querol:[-863.5,60,-869.5,120],boniche:[-434,454.6,-375,447.9],violant:[-565,-433.7,-505,-429.6],escola:[-1490,-263,-1430,-256],poligon:[-1226,392,-1231,335],apostol:[345,3392,383,3452]}
const ruta=RUTAS[sitio];if(!ruta)throw Error('Sitios: '+Object.keys(RUTAS).join(', '))
const {p,avisos,cerrar}=await abrir({movil:!!movil,libre:true,ancho:1440,alto:900,
 // Nitidez fija: si no, en móvil cambia a mitad de medida y manda más que el acabado.
 antes:p=>p.addInitScript(()=>{try{localStorage.setItem('brisa-nitidez-1','sharp')}catch{}})})
const r=await p.evaluate(async ([que,[x0,z0,x1,z1]])=>{
 const {s}=ensayo,{renderer}=__ctx,out=[],pausa=ms=>new Promise(f=>setTimeout(f,ms)),cuadro=()=>new Promise(requestAnimationFrame)
 const luz=acabadoPiloto.farolas?.farolasLuz.value,por=luz?.multiplyScalar
 const poner=v=>{if(que==='farolas')luz.multiplyScalar=function(k){return por.call(this,v?k:0)};else if(que==='todo')acabadoPiloto.poner(v);else (que==='fachadas'?acabadoPiloto.casas:acabadoPiloto.partes[que]).activar(v)}
 async function tramo(ms){
   const t=[],i=performance.now()
   let a=i
   while(performance.now()-i<ms){
     await cuadro()
     const b=performance.now();t.push(b-a);a=b
     const f=(b-i)/ms;s.car[0]=x0+(x1-x0)*f;s.car[1]=z0+(z1-z0)*f;s.angle=Math.atan2(x1-x0,z0-z1);s.speed=0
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
},[que,ruta])
const media=k=>(r.out.filter(o=>o[0]===k).reduce((t,o)=>t+o[1],0)/3).toFixed(2)
console.log(`${que}${movil?' · móvil':''} · ${sitio} · ms por cuadro: sin ${media('sin')}, con ${media('con')}`)
console.log('tandas [ms, peor 5 %]:',r.out.map(o=>o.join(' ')).join(' | '))
console.log('triángulos y llamadas:',r.cuenta.map(o=>o.join(' ')).join(' | '))
if(avisos().length)console.log('AVISOS\n'+avisos().join('\n').slice(0,3000))
await cerrar()
