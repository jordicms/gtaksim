// Cuánto ahorra un arreglo: lo pone y lo quita cada pocos cuadros en la misma
// página, con el procesador frenado. Aguanta bien un ordenador ocupado.
//   npm run build && node scripts/acabado/alterna.mjs <arreglo> [freno] [sitio,sitio]
import {abrir} from './navegador.mjs'
const arreglos={ // Expresión que lo pone (v=true) o lo quita.
 llamadas:'ensayo.view.envio.poner(v)',quieto:'ensayo.view.sitios.poner(v)',recorte:'acabadoPiloto.recorte.tapar(v)',
 alivio:'ali.alivio.paso=v?3:0;ali.acercar(99)'}
const [,,cual='llamadas',freno='4',cuales='tomas,castello,ferrandis,playa,villas']=process.argv
const sitios={tomas:[-966,-420,3.18],castello:[-994,30,3.19],ferrandis:[-166,1350,3.04],playa:[-196,1870,3.04],villas:[-300,500,.4]}
const {p,ctx,avisos,cerrar}=await abrir({movil:true,mas:(process.env.BRISA_MAS||'')+'&alivio=no',extra:"import * as ali from './alivio.js';window.ali=ali\n"}),cdp=await ctx.newCDPSession(p)
for(const k of cuales.split(',')){
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:1})
 await p.evaluate(async([x,z,a])=>{
   window.fija=()=>{const {s}=ensayo;s.time=708;s.car[0]=x;s.car[1]=z;s.angle=a;s.speed=0;s.foot=null}
   for(let i=0;i<90||i<250&&acabadoPiloto.pendientes;i++){fija();await new Promise(requestAnimationFrame)}
 },sitios[k])
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:+freno})
 const r=await p.evaluate(async([poner])=>{
   const {view,s}=ensayo,pon=new Function('v',poner),T={true:[],false:[]},pinta=view.draw
   let ms=0;view.draw=function(...q){const t=performance.now();pinta.apply(this,q);ms=performance.now()-t}
   const fin=performance.now()+7000
   for(let v=false;performance.now()<fin;v=!v){pon(v);for(let i=0;i<12;i++){fija();s.speed=6;await new Promise(requestAnimationFrame);if(i>2)T[v].push(ms)}}
   view.draw=pinta;pon(true)
   const q=(l,f)=>+l.sort((a,b)=>a-b)[Math.floor(l.length*f)].toFixed(2)
   return {sin:[q(T.false,.25),q(T.false,.5)],con:[q(T.true,.25),q(T.true,.5)],n:T.true.length}
 },[arreglos[cual]??cual])
 console.log(`${k.padEnd(10)} dibujar: sin ${r.sin.join(' / ')} · con ${r.con.join(' / ')} ms (cuarto y mitad de ${r.n}) · ahorra ${(r.sin[1]-r.con[1]).toFixed(2)}`)
}
if(avisos().length)console.log(avisos().join('\n').slice(0,600))
await cerrar()
