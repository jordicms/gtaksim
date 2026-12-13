import {dist} from './geo.js'

export const runs=320
export function sample(lab){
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

export function advance(s,dt,keys,simulate){
 const l=s.lab
 if(!l)return simulate(dt,keys)
 if(l.pending)return
 l.remainder+=dt
 while(s.lab===l&&l.remainder>=1/60-1e-10){
   l.remainder-=1/60
   const auto=l.auto&&l.frame<runs
   const stop=l.result&&l.auto&&!keys.up&&!keys.down
   simulate(1/60,auto?{up:l.frame<172}:stop?{...keys,brake:true}:keys)
   if(l.result&&(keys.up||keys.down))l.auto=false
   if(auto&&++l.frame===runs)l.result=sample(l)
 }
}

// Scenario props belong exclusively to the test. The normal city is unchanged.
export function scenario(s,mode){
 const lab=s.lab
 const {start:[x,z],angle:a,target,height}=lab
 const point=(d,r)=>[x+Math.sin(a)*d+Math.cos(a)*r,z-Math.cos(a)*d+Math.sin(a)*r]
 lab.mode=mode
 if(mode==='cadena'){
   target.p=point(43,.18)
   lab.origin=target.p.slice()
   for(const [d,r,seed] of [[47.85,.25,.6],[53,.13,.86],[58.3,.26,.38]]){
     s.traffic.push({p:point(d,r),a,seed,v:0,waiting:true,trial:true})
   }
   lab.queue=s.traffic.slice();lab.tail=lab.queue.at(-1).p.slice()
 }
 if(mode==='vuelco'){
   s.traffic=[]
   const p=point(32.5,.98)
   lab.ramp={p,a,base:height(...p),length:5,width:1.16,rise:1.65}
 }
}
