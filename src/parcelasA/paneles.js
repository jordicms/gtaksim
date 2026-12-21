import {BufferAttribute} from 'three'

// Only the three private fence batches pass through here. Keep the
// positions, atlas cuts and out-of-range values in their source format.
function channel(name,attr,pack){
 const {array,itemSize:w}=attr
 const normal=name==='normal'
 if(pack&&(normal||name==='color')&&array.every(v=>v>=(normal?-1:0)&&v<=1)){
   return {name,array,w,scale:normal?32767:65535,Channel:normal?Int16Array:Uint16Array}
 }
 return {name,array,w,scale:0,Channel:Float32Array}
}
const equal=(a,b,s)=>a===b||s!==0&&Math.round(a*s)===Math.round(b*s)

// Surface writes ABC ACD with two independently computed normals. Only
// reuse A and C if every channel will agree at the stored precision.
export function indexPanels(g,pack=false){
 const count=g.attributes.position.count
 if(g.index||!count||count%3)return
 const attributes=Object.entries(g.attributes).map(([k,a])=>channel(k,a,pack))
 const pairs=new Uint8Array(count%6?0:count/6)
 pairs.fill(1)
 let vertices=count
 for(const {array,w,scale} of attributes){
   for(let j=0,k=0;j<pairs.length;j++,k+=6*w){
     if(!pairs[j])continue
     for(let i=k;i<k+w;i++){
       if(!equal(array[i],array[i+3*w],scale)||!equal(array[i+2*w],array[i+4*w],scale)){
         pairs[j]=0
         break
       }
     }
   }
 }
 for(const pair of pairs)vertices-=pair*2
 const Index=vertices<=65535?Uint16Array:Uint32Array
 const stride=attributes.reduce((n,a)=>n+a.Channel.BYTES_PER_ELEMENT*a.w,0)
 const index=(count-vertices)*stride>count*Index.BYTES_PER_ELEMENT?new Index(count):null
 if(index){
   for(let j=0,k=0,v=0;j<pairs.length;j++,k+=6){
     index[k]=v
     index[k+1]=v+1
     index[k+2]=v+2
     index[k+3]=pairs[j]?v:v+3
     index[k+4]=pairs[j]?v+2:v+4
     index[k+5]=pairs[j]?v+3:v+5
     v+=pairs[j]?4:6
   }
   g.setIndex(new BufferAttribute(index,1))
 }else vertices=count

 // Twisted foliage and sloping walls can still save the RGB and normal
 // bytes when a 32-bit index would cost more than the vertices it saves.
 for(const {name,array,w,scale,Channel} of attributes){
   if(!index&&!scale)continue
   const compact=new Channel(vertices*w)
   for(let j=0,k=0;j<count;j++){
     if(index&&index[j]<k)continue
     for(let i=0;i<w;i++){
       const value=array[j*w+i]
       compact[k*w+i]=scale?Math.round(value*scale):value
     }
     k++
   }
   g.setAttribute(name,new BufferAttribute(compact,w,!!scale))
 }
}
