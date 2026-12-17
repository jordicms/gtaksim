import {startTour,startTerraces,startGalleries,startStreets} from './coastTour.js'
import {tourMeter} from './tourMeter.js'

const number=n=>n.toLocaleString('es-ES',{maximumFractionDigits:2})
const km=m=>number(m/1000)+' km'
const mode=tour=>tour.walk?'A pie':'En coche'
const label=report=>report.fps==null?'':number(report.fps)+' FPS · p95 '+number(report.p95Ms)+' ms'

export function tourControls(s,map,view,ui){
 const {get,text,button,notice,reset,quality,share,coarse}=ui
 const reports=new Map()
 let meter
 function snapshot(){
   const active=quality()==='Cenital'?null:view
   const stats=active?.stream.stats(),render=active?.renderer.info
   const heap=performance.memory?.usedJSHeapSize
   return {
     quality:quality(),width:innerWidth,height:innerHeight,
     engine:s.foot?'A pie':s.physics.stats?'Rapier':'Clásico',
     jsHeapMiB:heap?+(heap/1048576).toFixed(2):null,
     sectors:stats?.blocks,buildings:stats?.resident,
     queue:stats&&stats.pending+stats.waiting+stats.queued,
     misses:stats?(stats.misses??0):undefined,geometryCount:render?.memory.geometries,textureCount:render?.memory.textures
   }
 }
 function frame(now,active){
   if(!meter)return
   if(!s.tour){meter=null;return}
   meter.frame(now,active,quality(),snapshot)
 }
 function ready(tour){
   meter=tourMeter(tour,s.vehicle.name)
   reset(tour.evening||tour.galleries||tour.streets&&tour.walk)
   share('ruta',tour.id)
 }
 function galleries(){
   ready(startGalleries(s,map))
   notice('Galerías de Eurosol · '+(coarse?'Toca el objetivo para parar':'G para parar o continuar'))
 }
 function terraces(){
   ready(startTerraces(s))
   notice('Terrazas del centro · '+(coarse?'Toca el objetivo para parar':'G para parar o continuar'))
 }
 function streets(walk){
   ready(startStreets(s,map,walk))
   notice((walk?'Sant Tomàs → Torreón':'La Corte → Plaça de l’Estació')+' · '+(coarse?'Toca el objetivo para parar':'G para parar o continuar'))
 }
 function begin(walk=false,continuing=false,airport=false){
   const tour=startTour(s,map,walk,continuing,airport)
   if(!tour)return
   ready(tour)
   if(tour.parking)return notice('De vuelta al aparcamiento')
   if(airport)return notice(walk?'Caminando hacia la avioneta':'Recto al aeródromo · '+(coarse?'Toca el objetivo para parar':'G para parar o continuar'))
   notice(walk?'Rumbo a Voramar · '+(coarse?'Toca Correr para ir más rápido':'X para cambiar de ritmo'):
     'Ruta de la costa · '+(coarse?'Toca el objetivo para parar':'G para parar o continuar'))
 }
 function pace(){
   if(!s.tour?.walk)return
   s.tour.running=!s.tour.running
   notice(s.tour.running?'A la carrera':'Paso normal')
 }
 function pause(){
   if(!s.tour)return
   s.tour.pause()
   if(s.tour.streets&&!s.tour.paused)return notice(s.tour.walk?'Seguimos hacia la torre':'Seguimos hacia la Plaça de l’Estació')
   notice(s.tour.paused?(quality()==='Cenital'?'Parada libre':'Parada libre · Arrastra para mirar alrededor'):'Continuamos hacia '+(s.tour.galleries?'la playa de Eurosol':s.tour.evening?'La Lluna':s.tour.parking?'el aparcamiento':s.tour.airport?s.foot?'la avioneta':'el Grau':s.foot?'Voramar':'el Torreón'))
 }
 s.onTourEnd=(tour,finished)=>{
   const report=finished&&meter?.finish(snapshot)
   meter=null
   share()
   if(!finished){notice('Paseo libre · Tienes el control');return}
   if(tour.parking){
     s.dialog={at:'tour',role:'A pie · '+Math.round(tour.total)+' m',name:'Junto al coche',
       line:'Tu '+s.vehicle.name+' sigue donde lo dejaste. Puedes volver a Benicàssim por la costa.',
       options:['Subir al coche','Seguir a pie'],resolve(choice){if(choice===0)s.toggle()}}
     return
   }
   if(tour.airport){
     s.dialog={
       at:'tour',role:mode(tour)+' · '+(tour.walk?Math.round(tour.total)+' m':km(tour.total)),
       name:tour.walk?'Avioneta lista':'Aeròdrom del Pinar',
       line:tour.walk?'Entra en la cabina. El rodaje, el despegue y la vuelta a pista tienen asistencia. Puedes pilotar o elegir la visita guiada.':
         'La avioneta está junto al helipuerto. Deja aquí el coche y sigue a pie por la entrada del aeroclub.',
       options:tour.walk?['Subir a la avioneta','Paseo libre']:['Caminar hasta la avioneta','Bajar del coche','Seguir en coche'],
       resolve(choice){
         if(tour.walk){if(choice===0)s.toggle()}
         else if(choice===0)begin(true,true,true)
         else if(choice===1)s.toggle()
       }
     }
     return
   }
   if(report)saveReport(report)
   if(tour.streets){
     s.dialog={
       at:'tour',role:mode(tour)+' · '+km(tour.total),
       name:tour.walk?'Torre de Sant Vicent':'Plaça de l’Estació',
       line:tour.walk?'Has llegado al mar por el parque del Torreón.':'Has llegado a la antigua estación por Torre Sant Vicent.',
       options:['Paseo libre',tour.walk?'Conducir desde la Corte':'Caminar desde Sant Tomàs','Repetir recorrido'],
       resolve(choice){if(choice===1||choice===2)streets(choice===2?tour.walk:!tour.walk)}
     }
     return
   }
   if(tour.evening||tour.galleries){
     s.dialog={
       at:'tour',role:'A pie · '+Math.round(tour.total)+' m',
       name:tour.galleries?'Playa de Eurosol':'Una noche en Els Dolors',
       line:tour.galleries?'Has salido al paseo entre Villalmar y Belumar. El coche está frente al 124.':
         'Has llegado a La Lluna. El coche se ha quedado en la plaça de l’Estació.',
       options:['Seguir a pie','Volver al coche','Repetir el paseo'],
       resolve(choice){
         if(choice===1){s.rescue();reset()}
         else if(choice===2)(tour.galleries?galleries:terraces)()
       }
     }
     return
   }
   const detail=report&&new URLSearchParams(location.search).has('fps')&&label(report)
   const description=tour.walk?'Has llegado a Voramar. Puedes seguir por la playa o volver al coche.':
     'El coche queda aparcado junto al paseo. Puedes seguir a pie hasta Voramar.'
   s.dialog={
     at:'tour',role:mode(tour)+' · '+km(tour.total),name:tour.walk?'Llegada a Voramar':'Fin de la avenida',
     line:description+(detail?' '+detail+'.':''),
     options:tour.walk?['Paseo libre','Volver al coche','Repetir a pie']:['Seguir a pie','Paseo libre','Repetir en coche'],
     resolve(choice){
       if(!tour.walk&&choice===0)begin(true,true)
       else if(tour.walk&&choice===1){s.rescue();reset()}
       else if(choice===2)begin(tour.walk)
     }
   }
 }
 function hud(){
   const t=s.tour
   if(!t)return
   const left=Math.round(t.total-t.metres)
   text('jobNo',t.paused?'Parada libre':'Ruta guiada')
   text('meters',left>=1000?km(left):left+' m')
   text('jobName',t.label)
   text('task',t.paused?'Muévete para tomar el control':t.note)
   text('lap',(t.paused?'Continuar':'Parar aquí')+(coarse?'':'  ·  G'))
   if(t.walk)text('tourRun',t.running?'Andar':'Correr')
   get('lap').hidden=false
   get('progress').style.width=100*t.metres/t.total+'%'
   get('speak').hidden=true
   text('exit','Salir')
   get('exit').title='Terminar la ruta y tomar el control'
 }
 if(map.airfield)button('guided','La Ratlla → Aeroclub',()=>begin(false,false,true),'En coche · 1,71 km · pilota la avioneta','Empezar').id='airTour'
 button('guided','La Ratlla → Torreón',()=>begin(),'En coche · 4,46 km · unos 6 min','Empezar').id='driveTour'
 button('guided','Torreón → Voramar',()=>begin(true),'A pie · 1,87 km · unos 8 min','Empezar').id='walkTour'
 button('guided','Terrazas del centro',terraces,'A pie · 568 m · unos 4 min hasta La Lluna','Empezar').id='eveningTour'
 button('guided','Galerías de Eurosol',galleries,'A pie · 553 m · del 124 hasta el mar','Empezar').id='galleryTour'
 button('guided','Sant Tomàs → Torreón',()=>streets(true),'A pie · 1,79 km · por Els Dolors y la antigua estación','Empezar').id='centreWalk'
 button('guided','La Corte → Plaça de l’Estació',()=>streets(false),'En coche · 683 m · por Torre Sant Vicent','Empezar').id='centreDrive'
 get('galleryWalk').onclick=galleries
 get('pubWalk').onclick=terraces
 get('tourRun').onclick=pace
 function saveReport(report){
   reports.set(report.route,report)
   get('tourReports').hidden=false
   get('reports').replaceChildren()
   for(const [id,title] of [['costa','En coche'],['villas','A pie'],['noches','Terrazas del centro'],['galerias','Galerías de Eurosol'],
     ['centro-mar','Sant Tomàs → Torreón'],['corte-estacio','La Corte → Plaça de l’Estació']]){
     const entry=reports.get(id)
     if(!entry)continue
     const detail=[km(entry.distance),label(entry)].filter(Boolean).join(' · ')
     button('reports',title,()=>download(entry),detail,'Guardar JSON').id=id+'Download'
   }
 }
 function download(report){
   const file=new Blob([JSON.stringify(report,null,2)],{type:'application/json'})
   const a=document.createElement('a')
   a.href=URL.createObjectURL(file)
   a.download='Brisa-'+report.route+'.json'
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 return {begin,terraces,galleries,streets,frame,hud,pause,pace}
}
