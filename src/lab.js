import {laneAt} from './mohinoTraffic.js'
import {dist} from './geo.js'

export const runs=320
export function sample(lab){
 if(lab.mode==='trafico'){
   if(lab.variant==='doble')return {front:lab.frontDamage,rear:lab.rearDamage,parts:lab.lost}
   if(lab.proximity)return {...lab.proximity}
   const status=lab.target.damage>=1?'averia':lab.recovery!=null?'recuperado':lab.impact==null?'libre':'desviado'
   return {speed:Math.round((lab.impact||0)*3.6),offset:lab.maxOffset,recovery:lab.recovery,status}
 }
 if(lab.mode==='frenada')return {...lab.stop}
 if(lab.mode==='derrape')return {degrees:Math.round(lab.peakSlip),distance:lab.slide}
 if(lab.ramp)return {lift:lab.maxLift||0,tilt:Math.round(lab.maxTilt||0),rolled:!!lab.rolled}
 if(lab.mode==='cadena')return {
   speed:Math.round((lab.impact||0)*3.6),
   hits:lab.queue.filter(v=>v.damage>0).length,
   last:dist(lab.tail,lab.queue.at(-1).p)
 }
 return {
   speed:Math.round((lab.impact||0)*3.6),
   distance:dist(lab.origin,lab.target.p),
   yaw:Math.round(Math.abs(lab.target.a-lab.angle)*180/Math.PI)
 }
}

// Ignore obsolete downloads if the player leaves or repeats the test.
export async function activate(s,load,failed){
 const lab=s.lab
 lab.pending=true
 try{
   const create=await load()
   if(s.lab===lab)lab.engine=create(s,lab)
 }catch(error){
   if(s.lab===lab)failed(error)
 }finally{lab.pending=false}
}

// The comparison runs the exact same steering, throttle and foot brake.
function inputs(l){
 const i=l.frame
 if(l.mode==='trafico'){
   if(l.fleet)return {brake:true}
   const stop=l.variant==='tramo'?i>=126:l.variant==='libre'?i>=48:l.impact!=null
   return {up:!stop,brake:stop}
 }
 if(l.mode==='frenada')return {up:i<120,brake:i>=120}
 if(l.mode==='derrape')return {
   up:i<68,left:i>=64&&i<86,run:!l.noHand&&i>=74&&i<102,
   right:i>=95&&i<112,brake:i>=100
 }
 return {up:i<172}
}

function measure(s,l,keys,from,to,previous){
 if(l.mode==='trafico'){
   if(l.variant==='doble'){
     l.frontDamage=Math.round((s.panels?.[0]?.depth||0)*100)
     l.rearDamage=Math.round((s.panels?.[1]?.depth||0)*100)
     l.lost=s.furniture.scraps.length
   }
   const v=l.target,{side,angle}=laneAt(l.axis,v.p,v.offset)
   l.maxOffset=Math.max(l.maxOffset,Math.abs(side))
   if(l.impact!=null&&l.recovery==null){
     l.elapsed+=1/60
     const aligned=Math.abs(side)<.18&&Math.cos(angle-v.a)>.997&&Math.abs(v.v-v.pace)<.6
     l.steady=aligned&&!v.slide&&!v.waiting?l.steady+1:0
     if(l.steady>=12)l.recovery=l.elapsed
   }
 }
 if(l.mode==='frenada'){
   if(l.stop?.done&&!keys.brake&&previous>2)l.stop=null
   if(!l.stop&&keys.brake&&previous>2){
     l.stop={speed:Math.round(previous*3.6),distance:0,time:0,done:false}
   }
   if(l.stop&&!l.stop.done){
     if(!keys.brake){l.stop=null;return}
     l.stop.distance+=dist(from,to)
     l.stop.time+=1/60
     l.stop.done=l.speed<.12
   }
 }
 if(l.mode==='derrape'){
   const slip=Math.abs(l.slip)
   l.peakSlip=Math.max(l.peakSlip,slip)
   if(slip>8)l.slide+=dist(from,to)
 }
}

export function advance(s,dt,keys,simulate){
 const l=s.lab
 if(!l)return simulate(dt,keys)
 if(l.pending)return
 if(l.mode==='trafico'&&!l.started&&!l.auto&&!keys.up&&!keys.down)return
 l.started=true
 l.remainder+=dt
 while(s.lab===l&&l.remainder>=1/60-1e-10){
   l.remainder-=1/60
   const auto=l.auto&&l.frame<runs
   const stop=l.result&&l.auto&&!keys.up&&!keys.down
   const input=auto?inputs(l):stop?{...keys,brake:true}:keys
   const from=s.car,previous=l.speed
   simulate(1/60,input)
   if(s.lab!==l)break
   if(l.engine)measure(s,l,input,from,s.car,previous)
   if(l.result&&(keys.up||keys.down))l.auto=false
   if(auto&&++l.frame===runs)l.result=sample(l)
 }
}

// Scenario props belong exclusively to the test. The normal city is unchanged.
export function scenario(s,mode,variant='leve'){
 const lab=s.lab
 const {start:[x,z],angle:a,target,height}=lab
 const point=(d,r)=>[x+Math.sin(a)*d+Math.cos(a)*r,z-Math.cos(a)*d+Math.sin(a)*r]
 lab.mode=mode
 if(mode==='trafico'){
   lab.variant=variant
   lab.maxOffset=lab.elapsed=lab.steady=0
   lab.recovery=null
   const severe=variant==='grave',pace=severe?3:7,offset=severe?-.22:-1.22
   Object.assign(target,{p:point(severe?43:10,offset),v:pace,pace,offset,waiting:false})
   if(variant==='doble'){
     Object.assign(target,{p:point(20,-.26),offset:-.26,v:3,pace:3})
     s.traffic.push({p:point(-75,0),a,seed:.61,offset:0,v:27,pace:27,trial:true})
   }
   if(variant==='tramo'){
     Object.assign(target,{p:point(24,0),offset:0,v:8.5,pace:8.5})
     for(const [d,seed] of [[46,.6],[68,.86],[90,.38]]){
       s.traffic.push({p:point(d,0),a,seed,offset:0,v:8.5,pace:8.5,trial:true})
     }
   }
   lab.origin=target.p.slice()
 }
 if(mode==='cadena'){
   target.p=point(43,.18)
   lab.origin=target.p.slice()
   for(const [d,r,seed] of [[47.85,.25,.6],[53,.13,.86],[58.3,.26,.38]]){
     s.traffic.push({p:point(d,r),a,seed,v:0,waiting:true,trial:true})
   }
   lab.queue=s.traffic.slice();lab.tail=lab.queue.at(-1).p.slice()
 }
 if(mode==='frenada'||mode==='derrape'){
   s.traffic=[]
   lab.peakSlip=lab.slide=0
 }
 if(mode==='vuelco'){
   s.traffic=[]
   const p=point(32.5,.98)
   lab.ramp={p,a,base:height(...p),length:5,width:1.16,rise:1.65}
 }
}

// Matched load test. One GT at rest, identical models, positions and inputs.
// Keep the original chain test separate, since it includes a high-speed impact.
export function fleet(s,count,moving){
 const lab=s.lab
 const {start:[x,z],angle:a,target}=lab
 if(lab.mode!=='trafico'||lab.variant!=='libre'||![5,16].includes(count))return
 lab.fleet={count,moving}
 s.traffic=[]
 for(let i=0;i<count-1;i++){
   const d=9+i*8.15,pace=moving?5:0
   const p=[x+Math.sin(a)*d,z-Math.cos(a)*d]
   s.traffic.push(Object.assign(i?{}:target,{p,a,seed:[.3,.61,.89][i%3],trial:true,
     offset:0,v:pace,pace,waiting:!moving}))
 }
 lab.origin=target.p.slice()
}
