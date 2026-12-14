import {detour} from './incidents.js'
import {dist,segment} from './geo.js'
import {distance} from './coastRoute.js'
import {steer} from './pursuit.js'
import {timings} from './tourMeter.js'

// Drive exactly the same route as the free-play event, without a recorded
// sequence of poses or a privileged path through the physics engine.
export function trafficLap(s){
 s.resetTrafficClock()
 const {driver,van,goal}=detour(s)
 const path=s.route.slice(),metres=distance(path)
 const samples=[]
 let k=0,ticks=0,error=0,clearance=Infinity,other=Infinity,remaining=metres
 const project=i=>segment(...s.car,path[i],path[i+1])
 function step(){
   if(!s.goal)return false
   while(k<path.length-2&&project(k).d>=project(k+1).d)k++
   const q=project(k)
   error=Math.max(error,q.d)
   other=Math.min(other,dist(driver.p,s.car))
   clearance=Math.min(clearance,dist(van.p,s.car))
   s.tick(1/60,steer(s,path,k,q,6.6))
   if(++ticks%30===0||!s.goal)samples.push([...s.car,s.angle,...driver.p])
   const left=distance(s.route)
   if(ticks>45*60||left>remaining+4||s.damage||driver.damage||s.diversions.detour?.blocked||
       (!s.goal&&dist(s.car,goal.p)>=12))throw Error('El coche no ha seguido la ruta prevista.')
   remaining=left
   return true
 }
 function result(){
   return {routeMetres:+metres.toFixed(2),simulationSeconds:+(ticks/60).toFixed(3),ticks,
     maxDeviation:+error.toFixed(3),nearestDriver:+other.toFixed(2),nearestVan:+clearance.toFixed(2),
     rapier:s.physics.stats?{...s.physics.stats}:null}
 }
 return {step,result,samples,get done(){return !s.goal},get progress(){return 1-remaining/metres}}
}

// The fixed 60 Hz simulation is independent of requestAnimationFrame.
// A slow frame counts in full, even if simulation catch-up is limited.
// Time the loop from one submitted frame to the next, after warming up.
export function lapClock(lap){
 const frames=timings()
 let previous,submitted,bank=0,capped=0
 function advance(now){
   const dt=previous===undefined?0:Math.max(0,now-previous)
   previous=now
   if(dt>100)capped++
   bank+=Math.min(100,dt)*.06
   while(bank>=1-1e-10&&!lap.done){
     bank-=1
     lap.step()
   }
   return Math.min(.1,dt/1000)
 }
 function present(now){
   if(submitted!==undefined)frames.add(now-submitted)
   submitted=now
 }
 return {advance,present,report:()=>({...lap.result(),...frames.report(),capped})}
}

export function sameRoute(a,b){
 return !!a.length&&a.length===b.length&&a.every((sample,i)=>
   sample.length===b[i].length&&sample.every((v,k)=>Math.abs(v-b[i][k])<1e-5))
}
