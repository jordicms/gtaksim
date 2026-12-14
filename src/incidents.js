import {dist} from './geo.js'
import {dent} from './contact.js'

// Normal traffic is recycled after 225 m. Preserve the final pose and
// damage of stranded vehicles outside that radius, without simulating them.
export function incidents(){
 const away=new Map()
 let cleared=0
 function reset(){away.clear();cleared=0}
 function update(s,p,school){
   const active=[]
   for(const v of s.traffic){
     const d=dist(v.p,p),close=d<225
     if(v.assistance&&d>65&&!v.slide){cleared++;continue}
     if(!v.trial&&v.damage>=1){
       if(close||v.slide)active.push(v)
       else{
         v.claim=null;v.pass=null
         away.set(v,s.t+300)
         if(away.size>24)away.delete(away.keys().next().value)
       }
     }
     else if(close&&(!v.waiting||school||v.trial))active.push(v)
   }
   for(const [v,until] of away){
     if(s.t>=until)away.delete(v)
     else if(dist(v.p,p)<225){
       active.push(v)
       away.delete(v)
     }
   }
   s.traffic=active
 }
 function warning(s){
   if(s.job>=0||s.lab||s.room||s.goal)return
   let close,d=55
   const p=s.player()
   for(const v of s.traffic)if(v.damage>=1&&!v.slide){
     const q=dist(v.p,p)
     if(q<d){d=q;close=v}
   }
   if(!close)return
   if(close.assistance)return 'Taller avisado · Aléjate 65 m'
   if(s.traffic.some(v=>v.pass?.obstacle===close))return 'Espera a que el coche vuelva al carril'
   if(d<=(s.foot?7:13))return Math.abs(s.speed)>.5?'Detente para avisar al taller':'Avería · Puedes pedir asistencia'
   return 'Coche averiado a '+Math.round(d)+' m · Acércate con cuidado'
 }
 function nearby(s){
   if(s.job>=0||s.lab||s.room||s.goal||Math.abs(s.speed)>.5)return
   let near,range=s.foot?7:13
   for(const v of s.traffic)if(v.damage>=1&&!v.slide&&!v.assistance){
     const d=dist(v.p,s.player())
     if(d<range){near=v;range=d}
   }
   return near
 }
 function call(s){
   const v=nearby(s)
   if(!v)return false
   v.assistance=true
   return true
 }
 return {reset,update,nearby,warning,call,away,get cleared(){return cleared}}
}

// A repeatable street event, with the same routes and rules as free play.
// Both approaching cars follow ordinary network links from the first tick.
export function breakdown(s){
 const origin=[-1167.6,-225.7],end=[-1198.9,-89.7]
 const a=Math.atan2(end[0]-origin[0],origin[1]-end[1])
 const at=(d,side)=>[origin[0]+Math.sin(a)*d+Math.cos(a)*side,origin[1]-Math.cos(a)*d+Math.sin(a)*side]
 const stop=s.net.snap(at(18,0),true,true)
 const offset=stop.e.r.w*.235
 function place(d,seed,opposite=false){
   const {e}=s.net.snap(at(d,0))
   const flip=(dist(origin,e.from.p)>dist(origin,e.to.p))!==opposite
   const from=flip?e.to:e.from,to=flip?e.from:e.to
   return {p:at(d,opposite?-offset:offset),a:opposite?a+Math.PI:a,seed,v:6,pace:7.5,e,from,to,offset}
 }
 const passing=place(30,.21),wreck=place(49,.62),other=place(79,.83,true)
 dent(wreck,28,.15,-1)
 wreck.v=0
 s.free();s.time=17*60+17;s.travel(stop)
 s.car=at(18,offset);s.angle=s.parkAngle=a
 s.traffic=[passing,wreck,other]
 return {passing,wreck,other}
}
