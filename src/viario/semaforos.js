import {yaw} from '../geo.js'

// Timing is simulated. The lamps, queues and walking permissions share the
// clock. Allow time to clear the crossing before releasing the other stream.
export function phase(group,t){
 const u=t%46
 if(group==='avenue')return u<21?'green':u<24?'amber':'red'
 return u<26?'red':u<40?'green':u<43?'amber':'red'
}
export function canCross(group,t){
 const u=t%46
 return group==='avenue'?u>=26&&u<30:u>=1&&u<13
}
export function signalDistance(stops,v,t){
 // Un STOP levantado en un ramal de sentido único usa la misma línea
 // que se pinta. No se reserva el cruce hasta detenerse detrás de ella.
 const road=v.e?.r.via
 const stop=road?.stop&&(!road.stopFromEnd||v.from===v.e.to)&&
   (!road.stopFromStart||v.from===v.e.from)&&road.stop
 if(!stop)v.atStop=null
 else{
   const a=yaw(v.from.p,v.to.p)
   const gap=(stop[0]-v.p[0])*Math.sin(a)+(v.p[1]-stop[1])*Math.cos(a)
   if(gap>0&&gap<24){
     if(v.atStop?.line!==stop)v.atStop={line:stop}
     if(gap<=3.35&&v.v<.15)v.atStop.since??=t
     // Una vez parado, mantener el coche quieto. Recalcular el
     // margen de frenado al bajar la velocidad lo hacía avanzar
     // unos centímetros durante la propia espera del STOP.
     if(v.atStop.since==null)return Math.max(0,gap-2.95-v.v*.22)
     if(t-v.atStop.since<.7)return 0
   }
 }
 const [x,z]=v.p
 for(const {a,p,group} of stops){
   if(Math.abs(x-p[0])>46||Math.abs(z-p[1])>46)continue
   if(Math.cos(a-v.a)<.86)continue
   const c=Math.cos(a),s=Math.sin(a)
   const ahead=(p[0]-x)*s+(z-p[1])*c
   if(ahead<1.6||ahead>45||Math.abs((p[0]-x)*c+(p[1]-z)*s)>5.27)continue
   const state=phase(group,t)
   if(state==='green'||state==='amber'&&ahead<2.8+v.v*v.v/9)continue
   return Math.max(0,ahead-2.95)
 }
 return Infinity
}
