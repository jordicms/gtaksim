// node scripts/parcelas-b4/encuentros.mjs [--locales | --viario | --rampas | --portales]
// X, Z and heights in metres. Only inspect the survey, never edit the street.
import assert from 'node:assert/strict'
import data from '../../data/benicassim.json' with {type:'json'}
import shops from '../../data/locales.json' with {type:'json'}
import {survey} from '../../src/survey.js'
import {dist,segment} from '../../src/geo.js'
import {lotPlan} from '../../src/parcelasA/parcelas.js'
import {garagePlan,driveway} from '../../src/parcelasA/desnivel.js'
import {edge,outer,opening,rise} from '../../src/viario/curbs.js'

const street=survey(data),{height,viario,obstacles}=street
const inside=([x,z])=>x>=-900&&x< -180&&z>=0&&z<360
const sector=([x,z])=>inside([x,z])?'B4.'+(6+Math.floor(x/180)+4*Math.floor(z/180)):'junta'
const xyz=p=>[...p,height(...p)]
const print=(...cols)=>console.log(cols.map(v=>{
 if(typeof v!=='number'){assert.ok(!String(v).includes(','));return v}
 assert.ok(Number.isFinite(v))
 return +v.toFixed(3)
}).join(','))
const parked=obstacles.filter(o=>o.parked&&o.p).map(({p})=>({
 p,centre:[0,1].map(k=>p.reduce((v,q)=>v+q[k],0)/p.length)
}))
const rowIds=new Set()
const entries=[]
for(const row of lotPlan(data).rows){
 for(const e of row.entries||[]){
   const left=row.point(e.u-e.w/2),right=row.point(e.u+e.w/2),p=row.point(e.u)
   if(![left,right,p].some(inside)&&!row.b4)continue
   const id=row.id+'@'+e.u
   assert.ok(!rowIds.has(id),id)
   rowIds.add(id)
   assert.ok(Math.abs(dist(left,right)-e.w)<1e-4,id)
   const cell=[p,left,right].map(sector).find(v=>v!=='junta')||'junta'
   entries.push({row,e,left,right,p,cell})
 }
}
entries.sort((a,b)=>a.cell.localeCompare(b.cell)||a.p[0]-b.p[0]||a.p[1]-b.p[1])

// Pair the threshold with the nearest motor road in front of it. Keep
// interior doors unassigned when no such axis crosses the search cone.
const none=['','','']
function facing(p,row,e){
 const [x,z]=p,[a,b]=row.point(e.u+1),dx=a-x,dz=b-z
 const local=([i,j])=>[(i-x)*dx+(j-z)*dz,(i-x)*dz-(j-z)*dx]
 let road
 for(const t of data.roads){
   if(t.walk)continue
   for(let j=1;j<t.p.length;j++){
     const hit=segment(x,z,t.p[j-1],t.p[j])
     if(hit.d>20||road&&hit.d>=road.d)continue
     const [l,h]=local([hit.x,hit.z])
     if(h>=-1||h< -18||Math.abs(l)>=1-.7*h)continue
     road={id:t.id,d:hit.d,h}
   }
 }
 const run=viario.b4.runs.get(road?.id)
 if(!run)return {local,road,profile:[road?.id,'',...none,...none,'','']}
 const {s,offset}=run.project(...p),k=Math.sign(offset)
 const kerb=run.at(s,k*edge(run,s,k)),back=run.at(s,k*outer(run,s,k))
 return {local,road,profile:[run.id,k,...xyz(kerb),...xyz(back),rise(run,s,k),+opening(run,s,k)]}
}

// Intersections are projections along the normal, not simulated turns.
function parking({local,road},p,width){
 const out=[],spans=[]
 for(const {centre,p:corners}of parked){
   if(dist(centre,p)>19)continue
   const points=corners.map(local),z=points.map(v=>v[1])
   if(Math.max(...z)<Math.max(-10,(road?.h??-5)-.28)||Math.min(...z)>-.1)continue
   const x=points.map(v=>v[0]),w=width/2
   const l=Math.max(-w,Math.min(...x)),r=Math.min(w,Math.max(...x))
   if(r-l>.025){
     out.push([...centre,r-l,Math.max(w+l,w-r)])
     spans.push([l,r])
   }
 }
 // A gate may lie between two vehicles. The maximum continuous
 // passage is the complement of the union, clipped to the opening.
 let cursor=-width/2,gap=0
 for(const [a,b] of spans.sort((a,b)=>a[0]-b[0])){
   gap=Math.max(gap,a-cursor)
   cursor=Math.max(cursor,b)
 }
 const joint=Math.max(gap,width/2-cursor)
 return out.length?out.map(v=>[...v,joint]):[['','','','',width]]
}
if(process.argv.includes('--portales')){
 const {portals}=await import('./portales.mjs')
 print('casilla','BU','cara','uso','vista','X_boca','Z_boca','Y_boca','luz','Y_hoja',
   'X_izq','Z_izq','Y_izq','X_der','Z_der','Y_der','via_proxima','lado','X_borde','Z_borde','Y_borde',
   'X_trasdos','Z_trasdos','Y_trasdos','resalto','bocacalle','X_aparcado','Z_aparcado','solape','paso_recto','paso_conjunto',
   'retranqueo','X_hoja','Z_hoja')
 for(const e of portals({...data,street})){
   const {id,index,kind,source,u,w,point,step}=e,p=point(u),ref=facing(p,e,e)
   for(const hit of parking(ref,p,w))print(sector(p),id,index,kind,source,...xyz(p),w,step,
     ...xyz(point(u-w/2)),...xyz(point(u+w/2)),...ref.profile,...hit,e.depth,...point(u,e.depth))
 }
}else if(process.argv.includes('--locales')){
 print('local','fachada','llegada','BU','arista','ancho_frente_comercial','X_frente','Z_frente','Y_frente','X_llegada','Z_llegada','Y_llegada')
 for(const {id,p,walk,wall}of shops)if(inside(p)||inside(walk)){
   const [bu,j,,l,r]=wall
   print(id,sector(p),sector(walk),bu,j,r-l,...xyz(p),...xyz(walk))
 }
}else if(process.argv.includes('--viario')){
 print('via','BU','X_puerta','Z_puerta','Y_puerta','luz','rebaje','X_bordillo','Z_bordillo','Y_bordillo')
 for(const g of viario.b4.gates)print(g.id,g.plot,...xyz(g.door),g.width,+g.drop,...xyz(g.p))
}else if(process.argv.includes('--rampas')){
 print('casilla','tramo','CP','vista','luz','inicio','X_inicio','Z_inicio','Y_inicio','fondo','X_fondo','Z_fondo','Y_fondo','desnivel')
 for(const {row,e,cell}of entries)if(e.basement){
   const ramp=garagePlan(row,e),panels=[]
   driveway(row,e,{grade:(u,d)=>height(...row.point(u,d)),at:(u,y,d)=>[...row.point(u,d),y],
     block(){},plane(){},face(c,pattern,...p){if(pattern==='ceramica')panels.push(p)}})
   const mid=([,,a,b])=>a.map((v,k)=>(v+b[k])/2)
   assert.ok(panels.length>=2,row.id)
   const start=mid(panels[0]),end=mid(panels.at(-1))
   assert.ok(ramp.start>0&&ramp.depth>ramp.start&&end[2]<start[2],row.id)
   print(cell,row.id,row.plot,row.source,e.w,ramp.start,...start,ramp.depth,...end,start[2]-end[2])
 }
}else{
 print('casilla','tramo','CP','vista','X_boca','Z_boca','Y_boca','luz','retranqueo','X_hoja','Z_hoja','Y_suelo_hoja',
   'rampa','X_izq','Z_izq','Y_izq','X_der','Z_der','Y_der','via_proxima','lado','X_borde','Z_borde','Y_borde',
   'X_trasdos','Z_trasdos','Y_trasdos','resalto','bocacalle','X_aparcado','Z_aparcado','solape','paso_recto','paso_conjunto')
 for(const {cell,p,row:r,e,left,right}of entries){
   const ref=facing(p,r,e)
   const leaf=e.leaf?xyz(r.point(e.u,e.recess||0)):none
   for(const hit of parking(ref,p,e.w))print(cell,r.id,r.plot,r.source,...xyz(p),e.w,e.recess||0,...leaf,+!!e.basement,
     ...xyz(left),...xyz(right),...ref.profile,...hit)
 }
}
