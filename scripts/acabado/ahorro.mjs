// Cuánto ahorra el recorte: llamadas de dibujo, triángulos y tiempo de la página
// por cuadro, con y sin él, en el mismo sitio y alternando.
//   npm run build && node scripts/acabado/ahorro.mjs [pc|movil] calle,calle
import {abrir} from './navegador.mjs'
import {vias} from './vias.mjs'
import {calles} from '../../src/acabado/calles/indice.js'
const movil=process.argv[2]==='movil',solo=process.argv[3].split(',')
const {p,avisos,cerrar}=await abrir({movil,libre:true})
for(const c of calles.filter(c=>solo.includes(c.id))){
 const {tramos,dentro}=vias(c),l=tramos.filter(([a,b])=>dentro((a[0]+b[0])/2,(a[1]+b[1])/2)).sort((p,q)=>Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1])-Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])).slice(0,3)
 for(const [a,b] of l){
   const r=await p.evaluate(async([x,z,a])=>{
     const {s,view}=ensayo,{renderer}=__ctx,P=acabadoPiloto,R=P.recorte,fija=()=>{s.time=708;s.car[0]=x;s.car[1]=z;s.angle=s.parkAngle=a;s.speed=0;s.foot=null}
     for(let i=0;i<40;i++){fija();await new Promise(requestAnimationFrame)}
     for(let i=0;i<200&&P.pendientes;i++){fija();await new Promise(requestAnimationFrame)}
     const mide=v=>{R.poner(v);R.repartir(false);for(let i=0;i<4;i++){fija();view.draw(0,0,0,0)}const T=[];for(let i=0;i<24;i++){const t=performance.now();view.draw(0,0,0,0);T.push(performance.now()-t)}T.sort((a,b)=>a-b);return [renderer.info.render.calls,Math.round(renderer.info.render.triangles/1000),T[8]]}
     const sin=[],con=[];for(let i=0;i<4;i++){sin.push(mide(false));con.push(mide(true))}
     R.repartir(true)
     const mejor=l=>[l[0][0],l[0][1],+Math.min(...l.map(x=>x[2])).toFixed(1)];return [mejor(sin),mejor(con)]
   },[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(b[0]-a[0],a[1]-b[1])])
   console.log(`${movil?'móvil':'pc'} ${c.id.padEnd(14)} llamadas ${r[0][0]} → ${r[1][0]} · miles de triángulos ${r[0][1]} → ${r[1][1]} · página ${r[0][2]} → ${r[1][2]} ms`)
 }
}
if(avisos().length)console.log(avisos().join('\n').slice(0,300))
await cerrar()
