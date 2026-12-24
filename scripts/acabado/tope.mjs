// Cuánto cuesta una imagen a la tarjeta gráfica, en perfil móvil: dibuja tandas
// seguidas del mismo sitio y espera a que acabe. Sin freno de procesador.
//   npm run build && node scripts/acabado/tope.mjs [sitio,sitio] [ancho×alto×puntos]
import {abrir} from './navegador.mjs'
const [,,cuales='tomas,castello,ferrandis,playa,villas',forma='430x678x1.75']=process.argv,[w,h,d]=forma.split('x').map(Number)
const sitios={tomas:[-977,-190,.073],castello:[-994,60,.05+Math.PI],ferrandis:[-170,1390,-.1+Math.PI],playa:[-196,1870,Math.PI-.1],villas:[-300,500,.4]}
const {p,avisos,cerrar}=await abrir({movil:true,libre:true,extra:"import * as T from 'three'\nwindow.T=T\n"})
for(const k of cuales.split(',')){
 const r=await p.evaluate(async([x,z,a,w,h,d])=>{
   const {s,view}=ensayo,{renderer,scene}=__ctx,cuad=()=>new Promise(requestAnimationFrame),P=acabadoPiloto,gl=renderer.getContext(),px=new Uint8Array(4)
   const fija=()=>{s.time=708;s.car[0]=x;s.car[1]=z;s.angle=a;s.speed=0;s.foot=null}
   for(let i=0;i<150;i++){fija();await cuad()}
   for(let i=0;i<200&&P.pendientes;i++){fija();await cuad()}
   const {width,height}=renderer.domElement
   const acaba=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)
   async function mide(){const t=[],c=[];for(let v=0;v<9;v++){acaba();const q=performance.now();for(let i=0;i<8;i++)view.draw(0,0,0,0);const y=performance.now();acaba();t.push((performance.now()-q)/8);c.push((y-q)/8);await cuad()}t.sort((a,b)=>a-b);c.sort((a,b)=>a-b);return [t[4],c[4]].map(v=>+v.toFixed(2))}
   const lona=(w,h)=>{renderer.setDrawingBufferSize(w,h,1)},alto=view.adapt;view.adapt=()=>{}
   const out={};let cuenta=0;const u=renderer.info.update
   renderer.info.update=(n,m,k)=>{cuenta+=n/3*k;return u(n,m,k)};fija();view.draw(0,0,0,0);renderer.info.update=u
   out.triangulos=Math.round(cuenta);out.llamadas=renderer.info.render.calls
   for(const [n,f] of [['entera',1],['mitad',Math.SQRT1_2],['cuarto',.5],['entera otra vez',1]]){lona(Math.round(w*d*f),Math.round(h*d*f));await mide();out[n]=await mide()}
   lona(Math.round(w*d),Math.round(h*d))
   scene.overrideMaterial=new T.MeshBasicMaterial({color:'#aaa'});await mide();out['sin materiales']=await mide();scene.overrideMaterial=null
   P.poner(false);await mide();out['sin acabado']=await mide();P.poner(true)
   lona(width,height);view.adapt=alto
   return out
 },[...sitios[k],w,h,d])
 console.log(k.padEnd(10),JSON.stringify(r))
}
if(avisos().length)console.log(avisos().join('\n').slice(0,500))
await cerrar()
