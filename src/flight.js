import {axis} from './motion.js'
import {clamp,diff,dist,move,yaw} from './geo.js'
import {gate,gateWalk,planeStand,runwayPoint,standAngle,stripAngle} from './airfield.js'
import {outbound,rollStart,release,sightseeing,turnInland,excursion,approachPoint,approach,touch,rollEnd,backToStand,joinHeadings} from './airPath.js'

const g=9.81
const launchSpeed=27,cruise=46
const approachSpeed=33
const approachHeight=64
const step=(a,b,d)=>a+clamp(b-a,-d,d)
const smooth=t=>t*t*(3-2*t)
const fromRunway=t=>({p:runwayPoint(t),a:stripAngle,k:0})
const position=(f,q)=>{f.p=q.p;f.a+=diff(q.a,f.a);return q.k}
const started=f=>f.mode!=='stand'
const flightZone=(p)=>p[0]<-3650||p[0]>3260||p[1]<-3120||p[1]>7490
export const atPlane=s=>!!(s.hasAirport&&s.foot&&!s.flight&&!s.room&&!s.race&&!s.dialog&&dist(s.foot,planeStand)<6.4)
export const byGate=s=>!!(s.hasAirport&&!s.flight&&(s.job===-1||atPlane(s))&&dist(s.player(),gate)<114)
export const atParking=s=>!!(s.hasAirport&&!s.foot&&!s.tour&&!s.flight&&!s.dialog&&s.job===-1&&
  (!s.goal||s.goal.airfield)&&Math.abs(s.speed)<.25&&dist(s.car,gate)<8.6)
export const routeMode=f=>f?.mode==='cruise'||f?.mode==='outgoing'
export const steering=f=>!!f&&(routeMode(f)||f.mode==='manual')
const names={stand:'Avioneta · El Pinar',taxi:'Rodaje a pista',roll:'Despegue',outgoing:'Hacia el Gurugú',manual:'Vuelo libre',home:'Regreso al Grau',final:'Aproximación',rollout:'Aterrizaje',park:'Rodaje al aparcamiento'}
export function flightName(f){
 return names[f.mode]||sightseeing[f.leg]?.[2]||'Costa de Benicàssim'
}
export function flightPrompt(f,touch){
 const action=touch?'Palanca arriba':'W',guide=touch?'Paseo guiado':'G',land=touch?'Volver':'R'
 if(!started(f))return action+' para despegar · '+guide+(touch?' por la costa':' para recorrer la costa')
 if(f.requested)return 'Regreso al aeródromo tras despegar'
 if(f.mode==='taxi'||f.mode==='roll')return 'Salida asistida · '+(f.guided?'Vuelo guiado':guide+' para volar con guía')
 if(f.mode==='home'||f.mode==='final')return 'Aterrizaje asistido · '+Math.ceil(f.remaining)+' m'
 if(f.mode==='rollout'||f.mode==='park')return 'Hasta la plataforma · '+(touch?'Bajar':'E')+' al parar'
 if(f.guided)return touch?'Toca Pilotar o gira para tomar el control':'A o D para pilotar · R para volver'
 return touch?'Palanca izquierda para girar y cambiar de altura':'A D girar · W S altura · '+land+' volver'
}

// Offer a guided walk back only if the parked car is by the entrance
// and every point across the apron and the two gate pillars is clear.
function returnPath(s){
 if(dist(s.car,gate)>16.44)return null
 const entry=gateWalk[1],d=dist(s.car,entry)
 const path=d>4.5?[s.foot,entry,move(s.car,yaw(s.car,entry),3.7)]:
   [s.foot,move(s.car,yaw(s.car,s.foot),3.7)]
 for(let i=1;i<path.length;i++){
   const a=path[i-1],b=path[i],bearing=yaw(a,b)
   for(let j=0;j<dist(a,b);j+=.22)if(!s.walkable(move(a,bearing,j),.42))return null
   if(!s.walkable(b,.42))return null
 }
 return path
}
export const canWalkBack=s=>!!(s.airReturn&&atPlane(s)&&dist(s.foot,s.airReturn[0])<1.46)

// A pilot steering straight at a ridge needs clearance before the next
// turn reveals it. Propagate a climbable slope from every terrain sample
// instead of reacting only to points on the current heading.
export function flightFloor(height){
 const cell=36,left=-4284,top=-3708,cols=167,rows=332
 const grid=new Float32Array(cols*rows)
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const h=height(left+i*cell,top+j*cell)
   grid[j*cols+i]=Math.max(76,h+60,Math.min(110,h+76))
 }
 const slope=cell*.155,diagonal=slope*Math.SQRT2
 function sweep(sign){
   const stride=sign*cols
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
     const n=sign>0?j*cols+i:grid.length-1-j*cols-i
     let h=grid[n]
     if(i)h=Math.max(h,grid[n-sign]-slope)
     if(j){
       h=Math.max(h,grid[n-stride]-slope)
       if(i)h=Math.max(h,grid[n-stride-sign]-diagonal)
       if(i<cols-1)h=Math.max(h,grid[n-stride+sign]-diagonal)
     }
     grid[n]=h
   }
 }
 sweep(1);sweep(-1)
 return ([x,z])=>{
   const u=clamp((x-left)/cell,0,cols-1.0001),v=clamp((z-top)/cell,0,rows-1.0001)
   const i=Math.floor(u),j=Math.floor(v),t=u-i,r=v-j
   const line=k=>grid[k*cols+i]*(1-t)+grid[k*cols+i+1]*t
   return line(j)*(1-r)+line(j+1)*r
 }
}

export function boarding(s,height,notify){
 // Keep the parked car and its heading. Returning on foot never changes
 // the car's position, its damage or the selected model.
 let origin,clearance
 function board(){
   if(!atPlane(s))return false
   origin=s.foot.slice()
   clearance??=flightFloor(height)
   s.free()
   s.physics.clear()
   s.speaker=null;s.steer=s.skid=s.yawKick=s.speed=0
   s.traffic=[];s.people=[];s.extras=[];s.event=''
   s.flight={mode:'stand',p:planeStand.slice(),a:standAngle,h:0,y:0,bank:0,pitch:0,v:0,engine:0,
     metres:0,t:0,progress:0,guided:false,leg:0,completed:0,requested:false}
   s.angle=standAngle
   s.onFlight?.(true)
   notify('Avioneta lista · Elige vuelo libre o paseo guiado')
   return true
 }
 function leave(quiet=false){
   if(!s.flight)return
   s.flight=null
   s.foot=origin
   s.airReturn=quiet?null:returnPath(s)
   s.angle=yaw(origin,s.airReturn?.[1]||s.car);s.speed=s.steer=0
   s.near=s.net.snap(origin)
   s.onFlight?.(false)
   if(!quiet)notify('En la plataforma · Sigue el camino hasta el coche')
 }
 function mode(f,name){
   f.mode=name;f.progress=0
 }
 function guide(f,n){
   if(n>=sightseeing.length)return home(f)
   const [q,a]=sightseeing[n]
   f.path=joinHeadings(f.p,f.a,q,a)
   f.leg=n
   mode(f,f.guided?'cruise':'outgoing')
 }
 function home(f){
   // Descend gradually even if a high aircraft asks for a return on
   // short final. An extra orbit supplies room to lose height.
   const path=joinHeadings(f.p,f.a,approachPoint,stripAngle)
   const radius=241,lap=2*Math.PI*radius,p=f.p,a=f.a,centre=move(p,a,0,radius)
   const extra=Math.ceil(Math.max(0,(f.h-approachHeight)*6-path.length)/lap)*lap
   f.path={length:path.length+extra,at(t){
     if(t>=extra)return path.at(t-extra)
     const angle=a+t/radius
     return {p:move(centre,angle,0,-radius),a:angle,k:1/radius}
   }}
   f.guided=false;f.requested=false;f.remaining=f.path.length+touch-approach
   f.level=f.h
   mode(f,'home')
 }
 function back(){
   const f=s.flight
   if(!f)return
   if(!started(f))return leave()
   if(steering(f)){
     home(f);notify('De vuelta a El Pinar · Aterrizaje asistido')
   }else if(['taxi','roll'].includes(f.mode)){
     f.requested=true;f.guided=false
     notify('El vuelo volverá al aeródromo tras despegar')
   }else notify('Volviendo a la plataforma')
 }
 function depart(){
   if(s.flight?.mode==='stand')mode(s.flight,'taxi')
 }
 function tour(){
   const f=s.flight
   if(!f)return
   if(!started(f)){f.guided=true;mode(f,'taxi');return}
   if(steering(f)){
     if(f.guided){f.guided=false;mode(f,'manual')}
     else{
       f.guided=true
       if(f.mode==='outgoing')f.mode='cruise'
       else guide(f,excursion(f.p))
     }
   }else if(f.mode==='taxi'||f.mode==='roll'){
     f.requested=false;f.guided=!f.guided
   }else return
   notify(f.guided?'Paseo guiado hasta Voramar y vuelta':'Vuelo libre')
 }
 function advance(dt,k){
   const f=s.flight
   const turn=axis(k.right,k.left)
   const lift=axis(k.up,k.down)
   const before=f.p,old=f.h
   let bank=0
   f.t+=dt
   if(k.up)depart()
   if(f.mode==='stand'){
     f.engine=step(f.engine,.15,dt*.47)
     return
   }
   const next=(v,rate)=>{f.v=step(f.v,v,dt*rate);f.progress+=dt*f.v}
   if(f.mode==='taxi'){
     next(f.progress<177?11:7,3.8)
     position(f,outbound.at(f.progress))
     if(f.progress>=outbound.length)mode(f,'roll')
   }else if(f.mode==='roll'){
     next(42,3.9)
     position(f,fromRunway(rollStart+Math.min(f.progress,release-rollStart)))
     f.h+=dt*Math.max(0,Math.min(7.4,(f.v-launchSpeed)*.63))
     if(rollStart+f.progress>=release){
       if(f.requested)home(f)
       else guide(f,0)
     }
   }else if(f.mode==='final'){
     next(launchSpeed,1.35)
     const d=Math.min(touch,approach+f.progress)
     f.remaining=touch-d
     position(f,fromRunway(d))
     // Flare gently over the last part of the runway.
     const slope=f.lineHeight/(touch-approach-14)
     f.h=slope*(f.remaining<28?f.remaining**2/56:f.remaining-14)
     if(d>=touch){f.h=0;mode(f,'rollout')}
   }else if(f.mode==='rollout'){
     next(6.7,4.7)
     position(f,fromRunway(Math.min(rollEnd,touch+f.progress)))
     if(touch+f.progress>=rollEnd)mode(f,'park')
   }else if(f.mode==='park'){
     const left=backToStand.length-f.progress
     next(Math.min(left<47?4.7:10.4,Math.sqrt(Math.max(0,left)*4.9)),3.45)
     position(f,backToStand.at(f.progress))
     if(left<.035||f.progress>=backToStand.length){
       position(f,backToStand.at(backToStand.length))
       f.completed++;f.v=0
       mode(f,'stand')
       notify('En la plataforma · Baja de la avioneta o vuelve a volar')
     }
   }else{
     if(routeMode(f)&&(turn||k.down||k.brake||f.guided&&k.up)){
       f.guided=false;mode(f,'manual')
     }
     if(f.mode==='manual'){
       // Coordinated turns. The bank takes time to build and to level
       // again, and the turn radius increases with airspeed.
       next(k.brake?32:k.run?58:cruise,4.5)
       bank=turn*.81
       f.a+=dt*g*Math.tan(f.bank)/f.v
       f.p=move(f.p,f.a,f.v*dt*Math.cos(f.pitch))
       const floor=clearance(f.p)
       const floorRate=clamp((floor-f.h)*.8,-11.7,11.7)
       const target=clamp(lift*11.7,floorRate,Math.max(floorRate,Math.min(11.7,(Math.max(260,floor+31)-f.h)*.7)))
       f.y=step(f.y,target,dt*8.6)
       f.h=Math.max(f.h+f.y*dt,height(...f.p)+12)
       if(flightZone(f.p)){
         home(f);notify('Límite del mapa · Volvemos a El Pinar')
       }
     }else{
       const returning=f.mode==='home'
       const left=f.path.length-f.progress
       next(returning&&left<460?approachSpeed:cruise,3.25)
       const curve=position(f,f.path.at(Math.min(f.progress,f.path.length)))
       bank=Math.atan(curve*f.v*f.v/g)
       const target=returning?approachHeight+(f.level-approachHeight)*smooth(clamp(left/Math.min(1540,f.path.length||1),0,1)):f.leg<turnInland?109:131
       const floor=returning&&left<600?0:clearance(f.p)
       const h=Math.max(target,floor)
       f.y=step(f.y,clamp((h-f.h)*.44,-9.6,10),dt*6.8)
       f.h+=f.y*dt
       if(returning)f.remaining=Math.max(0,f.path.length-f.progress)+touch-approach
       if(f.progress>=f.path.length){
         if(returning){f.lineHeight=f.h;mode(f,'final')}
         else if(!f.guided)mode(f,'manual')
         else guide(f,f.leg+1)
       }
     }
   }
   f.metres+=dist(before,f.p)
   f.bank=step(f.bank,bank,dt*1.17)
   const pitch=f.h>0?clamp(Math.atan2(f.h-old,Math.max(dt*f.v,.04))+.03,-.21,.29):0
   f.pitch=step(f.pitch,pitch,dt*.4)
   f.engine=step(f.engine,clamp(.17+f.v/62,.17,1),dt*.68)
   s.angle=f.a;s.speed=f.v
 }
 return {board,leave,back,depart,tour,advance}
}
