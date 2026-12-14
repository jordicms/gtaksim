import {clamp,dist} from './geo.js'
import {fleet} from './vehicles.js'

const marks=[25,260,540,755,1000,1280,1530,1800,2070,2340,2640,2936]
export const uphill={
 id:'bartolo',title:'Subida al Bartolo',hill:true,cash:480,clock:6*1440+8*60+17,
 intro:'2,94 km a pista cerrada. Cruza doce arcos y compite contra tu mejor subida con cada coche.',
 steps:marks.map((m,i)=>[i,i===marks.length-1?'Cruza la meta':'Pasa bajo el arco '+(i+1)])
}
export const climbKey='brisa-bartolo-1'
const period=200,limit=9000
export function timeLabel(ms){
 const hundredths=Math.floor(ms/10)
 const two=i=>String(i).padStart(2,'0')
 return two(Math.floor(hundredths/6000))+':'+two(Math.floor(hundredths/100)%60)+','+two(hundredths%100)
}
export function splitLabel(ms){
 return (ms>0?'+':ms<0?'−':'±')+(Math.abs(ms)/1000).toFixed(2).replace('.',',')+' s'
}
export function loadBests(source){
 const all={}
 for(const {id} of fleet){
   const {splits,trail}=source?.[id]||{}
   if(!Array.isArray(splits)||splits.length!==marks.length||
     !splits.every((ms,i)=>Number.isSafeInteger(ms)&&ms>(splits[i-1]||0)))continue
   const valid=Array.isArray(trail)&&trail.length%3===0&&trail.length<=limit*3&&
     trail.every(n=>Number.isSafeInteger(n)&&Math.abs(n)<160000)
   all[id]={splits,trail:valid?trail:[]}
 }
 return all
}

const point=q=>[q.x,q.z]
const angle=q=>Math.atan2(q.nz,q.nx)
const lerp=(a,b,t)=>a+(b-a)*t
const difference=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))

// Quantise positions relative to the starting line, in centimetres. A replay
// is visual only, never registered with traffic or the collision solver.
export function playback(trail,start,ms){
 if(!trail?.length||ms<0)return null
 const i=Math.floor(ms/period)*3
 if(i>=trail.length)return null
 const frame=j=>({p:[start[0]+trail[j]/100,start[1]+trail[j+1]/100],a:trail[j+2]/1000})
 const from=frame(i)
 if(i+3>=trail.length)return from
 const to=frame(i+3),t=ms/period-i/3
 // A recovery can move the car back several bends in a single frame.
 if(dist(from.p,to.p)>10)return from
 return {p:from.p.map((x,k)=>lerp(x,to.p[k],t)),a:from.a+difference(to.a,from.a)*t}
}

export function course(profile){
 const {points,step}=profile
 const path=points.map(point)
 const at=i=>({p:path[i],a:angle(points[i]),m:points[i].s,i})
 const gates=marks.map(m=>at(Math.min(points.length-2,Math.round(m/step))))
 const turns=[]
 for(let i=6;i<points.length-6;i++){
   const turn=difference(angle(points[i+5]),angle(points[i-5]))
   if(Math.abs(turn)<.58)continue
   const prev=turns.at(-1),m=points[i].s
   if(prev&&prev.end>m-8&&prev.turn*turn>0){
     prev.end=m
     if(Math.abs(turn)>Math.abs(prev.turn))prev.turn=turn
   }else turns.push({m,turn,end:m})
 }
 return {path,start:at(0),gates,turns,length:gates.at(-1).m}
}

export function ascent(s,profile,repair,target,notify,done){
 const {path,start,gates,turns,length}=course(profile)
 const trail=[],splits=[]
 let elapsed=0,previous=0
 const race={gates,length,running:false,elapsed:0,metres:0,away:0,ghost:null,penalty:0,
   get best(){return s.bests[s.vehicle.id]},
   get gate(){return gates[s.step]},
   reset,stage,tick,instruction}
 function instruction(){
   if(!race.running)return 'Acelera para iniciar la subida'
   if(race.away)return 'Vuelve a la pista · Rescate en '+Math.ceil(2-race.away)+' s'
   if(length-race.metres<61)return 'Meta · Reduce la velocidad'
   const bend=turns.find(t=>t.end>=race.metres-3&&t.m-race.metres<74)
   if(bend){
     const gap=Math.max(0,Math.round(bend.m-race.metres))
     const direction=bend.turn<0?'← Izquierda':'Derecha →'
     return direction+(Math.abs(bend.turn)>1.16?' cerrada':'')+(gap>3?' · '+gap+' m':'')
   }
   return 'Hasta meta · '+Math.round(length-race.metres).toLocaleString('es-ES')+' m'
 }
 function stage(){
   const gate=race.gate
   target(gate,p=>{
     // Always follow the piste, even when two hairpins are much closer
     // than the distance along the road between them.
     const i=Math.floor(race.metres/profile.step)+1
     const section=path.slice(i,gate.i+1)
     return section.length?[p,...section]:[p,gate.p]
   })
 }
 function reset(){
   const checkpoint=gates[s.step-1]||start
   s.car=checkpoint.p.slice();s.near=s.net.snap(s.car)
   s.angle=s.parkAngle=checkpoint.a;s.speed=0
   repair();s.furniture.scraps.length=0
   previous=race.metres=checkpoint.m;race.away=0
   if(race.running){
     elapsed+=5000;race.penalty+=5000;race.elapsed=Math.round(elapsed)
     notify('Vuelta al último control · +5 s')
   }
   stage()
 }
 function sample(){
   const [x,z]=s.car,a=difference(s.angle,0)
   while(trail.length/3<limit&&trail.length/3*period<=elapsed){
     trail.push(Math.round(100*(x-start.p[0])),Math.round(100*(z-start.p[1])),Math.round(1000*a))
   }
   const best=race.best
   race.ghost=best&&race.elapsed<=best.splits.at(-1)?playback(best.trail,start.p,elapsed):null
 }
 function tick(dt,keys){
   if(!race.running){
     if(!keys.up&&!keys.down)return
     race.running=true
   }
   elapsed+=dt*1000;race.elapsed=Math.round(elapsed)
   sample()
   const hit=profile.nearest(...s.car)
   const m=hit?lerp(hit.edge.a.s,hit.edge.b.s,hit.t):Infinity
   // Project onto consecutive stretches only. A shortcut across a hairpin
   // or a skipped arch cannot award a split, even after rejoining the road.
   const last=gates[s.step-1]?.m||0
   if(!hit||hit.d>4.1||m<last-22||Math.abs(m-previous)>6+Math.abs(s.speed)*dt||
     m>=race.gate.m&&hit.d>2.42){
     race.away+=dt
     if(race.away>=2)reset()
     return
   }
   race.away=0;race.metres=m
   const from=previous
   previous=m
   if(m<race.gate.m||s.speed<=0)return
   const t=clamp((race.gate.m-from)/Math.max(.00001,m-from),0,1)
   const ms=Math.round(elapsed-1000*dt*(1-t))
   splits.push(ms)
   const best=race.best,delta=best?ms-best.splits[s.step]:null
   if(s.step+1===gates.length){
     const improved=!best||delta<0
     if(improved){
       s.bests[s.vehicle.id]={splits,trail:elapsed>limit*period?[]:trail}
       s.onBest?.(s.bests)
     }
     done(ms,improved,delta,race.penalty)
     return
   }
   s.step++;stage()
   notify('Control '+s.step+' · '+timeLabel(ms)+(best?' · '+splitLabel(delta):''))
 }
 return race
}
