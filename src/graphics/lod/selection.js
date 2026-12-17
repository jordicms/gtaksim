import {MathUtils,Vector3} from 'three'
import {SIZE} from '../../stream.js'

// The camera's vertical focal length in drawing-buffer pixels. A small bin
// loses detail earlier in a low-resolution display than a large palm.
export function focalLength(camera,height){
 return height*Math.abs(camera.projectionMatrix.elements[5])*.5
}
export function reach(lod,diameter,focal,scale=1){
 return scale*Math.min(lod.distance,diameter*focal/Math.max(1,lod.minPixels))
}
export function detailMix(distance,limit){
 return limit>0?1-MathUtils.smoothstep(distance,.78*limit,limit):0
}

export function ahead(point,heading,speed,flight=false,out=new Vector3()){
 const lead=MathUtils.clamp(speed*(flight?2.8:1.55),-45,flight?180:76)
 return out.copy(point).addScaledVector(heading,lead)
}

// Index bounds instead of just centres. A Brisa batch can straddle several
// 180 m sectors. Query the union of the current view and a predicted view.
export function sectorIndex(){
 const cells=new Map(),members=new Map()
 function walk(x,z,r,visit){
   for(let i=Math.floor((x-r)/SIZE);i<=Math.floor((x+r)/SIZE);i++)
     for(let j=Math.floor((z-r)/SIZE);j<=Math.floor((z+r)/SIZE);j++)visit(i+','+j)
 }
 function remove(item){
   for(const key of members.get(item)??[]){
     const cell=cells.get(key)
     cell.delete(item)
     if(!cell.size)cells.delete(key)
   }
   members.delete(item)
 }
 function insert(item,{center,radius}){
   remove(item)
   const keys=[]
   walk(center.x,center.z,radius,key=>{
     if(!cells.has(key))cells.set(key,new Set())
     cells.get(key).add(item);keys.push(key)
   })
   members.set(item,keys)
 }
 function query(point,radius,result=new Set()){
   walk(point.x,point.z,radius,k=>{
     const items=cells.get(k)
     if(items)for(const item of items)result.add(item)
   })
   return result
 }
 return {insert,remove,query,get size(){return members.size}}
}
