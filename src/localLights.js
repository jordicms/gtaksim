import {DynamicDrawUsage,Matrix4} from 'three'

// Keep the existing batch and its exact poses. Compact only the visible
// prefix when crossing a 24 m margin, including after a camera cut.
export function localBulbs(mesh,lights){
 const source=mesh.instanceMatrix.array.slice(),cells=new Map()
 const size=180,key=(i,j)=>65536*i+j
 for(let i=0;i<lights.length;i++){
   const [x,,z]=lights[i],id=key(Math.floor(x/size),Math.floor(z/size))
   if(!cells.has(id))cells.set(id,[])
   cells.get(id).push(i)
 }
 const pose=new Matrix4()
 mesh.instanceMatrix.setUsage(DynamicDrawUsage)
 mesh.frustumCulled=false
 let u=Infinity,v=Infinity,r=0
 return (x,z,range)=>{
   if(r===range&&(x-u)**2+(z-v)**2<24**2)return
   u=x;v=z;r=range
   // Include the other side of a fast turn and small camera offsets.
   const radius=range+75
   let count=0
   for(let i=Math.floor((u-radius)/size);i<=Math.floor((u+radius)/size);i++)
     for(let j=Math.floor((v-radius)/size);j<=Math.floor((v+radius)/size);j++){
       const group=cells.get(key(i,j))
       if(!group)continue
       for(const index of group){
         const p=lights[index]
         if((p[0]-x)**2+(p[2]-z)**2<=radius**2)mesh.setMatrixAt(count++,pose.fromArray(source,index*16))
       }
     }
   mesh.count=count
   mesh.visible=count>0
   mesh.instanceMatrix.clearUpdateRanges()
   if(count){
     mesh.instanceMatrix.addUpdateRange(0,count*16)
     mesh.instanceMatrix.needsUpdate=true
   }
 }
}
