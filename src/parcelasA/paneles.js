import {BufferAttribute} from 'three'

// Only the three private fence batches pass through here. Surface writes
// quads as ABC ACD, with the two flat normals computed independently.
// Reuse A and C only when *every* attribute agrees. Keep the two faces
// independent on a slope, at a UV seam or on a twisted panel.
export function indexPanels(g){
 const attributes=Object.entries(g.attributes),count=g.attributes.position.count
 if(g.index||!count||count%6)return
 const pairs=new Uint8Array(count/6)
 pairs.fill(1)
 let vertices=count
 for(const [,attr] of attributes){
   const {array,itemSize:w}=attr
   // Numeric equality also shares normals containing +0 and −0.
   for(let j=0,k=0;j<pairs.length;j++,k+=6*w){
     if(!pairs[j])continue
     for(let i=k;i<k+w;i++){
       if(array[i]!==array[i+3*w]||array[i+2*w]!==array[i+4*w]){
         pairs[j]=0
         break
       }
     }
   }
 }
 for(const pair of pairs)vertices-=pair*2
 const Index=vertices<=65535?Uint16Array:Uint32Array
 const stride=attributes.reduce((n,[,a])=>n+4*a.itemSize,0)
 if((count-vertices)*stride<=count*Index.BYTES_PER_ELEMENT)return
 const index=new Index(count)
 for(let j=0,k=0,v=0;j<pairs.length;j++,k+=6){
   index[k]=v
   index[k+1]=v+1
   index[k+2]=v+2
   index[k+3]=pairs[j]?v:v+3
   index[k+4]=pairs[j]?v+2:v+4
   index[k+5]=pairs[j]?v+3:v+5
   v+=pairs[j]?4:6
 }
 for(const [name,{array,itemSize:w}] of attributes){
   // A subarray would retain the full backing store on the phone.
   const compact=new Float32Array(vertices*w)
   for(let j=0,k=0;j<count;j++){
     if(index[j]<k)continue
     for(let i=0;i<w;i++)compact[k*w+i]=array[j*w+i]
     k++
   }
   g.setAttribute(name,new BufferAttribute(compact,w))
 }
 g.setIndex(new BufferAttribute(index,1))
}
