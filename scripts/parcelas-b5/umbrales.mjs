// node scripts/parcelas-b5/umbrales.mjs [-1,-2|-1,1] [--resumen]
// Thresholds drawn by src/parcelasB5, with their pavement level, the
// parked vehicles in front and a walk from the street to each door and shop.
// It only reads the survey. Metres, X and Z in the game's frame.
import data from '../../data/benicassim.json' with {type:'json'}
import shops from '../../data/locales.json' with {type:'json'}
import {survey} from '../../src/survey.js'
import {simulation} from '../../src/sim.js'
import {dist,segment} from '../../src/geo.js'
import {cityBlocks} from '../../src/cityBlocks.js'
import {recipe} from '../../src/blocks.js'
import {axes} from '../../src/parcelasA/relieve.js'
import {lotPlan} from '../../src/parcelasA/parcelas.js'
import {alzadosB5} from '../../src/parcelasB5/alzados.js'
import {limitesB5} from '../../src/parcelasB5/cierres.js'

const [cell='-1,-2']=process.argv.slice(2).filter(a=>!a.startsWith('--'))
const street=survey(data),map={...data,street},s=simulation(map),{height}=street
const x0=-180,z0=cell==='-1,1'?180:-360
// A plot belongs to one square only: allow its fronts past the seam.
const inside=([x,z],m=0)=>x>=x0-m&&x<x0+180+m&&z>=z0-m&&z<z0+180+m
const out=[]
const {buildings,fronts}=cityBlocks(map),blocks=new Map()
for(const [id,i,,source]of alzadosB5){
 if(!blocks.has(id))blocks.set(id,recipe([buildings[id]],0,0,height,()=>40,fronts).group[0])
 const b=blocks.get(id),f=b.elevations?.[i]
 if(b.overhang||!f?.ground||f.continuation)continue
 const a=axes(b,i),flat=(u,d=0)=>{const [x,,z]=a.point(u,0,d);return [x,z]}
 for(const [j,[t,clear,name,sill,head]]of f.ground.entries()){
   if(sill>.1||name==='lamas')continue
   const u=a.at(t),w=f.continuous?clear:Math.min(clear,a.length-2*Math.abs(u)-.018)
   const kind=name==='portal'?'portal':w>1.96?'cochera':'puerta'
   out.push({row:id,face:i,source,kind,w,head:head-sill,flat:(v,d)=>flat(u+v,d),
     step:(f.floors?.[j]??a.bottom)+sill,depth:f.recesses?.find(r=>r[0]===j)?.[1]??0})
 }
}
const own=new Set(limitesB5.map(r=>r.id))
for(const r of lotPlan(data).rows)if(own.has(r.id))for(const e of r.entries??[])
 out.push({row:r.id,face:'',source:r.source,kind:e.w>1.96?'portón':'portillo',w:e.w,head:'',
   flat:(v,d=0)=>r.point(e.u+v,-d),step:height(...r.point(e.u)),depth:e.recess??0})

// Flood a 0.3 m grid with the walker's own radius up to the public road.
function walk(p,goal,reach=26){
 const key=(i,j)=>i+'/'+j,seen=new Set([key(0,0)]),queue=[[0,0,0]]
 for(let k=0;k<queue.length;k++){
   const [i,j,n]=queue[k],q=[p[0]+i*.3,p[1]+j*.3]
   if(goal(q))return n*.3
   for(const [a,b]of [[1,0],[-1,0],[0,1],[0,-1]]){
     const id=key(i+a,j+b),to=[q[0]+a*.3,q[1]+b*.3]
     if(seen.has(id)||dist(to,p)>reach||!s.safe(to,.334))continue
     seen.add(id);queue.push([i+a,j+b,n+1])
   }
 }
}
const roads=data.roads.filter(r=>r.p?.length>1&&!r.walk)
const legs=roads.flatMap(r=>r.p.slice(1).map((b,i)=>[r.p[i],b])).filter(([a,b])=>segment(x0+90,z0+90,a,b).d<190)
const onRoad=q=>legs.some(([a,b])=>segment(...q,a,b).d<.9)
// Gates on the promenade have no carriageway nearby: a public footway counts.
const paths=data.roads.filter(r=>r.p?.length>1&&r.walk)
 .flatMap(r=>r.p.slice(1).map((b,i)=>[r.p[i],b])).filter(([a,b])=>segment(x0+90,z0+90,a,b).d<190)
const onPath=q=>paths.some(([a,b])=>segment(...q,a,b).d<.9)
const footway=(e,p)=>{if(e.face!=='')return;const d=walk(p,onPath);return d===undefined?d:'peatonal '+fix(d)}
// The first free spot in front of the leaf, without crossing any wall.
function front(e){
 for(let d=.42;d<1.7;d+=.08)for(const v of [0,.18,-.18])if(s.safe(e.flat(v,d),.334))return e.flat(v,d)
}
const parked=street.obstacles.filter(o=>o.parked&&o.p&&inside(o.p[0],30))
// Straight projection over the parked rectangles, as in encuentros.mjs.
// Vehicles beyond the road axis belong to the opposite kerb.
function gap(e,axis){
 const o=e.flat(0),[nx,nz]=[0,1].map(k=>e.flat(0,1)[k]-o[k]),spans=[],cars=[]
 for(const {p}of parked){
   const q=p.map(([x,z])=>[(x-o[0])*-nz+(z-o[1])*nx,(x-o[0])*nx+(z-o[1])*nz])
   const v=q.map(a=>a[1]),u=q.map(a=>a[0])
   if(Math.min(...v)<.1||Math.min(...v)>axis)continue
   const l=Math.max(-e.w/2,Math.min(...u)),r=Math.min(e.w/2,Math.max(...u))
   if(r-l>.025){spans.push([l,r]);cars.push([0,1].map(k=>p.reduce((n,a)=>n+a[k],0)/p.length))}
 }
 let at=-e.w/2,free=0
 for(const [l,r]of spans.sort((a,b)=>a[0]-b[0])){free=Math.max(free,l-at);at=Math.max(at,r)}
 return [Math.max(free,e.w/2-at),cars]
}
const near=p=>{
 let best
 for(const r of roads)for(let i=1;i<r.p.length;i++){const h=segment(...p,r.p[i-1],r.p[i]);if(!best||h.d<best.d)best={d:h.d,id:r.id,name:r.name}}
 return best
}
const fix=v=>typeof v==='number'?+v.toFixed(3):v??''
// --cierres leaves out the doors of the houses, which take most of the time.
const rows=out.filter(e=>inside(e.flat(0),14)&&(e.face===''||!process.argv.includes('--cierres'))).map(e=>{
 const c=e.flat(0),l=e.flat(-e.w/2),r=e.flat(e.w/2),p=front(e),way=near(c),[free,cars]=gap(e,Math.min(7.2,way.d))
 return {e,c,free,cars,line:[inside(c)?cell.replace(',','/'):'junta',e.row,e.face,e.kind,e.source,...c,height(...c),e.w,e.head,e.step,e.depth,
   ...l,height(...l),...r,height(...r),way.id,cars.length,free,p?walk(p,onRoad)??footway(e,p)??'cerrado':'cerrado']}
}).sort((a,b)=>a.c[0]-b.c[0]||a.c[1]-b.c[1])
const local=shops.filter(t=>inside(t.p)).map(t=>{
 const n=[t.walk[0]-t.p[0],t.walk[1]-t.p[1]],m=Math.hypot(...n)
 let p
 for(let d=.45;d<m&&!p;d+=.1){const q=[t.p[0]+n[0]*d/m,t.p[1]+n[1]*d/m];if(s.safe(q,.334))p=q}
 const go=p&&walk(p,q=>dist(q,t.walk)<.45)
 return {id:t.id,go,road:walk(t.walk,onRoad)}
})
if(process.argv.includes('--resumen')){
 for(const r of rows)if(r.line.at(-1)==='cerrado'||r.free<Math.min(r.e.w,2.2)-.01)console.log(r.line.map(fix).join(' '),r.cars.map(c=>c.map(fix).join('/')).join(' '))
 console.log(rows.length,'umbrales ·',rows.filter(r=>r.line.at(-1)!=='cerrado').length,'alcanzados a pie')
 for(const t of local)console.log(t.id,t.go===undefined?'SIN PASO':fix(t.go)+' m hasta la puerta',t.road===undefined?'SIN CALLE':'')
}else{
 console.log('casilla,BU_o_tramo,cara,uso,vista,X_boca,Z_boca,Y_acera,luz,alto,Y_hoja,retranqueo,X_izq,Z_izq,Y_izq,X_der,Z_der,Y_der,via_proxima,aparcados,paso_conjunto,m_a_pie_hasta_calzada')
 for(const r of rows)console.log(r.line.map(fix).join(','))
}
