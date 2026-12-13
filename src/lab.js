import {dist} from './geo.js'

export const runs=320
export function sample(lab){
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
   simulate(1/60,auto?{up:l.frame<172}:keys)
   if(auto&&++l.frame===runs)l.result=sample(l)
 }
}
