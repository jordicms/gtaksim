// Labels on the static scene have a unique material. A texture can serve
// multiple copies of a sign. Only evict entries with zero visible users.
export function signCache(limit=8*1024**2){
 const signs=[],maps=new Map()
 let bytes=0,lastX=Infinity,lastZ=Infinity,lastRange=0
 function add(mesh,key,paint){
   signs.push({mesh,key,paint})
   mesh.visible=false
   lastX=Infinity
 }
 function update(x,z,range){
   if(lastRange===range&&(x-lastX)**2+(z-lastZ)**2<16)return
   lastX=x;lastZ=z;lastRange=range
   for(const entry of maps.values())entry.used=false
   for(const {mesh,key,paint} of signs){
     const p=mesh.position
     mesh.visible=(p.x-x)**2+(p.z-z)**2<(range+(mesh.visible?28:10))**2
     if(!mesh.visible){mesh.material.map=null;continue}
     let entry=maps.get(key)
     if(!entry){
       const map=paint(),cost=Math.ceil(map.image.width*map.image.height*4*(1+4/3))
       entry={map,cost};bytes+=cost
     }
     entry.used=true
     maps.delete(key);maps.set(key,entry)
     mesh.material.map=entry.map
   }
   for(const [key,entry] of maps){
     if(bytes<=limit)break
     if(entry.used)continue
     maps.delete(key);bytes-=entry.cost
     release(entry.map)
   }
 }
 function release(map){
   map.dispose()
   map.image.width=map.image.height=1
 }
 function dispose(){
   for(const {mesh} of signs)mesh.material.map=null
   for(const {map} of maps.values())release(map)
   maps.clear();signs.length=bytes=0
 }
 return {add,update,dispose,stats:()=>({labels:signs.length,maps:maps.size,bytes,limit})}
}
