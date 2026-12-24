// Plan-view body envelopes in metres, excluding wing mirrors. The traffic
// seed selects the same model as litoral.js. Mass estimates are in tonnes.
import {fleet,streetModel} from './vehicles.js'
export const gt=fleet[0].size
export const body=v=>streetModel(v).size
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]
const axes=a=>[[Math.sin(a),-Math.cos(a)],[Math.cos(a),Math.sin(a)]]
function radius(n,axes,size){
 return Math.abs(dot(n,axes[0]))*size[0]+Math.abs(dot(n,axes[1]))*size[1]
}
export function overlap(p,a,v,first=gt){
 const delta=[v.p[0]-p[0],v.p[1]-p[1]]
 if(dot(delta,delta)>28)return
 const us=axes(a),them=axes(v.a),size=body(v)
 let depth=Infinity,normal
 for(const n of [...us,...them]){
   const gap=dot(n,delta)
   const d=radius(n,us,first)+radius(n,them,size)-Math.abs(gap)
   if(d<=0)return
   if(d<depth){
     depth=d
     normal=gap>=0?n:[-n[0],-n[1]]
   }
 }
 return {depth,normal,us,them,size}
}

const add=(p,n,d)=>[p[0]+n[0]*d,p[1]+n[1]*d]
const limit=(v,m)=>Math.max(-m,Math.min(m,v))
const velocity=(v,f)=>v.slide||[f[0]*v.v,f[1]*v.v]
const stationary=v=>v.parked||v.waiting||v.damage>=1

export function parkedAt(v,x,z,r,size){
 const dx=x-v.p[0],dz=z-v.p[1]
 if(Math.abs(dx)>3+r||Math.abs(dz)>3+r)return false
 const [l,w]=size||body(v),c=Math.cos(v.a),s=Math.sin(v.a)
 return Math.max(0,Math.abs(dx*c+dz*s)-w)**2+Math.max(0,Math.abs(dx*s-dz*c)-l)**2<=r*r
}

// Los aparcados, repartidos en casillas de 16 m. Buscar entre los dos mil de
// la ciudad por cada paso de cada peatón se llevaba media simulación.
// sync() recoloca los que se han movido. Entre un sync y el siguiente nadie
// puede moverlos. near() devuelve los que podrían tocar un círculo de hasta 2 m.
// Con `solo` se repasan únicamente esos: los demás no los ha podido tocar nadie.
export function parkedGrid(){
 const size=16,reach=5+1e-6,none=[]
 let grid=new Map(),known=[],xs=[],zs=[],donde=new Map(),de,ultimo
 const cells=(x,z,use)=>{
   for(let i=Math.floor((x-reach)/size);i<=Math.floor((x+reach)/size);i++)
     for(let j=Math.floor((z-reach)/size);j<=Math.floor((z+reach)/size);j++)use(i+100000*j)
 }
 function insert(v,x,z){cells(x,z,k=>{const l=grid.get(k);if(l)l.push(v);else grid.set(k,[v])})}
 function remove(v,x,z){cells(x,z,k=>{const l=grid.get(k);l.splice(l.indexOf(v),1)})}
 function coloca(v,i){
   const [x,z]=v.p
   if(x===xs[i]&&z===zs[i])return
   remove(v,xs[i],zs[i]);xs[i]=x;zs[i]=z;insert(v,x,z)
 }
 function sync(list,solo){
   if(solo&&de===list&&list.length===known.length&&list.at(-1)===ultimo){for(const v of solo)coloca(v,donde.get(v));return}
   de=list;ultimo=list.at(-1)
   let same=list.length===known.length
   for(let i=0;same&&i<list.length;i++)same=list[i]===known[i]
   if(!same){grid=new Map();known=list.slice();xs=[];zs=[];donde=new Map();for(const v of known){const [x,z]=v.p;donde.set(v,xs.length);xs.push(x);zs.push(z);insert(v,x,z)}return}
   for(let i=0;i<known.length;i++)coloca(known[i],i)
 }
 return {sync,near:(x,z)=>grid.get(Math.floor(x/size)+100000*Math.floor(z/size))??none}
}

// Four independent panels in model space, front, rear, left and right.
// Keep a weighted contact centre per face, even after the total reaches 100%.
export const fittings=fleet[0].fittings
export const brokenAt=.53
export function dent(v,closing,x,z){
 if(closing<=3)return
 const loss=((closing-3)/23)**1.45
 v.damage=Math.min(1,(v.damage||0)+loss)
 const front=Math.abs(z)>=Math.abs(x),face=front?(z<0?0:1):(x<0?2:3)
 const panels=v.panels??=Array(4).fill(null),prior=panels[face]
 const depth=prior?.depth||0,weight=loss/(loss+depth)
 const centre=(prior?.centre||0)*(1-weight)+limit(front?x:z,1)*weight
 panels[face]={depth:Math.min(1,depth+loss),centre,x:front?centre:Math.sign(x),z:front?Math.sign(z):centre}
 v.dentVersion=(v.dentVersion||0)+1
 if(loss>=(v.worst||0)){
   v.worst=loss
   v.dentX=limit(x,1);v.dentZ=limit(z,1)
 }
}

function kick(v,frame,n,delta,dv,closing){
 const [f,right]=frame
 const side=dot(n,right),front=dot(n,f)
 const offset=limit(dot(delta,right)*.5,.9)
 const along=limit(dot(delta,f)*.5,2)
 dent(v,closing,-side-offset*.6,front+along*.22)
 const vel=add(velocity(v,f),n,dv)
 // Lever arm about the centre, with a damped yaw response on tyre contact.
 const yaw=limit((offset*front-along*side)*dv*.42,3.8)
 v.v=Math.max(0,dot(vel,f))
 if(v.slide||stationary(v)||Math.abs(yaw)>.14||Math.abs(dot(vel,right))>.45||dot(vel,f)<0){
   v.slide=vel
   v.spin=limit((v.spin||0)+yaw,4)
   v.loose=Math.max(v.loose||0,Math.min(1.65,.32+Math.abs(dv)*.075))
 }
}

// Integrate independent world velocity while a car spins. The navigator only
// takes over again once the tyres regain grip.
export function glide(v,dt,safe){
 if(!v.slide)return stationary(v)
 const vel=v.slide,speed=Math.hypot(...vel)
 const q=add(v.p,vel,dt),a=v.a+v.spin*dt
 const [f,right]=axes(a)
 if(safe(q,.88,v)&&safe(add(q,f,1.18),.86,v)&&safe(add(q,f,-1.18),.86,v)){
   v.p=q;v.a=a;v.travelled=(v.travelled||0)+speed*dt
 }else{
   dent(v,speed,0,dot(vel,f)>0?-1:1)
   v.slide=null;v.v=v.spin=0
   if(!stationary(v)){v.recover=1.6;v.reroute=true}
   return true
 }
 v.loose-=dt;v.spin*=Math.exp(-2.15*dt)
 const drag=stationary(v)?8.4:5.2
 const factor=Math.max(0,1-drag*dt/Math.max(.001,speed))
 // Tyre friction opposes lateral slip as the body turns. Cap the force
 // so that a broadside skid cannot instantly follow the new heading.
 const scrub=limit(dot(vel,right)*(1-Math.exp(-2.6*dt)),6*dt)
 vel[0]=(vel[0]-scrub*right[0])*factor
 vel[1]=(vel[1]-scrub*right[1])*factor
 v.v=Math.max(0,dot(vel,f))
 if(!factor||(!stationary(v)&&v.loose<=0)){
   v.slide=null;v.spin=0
   if(stationary(v))v.v=0
   else {v.recover=1.6;v.reroute=true}
 }
 return true
}

function resolve(s,lead,v,safe){
 const player=!lead,p=player?s.car:lead.p,first=player?s.vehicle?.size||gt:body(lead)
 if(Math.abs(p[0]-v.p[0])>5.3||Math.abs(p[1]-v.p[1])>5.3)return
 if(s.bridge?.different(lead,v))return
 const c=overlap(p,player?(s.foot?s.parkAngle:s.angle):lead.a,v,first)
 if(!c)return
 const {normal:n,us,them,size}=c
 const fixed=player&&!!s.foot,u=dot(n,us[0])
 const closing=(player?(fixed?0:s.speed*u):dot(velocity(lead,us[0]),n))-dot(velocity(v,them[0]),n)
 // La bici rebota contra un coche. No lo arrastra ni lo deja sin motor.
 const light=player&&!!s.vehicle?.bike
 const locked=stationary(v)&&!v.slide&&(light||closing<6)
 if(closing>0&&!fixed){
   const impulse=closing/((player?Math.max(.18,u*u):1)/first[2]+(locked?0:1/size[2]))
   const delta=[v.p[0]-p[0],v.p[1]-p[1]]
   if(player){
     if(v.trial&&s.lab)s.lab.impact??=Math.abs(s.speed)
     const forward=s.speed-impulse*u/first[2]
     s.speed=s.speed<0?Math.min(0,forward):Math.max(0,forward)
     if(Math.abs(s.speed)<.001)s.speed=0
     if(closing>1.3)s.crash=Math.max(s.crash,Math.min(1,(closing-1.3)/15))
     const side=dot(n,us[1]),offset=dot(delta,us[1])
     if(closing>3){
       // A short lateral kick and counter-yaw leave steering in player control.
       s.skid=limit((s.skid||0)-side*impulse/first[2],5)
       s.yawKick=limit((s.yawKick||0)+(offset*u-dot(delta,us[0])*side)*impulse*.035,1.15)
     }
     dent(s,closing,side+.28*offset,-u)
   }else kick(lead,us,[-n[0],-n[1]],[-delta[0],-delta[1]],impulse/first[2],closing)
   if(!locked)kick(v,them,n,delta,impulse/size[2],light?closing*.35:closing)
 }else if(fixed&&closing>0){
   v.v=0;v.slide=null
 }
 const depth=c.depth+.0005,q=add(p,n,-depth),r=add(v.p,n,depth)
 const canMove=!fixed&&safe(q,light?.36:player?1.12:.84,lead||s)
 if(!locked&&(!canMove||player&&(u*s.speed<0||Math.abs(u)<.45))&&safe(r,.84,v))v.p=r
 else if(canMove){
   if(player)s.car=q
   else lead.p=q
 }
}

export function contacts(s,safe,handled){
 const all=s.traffic.concat(s.cerca??s.parked)
 for(const v of all)if(!handled?.(null,v))resolve(s,null,v,safe)
 // Only displaced vehicles initiate secondary collisions.
 for(let i=0;i<all.length;i++)if(all[i].slide){
   for(let j=0;j<all.length;j++)if(i!==j&&(!all[j].slide||j>i)&&!handled?.(all[i],all[j]))resolve(s,all[i],all[j],safe)
 }
}
