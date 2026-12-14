import {clamp,dist,segment} from './geo.js'
import {visits} from './visits.js'
import {walkLine} from './torreon.js'

// eye level, vertical field of view, initial displacement in fractions
// of the 3:2 print, detail for the caption after the shutter closes.
export const subjects=[
 [4.85,29,.19,-.12,'La curva de los balcones recuerda la proa de un barco.'],
 [5.1,30,-.24,.15,'Tras las columnas se esconde la Biblioteca de la Mar.'],
 [7.6,54,.22,.21,'Una fila de arcos une las dos torres de la fachada.'],
 [8.6,36,-.18,-.22,'La terraza del hotel se abre a la última playa del paseo.']
].map(([height,fov,dx,dy,caption],i)=>{
 const [name,look,,point,parking]=visits[i+1]
 return {name,look,point,parking,height,fov,dx,dy,caption}
})
export const album={
 id:'album',photos:true,title:'Álbum de las villas',cash:160,clock:6*1440+610,
 intro:'Haz cuatro fotos desde Villa El Barco hasta el Voramar y crea una lámina con tus encuadres.',
 steps:subjects.map(v=>[v.parking,'Fotografía '+v.name,false,v.point])
}

function nearest(p,path){
 let best={d:Infinity}
 for(let i=1;i<path.length;i++){
   const q=segment(...p,path[i-1],path[i])
   if(q.d<best.d)best={d:q.d,p:[q.x,q.z],at:i-1+q.t}
 }
 return best
}

// Follow the pedestrian promenade in either direction. The last corner
// goes around the planters at the hotel instead of crossing the beach wall.
export function photoRoute(map){
 const path=[...walkLine(map).reverse(),[-21.74,-1671.8],subjects.at(-1).point]
 return to=>{
   const end=nearest(to,path)
   return p=>{
     const gap=dist(p,to)
     if(gap<=3.2)return gap<.002?[p]:[p,to]
     const start=nearest(p,path),reverse=start.at>end.at
     const middle=path.filter((_,i)=>i>Math.min(start.at,end.at)&&i<Math.max(start.at,end.at))
     if(reverse)middle.reverse()
     return [p,start.p,...middle,end.p,to].filter((v,i,all)=>!i||dist(all[i-1],v)>.002)
   }
 }
}

// The reticle moves with the actual building. Apply the inverse rotation
// of its direction in camera space after looking at the chosen detail.
export function opticsAngles({subject,dx,dy,zoom}){
 const tangent=Math.tan(subject.fov*Math.PI/360)/zoom
 const tilt=Math.atan(2*dy*tangent)
 return {yaw:Math.atan(3*dx*tangent*Math.cos(tilt)),tilt,fov:Math.atan(tangent)*360/Math.PI}
}

export function photos(s,map,jobs,standAt,target,advance,yaw){
 let lens,route
 const active=()=>jobs[s.job]===album
 const near=()=>active()&&!!s.foot&&dist(s.foot,subjects[s.step].point)<=3.2
 function stage(){
   const {point,parking}=subjects[s.step]
   route??=photoRoute(map)
   target({...s.stops[parking],p:point},route(point))
 }
 function jump(){
   if(!active())return
   standAt(s.step+1)
   stage()
 }
 function open(){
   if(!near()||lens||s.dialog)return false
   s.steer=s.speed=0
   const subject=subjects[s.step]
   lens={subject,dx:subject.dx,dy:subject.dy,zoom:1}
   return true
 }
 function move(x,y){
   if(!lens)return
   lens.dx=clamp(lens.dx+x,-.41,.41)
   lens.dy=clamp(lens.dy+y,-.39,.39)
 }
 function center(){
   if(lens)lens.dx=lens.dy=0
 }
 function close(){lens=null}
 function ready(){
   return !!lens&&near()&&Math.hypot(lens.dx*1.5,lens.dy)<=.067
 }
 function shoot(){
   if(!ready())return false
   const {subject}=lens,index=s.step,fresh=!s.records[s.job]
   close()
   advance()
   const next=active()&&subjects[s.step]
   const count=(index+1)+' / '+subjects.length
   s.dialog={
     at:'picture',index,name:subject.name,
     role:count+(next?' · '+album.title:' · Álbum completo'+(fresh?' · +'+album.cash+' €':'')),
     line:subject.caption,options:next?['Ir a '+next.name,'Seguir a pie']:['Ver el álbum','Paseo libre'],
     resolve(i){
       if(!next)return
       if(i===0)jump()
       else{
         const p=s.route.find(p=>dist(p,s.foot)>3)
         if(p)s.angle=yaw(s.foot,p)
       }
     }
   }
   return true
 }
 return {get lens(){return lens},active,stage,jump,open,move,center,close,near,ready,shoot}
}
