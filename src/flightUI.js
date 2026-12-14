import {dist} from './geo.js'
import {gate,planeStand,airfieldName} from './airfield.js'
import {atPlane,atParking,canWalkBack,flightName,flightPrompt,steering} from './flight.js'

export function flightHud(s,get,text,touch){
 const f=s.flight
 if(!f){
   const near=atPlane(s),foot=!!s.foot,back=canWalkBack(s)
   const gap=dist(s.player(),foot?planeStand:gate)
   text('district','El Grau de Castelló')
   text('street',airfieldName)
   if(atParking(s)){
     get('speak').hidden=false
     text('speak','Caminar hasta la avioneta'+(touch?'':' · Q'))
   }
   if(near){
     if(!s.dialog)get('speak').hidden=false
     text('speak',back?'Volver al coche'+(touch?'':' · Q'):'Subir a la avioneta'+(touch?'':' · E'))
     text('exit','Volar')
   }
   if(!s.goal||s.goal.airfield){
     text('jobNo',foot?'Aeroclub':'Aparcamiento')
     text('jobName',near?'Avioneta lista':airfieldName)
     text('meters',Math.round(gap)+' m')
     text('task',back?(touch?'Volar para subir de nuevo':'E para volver a volar'):near?'Sube para pilotar o iniciar un paseo guiado':foot?'Sigue el camino hasta la avioneta':gap<15?'Aparca y baja del coche':s.speed>11?'Frena al llegar al aparcamiento':'Aparca al final de la recta')
     text('tip',near?'':foot?'Plataforma · Avionetas':gap<26&&s.speed<2.5?touch?'Toca «A pie»':'E · Baja del coche':'')
   }
   return
 }
 const parked=f.mode==='stand',guided=f.guided
 const cruise=steering(f)
 const course=(Math.round(f.a*180/Math.PI+49)%360+360)%360
 const active=parked||cruise||f.mode==='taxi'||f.mode==='roll'
 text('jobNo',guided?'Paseo guiado':'Avioneta')
 text('jobName',flightName(f))
 text('task',flightPrompt(f,touch))
 get('gauge').style.background='linear-gradient(90deg,#78dacb '+Math.min(100,f.v/58*100)+'%,#ffffff66 0)'
 text('meters',Math.round(f.h)+' m')
 text('gear','Alt. '+Math.round(f.h)+' m')
 text('district','Rumbo '+String(course).padStart(3,'0')+'°')
 text('street',f.h>0?'Costa de la Plana':airfieldName)
 text('tip','')
 text('damage','')
 text('exit',parked?'Bajar':'Volver')
 get('exit').title=parked?'Bajar junto al ala':'Regresar a la pista'
 get('speak').hidden=!active||!!s.dialog
 text('speak',(guided?'Pilotar':'Paseo guiado')+(touch?'':' · G'))
 get('hand').hidden=!cruise
 text('hand','Motor')
 get('pedal').hidden=true
 get('progress').style.width=Math.min(100,f.v/58*100)+'%'
 get('lap').hidden=false
 text('lap',parked?(touch?'Vista para cambiar de cámara':'V cabina · E bajar'):
   String(course).padStart(3,'0')+'° · '+(f.metres/1000).toFixed(1)+' km')
}
