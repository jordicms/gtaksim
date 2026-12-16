import {dent} from './contact.js'
import {streetModel} from './vehicles.js'
import {clamp} from './geo.js'

const distance2=(u,v)=>(u[0]-v[0])**2+(u[1]-v[1])**2
const difference=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))
const limit=(n,max)=>clamp(n,-max,max)
const rotation=a=>({x:0,y:-Math.sin(a/2),z:0,w:Math.cos(a/2)})

// The navigator and the driver propose a motion. Only the part changed
// by contact is handed back to the game. Keep 64-bit map coordinates and
// use metres relative to the car in Rapier's single precision world.
export function streetContacts(R,s,height=()=>0){
 const world=new R.World({x:0,y:0,z:0}),events=new R.EventQueue(true)
 world.numSolverIterations=6
 world.maxCcdSubsteps=4
 const records=new Map(),parts=new Map()
 const stats={active:0,entered:0,left:0,hits:0,steps:0,peak:0}
 let frame=0,origin,base
 function remove(item){
   world.removeRigidBody(item.chassis)
   records.delete(item.owner);parts.delete(item.collider.handle)
   if(!item.main)stats.left++
 }
 function register(owner,model,p,a){
   const main=owner===s
   let item=records.get(owner)
   if(item&&item.model!==model){remove(item);item=null}
   if(!item){
     const [l,w,m]=model.size
     const chassis=world.createRigidBody(R.RigidBodyDesc.dynamic()
       .enabledTranslations(true,false,true).enabledRotations(false,true,false)
       .setCcdEnabled(true))
     const collider=world.createCollider(R.ColliderDesc.cuboid(w,.66,l)
       .setMass(m*1000).setContactSkin(.002).setFriction(.35).setRestitution(.015)
       .setActiveEvents(R.ActiveEvents.CONTACT_FORCE_EVENTS),chassis)
     item={main,owner,model,chassis,collider,mass:m*1000,contacts:new WeakMap()}
     records.set(owner,item);parts.set(collider.handle,item)
     if(!main)stats.entered++
   }
   item.p=p;item.a=a;item.frame=frame
 }
 function begin(){
   frame++
   if(!origin||distance2(origin,s.car)>160**2){origin=s.car.slice();base=height(...origin)}
   register(s,s.vehicle,s.car,s.angle)
   for(const group of [s.traffic,s.parked])for(const v of group){
     if(v.trial)continue
     const d=distance2(v.p,s.car)
     if(d<24**2||d<31**2&&records.has(v))register(v,streetModel(v),v.p,v.a)
   }
   for(const item of records.values())if(item.frame!==frame)remove(item)
   stats.active=records.size-1
   stats.peak=Math.max(stats.active,stats.peak)
 }
 // Do not advance WASM or alter unimpeded steering on empty roads.
 function closePair(){
   for(const u of records.values())for(const v of records.values()){
     if(v===u)break
     if(distance2(u.p,v.p)<7.2**2)return true
   }
   return false
 }
 function propose(item,dt){
   const {chassis:b,owner,main,p,a}=item
   const goal=main?s.car:owner.p,angle=main?s.angle:owner.a
   const vx=(goal[0]-p[0])/dt,vz=(goal[1]-p[1])/dt,rate=difference(angle,a)/dt
   // A route that left the network can be recycled during population().
   const enabled=Math.hypot(vx,vz)<85&&(main||owner.parked||s.traffic.includes(owner))
   if(b.isEnabled()!==enabled)b.setEnabled(enabled)
   item.enabled=enabled
   if(!enabled)return
   item.goal=goal;item.angle=angle;item.vx=vx;item.vz=vz;item.rate=rate
   b.setTranslation({x:p[0]-origin[0],y:(s.bridge?.heightFor(owner)||height)(...p)-base+.72,z:p[1]-origin[1]},true)
   b.setRotation(rotation(a),true)
   b.setLinvel({x:vx,y:0,z:vz},true)
   b.setAngvel({x:0,y:-rate,z:0},true)
 }
 // Sum impulses from both substeps. Dividing by the reduced mass gives
 // an equivalent impact speed for the game's panel damage model.
 function record(event,impulses){
   const u=parts.get(event.collider1()),v=parts.get(event.collider2())
   if(!u||!v)return
   const impulse=event.totalForceMagnitude()*world.timestep
   if(impulse<.01)return
   const f=event.totalForce(),norm=Math.hypot(f.x,f.z)
   if(norm<.0001)return
   const sign=f.x*(v.p[0]-u.p[0])+f.z*(v.p[1]-u.p[1])<0?-1:1
   const key=u.collider.handle<v.collider.handle?u:v
   const list=impulses.get(key)||[]
   if(!list.length)impulses.set(key,list)
   let pair=list.find(p=>p.u===u&&p.v===v||p.v===u&&p.u===v)
   if(!pair){pair={u,v,impulse:0,x:0,z:0};list.push(pair)}
   const k=(pair.u===u?sign:-sign)*impulse/norm
   pair.impulse+=impulse;pair.x+=f.x*k;pair.z+=f.z*k
 }
 function impact(item,x,z,speed){
   const {owner,main,a}=item
   const dx=Math.cos(a)*x+Math.sin(a)*z,dz=-Math.sin(a)*x+Math.cos(a)*z
   dent(owner,speed,dx,dz)
   if(main)s.crash=Math.max(s.crash,clamp((speed-1.3)/15,0,1))
 }
 function result(item,safe){
   const {chassis:b,owner,main,model,goal,angle}=item
   const t=b.translation(),v=b.linvel(),q=b.rotation(),spin=-b.angvel().y
   const delta=Math.hypot(v.x-item.vx,v.z-item.vz)
   const p=[t.x+origin[0],t.z+origin[1]],a=angle+difference(-2*Math.atan2(q.y,q.w),angle)
   if(![...p,a,v.x,v.z,spin].every(Number.isFinite))throw Error('Contacto fuera de rango')
   if(delta<.003&&Math.abs(spin-item.rate)<.005&&distance2(p,goal)<.00001)return
   const [length,w]=model.size,co=Math.cos(a),si=Math.sin(a)
   const forward=si*v.x-co*v.z,lateral=co*v.x+si*v.z
   for(const k of [0,length-w,w-length])if(!safe([p[0]+si*k,p[1]-co*k],w+.03,owner)){
     if(main)s.speed=s.skid=s.yawKick=0
     else{owner.v=owner.spin=0;owner.slide=null}
     return
   }
   if(main){
     s.car=p;s.angle=a
     s.speed=clamp(forward,-model.reverse,model.limit)
     s.skid=limit(lateral,9)
     s.yawKick=limit(s.yawKick+spin-item.rate,2.4)
   }else{
     owner.p=p;owner.a=a
     if(delta<.08&&Math.abs(spin-item.rate)<.1)return
     owner.v=Math.max(0,forward)
     owner.slide=[v.x,v.z];owner.spin=limit(spin,4)
     owner.loose=Math.max(owner.loose||0,clamp(.24+delta*.075,.24,1.65))
     owner.pass=null;owner.blink=0
   }
 }
 function step(dt,safe){
   if(!closePair())return
   stats.steps++
   for(const item of records.values())propose(item,dt)
   // Bound the relative displacement in each contact solve. Keep just
   // two substeps for a queue of vehicles travelling at a similar speed.
   let closing=0
   for(const u of records.values())for(const v of records.values()){
     if(u===v)break
     if(!u.enabled||!v.enabled||distance2(u.p,v.p)>7.2**2)continue
     closing=Math.max(closing,Math.hypot(u.vx-v.vx,u.vz-v.vz))
   }
   const n=clamp(Math.ceil(closing*dt/.065),2,16)
   world.timestep=dt/n
   const impulses=new Map()
   for(let i=0;i<n;i++){
     world.step(events)
     events.drainContactForceEvents(event=>record(event,impulses))
   }
   for(const list of impulses.values())for(const {u,v,x,z,impulse} of list){
     const speed=impulse*(1/u.mass+1/v.mass),length=Math.hypot(x,z)
     if(speed<.08||!length)continue
     // Adjacent substeps and several frames of compression belong to
     // one event, even when the broad phase changes the pair order.
     const previous=u.contacts.get(v)
     u.contacts.set(v,frame);v.contacts.set(u,frame)
     if(speed>1.3&&(previous==null||frame-previous>8))stats.hits++
     impact(u,x/length,z/length,speed)
     impact(v,-x/length,-z/length,speed)
   }
   for(const item of records.values())if(item.enabled)result(item,safe)
 }
 const handles=(u,v)=>records.has(u||s)&&records.has(v)
 return {begin,step,handles,stats,count:()=>world.bodies.len(),dispose(){events.free();world.free();records.clear();parts.clear()}}
}
