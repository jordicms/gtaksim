// Replay the original five missions on the decorated map. After the
// normal start, only use player controls. No warps, repairs or time skips.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {simulation,jobs} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {yaw,move,diff,dist,segment,clamp} from '../src/geo.js'
import {fleet,steeringGain} from '../src/vehicles.js'
import {ahead} from '../src/pursuit.js'
import {overlap} from '../src/contact.js'
import {farcha,keepRight} from './carril.mjs'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const gold=process.argv.includes('--oro'),traffic=process.argv.includes('--trafico')
assert.ok(!(traffic&&gold),'Los retos de oro ya desactivan el tráfico en movimiento')
const cars=process.argv.includes('--todos')?fleet:fleet.slice(0,1)
const fixed=1/60

// Three-point turn in the open space next to L’Almadrava.
function turnAround(s,tick){
 const initial=s.angle
 const steer=[1,-1,1]
 for(const [j,side] of steer.entries()){
   const goal=initial+Math.PI*(j+1)/3
   for(let i=0;i<26;i++)tick({right:side>0,left:side<0})
   for(let i=0;i<420;i++){
     const rem=diff(goal,s.angle)
     const v=Math.abs(s.speed)
     const desired=Math.min(3.2,Math.sqrt(Math.max(0,rem/s.vehicle.lock*10)))
     const enough=rem<=.015
     if(enough&&v<.05)break
     const power=v<desired&&!enough
     tick({right:side>0,left:side<0,up:side>0&&power,down:side<0&&power,brake:enough||v>desired+.1})
   }
 }
 for(let i=0;i<24;i++)tick({brake:true})
}

// Match the speed of the car ahead. When meeting an oncoming car at
// walking speed, check the swept body before inching forward.
function follow(s,steering,target){
 for(const other of s.traffic){
   const gap=dist(s.car,other.p)
   if(gap>24)continue
   const a=diff(yaw(s.car,other.p),s.angle)
   const along=gap*Math.cos(a),across=gap*Math.sin(a)
   if(along<=.9)continue
   const turn=other.a-s.angle
   const width=Math.abs(Math.sin(turn))*2.35+Math.abs(Math.cos(turn))*.97
   if(Math.abs(across)>width+s.vehicle.size[1]+.12)continue
   if(s.speed<1.6){
     const risk=[.25,.55,1,1.5,2].some(d=>{
      const x=move(s.car,s.angle+steering*d/3,d)
      return overlap(x,s.angle+2*steering*d/3,other,s.vehicle.size)
     })
     if(!risk&&Math.abs(across)>1.64&&Math.cos(turn)<.4){target=Math.min(target,1.25);continue}
   }
   const pace=Math.max(0,other.v*Math.cos(turn))
   const wanted=pace+(along-6.65)*1.21
   target=Math.min(target,Math.max(0,wanted))
 }
 return target
}

function controls(s,path,k,q,step,pace,gap){
 const p=s.player(),car=s.vehicle
 if(s.foot){
   const e=diff(yaw(p,ahead(path,k,q,1.8)),s.angle)
   const err=e-s.steer*.16
   return {left:err<-.025,right:err>.025,up:gap>1.3&&Math.abs(e)<1,run:true}
 }
 const circle=farcha(p)<14
 let aim=ahead(path,k,q,circle?2.45:clamp(Math.abs(s.speed)*.43,2.95,6.1))
 // The first short link projects the car onto the road and is not
 // a turn. At a sharp junction without a guide arc, start steering
 // early enough to stay on our side of the outgoing road.
 if(traffic&&k>0&&k+2<path.length&&!circle&&dist(path[k+1],path[k+2])>7){
   const bend=Math.abs(diff(yaw(path[k],path[k+1]),yaw(path[k+1],path[k+2])))
   if(bend>1.31&&bend<2.08&&dist(p,path[k+1])<8){
     const reach=Math.min(8,(1/car.lock+.86)*Math.tan(bend*.5)+1.62)
     const q2=ahead(path,k,q,reach)
     if(s.safe(q2,car.size[1]+.23))aim=q2
   }
 }
 // Keep a little more room for the opposing lane on a narrow bend.
 if(traffic&&s.traffic.some(v=>{
   const dx=v.p[0]-p[0],dz=v.p[1]-p[1],x=Math.cos(s.angle),z=Math.sin(s.angle)
   const side=dx*x+dz*z,along=dx*z-dz*x
   return v.e&&!v.e.r.one&&v.e.r.w<5.4&&side< -1.32&&side> -2.65&&along> -1&&along<10&&Math.cos(v.a-s.angle)<-.925
 })){
   const q=move(aim,yaw(path[k],path[k+1]),0,.16)
   if(s.safe(q,car.size[1]+.2))aim=q
 }
 const a=diff(yaw(p,aim),s.angle)
 let target=Math.min(pace,Math.sqrt(Math.max(0,16*(gap-(step[2]?0:3.75)))))
 // Bound the squared speed on the next bend, leaving room to brake.
 let length=dist([q.x,q.z],path[k+1])
 for(let n=k+1;n<path.length-1&&length<43;n++){
   const [u,v,w]=[path[n-1],path[n],path[n+1]]
   const turn=Math.abs(diff(yaw(u,v),yaw(v,w)))
   const curvature=2*Math.abs(Math.sin(turn))/Math.max(.15,dist(u,w))
   if(curvature>.018||turn>.35){
     const safe=turn>.74?(gold?15:13):Math.max(gold?17:14,(gold?4.35:3.8)/curvature)
     target=Math.min(target,Math.sqrt(safe+15*Math.max(0,length-3.5)))
   }
   length+=dist(v,w)
 }
 if(Math.abs(s.steer)>.36||Math.abs(a)>.31)target=Math.min(target,gold?4.55:4.2)
 if(circle||step[0]===13&&gap<28)target=Math.min(target,3.45)
 if(!step[2]&&gap<5.4)target=0
 if(traffic)target=follow(s,a,target)
 const curve=2*Math.sin(a)/Math.max(.7,dist(p,aim))
 const err=curve*Math.max(1/steeringGain(car,s.speed),s.speed/car.yaw)-s.steer
 return {up:s.speed<target,brake:s.speed>target+.24,right:err>.055,left:err<-.055}
}

function play(car,index){
 const s=simulation(map,()=>{},{},{id:car.id})
 // Keep parked cars, scheduled crossings and school queues in every run.
 if(!traffic&&!gold)s.net.nearby=()=>[]
 const job=jobs[index]
 // Fixed cruise targets in m/s for each traffic replay. The actual
 // driver brakes for other vehicles, bends and pickup points.
 const cruise={maleta:14.5,timbre:11,'ultimo-pase':12.5,punta:12.5}
 const pace=gold?30:traffic?cruise[job.id]:14.5
 s.start(index,gold)
 if(job.tower)s.toggle()
 let driven=0,stuck=0,moving=0
 const status=()=>car.name+' · '+job.id+' · '+s.step+' · '+s.near.e.r.name+' · '+s.player().map(n=>n.toFixed(2)).join(', ')+' · '+s.t.toFixed(2)+' s'
 function tick(keys){
   const prev=s.player()
   s.tick(fixed,keys)
   const d=dist(prev,s.player())
   driven+=d
   stuck=d<.0002?stuck+1:0
   if(stuck>35*60||s.damage>0)assert.fail(status()+' · daños '+s.damage)
   if(s.traffic.length>moving)moving=Math.max(moving,s.traffic.filter(v=>!v.waiting).length)
 }
 for(const [j,step] of job.steps.entries()){
   assert.equal(s.job,index,status())
   assert.equal(s.step,j,status())
   if(index===0&&j===2)turnAround(s,tick)
   const path=s.route.filter((v,k,p)=>!k||dist(v,p[k-1])>.05)
   assert.ok(path.length>1,status())
   if(traffic&&!s.foot)keepRight(s,path)
   const end=s.goal.p
   let k=0
   const proj=i=>segment(...s.player(),path[i],path[i+1])
   for(let iter=0;iter<60*600&&s.step===j&&s.job===index;iter++){
     while(k<path.length-2&&proj(k).d>=proj(k+1).d)k++
     const q=proj(k)
     if(q.d>8)assert.fail(status()+' · fuera de la guía')
     tick(controls(s,path,k,q,step,pace,dist(s.player(),end)))
   }
 }
 assert.equal(s.job,-1,status())
 assert.ok(s.records[index],status())
 if(traffic)assert.ok(moving>0,status())
 if(gold){
   assert.equal(moving,0)
   assert.equal(s.dialog?.name,'Medalla de oro',status())
   assert.ok(s.records[index]<=job.gold)
 }
 return {coche:car.name,misión:job.id,metros:+driven.toFixed(2),segundos:+s.t.toFixed(2),
   límite:(gold?job.gold:job.time)||'—',tráfico:moving,daños:s.damage}
}
for(const car of cars)console.table((gold?[1,3]:[0,1,2,3,4]).map(i=>play(car,i)))
