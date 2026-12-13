import {clamp} from './geo.js'

// Demands in m/s² per quarter of the vehicle mass. Load is normalized
// the same way, so that a stationary wheel carries about 9.81.
export function tyre(hub,along,side,controls,dt){
 const {load,front,grip}=hub
 const lock=!front&&controls.hand
 const limit=load*grip*(lock ? .81 : 1.36)
 if(!limit)return {drive:0,corner:0}
 const speed=Math.abs(along),direction=Math.sign(along)
 const stopping=controls.brake||lock
 const rolling=2.1+speed*.11
 // Front-biased service brakes, or rear lock with little lateral grip.
 // Cap braking near rest so a stopped tyre cannot launch in reverse.
 let drive
 if(stopping){
   const effort=lock?16:front?19:8
   drive=-direction*Math.min(effort,speed*.65/dt)
 }else if(controls.accel){
   const forward=controls.accel>0
   const demand=clamp(((forward?42:10)-speed)*3,-rolling,forward?10:6)
   drive=controls.accel*demand*Math.min(load/9.81,1.8)
 }else drive=-direction*Math.min(rolling,speed*.65/dt)
 const slip=Math.atan2(side,Math.max(3,speed))
 const corner=-slip*(lock?6:front?125:145)
 // One friction circle per contact. Longitudinal and lateral demands
 // share the same budget, even on split surfaces or during a slide.
 const scale=Math.min(1,limit/Math.max(.001,Math.hypot(drive,corner)))
 return {drive:drive*scale,corner:corner*scale}
}
