// The aerial record, level count and entire outline must belong to
// this group. Reject a whole row if one end is remodelled by hand.
export function rowStamp(ids,buildings,records){
 let sum=2166136261
 const add=n=>{sum=Math.imul(sum^n,16777619)}
 for(const i of ids){
   const b=buildings[i]
   if(!b||b.holes?.length||!(records?.[i]??b.roofRecord))return -1
   add(i);add(b.levels);add(Math.round(100*b.h));add(records?.[i]??b.roofRecord)
   add(b.p.length)
   for(const [x,z] of b.p){add(Math.round(x*100));add(Math.round(z*100))}
 }
 return sum>>>0
}

export function roofFamilies(map,buildings,fronts,surveyed,data){
 const result=fronts.roofFamilies=new Map()
 const joints=fronts.joints=new Map()
 for(const [kind,centimetres,stamp,group,finish] of data.rows){
   const ids=group.map(t=>t[0])
   if(rowStamp(ids,buildings)!==stamp)continue
   if(ids.some(i=>{
     const b=buildings[i]
     return b!==map.buildings[i]||surveyed.has(b)||fronts.verandas.has(b)||fronts.covers.has(b)||
       b.arcade||b.roofRecord>>>27||Object.values(fronts.get(b)||{}).some(t=>t.stores||!t.module||t.plate!=null||t.module.type==='salines')
   }))continue
   for(const [i,info,fitting] of group){
     const profile={kind,lift:centimetres/100}
     if(kind==='terrace')profile.omit=info
     else profile.axis=info
     if(finish==='grey')profile.grey=true
     if(fitting)profile.fitting=fitting
     result.set(buildings[i],profile)
   }
   // The three pairs at Sant Roc share a high party wall. A common
   // corner also fixes their base on the same datum across sector cuts.
   if(kind==='gable'&&ids.length===2&&[1703764875,2158077130,1285840904].includes(stamp)){
     const [a,b]=ids.map(i=>buildings[i])
     const same=(u,v)=>u[0]===v[0]&&u[1]===v[1]
     const i=a.p.findIndex((v,i)=>b.p.some((u,j)=>same(u,a.p[(i+1)%a.p.length])&&same(b.p[(j+1)%b.p.length],v)))
     if(i<0)continue
     const j=b.p.findIndex(u=>same(u,a.p[(i+1)%a.p.length]))
     result.get(a).joint=i;result.get(b).joint=j
     joints.set(a,a.p[i]);joints.set(b,a.p[i])
   }
 }
}
