import {clamp} from './geo.js'

export const sprintSpeed=10.5
// Keep analogue travel continuous across the dead zone. Saturate inclined
// movements on a circle so two directions cannot double walking speed.
export function stick(x,y){
 const radius=Math.hypot(x,y)
 if(radius<=.13)return {x:0,y:0,value:0}
 const value=Math.min(1,(radius-.13)/.87)
 const heading=Math.atan2(y,x)
 const axis=n=>Math.abs(n)<.086?0:Math.sign(n)*(Math.abs(n)-.086)/.914
 const dx=axis(Math.cos(heading)),dy=axis(Math.sin(heading)),scale=value/Math.hypot(dx,dy)
 return {x:dx*scale,y:dy*scale,value}
}
// At the wheel each axis works alone, so steering never takes throttle away.
// A wide vertical dead zone lets the thumb steer without creeping forward.
export function pedals(x,y){
 const reach=(n,dead,full)=>{
   const m=Math.abs(n)
   return m<=dead?0:Math.sign(n)*Math.min(1,(m-dead)/(full-dead))
 }
 const turn=reach(x,.14,1),drive=reach(y,.22,.8)
 return {x:Math.sign(turn)*Math.abs(turn)**1.3,y:drive,value:Math.max(Math.abs(turn),Math.abs(drive))}
}
export const axis=(positive,negative)=>Number(positive||0)-Number(negative||0)
export function walking(s,keys,dt,indoors=false){
 const walk=indoors?2.72:4,run=indoors?5.8:s.tour?7:sprintSpeed
 if(keys.stick){
   const {x,y,value}=keys.stick
   // The view keeps its orientation when the player moves sideways.
   s.steer=0
   s.facing=s.angle+Math.atan2(x,y)
   const pace=keys.run?run*value:value<=.72?walk*Math.min(1,value/.62):walk+(run-walk)*((value-.72)/.28)**1.45
   return pace
 }
 s.facing=null
 const steer=axis(keys.right,keys.left)
 s.steer+=(steer-s.steer)*Math.min(1,dt*(indoors?14:10))
 s.angle+=s.steer*dt*2.7
 return axis(keys.up,keys.down)*(keys.run?run:keys.pace??walk)
}
export function fromSticks(keys,move,looking,walking,wheel){
 const input={...keys}
 if(!walking&&wheel)move=wheel
 if(move?.value){
   const {x,y}=move
   if(walking)input.stick=move
   input.up=Math.max(y,0);input.down=Math.max(-y,0)
   input.left=Math.max(-x,0);input.right=Math.max(x,0)
 }
 if(looking?.value){
   input.lookX=clamp(looking.x,-1,1)*2.7
   input.lookY=clamp(looking.y,-1,1)*2.34
 }
 return input
}
