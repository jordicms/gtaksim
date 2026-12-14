import {streetContacts} from './streetContacts.js'
import {laneAt,guidance,proximity} from './mohinoTraffic.js'
import {tyre} from './tyres.js'
import R from '@dimforge/rapier3d-compat'
import {gt,body,dent} from './contact.js'
import {dist,clamp} from './geo.js'

export async function initialize(){
 await R.init()
 return Object.assign(createTrial,{street:(s,height)=>streetContacts(R,s,height)})
}

const rotation=a=>({x:0,y:-Math.sin(a/2),z:0,w:Math.cos(a/2)})
const heading=({x,y,z,w},previous)=>{
 const right=-2*(x*z+w*y),north=1-2*(x*x+y*y)
 if(Math.hypot(right,north)<.15)return previous
 const delta=Math.atan2(right,north)-previous
 return previous+Math.atan2(Math.sin(delta),Math.cos(delta))
}
const forward=(v,a)=>v.x*Math.sin(a)-v.z*Math.cos(a)
const lateral=(v,a)=>v.x*Math.cos(a)+v.z*Math.sin(a)
const velocity=(a,s,r,y)=>({x:Math.sin(a)*s+Math.cos(a)*r,y,z:-Math.cos(a)*s+Math.sin(a)*r})
// Rotate a hub offset from the vehicle frame to world space.
function rotate(q,x,y,z){
 const u=2*(q.y*z-q.z*y),v=2*(q.z*x-q.x*z),w=2*(q.x*y-q.y*x)
 return {x:x+q.w*u+q.y*w-q.z*v,y:y+q.w*v+q.z*u-q.x*w,z:z+q.w*w+q.x*v-q.y*u}
}

function createTrial(s,lab){
 const origin=lab.start
 const world=new R.World({x:0,y:-9.81,z:0}),events=new R.EventQueue(true)
 const walls=new Map(),parts=new Map()
 const toMap=({x,z})=>[x+origin[0],z+origin[1]]
 const local=([x,z])=>[x-origin[0],z-origin[1]]
 const floor=world.createCollider(R.ColliderDesc.trimesh(lab.road.vertices,lab.road.indices,R.TriMeshFlags.FIX_INTERNAL_EDGES)
   .setFriction(.65))
 const supports=[floor]
 if(lab.ramp){
   const {p,a,base,length,width,rise}=lab.ramp
   const [x,z]=local(p),l=length/2,w=width/2
   const shape=R.ColliderDesc.convexHull(new Float32Array([-w,0,l,w,0,l,-w,0,-l,w,0,-l,-w,rise,-l,w,rise,-l]))
   supports.push(world.createCollider(shape.setTranslation(x,base,z).setRotation(rotation(a))))
 }
 function vehicle(owner,[length,width,mass],track,axle,radius,roof){
   const main=owner===s,p=main?s.car:owner.p,a=main?s.angle:owner.a
   const [x,z]=local(p)
   const chassis=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x,lab.height(...p)+.008,z)
     .setRotation(rotation(a)).setAngularDamping(.42).setCcdEnabled(true))
   const item={owner,chassis,main,wheels:[],touching:4,p,a,up:1,before:{x:0,y:0,z:0}}
   if(!main&&owner.v)chassis.setLinvel(velocity(a,owner.v,0,0),true)
   function panel(w,h,l,y,weight){
     const shape=world.createCollider(R.ColliderDesc.cuboid(w,h,l).setTranslation(0,y,0)
       .setMass(mass*1000*weight).setContactSkin(.003)
       .setFriction(.37).setRestitution(0).setActiveEvents(R.ActiveEvents.COLLISION_EVENTS),chassis)
     parts.set(shape.handle,item)
   }
   panel(width,.35,length,.535,.9)
   panel(width*.82,(roof-.885)/2,length*.57,(roof+.885)/2,.1)
   for(const j of [-1,1])for(const i of [-1,1]){
     item.wheels.push({front:j<0,x:i*track,z:j*axle,rest:radius+.22})
   }
   return item
 }
 const player=vehicle(s,gt,.837,1.34,.351,1.32)
 const cars=new Set([player])
 function attach(v){
   // Half track, half wheelbase, rolling radius and roof height from the GLBs.
   const dimensions=v.seed<.43?[.807,1.22,.321,1.49]:v.seed<.79?[.882,1.36,.364,1.726]:[.897,1.46,.356,2.045]
   const item=vehicle(v,body(v),...dimensions)
   cars.add(item)
   return item
 }
 function detach(item){
   const b=item.chassis
   for(let i=0;i<b.numColliders();i++)parts.delete(b.collider(i).handle)
   world.removeRigidBody(b)
   cars.delete(item)
 }
 const zone=lab.variant==='tramo'?proximity(s,lab,attach,detach):null
 if(zone)zone.sync()
 else for(const v of s.traffic)if(v.trial)attach(v)
 const nearby=lab.walls.filter(w=>dist(origin,w.p[0])<155)
 function refresh(){
   for(const w of nearby){
     const [a,b,c,d]=w.p
     let gap=Infinity
     for(const car of cars)gap=Math.min(gap,dist(a,car.p))
     if(gap>48&&walls.has(w)){
       world.removeRigidBody(walls.get(w));walls.delete(w)
     }
     if(gap>40||walls.has(w))continue
     const [x,z]=local([(a[0]+c[0])/2,(a[1]+c[1])/2])
     const angle=Math.atan2(d[0]-a[0],a[1]-d[1])
     const fixed=world.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(x,lab.height(...a)+.85,z).setRotation(rotation(angle)))
     world.createCollider(R.ColliderDesc.cuboid(dist(a,b)/2,.85,dist(a,d)/2).setFriction(.32),fixed)
     walls.set(w,fixed)
   }
 }
 refresh()
 let remaining=0
 // Sample each tyre separately. The spring and damper act at the hub,
 // transferring load between axles without catching on triangle seams.
 function suspension(item,dt){
   const b=item.chassis
   if(b.isSleeping())return
   const q=b.rotation(),p=b.translation(),dir=rotate(q,0,-1,0)
   item.touching=0
   for(const hub of item.wheels){
     hub.travel=-.14;hub.load=0;hub.contact=null
     if(dir.y>-.22)continue
     const offset=rotate(q,hub.x,hub.rest,hub.z)
     const point={x:p.x+offset.x,y:p.y+offset.y,z:p.z+offset.z}
     const ray=new R.Ray(point,dir)
     let hit
     for(const surface of supports){
       const h=surface.castRayAndGetNormal(ray,hub.rest+.14,true)
       if(h&&(!hit||h.timeOfImpact<hit.timeOfImpact))hit=h
     }
     if(!hit)continue
     const n=hit.normal,v=b.velocityAtPoint(point)
     const rate=v.x*n.x+v.y*n.y+v.z*n.z
     hub.travel=clamp(hub.rest-hit.timeOfImpact,-.14,.16)
     const load=clamp(9.81+245*hub.travel-21*rate,0,120)
     const impulse=load*b.mass()*dt*.25
     if(load>0){
       if(item.main){
         const t=hit.timeOfImpact
         hub.contact={x:point.x+dir.x*t,y:point.y+dir.y*t,z:point.z+dir.z*t}
         hub.load=load
         hub.grip=lab.pavement?.(toMap(hub.contact))?1.03/1.36:1
       }
       item.touching++
       const force={x:n.x*impulse,y:n.y*impulse,z:n.z*impulse}
       if(item.main){
         hub.spring=force;hub.mount=point
       }else b.applyImpulseAtPoint(force,point,true)
     }
   }
   // Sample all four rates before any one spring can tip the GT.
   if(item.main)for(const hub of item.wheels)if(hub.load)b.applyImpulseAtPoint(hub.spring,hub.mount,true)
 }
 // Apply the tyre forces at road level, below the centre of mass.
 // The resulting pitch and roll redistribute load through the springs.
 function drive(dt,input){
   const {chassis:b,wheels}=player
   const a=heading(b.rotation(),player.a),speed=forward(b.linvel(),a)
   lab.steering=input.steer*.51/(1+(speed/19)**2)
   lab.hand=input.hand
   for(const hub of wheels){
     hub.force=null
     if(!hub.load||player.up<.48)continue
     const angle=a+(hub.front?lab.steering:0)
     const v=b.velocityAtPoint(hub.contact)
     const {drive,corner}=tyre(hub,forward(v,angle),lateral(v,angle),input,dt)
     const k=b.mass()*.25*dt
     hub.force=velocity(angle,drive*k,corner*k,0)
   }
   for(const hub of wheels)if(hub.force)b.applyImpulseAtPoint(hub.force,hub.contact,true)
 }
 function traction(item,dt){
   const {chassis:b,a,main,touching,up}=item
   if(b.isSleeping()&&!main)return
   const v=b.linvel(),omega=b.angvel()
   item.before=v
   if(main||!touching||up<.48)return
   const side=lateral(v,a),along=forward(v,a)
   const speed=Math.hypot(v.x,v.z)
   const car=item.owner
   if(car.pace&&!car.waiting&&!(car.damage>=1)){
     const {turn,pace}=guidance(s,car,laneAt(lab.axis,item.p,car.offset))
     // After a hit the car coasts and scrubs sideways before the driver can steer.
     item.loose=Math.max(0,(item.loose||0)-dt)
     const active=!item.loose,grip=touching/4*(active?1:.32)
     const thrust=active?clamp((pace-along)*3,-6,3):0
     const scrub=clamp(side*(1-Math.exp(-5*dt)),-7*dt,7*dt)
     const motion=velocity(a,along+thrust*dt*grip,side-scrub*grip,v.y)
     const yaw=active?-clamp(turn*4,-1.05,1.05)*Math.min(1,speed/3):0
     const rate=clamp(yaw-omega.y,-5*dt,5*dt)*grip
     b.setLinvel(motion,true)
     b.setAngvel({x:omega.x,y:omega.y+rate,z:omega.z},true)
     item.before=motion
     car.braking=thrust< -1
     return
   }
   // Parked vehicles sleep until a collision wakes them.
   if(touching===4&&speed<.01&&Math.abs(v.y)<.01&&Math.hypot(omega.x,omega.y,omega.z)<.01){
     item.idle=(item.idle||0)+dt
     if(item.idle>.35){b.sleep();item.idle=0;return}
   }else item.idle=0
   const drag=Math.max(0,1-(car.pace?9.6:7.4)*dt/Math.max(.001,speed))
   const motion=velocity(a,along*drag,side*drag*Math.exp(-2*dt),v.y)
   b.setLinvel(motion,true)
   b.setAngvel({x:omega.x,y:omega.y*Math.exp(-1.14*dt),z:omega.z},true)
   item.before=motion
 }
 function damage(item,opponent){
   const v=item.before,after=item.chassis.linvel()
   const dv={x:v.x-after.x,z:v.z-after.z}
   const change=Math.hypot(dv.x,dv.z)
   if(change<.01)return
   const closing=change*(opponent?1+item.chassis.mass()/opponent.chassis.mass():1)
   if(item.main){
     s.crash=Math.max(s.crash,clamp((closing-1.3)/15,0,1))
     if(opponent)lab.impact??=lab.mode==='trafico'?
       Math.hypot(v.x-opponent.before.x,v.z-opponent.before.z):Math.abs(s.speed)
   }
   dent(item.owner,closing,lateral(dv,item.a)/change,-forward(dv,item.a)/change)
   if(item.owner.pace&&change>.5){
     item.loose=clamp(.17+change*.024,.18,.68)
     if(item.owner.damage>=1)item.owner.waiting=true
   }
 }
 function update(item){
   const {chassis:b,owner,main}=item
   if(!main&&b.isSleeping()&&owner.pose)return
   const t=b.translation(),q=b.rotation(),v=b.linvel()
   const p=toMap(t),a=heading(q,item.a)
   if(![...p,t.y,a,v.x,v.y,v.z].every(Number.isFinite))throw Error('Estado físico inválido')
   item.up=1-2*(q.x*q.x+q.z*q.z)
   const pose={q,y:t.y,up:item.up,wheels:item.touching,travel:item.wheels.map(w=>w.travel)}
   if(main){
     lab.pose=pose
     lab.maxTilt=Math.max(lab.maxTilt||0,Math.acos(clamp(item.up,-1,1))*180/Math.PI)
     lab.maxLift=Math.max(lab.maxLift||0,t.y-lab.height(...p))
     if(item.up<0)lab.rolled=true
     s.car=p;s.angle=a
     const along=forward(v,a)
     s.speed=Math.abs(along)<.025?0:along
     lab.speed=Math.hypot(v.x,v.z)
     lab.slip=lab.speed>2&&item.touching>=2?Math.atan2(lateral(v,a),Math.abs(along))*180/Math.PI:0
     pose.loads=item.wheels.map(w=>w.load)
     pose.grips=item.wheels.map(w=>w.load?w.grip:0)
     pose.patches=item.wheels.map(w=>w.contact)
     const [fl,fr,rl,rr]=pose.loads,total=fl+fr+rl+rr
     lab.front=total?(fl+fr)/total:null
   }else{
     owner.pose=pose
     owner.travelled=(owner.travelled||0)+dist(p,item.p)
     owner.p=p;owner.a=a;owner.v=forward(v,a)
     owner.slide=(!owner.pace||item.loose||owner.waiting)&&Math.hypot(v.x,v.z)>.1?[v.x,v.z]:null
   }
   item.p=p;item.a=a
 }
 function step(dt,input){
   zone?.step(dt)
   if((remaining-=dt)<=0){refresh();remaining=.2}
   world.timestep=dt/2
   for(const car of cars)traction(car,dt)
   const touched=new Set()
   for(let sub=0;sub<2;sub++){
     for(const car of cars)suspension(car,dt/2)
     drive(dt/2,input)
     world.step(events)
     // Compound shapes can generate several events for a single impact.
     events.drainCollisionEvents((a,b,started)=>{
       if(!started)return
       if(a===floor.handle||b===floor.handle){
         const car=parts.get(a)??parts.get(b)
         if(car&&car.before.y< -3){
           dent(car.owner,-car.before.y*1.6,0,-1)
           if(car.main)s.crash=Math.max(s.crash,Math.min(1,-car.before.y*.08))
         }
         return
       }
       if(lab.ramp&&(a===supports[1].handle||b===supports[1].handle))return
       const first=parts.get(a),second=parts.get(b)
       if(first&&!touched.has(first)){damage(first,second);touched.add(first)}
       if(second&&!touched.has(second)){damage(second,first);touched.add(second)}
     })
   }
   for(const car of cars)update(car)
 }
 function slow(factor){
   const {x,y,z}=player.chassis.linvel()
   player.chassis.setLinvel({x:x*factor,y,z:z*factor},true)
   lab.speed*=factor
 }
 return {step,slow,debug:()=>world.debugRender(undefined,c=>c.handle!==floor.handle).vertices,
   count:()=>world.bodies.len()+supports.length,vehicles:()=>cars.size,dispose(){events.free();world.free()}}
}
