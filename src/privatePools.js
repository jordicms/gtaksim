import {dist,collides} from './geo.js'
import {outdoorFloors,terraceOutline} from './outdoorFloors.js'
import {piscinas} from './laderas/piscinas.js'
import sheet from '../data/solados.json' with {type:'json'}

// Frames run along the rim, positive Z out of the water. Use a straight
// side, so a curved end or a step does not put a seat over the water.
export function poolFurniture({p,outer,width}){
 if(!outer)return
 const sides=p.map((a,i)=>{
   const j=(i+1)%p.length,b=p[j],w=dist(a,b)
   const x=(a[0]+b[0])*.5,z=(a[1]+b[1])*.5
   let dx=(b[0]-a[0])/w,dz=(b[1]-a[1])/w
   if((outer[i][1]-a[1])*dx<(outer[i][0]-a[0])*dz){dx=-dx;dz=-dz}
   return {x,z,dx,dz,w,yaw:-Math.atan2(dz,dx)}
 }).sort((a,b)=>b.w-a.w)
 const seed=Math.abs(Math.round(sides[0].x*10+sides[0].z*31))
 const alternate=sides[1].w>=sides[0].w*.97&&seed%2
 const long=sides[alternate?1:0]
 const ladder=sides.find(t=>t!==long&&t.w>2.42&&t.dx*long.dx+t.dz*long.dz<-.78)
 const seats=width>=1.35&&long.w>5.6?2:width>=1.35&&long.w>3.32?1:0
 const shade=seats===2&&width>1.75&&seed%4!==1
 return {long,ladder,seats,shade,seed,width}
}

function rectangle({x,z,dx,dz},u,v,w,d){
 return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>{
   const a=u+i*w/2,b=v+j*d/2
   return [x+dx*a-dz*b,z+dz*a+dx*b]
 })
}

export const places=seats=>seats===1?[0]:seats===2?[-1.42,1.42]:[]
export function fixtures(terrace){
 const {long,ladder,seats,shade,seed,width}=poolFurniture(terrace)
 const list=[{p:terrace.p,basin:true}]
 if(ladder)list.push({p:rectangle(ladder,seed%2?.28*ladder.w:-.28*ladder.w,.16,.63,.53),ladder:true})
 const centre=(width+.195)/2
 for(const u of places(seats))list.push({p:rectangle(long,u+.066,centre,2.035,.74),sunbed:true})
 if(shade)list.push({p:rectangle(long,0,centre,.47,.47),shade:true})
 return list
}

// Use one plan in the renderer and both vehicle simulations. The deck is
// traversable. Only its water, ladder, sunbeds and umbrella foot are solid.
const cache=new WeakMap()
export function privatePools(map){
 if(cache.has(map))return cache.get(map)
 const {floor,edges}=outdoorFloors(map,sheet)
 // Lo corregido con la ortofoto hereda su solado, recortado a lo que cabe.
 const {aros,cambio,nuevas}=piscinas(map)
 const vaso=(p,width,colour)=>({p,width,colour,outer:width>=.5?terraceOutline(p,width):null})
 if(floor.size){
   for(const [viejo,nuevo] of cambio){
     const q=edges.get(viejo),puesto=nuevo&&vaso(nuevo.p,Math.min(q?.width??1,nuevo.ancho),q?.colour??1)
     edges.delete(viejo);if(puesto)edges.set(nuevo.p,puesto)
     for(const plan of floor.values())if(plan.pools.includes(q))plan.pools=plan.pools.flatMap(a=>a!==q?[a]:puesto?[puesto]:[])
   }
   for(const [ancho,p] of nuevas)edges.set(p,vaso(p,ancho,1))
 }
 const obstacles=[],tiles=new Map()
 const cell=x=>Math.floor(x/28)
 for(const q of edges.values())if(q.outer){
   obstacles.push(...fixtures(q))
   const xs=q.outer.map(a=>a[0]),zs=q.outer.map(a=>a[1])
   for(let i=cell(Math.min(...xs));i<=cell(Math.max(...xs));i++)
     for(let j=cell(Math.min(...zs));j<=cell(Math.max(...zs));j++){
       const k=i*1e4+j
       if(!tiles.has(k))tiles.set(k,[])
       tiles.get(k).push(q)
     }
 }
 function level([x,z]){
   const all=tiles.get(cell(x)*1e4+cell(z))
   if(all)for(const q of all)if(q.level!=null&&collides(q.outer,x,z,0))return q.level
 }
 const result={floor,edges,obstacles,level,aros}
 cache.set(map,result)
 return result
}
