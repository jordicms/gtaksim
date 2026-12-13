import {dist} from './geo.js'

function local(p,car,a){
 const x=p[0]-car[0],z=p[1]-car[1],c=Math.cos(a),s=Math.sin(a)
 return [x*s-z*c,x*c+z*s]
}

// A startled walker takes a short step out of the swept path, then regains
// balance before resuming the crossing or the route to the next waypoint.
export function react(w,s,dt,safe){
 if(w.reaction){
   const r=w.reaction
   r.left-=dt
   const stride=Math.min(r.distance,dt*(r.contact?6.5:4.7))
   const q=[w.p[0]+stride*Math.sin(w.a),w.p[1]-stride*Math.cos(w.a)]
   if(stride>0&&safe(q,.23)){
     w.p=q;r.distance-=stride;w.travelled=(w.travelled||0)+stride*.68;w.v=stride/dt
   }else w.v=0
   w.flinch=Math.min(1,r.left*3)*(r.contact?1:.48)
   if(r.left<=0){
     w.a=r.a;w.v=r.v;w.flinch=0;w.reaction=null
     w.untilSafe=s.t+.4
   }
   return true
 }
 if(s.foot||Math.abs(s.speed)<.5||s.t<w.untilSafe||dist(w.p,s.car)>21)return false
 const [f,d]=local(w.p,s.car,s.angle),ahead=f*Math.sign(s.speed)
 const contact=Math.abs(f)<2.57&&Math.abs(d)<1.17
 if(!contact&&(ahead<1.6||ahead>2.65+.42*Math.abs(s.speed)||Math.abs(d)>1.55))return false
 const side=d<0?-1:1
 let a=s.angle+side*Math.PI/2
 // Prefer the kerb, but never step through a wall.
 if(!safe([w.p[0]+Math.sin(a)*.6,w.p[1]-Math.cos(a)*.6],.23))a=s.angle+(s.speed<0?Math.PI:0)
 w.reaction={left:contact?1.55:.88,distance:(contact?2.85:2.28)-Math.abs(d),contact,a:w.a,v:w.v}
 w.a=a;w.flinch=contact?1:.48
 if(contact){s.speed*=.96;s.crash=Math.max(s.crash,.16)}
 return true
}

// Mesh instances register on sector load. Only struck items need updates.
// Retain their pose across sector unloads without retaining the Three scene.
export function furniture(){
 const grid=new Map(),moving=new Set(),changed=new Set()
 const key=(x,z)=>Math.floor(x/12)+10000*Math.floor(z/12)
 const pieces=[]
 function register(kind,x,z,a,draw){
   const k=key(x,z)
   if(!grid.has(k))grid.set(k,[])
   const cell=grid.get(k)
   let item=cell.find(o=>o.x===x&&o.z===z&&o.kind===kind)
   if(!item){
     item={kind,x,z,a,p:[x,z],tilt:0}
     cell.push(item)
   }
   item.draw=draw
   if(item.hit)draw(item)
   return ()=>{if(item.draw===draw)item.draw=null}
 }
 function strike(o,car,a,speed){
   const [f,d]=local(o.p,car,a)
   const bench=o.kind==='Banco',radius=bench?.32:o.kind==='Boreal'?.65:.24
   const w=bench?.76:0
   if(Math.abs(f)>2.27+radius+w*Math.abs(Math.sin(a+o.a))||
      Math.abs(d)>.94+radius+w*Math.abs(Math.cos(a+o.a)))return false
   o.hit=true;changed.add(o)
   o.dir=a+(speed<0?Math.PI:0)+d*.23
   o.speed=Math.min(12,Math.abs(speed)*(bench?.4:.64))
   o.broken=bench&&Math.abs(speed)>10
   if(o.broken){
     for(let i=0;i<7;i++){
       const angle=o.dir+(i-3)*.29
       pieces.push({x:o.x,z:o.z,y:.48,vy:1.6+i%3,dx:Math.sin(angle)*o.speed,dz:-Math.cos(angle)*o.speed,
         a:o.a+i*.09,roll:0,spin:i-3,metal:i>4,age:0})
     }
     if(pieces.length>98)pieces.splice(0,7)
   }else moving.add(o)
   o.draw?.(o)
   return true
 }
 function test(car,a,speed){
   if(Math.abs(speed)<.8)return 0
   const k=key(...car)
   let hits=0
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
     const cell=grid.get(k+i+10000*j)
     if(cell)for(const o of cell)if(!o.hit&&o.draw&&strike(o,car,a,speed))hits++
   }
   return hits
 }
 function tick(s,dt,safe){
   if(!s.foot&&(!s.lab?.pose||s.lab.pose.y-s.lab.height(...s.car)<1)&&test(s.car,s.angle,s.speed)){
     s.crash=Math.max(s.crash,Math.min(.55,Math.abs(s.speed)*.03))
     s.speed*=.93
   }
   for(const v of [...s.traffic,...s.parked])if(v.slide)test(v.p,Math.atan2(v.slide[0],-v.slide[1]),Math.hypot(...v.slide))
   for(const o of moving){
     const q=[o.p[0]+Math.sin(o.dir)*o.speed*dt,o.p[1]-Math.cos(o.dir)*o.speed*dt]
     if(safe(q,.25))o.p=q
     else o.speed=0
     o.tilt=Math.min(Math.PI*.5,o.tilt+dt*4.8)
     o.speed=Math.max(0,o.speed-10*dt)
     o.draw?.(o)
     if(!o.speed&&o.tilt>=Math.PI*.5)moving.delete(o)
   }
   for(let i=pieces.length-1;i>=0;i--){
     const b=pieces[i]
     if((b.age+=dt)>24){pieces.splice(i,1);continue}
     if(!b.y)continue
     b.vy-=12*dt;b.y+=b.vy*dt;b.roll+=b.spin*dt
     b.x+=b.dx*dt;b.z+=b.dz*dt
     if(b.y<0){
       b.y=.005;b.vy*=-.32;b.dx*=.54;b.dz*=.54
       if(b.vy<.65)b.y=b.roll=0
     }
   }
 }
 function reset(){
   for(const o of changed){
     o.hit=o.broken=false;o.p=[o.x,o.z];o.tilt=0;o.draw?.(o)
   }
   moving.clear();changed.clear();pieces.length=0
 }
 return {register,tick,reset,pieces}
}
