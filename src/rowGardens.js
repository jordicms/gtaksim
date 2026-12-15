import plans from '../data/familias.json' with {type:'json'}
import {buildingIndex,dist} from './geo.js'
import {facadeBuilding} from './shopStands.js'
import {edgeMark} from './rowHomes.js'

const midpoint=(a,b)=>a.map((v,i)=>(v+b[i])/2)
// Same endpoints for the visual wall, the collision and the edge of the
// garden. Meet the next panel even where the porch steps back a metre.
export function rowGardens(map,obstacles=[]){
 const plots=[],reserved=[]
 for(const [bi,edge,stamp,,run,site,setback] of plans.rows){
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
