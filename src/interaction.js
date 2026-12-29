import {fittings,brokenAt} from './contact.js'
import {bindProp} from './impactView.js'
import {rung} from './bici.js'

const medidas=[2.27,.94]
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
 if(s.t<w.untilSafe)return false
 let nearest
 function approach(p,a,speed,[l,width]=[2.27,.94],traffic,warned=0){
   if(Math.abs(speed)<.5||Math.abs(w.p[0]-p[0])>21||Math.abs(w.p[1]-p[1])>21)return
   const [f,d]=local(w.p,p,a),ahead=f*Math.sign(speed)
   const contact=Math.abs(f)<l+.3&&Math.abs(d)<width+.23
   if(!contact&&(ahead<1.6||ahead>l+.38+.42*Math.abs(speed)+warned||Math.abs(d)>width+.61))return
   // En una curva, la tangente puede apuntar a la acera aunque
   // el coche siga su carril. Solo rectificar la anticipación.
   if(!contact&&traffic&&w.mark?.misses?.(traffic,w.p,width+.61))return
   const time=contact?0:Math.max(0,ahead-l-.3)/Math.abs(speed)
   if(!nearest||time<nearest.time)nearest={p,a,speed,d,contact,time}
 }
 if(!s.foot&&!s.bridge?.different(w,s))approach(s.car,s.angle,s.speed,s.vehicle?.size,undefined,rung(s)?8:0)
 for(const v of s.traffic){
   // Lo mismo que mira approach antes de nada; casi todos quedan lejos.
   if(Math.abs(w.p[0]-v.p[0])>21||Math.abs(w.p[1]-v.p[1])>21||s.bridge?.different(w,v))continue
   if(v.slide)approach(v.p,Math.atan2(v.slide[0],-v.slide[1]),Math.hypot(...v.slide))
   else approach(v.p,v.a,v.v,undefined,v)
 }
 if(!nearest)return false
 const {p,a:angle,speed,d,contact}=nearest
 const side=d<0?-1:1
 let a=angle+side*Math.PI/2
 // Prefer the kerb, but never step through a wall.
 if(!safe([w.p[0]+Math.sin(a)*.6,w.p[1]-Math.cos(a)*.6],.23))a=angle+(speed<0?Math.PI:0)
 w.reaction={left:contact?1.55:.88,distance:(contact?2.85:2.28)-Math.abs(d),contact,a:w.a,v:w.v}
 w.a=a;w.flinch=contact?1:.48
 if(contact&&p===s.car){slow(s,s.vehicle?.bike?.4:.96);s.crash=Math.max(s.crash,.16)}
 return true
}

function slow(s,factor){
 if(s.lab?.engine)s.lab.engine.slow(factor)
 s.speed*=factor
}

// Mesh instances register on sector load. Only struck items need updates.
// Retain their pose across sector unloads without retaining the Three scene.
export function furniture(){
 const grid=new Map(),moving=new Set(),changed=new Set()
 const key=(x,z)=>Math.floor(x/12)+10000*Math.floor(z/12)
 const pieces=[],scraps=[]
 // `i`: qué pieza es para `draw`. Así una función sirve para toda una malla.
 function apunta(kind,x,z,a,draw,i=0){
   const k=key(x,z)
   if(!grid.has(k))grid.set(k,[])
   const cell=grid.get(k)
   let item=cell.find(o=>o.x===x&&o.z===z&&o.kind===kind)
   if(!item){
     item={kind,x,z,a,p:[x,z],tilt:0}
     cell.push(item)
   }
   item.draw=draw;item.i=i
   if(item.hit)draw(item)
   return item
 }
 // Otra malla puede haberse quedado ya con la pieza.
 function suelta(item,draw,i=0){
   if(item.draw!==draw||item.i!==i)return
   item.draw=null
   if(!item.hit)forget(item)
 }
 function register(kind,x,z,a,draw){
   const item=apunta(kind,x,z,a,draw)
   return ()=>suelta(item,draw)
 }
 function forget(item){
   const k=key(item.x,item.z),cell=grid.get(k)
   if(!cell)return
   const i=cell.indexOf(item)
   if(i>=0)cell.splice(i,1)
   if(!cell.length)grid.delete(k)
 }
 function strike(o,car,a,speed,size=medidas){
   const length=size[0],width=size[1],bench=o.kind==='Banco',radius=bench?.32:o.kind==='Boreal'?.65:.24
   const w=bench?.76:0,x=o.p[0]-car[0],z=o.p[1]-car[1],reach=length+width+2*(radius+w)
   if(Math.abs(x)>reach||Math.abs(z)>reach)return false
   const c=Math.cos(a),r=Math.sin(a),f=x*r-z*c,d=x*c+z*r
   if(Math.abs(f)>length+radius+w*Math.abs(Math.sin(a+o.a))||
      Math.abs(d)>width+radius+w*Math.abs(Math.cos(a+o.a)))return false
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
 // En bici los bancos y las papeleras paran o desvían, no vuelan.
 function blocks(p,r){
   const k=key(...p)
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
     const cell=grid.get(k+i+10000*j)
     if(cell)for(const o of cell){
       if(o.hit||!o.draw)continue
       const x=p[0]-o.x,z=p[1]-o.z,bench=o.kind==='Banco'
       const along=Math.abs(x*Math.cos(o.a)-z*Math.sin(o.a)),across=Math.abs(x*Math.sin(o.a)+z*Math.cos(o.a))
       if(Math.hypot(Math.max(0,along-(bench?.76:0)),across)<r+(bench?.26:.16))return true
     }
   }
   return false
 }
 function test(car,a,speed,size){
   if(Math.abs(speed)<.8)return 0
   const k=key(...car)
   let hits=0
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
     const cell=grid.get(k+i+10000*j)
     if(cell)for(const o of cell)if(!o.hit&&o.draw&&strike(o,car,a,speed,size))hits++
   }
   return hits
 }
 function tick(s,dt,safe){
   if(s.panels)for(const [face,part] of (s.vehicle?.fittings||fittings).entries()){
     const panel=s.panels[face===4?0:face]
     if(!panel||panel.depth<brokenAt||s.detached&(1<<face))continue
     s.detached|=1<<face
     const {x,y,z}=part,a=s.angle,c=Math.cos(a),r=Math.sin(a)
     const forward=s.speed*.62-z*1.6,side=x*3+(panel.centre<0?-1:1)*1.8
     scraps.push({face,model:s.vehicle?.id,x:s.car[0]+x*c-z*r,z:s.car[1]+x*r+z*c,y,
       dx:forward*r+side*c,dz:-forward*c+side*r,vy:1.75,age:0,a:-a,spin:side*2.7,roll:0})
   }
   if(!s.foot&&!s.vehicle?.bike&&(!s.lab?.pose||s.lab.pose.y-s.lab.height(...s.car)<1)&&test(s.car,s.angle,s.speed,s.vehicle?.size)){
     s.crash=Math.max(s.crash,Math.min(.55,Math.abs(s.speed)*.03))
     slow(s,.93)
   }
   for(const group of [s.traffic,s.cerca??s.parked])for(const v of group){
     if(v.slide)test(v.p,Math.atan2(v.slide[0],-v.slide[1]),Math.hypot(...v.slide))
     else if(v.v)test(v.p,v.a,v.v)
   }
   for(const o of moving){
     const q=[o.p[0]+Math.sin(o.dir)*o.speed*dt,o.p[1]-Math.cos(o.dir)*o.speed*dt]
     if(safe(q,.25))o.p=q
     else o.speed=0
     o.tilt=Math.min(Math.PI*.5,o.tilt+dt*4.8)
     o.speed=Math.max(0,o.speed-10*dt)
     o.draw?.(o)
     if(!o.speed&&o.tilt>=Math.PI*.5)moving.delete(o)
   }
   for(const group of [pieces,scraps])for(let i=group.length-1;i>=0;i--){
     const b=group[i]
     if((b.age+=dt)>24){group.splice(i,1);continue}
     if(!b.y)continue
     b.vy-=12*dt;b.y+=b.vy*dt;b.roll+=b.spin*dt
     const q=[b.x+b.dx*dt,b.z+b.dz*dt]
     if(safe(q,.09)){b.x=q[0];b.z=q[1]}
     else {b.dx*=-.2;b.dz*=-.2}
     if(b.y<0){
       b.y=.005;b.vy*=-.32;b.dx*=.54;b.dz*=.54
       if(b.vy<.65)b.y=b.roll=0
     }
   }
 }
 function reset(){
   for(const o of changed){
     o.hit=o.broken=false;o.p=[o.x,o.z];o.tilt=0;o.draw?.(o)
     if(!o.draw)forget(o)
   }
   moving.clear();changed.clear();pieces.length=scraps.length=0
 }
 const registro={register,apunta,suelta,tick,reset,blocks,pieces,scraps,engancha:(mesh,i,matrix)=>bindProp(mesh,i,matrix,registro)}
 return registro
}
