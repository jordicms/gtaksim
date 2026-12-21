import plans from '../data/familias.json' with {type:'json'}
import {buildingIndex,dist} from './geo.js'
import {facadeBuilding} from './shopStands.js'
import {approach,cornerWall,porchCatalog} from './porchRows.js'
import {courtyardLand} from './arcades.js'
import {lotPlan,measuredYard} from './parcelasA/parcelas.js'
import {edgeMark} from './rowHomes.js'

const midpoint=(a,b)=>a.map((v,i)=>(v+b[i])/2)
// Same endpoints for the visual wall, the collision and the edge of the
// garden. Meet the next panel even where the porch steps back a metre.
export function rowGardens(map,obstacles=[],families=plans){
 const plots=[],reserved=[]
 for(const [bi,edge,stamp,,run,site,setback] of families.rows){
   if(!setback||!map.buildings[bi]||edgeMark(facadeBuilding(map.buildings[bi],bi),edge)!==stamp)continue
   if(run.some(([index,i,mark])=>!map.buildings[index]||edgeMark(map.buildings[index],i)!==mark))continue
   const slots=run.map(([index,i,seed,gap,blocked=0],order)=>{
     const p=map.buildings[index].p
     let a=p[i],b=p[(i+1)%p.length]
     if(gap<0)[a,b]=[b,a]
     const length=dist(a,b),dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length
     const left=[a[0]-dz*setback,a[1]+dx*setback],right=[b[0]-dz*setback,b[1]+dx*setback]
     // Short return against a perpendicular garage on Benlliure.
     if(site==='benlliure'&&index===12548){right[0]-=.43*dx;right[1]-=.43*dz}
     const sign=site==='ochre'?(order===0?-1:1):blocked===1?1:blocked===2?-1:order%2?-1:1
     return {site,index,a,b,left,right,seed,sign,order}
   })
   for(const [i,t] of slots.entries()){
     const next=slots[i+1]
     if(next&&dist(t.right,next.left)<(site==='ochre'?4.25:2.06))t.right=next.left=midpoint(t.right,next.left)
   }
   for(const t of slots){
     const {left:a,right:b}=t,w=dist(a,b)
     const [x,z]=midpoint(a,b),dx=(b[0]-a[0])/w,dz=(b[1]-a[1])/w
     const point=(u,v)=>[x+dx*u-dz*v,z+dz*u+dx*v]
     const fence=[point(-w/2,-.188),point(w/2,-.188),point(w/2,.132),point(-w/2,.132)]
     const plot=[t.a,t.b,b,a]
     obstacles.push({p:fence})
     reserved.push({p:plot})
     plots.push({...t,x,z,dx,dz,w,point,fence,plot})
   }
 }
 return {plots,reserved:buildingIndex(reserved)}
}

// The gate, collision and painted driveway all use the same local axes.
// Coordinates in the compact table are centimetres. Their origin is the
// middle of the street-facing edge. A negative v points into the plot.
export function frontGardens(map,obstacles=[],families=plans){
 const plots=[],reserved=[],fields=[]
 const lots=lotPlan(map),homes=porchCatalog(map),ramps=[...lots.ramps],measured=[]
 const roadIds=new Set(map.roads?.map(r=>r.id))
 for(const [style,series] of families.yards||[]){
   if(series.some(([i,stamp,,id])=>!roadIds.has(id)||!map.buildings[i]||edgeMark(map.buildings[i],0)!==stamp))continue
   const shared=series[0][1]
   for(const [order,[index,seed,parcel,road,x1,z1,x2,z2,d,g,span,flags]] of series.entries()){
     const left=[x1*.01,z1*.01],right=[x2*.01,z2*.01]
     const [x,z]=midpoint(left,right),w=dist(left,right),depth=d*.01
     const dx=(right[0]-left[0])/w,dz=(right[1]-left[1])/w
     const point=(u,v=0)=>[x+dx*u-dz*v,z+dz*u+dx*v]
     const rect=(u,v,width,length)=>[point(u-width/2,v-length),point(u+width/2,v-length),point(u+width/2,v),point(u-width/2,v)]
     if(measuredYard(index,parcel)){
       // El cierre medido sustituye al jardín deducido, pero el suelo sigue
       // siendo jardín privado: conserva su reserva para tabiques y arbolado.
       reserved.push({p:rect(0,0,w,depth)})
       // Las entradas medidas sustituyen al portón deducido. El viario
       // rebaja el bordillo delante de las de coche, como en las demás.
       const row=lots.rows.find(t=>t.yard===index&&t.plot===parcel)
       // B3 conserva el catálogo de rebajes integrado. La verja y el
       // paso real se corrigen dentro de la finca. Las discrepancias
       // con la acera se anotan aparte para la revisión de viario.
       if(row?.keepKerb)plots.push({index,parcel,road,kerbOnly:row.id,gate:g*.01,width:span*.01,point})
       else for(const e of row?.entries||[])measured.push({index,parcel,road,measured:row.id,gate:e.u,width:e.w,point:u=>row.point(u)})
       continue
     }
     const fence=rect(0,.15,w,.30),plot=rect(0,0,w,depth)
     const gate=g*.01,width=span*.01
     obstacles.push({p:fence,setback:index})
     const sides=[]
     for(const [i,s] of [-1,1].entries()){
       if(!(flags&(1<<i)))continue
       const u=(w/2-.078)*s,length=depth-.11
       const wall=rect(u,0,.142,length)
       sides.push({u,s,length,wall})
       obstacles.push({p:wall,party:index})
     }
     reserved.push({p:plot})
     const match=homes.get(index),home=match?.road===road?match:null
     const green=home?home.site!=='cajal':style==='privet'||style==='iron'||depth>4.45&&seed%5!==1
     fields.push([green?'grass':'verge',plot])
     fields.push(['verge',rect(gate,0,width-.13,depth)])
     const t={yard:true,site:style,index,seed,shared,order,parcel,road,home,
       w,depth,gate,width,x,z,left,right,point,fence,plot,sides,p:[x,z,-Math.atan2(dz,dx)]}
     if(home?.site==='machado'&&home.order===0){
       const corner=cornerWall(t)
       if(roadIds.has(corner.road)){
         t.corner=corner
         obstacles.push({p:corner.fence,party:index})
         reserved.push({p:corner.plot})
       }
     }
     if(home?.site==='cajal'){
       t.ramp=approach(t,home,map.buildings)
       ramps.push(t.ramp)
       obstacles.push({p:t.ramp.plans[0],party:index,ramp:true})
     }
     plots.push(t)
   }
 }
 // Keep the original order of the street-facing references. A retained
 // kerb is neither a surveyed gate nor a second garden to draw or collide.
 const streetSide={plots,measured}
 return {plots:plots.filter(p=>!p.kerbOnly),measured,streetSide,fields,land:ramps.length?courtyardLand(ramps):null,reserved:buildingIndex(reserved)}
}
