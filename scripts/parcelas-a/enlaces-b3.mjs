// node scripts/parcelas-a/enlaces-b3.mjs > /tmp/umbrales-b3.csv
// node scripts/parcelas-a/enlaces-b3.mjs --viario > /tmp/viario-b3.csv
// Read only. No proposed shift is applied to a street or a threshold.
import data from '../../data/benicassim.json' with {type:'json'}
import {survey} from '../../src/survey.js'
import {lotPlan} from '../../src/parcelasA/parcelas.js'
import {limitesB3} from '../../src/parcelasB3/cierres.js'
import {dist,segment} from '../../src/geo.js'

const map={...data,street:survey(data)}
const {obstacles,viario}=map.street
const ids=new Set(limitesB3.map(r=>r.id))
const rows=lotPlan(map).rows.filter(r=>ids.has(r.id))
const gates=viario.b3.gates.slice().sort((a,b)=>a.plot-b.plot)
const round=n=>+n.toFixed(3)
const print=(...cols)=>console.log(cols.join(','))
const parked=obstacles.filter(o=>o.parked&&o.p).map(({p})=>({
 p,centre:[0,1].map(k=>p.reduce((v,q)=>v+q[k],0)/p.length)
}))

// Distance along the frontage and depth into the property. Orientations
// are measured at the boundary, before any recess or sloped threshold.
function reference(r,u){
 const origin=r.point(u),[x,z]=origin
 const [a,b]=r.point(u+1),dx=a-x,dz=b-z
 const local=([i,j])=>[(i-x)*dx+(j-z)*dz,(i-x)*dz-(j-z)*dx]
 // Nearest road facing the gateway, for locating it on the map only.
 // An interior garden or a side entrance may have no street on its axis.
 let road
 for(const t of map.roads){
   if(!t.name||t.walk)continue
   for(let j=1;j<t.p.length;j++){
     const hit=segment(x,z,t.p[j-1],t.p[j])
     if(hit.d>20||road&&hit.d>=road.d)continue
     const [l,h]=local([hit.x,hit.z])
     if(h>=-1||h< -16||Math.abs(l)>=1-.7*h)continue
     road={id:t.id,d:hit.d,h}
   }
 }
 return {origin,local,road}
}

// Screen for a parked car blocking a perpendicular approach between
// the road axis and the gate. Report the obstructed interval, not a
// pass/fail for a curved manoeuvre. Widths are for straight travel only.
function parking({origin,local,road},width){
 const out=[]
 for(const {centre,p}of parked){
   if(dist(centre,origin)>17)continue
   const points=p.map(local),z=points.map(v=>v[1])
   if(Math.max(...z)<Math.max(-9,(road?.h??-5)-.28)||Math.min(...z)>-.1)continue
   const x=points.map(v=>v[0]),w=width/2
   const l=Math.max(-w,Math.min(...x)),r=Math.min(w,Math.max(...x))
   if(r-l>.025)out.push([...centre,r-l,Math.max(w+l,w-r)].map(round))
 }
 return out
}

if(process.argv.includes('--viario')){
 print('via','BU','X_puerta','Z_puerta','luz','rebaje','X_bordillo','Z_bordillo')
 for(const g of gates)print(g.id,g.plot,...g.door.map(round),round(g.width),+g.drop,...g.p.map(round))
}else{
 print('tramo','CP','vista','X_boca','Z_boca','luz','retranqueo','X_hoja','Z_hoja','rampa','via_proxima',
   'BU_asociada_al_tramo','X_aparcado','Z_aparcado','solape','paso_recto')
 for(const r of rows.slice().sort((a,b)=>a.plot-b.plot||(a.id<b.id?-1:1))){
   for(const e of r.entries||[]){
     const ref=reference(r,e.u)
     const leaf=e.leaf?r.point(e.u,e.recess||0).map(round):['','']
     const hits=parking(ref,e.w)
     if(!hits.length)hits.push(['','','',''])
     for(const hit of hits)print(r.id,r.plot,r.source,...ref.origin.map(round),e.w,e.recess||0,
       ...leaf,+!!e.basement,ref.road?.id,r.yard,...hit)
   }
 }
}
