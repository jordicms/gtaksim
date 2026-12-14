// Count complete visible intervals locally. Keep a fixed-size histogram,
// so memory use does not depend on frame rate or the length of a pause.
export function timings(){
 const histogram=new Uint32Array(4001)
 let total=0,count=0,slow=0,longest=0
 function add(dt){
   if(!Number.isFinite(dt)||dt<=0)return
   histogram[Math.min(4000,Math.round(dt*4))]++
   total+=dt;count++
   if(dt>50)slow++
   longest=Math.max(longest,dt)
 }
 function quantile(p){
   if(!count)return null
   const target=Math.ceil(count*p)
   let n=0
   for(let i=0;i<histogram.length;i++){
     n+=histogram[i]
     if(n>=target)return i/4
   }
 }
 const report=()=>({
   frames:count,seconds:+(total/1000).toFixed(2),fps:total?+(count*1000/total).toFixed(1):null,
   medianMs:quantile(.5),p95Ms:quantile(.95),p99Ms:quantile(.99),over50Ms:slow,worstMs:+longest.toFixed(2)
 })
 return {add,report}
}
export function tourMeter(tour,model){
 const sections=[],global=timings(),quality=new Set()
 let local=timings(),last,section=tour.index,title=tour.label
 const close=snapshot=>sections.push({name:title,metres:Math.round(tour.metres),...local.report(),...snapshot()})
 function frame(now,active,mode,snapshot){
   if(!active||tour.paused){last=undefined;return}
   quality.add(mode)
   if(tour.index!==section){
     close(snapshot)
     section=tour.index;title=tour.label;local=timings()
   }
   if(last!==undefined){local.add(now-last);global.add(now-last)}
   last=now
 }
 function finish(snapshot){
   close(snapshot)
   return {route:tour.id,model,quality:[...quality],simulationSeconds:+tour.elapsed.toFixed(2),
     distance:Math.round(tour.metres),maxDeviation:+tour.error.toFixed(3),
     ...global.report(),sections}
 }
 return {frame,finish}
}
