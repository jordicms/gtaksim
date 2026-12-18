// Desde la raíz: node scripts/viario-b1/ocupados.mjs
// Puntos de muestreo de acera ocupados, agrupados por obstáculo, con el
// número de posiciones libres del resto del ancho (paso real ≈ valor + 0,64 m).
import {readFileSync} from 'node:fs'
const cwd=process.cwd()
const {survey}=await import(cwd+'/src/survey.js')
const {linkAirport}=await import(cwd+'/src/airfield.js')
const {simulation}=await import(cwd+'/src/sim.js')
const {edge,outer,opening}=await import(cwd+'/src/viario/curbs.js')
const {segment,dist}=await import(cwd+'/src/geo.js')
const map=JSON.parse(readFileSync('data/benicassim.json'))
linkAirport(map)
const {viario,parked,obstacles}=map.street=survey(map)
const s=simulation(map),b1=viario.b1
const near=(p,poly)=>{let d=9e9;for(let i=0;i<poly.length;i++)d=Math.min(d,segment(...p,poly[i],poly[(i+1)%poly.length]).d);return d}
const inside=(p,q)=>{let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++)if((q[i][1]>p[1])!==(q[j][1]>p[1])&&p[0]<(q[j][0]-q[i][0])*(p[1]-q[i][1])/(q[j][1]-q[i][1])+q[i][0])c=!c;return c}
const groups=new Map()
const name=id=>map.roads.find(r=>r.id===id).name.replace(/^(Carrer|Avinguda)( de la| del| de)? /,'')
for(const r of b1.runs.values())for(const k of [-1,1]){
 if(!(k<0?r.left:r.right))continue
 for(let t=1;t<r.length-1;t+=.5){
   const d=edge(r,t,k),out=outer(r,t,k)
   if(opening(r,t,k)||out-d<1.2)continue
   const p=r.at(t,k*(d+Math.min(1,(out-d)/2)))
   if(s.walkable(p))continue
   // ¿queda paso por el resto del ancho?
   let libre=0
   for(let u=d+.35;u<=out-.35;u+=.25)if(s.walkable(r.at(t,k*u)))libre+=.25
   let what='desconocido',ref=''
   const car=parked.find(c=>dist(c.p,p)<2.6)
   const ob=obstacles.find(o=>o.p&&Array.isArray(o.p[0])&&(inside(p,o.p)||near(p,o.p)<.45))
   const bd=map.buildings.find(o=>Math.abs(o.p[0][0]-p[0])<40&&Math.abs(o.p[0][1]-p[1])<40&&(inside(p,o.p)||near(p,o.p)<.45))
   if(ob){what='obstáculo '+(ob.kind||ob.type||ob.tag||Object.keys(ob).filter(x=>x!=='p').join('/'));ref=ob.p[0].map(n=>n.toFixed(0)).join(',')}
   else if(bd){what='edificio';ref=bd.p[0].map(n=>n.toFixed(0)).join(',')}
   else if(car){what='coche aparcado '+(car.lote||(car.viario?'A':'town'));ref=car.p.map(n=>n.toFixed(0)).join(',')}
   const key=name(r.id)+' '+(k<0?'izq':'der')+' · '+what+' @'+ref
   const g=groups.get(key)||{n:0,min:9,pts:[]}
   g.n++;g.min=Math.min(g.min,libre);g.pts.push(p.map(n=>n.toFixed(1)).join(','))
   groups.set(key,g)
 }
}
let total=0
for(const [k,g] of [...groups].sort())console.log(String(g.n).padStart(3),'paso libre mín',g.min.toFixed(2),'m |',k,'|',g.pts[0],'…',g.pts.at(-1)),total+=g.n
console.log(total,'puntos;',Object.keys(obstacles[0]),obstacles.length)
