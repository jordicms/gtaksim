// Compara una mejora de fluidez puesta y quitada, en el mismo sitio y el mismo
// recorrido, alternando: procesador por cuadro (mediana, el 5 % peor y el peor).
//   npm run build && node scripts/acabado/ritmo.mjs [pc|movil] [mejora] [sitio]
// Con el ordenador cargado los números suben; lo que vale es la diferencia.
import {abrir} from './navegador.mjs'
const movil=process.argv[2]==='movil',mejora=process.argv[3]||'quieto'
// Dónde empieza y hacia dónde va: x, z, rumbo.
const sitios={tomas:[-966,-420,.043+Math.PI],dolors:[-1060,-90,-.23+Math.PI],bayer:[-920,-440,.07],castello:[-994,30,.05+Math.PI],mar:[-196,1870,Math.PI-.1],lejos:[-300,500,.4]}
const sitio=process.argv[4]||'tomas',[x,z,a]=sitios[sitio]
const {p,avisos,cerrar}=await abrir({movil,libre:true,ancho:1440,alto:900})
const r=await p.evaluate(async({x,z,a,mejora})=>{
 const {s,view}=ensayo,cuad=()=>new Promise(requestAnimationFrame),P=acabadoPiloto
 const pon={quieto:v=>view.sitios.poner(v),recorte:v=>P.recorte.poner(v),reparto:v=>P.recorte.repartir(v),todo:v=>{view.sitios.poner(v);P.recorte.repartir(v);P.recorte.poner(v)}}[mejora]
 let cpu=0;const pinta=view.draw;view.draw=function(...q){const t=performance.now();pinta.apply(this,q);cpu=performance.now()-t}
 const paso=async(d,v)=>{s.time=708;s.car[0]=x+Math.sin(a)*d;s.car[1]=z-Math.cos(a)*d;s.angle=a;s.speed=v;await cuad();return cpu}
 for(let i=0;i<60;i++)await paso(0,0)
 for(let i=0;i<200&&P.pendientes;i++)await paso(0,0)
 for(let i=0;i<220;i++)await paso(i,20)
 const D={parado:{si:[],no:[]},marcha:{si:[],no:[]}}
 for(let v=0;v<4;v++)for(const k of v%2?['si','no']:['no','si']){
   pon(k==='si')
   for(let i=0;i<35;i++)await paso(0,0)
   for(let i=0;i<50;i++)D.parado[k].push(await paso(0,0))
   for(let i=0;i<150;i++){const c=await paso(i*.6,20);if(i>5)D.marcha[k].push(c)}
 }
 const n=(l,q)=>+l.sort((a,b)=>a-b)[Math.min(l.length-1,Math.floor(l.length*q))].toFixed(2)
 return Object.fromEntries(Object.entries(D).map(([m,d])=>[m,Object.fromEntries(['no','si'].map(k=>[k,{mediana:n(d[k],.5),p95:n(d[k],.95),peor:n(d[k],1)}]))]))
},{x,z,a,mejora})
for(const m in r)console.log(movil?'móvil':'pc',sitio,mejora,m.padEnd(7),'· sin',JSON.stringify(r[m].no),'· con',JSON.stringify(r[m].si))
if(avisos().length)console.log(avisos().join('\n').slice(0,800))
await cerrar()
