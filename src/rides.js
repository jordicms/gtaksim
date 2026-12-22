import {dist,move,yaw} from './geo.js'
import {streetModel,streetColor,paints} from './vehicles.js'
import {parkedAt} from './contact.js'

// Keep the selected garage model independent of vehicles picked up on the street.
// The active vehicle is always absent from both dynamic collision lists.
const wear=['damage','worst','dentX','dentZ','panels','dentVersion','detached']
const seedFor={gt:1,cala:.25,serra:.6,pinar:.91,bici:0}
export function rides(s,clear){
 function choices(){
   if(!s.foot||s.underpass||s.room||s.tour||s.race||s.dialog||s.lab||s.flight||s.photos.active())return []
   const list=[]
   const add=v=>{
     const current=v===s,p=current?s.car:v.p,a=current?s.parkAngle:v.a
     if(Math.abs(p[0]-s.foot[0])>5||Math.abs(p[1]-s.foot[1])>5)return
     if(s.bridge?.different(v,s.foot))return
     if(!current&&(v.trial||v.assistance||v.slide||v.backing||v.damage>=1&&!v.own||Math.abs(v.v)>.95))return
     const model=current?s.vehicle:streetModel(v)
     const [l,w]=model.size
     const gap=dist(p,s.foot)
     if(gap>5||!current&&!parkedAt(v,...s.foot,2.38))return
     // A wall or another parked vehicle between the pedestrian and the
     // door must not turn a short straight-line distance into a shortcut.
     const facing=yaw(s.foot,p)
     for(let i=.18;i<gap-.08;i+=.23){
       const q=move(s.foot,facing,i)
       if(parkedAt({p,a},...q,.1,model.size))break
       if(!clear(q,.115)||!current&&!s.bridge?.different(s,s.foot)&&parkedAt({p:s.car,a:s.parkAngle},...q,.12,s.vehicle.size))return
       if(s.parked.some(t=>t!==v&&parkedAt(t,...q,.12)&&!s.bridge?.different(s.foot,t)))return
     }
     const x=s.foot[0]-p[0],z=s.foot[1]-p[1]
     const side=Math.abs(x*Math.cos(a)+z*Math.sin(a)),front=Math.abs(x*Math.sin(a)-z*Math.cos(a))
     const door=Math.hypot(side-w,Math.max(0,front-l*.45))
     const score=door+.09*gap-.37*Math.cos(facing-s.angle)-(current?.125:0)
     list.push({target:v,model,p,a,score,own:current?!s.borrowed:!!v.own})
   }
   add(s)
   for(const v of s.parked)add(v)
   for(const v of s.traffic)add(v)
   return list.sort((a,b)=>a.score-b.score)
 }
 function change(v){
   if(v===s)return
   const group=s.parked.includes(v)?s.parked:s.traffic
   const i=group.indexOf(v)
   if(i<0)throw Error('El vehículo ya no está en la calle')
   const model=streetModel(v),paint=streetColor(v)
   const left={p:s.car.slice(),a:s.foot?s.parkAngle:s.angle,parked:true,left:true,v:0,model:s.vehicle,
     own:!s.borrowed,seed:s.borrowed?.seed??seedFor[s.vehicle.id],
     paint:s.borrowed?.paint??s.vehicle.paint??paints[s.garage.colors[s.vehicle.id]][1]}
   if(s.bridge?.high(s))left.onBridge=true
   for(const field of wear){
     left[field]=s[field]
     s[field]=v[field]??(field==='panels'?null:0)
   }
   group.splice(i,1)
   s.parked.push(left)
   if(left.own)s.personal=left
   s.borrowed=v.own?null:{model,paint,seed:v.seed}
   if(v.own)s.personal=null
   s.changedCar=true
   s.physics.clear()
   s.diversions.refresh(true)
   s.vehicle=model;s.car=v.p.slice();s.parkAngle=v.a
   s.bridge?.board(v)
   s.skid=s.yawKick=s.crash=s.steer=0
   s.braking=false
 }
 function reset(){
   s.borrowed=s.personal=null;s.changedCar=false
 }
 reset()
 return {choices,change,reset}
}
