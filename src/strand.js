// A section perpendicular to the local Z axis meets the coast three
// times at two hooked breakwaters. The inland elevation grid requires
// one X per Z. Keep the two return legs separately in coastline order.
// Coordinates follow OSM ways 160942545, 161989185, 160942558 and
// 161989180, 160942488. The 1.2 m turn at 577 is preserved here too.
const hooks=[
 {root:[293,2993.3],turns:[[349,2957.2],[379.4,2971.3]],end:[359.4,3002.8]},
 {root:[577,3453.4],turns:[[594.7,3452.2],[634,3430.9],[649.4,3438.3]],end:[634.5,3521.9]}
]
const same=([x,z],[u,v])=>x===u&&z===v
export function mainland(points){
 let result=points
 for(const {root,turns,end} of hooks){
   if(!points.some(p=>same(p,end))||!points.some(p=>same(p,turns[0])))continue
   result=result.filter(p=>!turns.some(q=>same(q,p))&&!same(root,p))
   result.splice(result.findIndex(p=>same(p,end)),0,root)
 }
 return result
}
function active(shore){
 return hooks.filter(({root,end})=>shore.some((p,i)=>same(p,root)&&shore[i+1]&&same(shore[i+1],end)))
}
export function tideLine(shore){
 const arms=active(shore)
 if(!arms.length)return shore
 return shore.flatMap(p=>{
   const arm=arms.find(a=>same(a.root,p))
   return arm?[p,...arm.turns]:[p]
 })
}
const at=([x,z],[u,v])=>t=>x+(u-x)*(t-z)/(v-z)
export function tideSections(shore){
 const spans=[]
 for(const {root,turns,end} of active(shore)){
   const path=[root,...turns,end]
   const low=path.map(p=>p[1]).sort((a,b)=>a-b)
   for(let j=1;j<low.length;j++){
     const from=low[j-1],to=low[j],mid=(from+to)/2
     const hits=[]
     for(let i=1;i<path.length;i++){
       const a=path[i-1],b=path[i]
       if((a[1]>mid)!==(b[1]>mid))hits.push(at(a,b))
     }
     hits.sort((a,b)=>a(mid)-b(mid))
     spans.push({from,to,outer:hits.at(-1),inner:hits.length===2?hits[0]:null})
   }
 }
 const section=z=>spans.find(q=>z>=q.from&&z<q.to)
 function land(x,z,r){
   const q=section(z)
   return !!q&&x<q.outer(z)-r&&(!q.inner||x>q.inner(z)+r)
 }
 return {spans,section,land}
}
