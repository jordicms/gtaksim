import {walkingRoute,visible} from './guidance.js'
import {dist} from './geo.js'
import {outdoorDoor,venue,venues,walkRoom,interaction,stopsIn} from './venues.js'

const prints=['cima','poble','mar']
const inks={cima:'Ocre del Bartolo',poble:'Rojo de las tejas',mar:'Azul del mar'}
const cues=['Mar','Sol','Pinar']
const score=[2,0,1,0]
export function culture(s,jobs,notify,advance,stage,yaw){
 let visits={}
 const step=()=>jobs[s.job]?.venue?jobs[s.job].steps[s.step]:null
 const pass=new Set()
 const addresses=new Map(venues.map(v=>[v.id,s.net.snap(v.door,true,true)]))
 function reset(){
   visits={};s.room=null;s.dialog=null
 }
 function visit(place){
   s.travel(addresses.get(place.id))
   s.parkAngle=s.angle;s.foot=place.door.slice();s.angle=place.facing
   s.near=s.net.snap(s.foot)
 }
 function enter(place){
   if(!s.foot||s.room||outdoorDoor(s.foot)!==place)return false
   const book=visits[place.id]??={met:false,stamps:0,cue:0,opened:false,done:false}
   s.room={place,book,p:place.spawn.slice(),travel:0,opened:book.opened?1:0}
   s.steer=s.angle=s.speed=0;s.speaker=null;s.hint=null
   const task=step()
   if(task?.[0]==='enter'&&task[2]===place.id)advance()
   else if(task)stage()
   return true
 }
 function leave(){
   if(!s.room)return
   const {place}=s.room
   s.room=null;s.dialog=null
   s.angle=dist(s.foot,s.car)>1?yaw(s.foot,s.car):place.facing+Math.PI
   s.steer=s.speed=0
   if(step())stage()
 }
 function nearby(){
   if(!s.foot)return
   if(s.room){
     const spot=interaction(s.room)
     if(!spot)return
     if(spot[0]==='lights'&&s.room.book.done)return ['lights','Repetir función',spot[2]]
     if(spot[0]==='talk'&&step()?.[0]==='delivery'&&s.room.place.id==='teatre')
       return ['delivery','Entregar la lata',spot[2]]
     return spot
   }
   const v=outdoorDoor(s.foot)
   if(v)return ['enter','Entrar · '+v.name,v.door]
 }
 function focus(){
   if(!s.room)return
   const {place,book}=s.room,task=step()
   let id
   if(task&&(task[2]!==place.id||task[0]==='drive')||s.goal)id='exit'
   else if(task)id=task[0]==='delivery'?'talk':task[0]
   else if(!book.met)id='talk'
   else if(book.done)id='exit'
   else id=place.id==='moll'?prints[book.stamps]:place.fixtures[0][0]
   return stopsIn(place).find(r=>r[0]===id)
 }
 function instruction(){
   const task=step(),room=s.room
   if(room){
     if(task&&(room.place.id!==task[2]||task[0]==='drive'))return 'Sal a la calle para continuar'
     if(task)return task[1]
     if(s.goal)return 'Sal a la calle para seguir el GPS'
     if(room.book.done)return 'Sello conseguido · Sal cuando quieras'
     const next=focus()
     return next?.[0]==='talk'?'Habla con '+room.place.person:next?.[1]
   }
   if(!task)return
   if(task[0]==='drive'&&s.foot)return 'Sube al coche con la película'
   if(task[0]!=='drive'&&!s.foot)return 'Aparca y baja junto a '+venue(task[2]).name
   if(task[0]!=='drive'&&task[0]!=='enter')return 'Vuelve a entrar · '+venue(task[2]).name
   return task[1]
 }
 function direct(task,target){
   if(s.room)return target(null)
   const driving=task[0]==='drive',place=venue(task[2]),road=addresses.get(place.id)
   if(!s.foot)return target(road)
   const p=driving?s.car:place.door
   // The walking leg runs to the actual door, not to the road centre.
   let route=[],start
   const clear=q=>s.walkable(q,.39)
   let roadRoute
   target({p},from=>{
     if(dist(from,p)>45){
       roadRoute??=s.net.gps(driving?s.net.snap(p,true,true):road)
       return [...roadRoute(from),p]
     }
     if(start&&dist(from,start)<.09)return route
     if(route.length>1&&dist(from,route[1])>.54&&visible(from,route[1],clear)){
       start=from;route[0]=from
     }else{
       start=from;route=walkingRoute(from,p,clear,driving?3.5:.48)
     }
     return route
   })
 }
 function tick(dt,keys){
   const room=s.room
   if(keys.left||keys.right||keys.up||keys.down)room.show=false
   s.steer+=((Number(!!keys.right)-Number(!!keys.left))-s.steer)*Math.min(1,dt*14)
   s.angle+=s.steer*dt*2.7
   const v=(Number(!!keys.up)-Number(!!keys.down))*(keys.run?4.7:2.72)
   s.speed=walkRoom(room,s.angle,dt*v)>0?v:0
   if(room.book.opened)room.opened=Math.min(1,room.opened+dt*.54)
 }
 function dialog(name,role,line,options,resolve){
   s.steer=s.speed=0
   s.dialog={name,role,line,options,resolve,at:nearby()?.[0]}
 }
 function choose(i){
   const d=s.dialog
   if(!d||!d.options[i])return
   s.dialog=null
   d.resolve?.(i)
 }
 function count(id){
   const task=step()
   if(task?.[0]===id&&task[2]===s.room.place.id){advance();return true}
   return false
 }
 function stamp(id,msg){
   const {place,book}=s.room
   book.done=true;pass.add(place.id)
   s.onStamp?.(Array.from(pass))
   if(!count(id))notify(msg+' · '+pass.size+' / 3 sellos')
 }
 function talk(place,book){
   const intro={
    estacion:'He guardado la lata azul en consigna. La clave empieza por la vía 2 y acaba con el último dígito de las 17:48. Busca las taquillas junto al banco.',
    teatre:'¿Me ayudas con el estreno? En la mesa de luces toca Pinar, Mar, Sol y Mar otra vez. Verás cómo cambia el escenario.',
    moll:'Vamos a estampar un tríptico. Baja desde la cima al pueblo y termina en la orilla. Busca las láminas en las tres paredes.'
   }
   const thanks={
    estacion:'¡Ahí está la película! La espera Júlia en el teatro. Al salir, verás tu coche frente al vestíbulo.',
    teatre:'¡Arriba el telón! Acércate por el pasillo para ver el decorado. Lo pintamos entre toda la compañía.',
    moll:'Mira las tres láminas juntas. De la sierra a las villas por el camino de los campanarios.'
   }
   dialog(place.person,place.role,book.done?thanks[place.id]:intro[place.id],
     [book.done?'Hasta luego':book.met?'Entendido':'Cuenta conmigo'],()=>{
       if(!book.met){book.met=true;count('talk')}
     })
 }
 function lights(book,wrong=false){
   const played=score.slice(0,book.cue).map(i=>cues[i])
   const last=played.length?'Secuencia · '+played.join('  /  '):'Pinar  /  Mar  /  Sol  /  Mar'
   dialog('Mesa de luces',wrong?'Prueba de nuevo':'Foco '+(book.cue+1)+' de 4',
     (wrong?'Se han apagado los focos. ':'')+last,cues,i=>{
       if(i!==score[book.cue]){book.cue=0;lights(book,true);return}
       book.cue++
       s.onCue?.(i)
       if(book.cue<score.length)lights(book)
       else{book.opened=true;s.room.show='lights';stamp('lights','¡Arriba el telón!')}
     })
 }
 function act(){
   const point=nearby()
   if(!point||s.dialog)return false
   const [id]=point
   if(id==='enter')return enter(outdoorDoor(s.foot))
   if(id==='exit'){leave();return true}
   const {place,book}=s.room
   if(id==='delivery'){
     dialog('Júlia',place.role,'¡La copia de verano! Aún llegamos a tiempo. Mar siempre sabe dónde esconder las cosas.',
       ['Entregar la película'],()=>{book.opened=true;s.room.show='lights';count('delivery')})
   }else if(id==='talk')talk(place,book)
   else if(!book.met)notify('Habla primero con '+place.person)
   else if(book.done){
     if(id==='lights'){book.opened=false;book.cue=0;book.done=false;s.room.opened=0;lights(book)}
     else notify(inks[id]||'La consigna ya está abierta')
   }else if(id==='locker'){
     dialog('Consigna','Estació · Vía 2 · 17:48','¿Qué taquilla ha dicho Mar? Primero la vía y luego la última cifra de la hora.',
       ['24','28','82'],i=>{
         if(i===1){book.opened=true;s.room.show='locker';stamp('locker','Has encontrado la película')}
         else notify('La llave no gira · Prueba otra taquilla')
       })
   }else if(id==='lights')lights(book)
   else if(prints.includes(id)){
     if(id===prints[book.stamps]){
       book.stamps++
       if(book.stamps===3){s.room.show='prints';stamp(id,'Tríptico terminado')}
       else if(!count(id))notify(inks[id]+' · '+book.stamps+' / 3 tintas')
     }else notify('Siguiente lámina · '+inks[prints[book.stamps]])
   }
   return true
 }
 function load(values){
   if(Array.isArray(values))for(const id of values)if(venue(id))pass.add(id)
 }
 return {reset,visit,enter,leave,tick,nearby,focus,instruction,direct,act,choose,pass,load,active:step}
}
