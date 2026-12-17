import {rocLot} from './rocCourts.js'
import {rocFronts} from './rocGardens.js'
import {dist} from './geo.js'
import {gardenKey} from './outdoorFloors.js'
import inventory from '../data/medianeras.json' with {type:'json'}

// Each divider is encoded once, using the coordinates of the original
// lot rather than a second rounded copy on the adjoining property.
export function dividers(map,plan=inventory){
 const runs=[]
 if(!map.yards||!map.pools||plan.signature!==gardenKey(map))return {runs,obstacles:[],frames:[]}
 const {frames,obstacles}=rocFronts(map)
 for(const [yard,i,j,start,end,kind,pieces]of plan.rows){
   const ring=map.yards[yard][1],a=ring[i],b=ring[j],w=dist(a,b)
   const dx=(b[0]-a[0])/w,dz=(b[1]-a[1])/w
   const x=a[0]+dx*start/10,z=a[1]+dz*start/10,length=(end-start)/10
   const point=(u,v=0)=>[x+dx*u-dz*v,z+dz*u+dx*v]
   const depth=kind==='hedge'?.214:.102
   const p=[point(0,-depth),point(length,-depth),point(length,depth),point(0,depth)]
   const seed=(yard*431+i*341+start)>>>0
   runs.push({yard,i,j,kind,length,point,p,pieces:pieces??Math.ceil(length/15.6),yaw:-Math.atan2(dz,dx),seed})
   obstacles.push({p,divider:yard})
 }
 const lot=frames.length===5?rocLot(map,obstacles):null
 return {runs,obstacles,frames,lot}
}
const cache=new WeakMap()
export function partyWalls(map){
 if(!cache.has(map))cache.set(map,dividers(map))
 return cache.get(map)
}
