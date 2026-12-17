// Store detailed instances from the front and their low-cost twins from
// the back. A crossing swaps only two records instead of rebuilding a cell.
// The two visible prefixes always cover the original list exactly once.
export function pairInstances(records,near,far){
 const size=records.length
 let count=0
 const swap=(attribute,i,j)=>{
   const a=attribute.array,n=attribute.itemSize
   for(let k=0;k<n;k++){
     const x=i*n+k,y=j*n+k,tmp=a[x]
     a[x]=a[y];a[y]=tmp
   }
   attribute.needsUpdate=true
 }
 function move(i,j){
   if(i===j)return
   const tmp=records[i];records[i]=records[j];records[j]=tmp
   for(const attribute of [near[0].instanceMatrix,near[0].instanceColor])swap(attribute,i,j)
   if(far)for(const attribute of [far.instanceMatrix,far.instanceColor])swap(attribute,size-1-i,size-1-j)
 }
 return (x,z,range)=>{
   for(let i=count-1;i>=0;i--){
     const item=records[i]
     if((x-item.x)**2+(z-item.z)**2>(item.detail*range+7)**2)move(i,--count)
   }
   for(let i=count;i<size;i++){
     const item=records[i]
     if((x-item.x)**2+(z-item.z)**2<(item.detail*range)**2)move(i,count++)
   }
   for(const m of near)m.count=count
   if(far)far.count=size-count
 }
}
