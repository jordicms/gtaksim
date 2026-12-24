// ¿Se ve igual con el terreno y la arena partidos en losas (src/losas.js)? La
// misma foto tres veces: como venía la malla, con sus triángulos en otro orden
// y dibujando solo las losas a la vista. Desde la calle y desde el aire.
//   npm run build && node scripts/acabado/losas.mjs [pc|movil]
import {abrir} from './navegador.mjs'
import {sitios} from './sitios.mjs'
const cambios=[[/src\/losas\.js$/,t=>t.replace("const de=new WeakMap()","const de=window.__de=new Map();window.__partir=partir;const guarda=window.__antes=[]").replace("if(o.geometry.boundingSphere.radius>ANCHA)","if(o.geometry.boundingSphere.radius>ANCHA&&guarda.push([o,{...o.geometry.attributes}]))")]]
const {p,avisos,cerrar}=await abrir({movil:process.argv[2]!=='pc',libre:true,cambios})
let mal=0
for(const k of ['tomas','ferrandis','montornes','refugi','autopista','playa','villas'])for(const alto of [0,60,400]){
 const r=await p.evaluate(async([[x,z,a],alto])=>{
   const {s,view}=ensayo,{renderer}=__ctx,lona=renderer.domElement
   const fija=()=>{s.time=708;s.car[0]=x;s.car[1]=z;s.angle=a;s.speed=0;s.foot=null}
   window.__vista=alto?[x,alto,z,x+Math.sin(a)*300,alto*.6,z-Math.cos(a)*300,0]:null
   for(let i=0;i<200;i++){fija();await new Promise(requestAnimationFrame);const q=view.stream.stats();if(i>40&&!(q.queued+q.pending+q.waiting)&&!acabadoPiloto.pendientes)break}
   const de=new Map(__de),nuevas=[...de.keys()].map(o=>[o,{...o.geometry.attributes}])
   const lleva=l=>{for(const [o,t] of l){for(const n in t)o.geometry.setAttribute(n,t[n])}}
   const foto=()=>{for(let i=0;i<2;i++){fija();view.draw(0,0,0,0)}const c=document.createElement('canvas');c.width=lona.width;c.height=lona.height;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(lona,0,0);return q.getImageData(0,0,c.width,c.height).data}
   const dif=(u,w)=>{let n=0;for(let i=0;i<u.length;i+=4)if(Math.abs(u[i]-w[i])+Math.abs(u[i+1]-w[i+1])+Math.abs(u[i+2]-w[i+2])>9)n++;return n}
   __de.clear();lleva(__antes);const A=foto(),A2=foto();lleva(nuevas);const B=foto();for(const [o,l] of de)__de.set(o,l);const C=foto()
   for(const o of de.keys())o.visible=false;const D=foto();for(const o of de.keys())o.visible=true
   window.__vista=null
   return {mallas:de.size,sola:dif(A,A2),orden:dif(A2,B),losas:dif(B,C),control:dif(C,D),de:lona.width*lona.height}
 },[sitios[k],alto])
 const falla=r.orden>r.sola+r.de*2e-5||r.losas>r.sola+r.de*2e-5;mal+=falla
 console.log(`${falla?'✖':'✔'} ${k.padEnd(10)} a ${alto} m · ${r.mallas} mallas · solos ${r.sola}, por el orden ${r.orden}, por las losas ${r.losas} · control ${r.control} de ${r.de}`)
}
console.log(mal?mal+' distintas':'todas iguales',avisos().join('\n').slice(0,300))
await cerrar()
