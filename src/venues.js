import {dist} from './geo.js'
import {puertas} from './llegadas.js'

// The door is expressed in the map's metric frame. The interiors are
// independent, fictional sets in local metres. +Z leads back to the street.
export const venues=[
 {id:'estacion',name:'Estació',label:'Estació de Benicàssim',door:puertas.estacion,facing:-1.464,
  title:'La consigna',half:[6.5,7.2],spawn:[0,5],person:'Mar',role:'Jefa de estación',seed:.68,
  host:[0,-4.04],fixtures:[['locker','Abrir la consigna',[5.75,-1.18]]],
  solids:[['desk',0,-3.38,4.7,.74],['back',0,-5.7,5.3,.51],['lockers',5.88,-1.18,.88,4.58],
    ['bench',-4.95,2.54,1.05,3.5],['bench',-4.95,-2.17,1.05,3.5],['bench',4.95,3.78,1.05,2.98],
    ['plant',-5.06,5.55,.93,.93],['plant',5.13,-5,.93,.93]]},
 {id:'teatre',name:'Teatre',label:'Teatre Municipal',door:puertas.teatre,facing:0,
  title:'La sala',half:[6.8,8.35],spawn:[0,5.98],person:'Júlia',role:'Técnica de sala',seed:.54,
  host:[2.02,3.86],fixtures:[['lights','Mesa de luces',[-2.08,4.06]]],
  solids:[['stage',0,-6.03,13.6,4.6],['console',-2.55,3.94,2.74,.94],
   ...[-1,1].flatMap(k=>Array.from({length:5},(_,i)=>['row',3.3*k,-2.37+i*1.08,4.05,.72]))]},
 {id:'moll',name:'Moll del Raïm',label:'Moll del Raïm',door:puertas.moll,facing:1.487,
  title:'La galería',half:[6.15,8.26],spawn:[0,5.98],person:'Vicent',role:'Ilustrador',seed:.33,
  host:[-1.42,3.16],fixtures:[['mar','La orilla',[5.79,-.67]],['cima','El Bartolo',[0,-7.76]],['poble','El pueblo',[-5.79,-.67]]],
  solids:[['desk',-2.09,3.77,3.32,.68],['table',0,-1.7,1.74,2.32],
     ['plant',-4.88,-6.7,.94,.94],['plant',4.88,-6.7,.94,.94],
     ['crates',4.78,5.88,1.74,2.62],['crates',-4.75,6.52,1.83,1.33]]}
]
export const venue=id=>venues.find(v=>v.id===id)
export const exitSpot=v=>[0,v.half[1]-.12]
export const welcome=v=>['talk','Hablar con '+v.person,v.host]
export const stopsIn=v=>[welcome(v),...v.fixtures,['exit','Salir',exitSpot(v)]]
export const stampsKey='brisa-sellos-1'
export const stages=[
 {id:'lata',title:'La lata azul',intro:'Mar guarda una película en la estación. Descifra la consigna y lleva la lata al teatro por el carrer Bayer.',cash:320,clock:3*1440+17*60+44,venue:'estacion',steps:[
   ['enter','Entra en la estación','estacion'],['talk','Pregunta a Mar por la película','estacion'],
   ['locker','Busca la consigna a la derecha','estacion'],['drive','Aparca junto al teatro en Bayer','teatre'],
   ['enter','Entra a pie en el teatro','teatre'],['delivery','Entrega la película a Júlia','teatre']
 ]},
 {id:'telon',title:'A telón abierto',intro:'Júlia te deja a cargo del estreno. Prueba los focos y abre el telón con la secuencia de luz.',cash:160,clock:4*1440+20*60+51,venue:'teatre',steps:[
   ['enter','Entra en el Teatre Municipal','teatre'],['talk','Busca a Júlia junto a las butacas','teatre'],
   ['lights','Usa la mesa de luces','teatre']
 ]},
 {id:'tintas',title:'Tres tintas',intro:'Vicent prepara su exposición en el Moll. Recorre la galería y estampa las tres láminas en orden.',cash:180,clock:5*1440+10*60+15,venue:'moll',steps:[
   ['enter','Entra en el Moll del Raïm','moll'],['talk','Consulta a Vicent en recepción','moll'],
   ['cima','Empieza por la cima del Bartolo','moll'],['poble','Después busca el campanario','moll'],
   ['mar','Termina la serie en la orilla','moll']
 ]}
]
export const outdoorDoor=p=>venues.find(v=>dist(v.door,p)<=2.34)

export function allowed(v,[x,z],r=.29){
 if(Math.abs(x)>v.half[0]-r||Math.abs(z)>v.half[1]-r||dist(v.host,[x,z])<.28+r)return false
 return !v.solids.some(([,a,b,w,d])=>
   Math.max(0,Math.abs(a-x)-w/2)**2+Math.max(0,Math.abs(b-z)-d/2)**2<r*r)
}

export function walkRoom(room,angle,step){
 const [x,z]=room.p,point=[x+Math.sin(angle)*step,z-Math.cos(angle)*step]
 const clear=p=>allowed(room.place,p)
 const q=clear(point)?point:clear([x,point[1]])?[x,point[1]]:clear([point[0],z])?[point[0],z]:room.p
 const d=dist(q,room.p)
 room.travel+=Math.sign(step)*d
 room.p=q
 return d
}

export function interaction(room){
 const {place,p}=room
 // You can reach the bank of lockers from any of its six columns.
 const list=stopsIn(place).filter(([id,,q])=>{
   if(id==='locker'){
     const [,x,z,w,d]=place.solids.find(([kind])=>kind==='lockers')
     return Math.hypot(Math.max(0,Math.abs(p[0]-x)-w/2),Math.max(0,Math.abs(p[1]-z)-d/2))<1.78
   }
   return dist(p,q)<(id==='exit'?1.5:id==='talk'?2.45:2.08)
 })
 return list.sort((a,b)=>dist(p,a[2])-dist(p,b[2]))[0]
}
