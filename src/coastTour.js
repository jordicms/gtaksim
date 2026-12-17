import {beachPoint,coastLength,gateWalk} from './airfield.js'
import {visits} from './visits.js'
import {dist,segment,diff,yaw,move} from './geo.js'
import {itinerary} from './coastRoute.js'
export {itinerary} from './coastRoute.js'
import {ahead,steer} from './pursuit.js'
import {galleryRoute,galleryStops,guideGallery} from './galleryTour.js'
import {terracePath,terraceStops,attention} from './nightTour.js'
import {streetTrip,walkInput} from './viario/route.js'

// Labels are picked along the same northbound path used for steering.
const places=[
 [4320,'La Ratlla','El Pirulí señala el límite de la playa.'],
 [4175,'El Senillar','Busca las pasarelas del quiosco a la derecha.'],
 [4028,'La Curva','El carril bici pasa tras la parada.'],
 [3703,'El Bassot','A la derecha se abre el acceso al mar.'],
 [3372,'Mohino','Las calles del interior llegan al paseo.'],
 [2850,'Ribalta','La avenida se curva junto a las palmeras.'],
 [2667,'Sigalero','Las celosías blancas bordean los jardines.'],
 [2523,'Fondo','El andén queda entre el coche y las bicis.'],
 [2326,'Sénia Sevilla','Los toldos azules asoman a la izquierda.'],
 [2142,'El Palmeral','Empieza la calzada de doble sentido.'],
 [1941,'Eurosol','El espigón queda a la derecha.'],
 [1669,'Les Barraques','La avenida gana altura sobre la playa.'],
 [1591,'Mirador de Els Terrers','La pérgola da paso a dos filas de palmeras.'],
 [1260,'Els Terrers','Dos faroles flanquean el acceso al espigón.'],
 [889,'Ferrandis Salvador','El paseo continúa entre villas y jardines.'],
 [456,'Hacia el Torreón','Nos acercamos al paseo peatonal.'],
 [220,'Fin de la avenida','Aparcamos junto a la acera.']
]
const promenade=[
 [220,'Paseo marítimo','Cruza el puente de Farcha hacia el Torreón.'],
 [55,'Torre de Sant Vicent','La torre queda a la derecha junto al mar.'],
 [-120,'Bernat Artola','Sigue el paseo hasta la ruta de las villas.'],
 [-307,'Villa El Barco','La casa está a la izquierda.'],
 [-481,'L’Almadrava','Los jardines llegan hasta el paseo.'],
 [-729,'Villa Ana','Entramos en el paseo de Pilar Coloma.'],
 [-954,'Les Vil·les','Los pinos y las palmeras dan sombra al paseo.'],
 [-1503,'Villa Elisa','Se acerca el último tramo de la ruta.'],
 [-1642,'Voramar','El hotel queda junto a la playa.']
]

// Ease the default walking camera towards each real model. The player
// keeps following the path and can still drag the camera or change view.
function ease(t){
 const u=Math.max(0,Math.min(1,t))
 return u*u*(3-2*u)
}
export function scenicAngle(p,heading){
 for(let i=0;i<5;i++){
   const target=visits[i][1],before=p[1]-target[1]
   const hotel=i===4
   const weight=hotel?ease((85-before)/34):ease((53-before)/30)*ease((before+26)/25)
   if(!weight)continue
   const angle=diff(yaw(p,target),heading)
   return Math.max(-1.54,Math.min(1.54,angle))*weight
 }
 return 0
}

const manual=keys=>keys.up||keys.down||keys.right||keys.left||keys.brake

// The game has a single road into the airport. Even the guided tour
// begins at its northern end, then uses the normal driving controls.
const toGrau=[
 [4393,'La Ratlla','Sigue la costa hacia el Grau de Castelló.'],
 [4670,'El Serradal','Las dunas quedan al otro lado del carril bici.'],
 [5290,'Camino del Grau','A la izquierda se abre la playa del Gurugú.'],
 [5730,'El Pinar','Al final de la recta te espera la avioneta.']
]
const toPlane=[[5955,'Aeròdrom del Pinar','Cruza la verja y acércate al ala de la avioneta.']]
export function startTour(s,map,walk=false,continuing=false,airport=false){
 const parking=airport==='parking'
 const walkBack=parking&&s.airReturn
 if(parking){
   s.airReturn=null
   s.angle=yaw(s.foot,walkBack[1])
 }else if(airport){
   if(walk){
     if(!s.goal?.airfield)s.free(map.airfield.index)
     if(!s.foot)s.toggle()
     if(!s.foot)return null
     s.angle=yaw(s.foot,gateWalk[1])
   }else{
     s.time=635
     s.free()
     s.travel(map.airfield.index)
   }
   s.free(map.airfield.index)
 }
 const route=airport?null:itinerary(map)
 const path=parking?walkBack:airport?(walk?[s.foot,...gateWalk.slice(1)]:[s.car,beachPoint(coastLength,1.584)]):walk?route.foot:route.car
 const landmarks=parking?[[0,'Al aparcamiento','Vuelve al coche por el camino del aeroclub.']]:airport?(walk?toPlane:toGrau):walk?promenade:places
 if(!airport)s.free()
 if(!continuing&&!airport){
   s.time=walk?763:462
   if(walk){
     s.travel(s.net.snap(route.car.at(-1),true,true))
     s.car=route.car.at(-1).slice()
     s.angle=yaw(route.car.at(-2),s.car)
   }else{
     const e=s.net.edges.find(e=>e.r.id===664892697&&dist(e.from.p,path[0])<.01)
     s.travel({p:path[0],e,yaw:yaw(path[0],path[1])})
   }
 }
 if(walk&&!airport){
   s.physics.clear()
   s.parkAngle=s.angle
   s.foot=move(s.car,s.parkAngle,0,2.2)
   s.angle=yaw(s.foot,path[1])
   s.near=s.net.snap(s.foot)
 }
 return follow(s,path,landmarks,{walk,airport,parking})
}

export function startTerraces(s){
 s.free()
 s.time=1242
 s.travel(s.net.snap([-854.8,-182.8],true,true))
 s.foot=terracePath[0].slice()
 s.angle=yaw(s.foot,terracePath[1])
 s.near=s.net.snap(s.foot)
 return follow(s,terracePath,terraceStops,{walk:true,evening:true})
}

export function startGalleries(s,map){
 const {walkway,car,angle}=galleryRoute(map)
 s.free()
 s.time=813
 s.travel(s.net.snap(car,true,true))
 s.car=car
 s.parkAngle=angle
 s.foot=walkway[0].slice()
 s.angle=yaw(s.foot,walkway[1])
 s.near=s.net.snap(s.foot)
 return follow(s,walkway,galleryStops,{walk:true,galleries:true})
}

export function startStreets(s,map,walk){
 const streets=streetTrip(s,map.street||map.inland,walk)
 return follow(s,streets.route,streets.stops,{walk,streets})
}

function follow(s,path,landmarks,{walk,airport=false,parking=false,evening=false,galleries=false,streets}){
 const metres=[0]
 for(let i=1;i<path.length;i++)metres.push(metres[i-1]+dist(path[i-1],path[i]))
 if(streets)landmarks=landmarks.map(([j,...info])=>[metres[j],...info])
 const total=metres.at(-1)
 s.steer=s.skid=s.yawKick=s.speed=0
 let i=0,place=0,stuck=0
 const cruise={
   airport:!!airport,parking,evening,galleries,walk,running:false,total,metres:0,elapsed:0,paused:false,error:0,
   get index(){return place},
   get label(){return landmarks[place][1]},
   streets:!!streets,waiting:false,
   get note(){return cruise.waiting?'Esperando al semáforo':landmarks[place][2]},
   get id(){return streets?streets.id:galleries?'galerias':evening?'noches':airport?'aeroclub':walk?'villas':'costa'},
   pause(){cruise.paused=!cruise.paused},
   cancel(){
     if(s.tour!==cruise)return
     s.tour=null
     s.onTourEnd?.(cruise,false)
   },
   input(dt,keys){
     if(manual(keys)||!walk&&keys.run){cruise.cancel();return keys}
     if(cruise.paused)return {brake:true}
     cruise.elapsed+=dt
     const p=s.player()
     while(i<path.length-2&&segment(...p,path[i],path[i+1]).d>=segment(...p,path[i+1],path[i+2]).d)i++
     const q=segment(...p,path[i],path[i+1])
     const travelled=metres[i]+q.t*(metres[i+1]-metres[i])
     stuck=travelled>cruise.metres+.001?0:stuck+dt
     cruise.metres=Math.max(travelled,cruise.metres)
     cruise.error=Math.max(q.d,cruise.error)
     const progress=galleries||evening||streets?cruise.metres:p[1]
     while(place<landmarks.length-1&&((airport||evening||galleries||streets)?progress>=landmarks[place+1][0]:progress<=landmarks[place+1][0]))place++
     const limit=streets?streets.speed(s,i):Infinity
     cruise.waiting=limit<.4
     if(cruise.waiting){stuck=0;return {brake:true}}
     if(q.d>1.8||stuck>2.8||(!walk&&s.damage>0)){
       cruise.cancel()
       return {brake:true}
     }
     const left=dist(p,path.at(-1))
     if(left<(walk?.5:.33))return {brake:true}
     if(!walk)return steer(s,path,i,q,Math.min(limit,airport?19:12,Math.sqrt(Math.max(0,left-.21)*6.13)))
     if(streets)return walkInput(s,path,i,q,dt,cruise.running||keys.run)
     if(galleries)return guideGallery(s,path,i,q,cruise,cruise.running||keys.run)
     const aim=ahead(path,i,q,2.1)
     const error=diff(yaw(s.foot,aim),s.angle)-s.steer*.22
     const pace=evening?3.79-2.18*attention(place,cruise.metres):4
     return {up:true,right:error>.016,left:error<-.016,pace,run:cruise.running||keys.run}
   },
   after(){
     if(cruise.paused||s.speed||dist(s.player(),path.at(-1))>(walk?.51:.38))return
     s.tour=null
     s.steer=0
     cruise.metres=total
     s.onTourEnd?.(cruise,true)
   }
 }
 s.tour=cruise
 return cruise
}
