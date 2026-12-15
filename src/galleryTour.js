import {offset} from './ratlla.js'
import {frontages} from './eurosol.js'
import {diff,dist,yaw,clamp} from './geo.js'
import {shopFocus} from './nightTour.js'
import {ahead} from './pursuit.js'

// Turn inside each gallery before returning to the pavement. Follow the
// zebra at the junction, then the gap between the two terrace entrances.
export function galleryRoute(map){
 const {eurosol:{courts},terrers:{at}}=map.street||map.inland
 const [r,b,a,v]=[...courts.map(c=>c.origin),frontages.villalmar].map(
   q=>(x,z)=>offset(q,x,z).slice(0,2))
 const place=(t,d)=>at(t,d).slice(0,2)
 const walkway=[
   r(1.05,-14.502),r(-4.81,-14.502),r(-5.96,-14.5),r(-6.07,-12.81),r(-6.12,12.79),r(-5.82,14.57),r(-4.5,14.93),r(.09,14.93),r(.88,15.28),r(1.102,16.22),
   ...Array.from({length:28},(_,i)=>place(1656+9.2*i,-6.69)),
   place(1913,-6.772),place(1932,-6.78),place(1944.4,-6.655),
   b(1.195,-14.21),b(1.103,-12.692),b(.67,-11.927),b(-3.59,-11.85),b(-5.615,-11.76),b(-7.821,-10.51),
   b(-7.825,16.741),b(-7.44,18.336),b(-6.31,18.71),b(-.151,18.75),b(.778,18.849),b(1.113,19.667),b(1.238,21.312),
   a(1.211,-16.346),a(1.023,-15.255),a(.19,-14.75),a(-5.693,-14.75),a(-7.193,-14.207),a(-7.434,-12.211),
   a(-7.42,12.871),a(-8.8,14.896),a(-10.658,15.712),a(-10.614,24.223),a(-10.358,26.345),a(-9.081,26.74),
   a(-2.01,26.8),a(.674,26.801),a(2.435,26.798),a(3.01,26.37),a(3.24,25.213),
   place(2037,-5.51),place(2036.12,-4.801),place(2035.83,-3.661),place(2035.8,4.27),place(2035.576,6.244),place(2034.618,7.043),
   place(2032,7.16),place(2016,6.91),place(2013.85,6.29),place(2009.03,6.19),place(2007,6.661),v(-1.217,23.923),v(.78,23.721),v(9.424,23.706),v(22.84,23.7)
 ]
 // Free parking space on the western side of the through road.
 const park=at(1618.37,-4.46)
 return {walkway,car:park.slice(0,2),angle:Math.PI-park[2]}
}

// Distances along the walk, including any turns and level changes.
// Left/right is always relative to the visitor, not the map.
export const galleryStops=[
 [0,'El Punto · 124','Bajamos al patio del café y los recuerdos.','el-punto',10],
 [10,'Local Souvenirs','El bajo 10 está junto al mexicano.','local-souvenirs',16],
 [16,'Tacos 3','Mira el papel picado sobre la puerta.','tacos-3-mexicanos',22.4],
 [22.4,'Orca Services','Seguimos por debajo de La Rosa dels Vents.','orca-services',32.1],
 [32.1,'Les Barraques','Subimos por la escalera sur.'],
 [55,'Ferrandis Salvador','El paseo y la playa quedan a la izquierda.'],
 [81,'Hacia la playa','El camino cruza el carril bici y baja a la arena.',[-178.82,1698.12],106],
 [116,'Bajo los pinos','Seguimos por la acera hacia Eurosol.'],
 [178,'Hacia el 131','El próximo paso de peatones queda junto a las palmeras.'],
 [209,'Boca Pez','Listones de madera y letras doradas en la acera del mar.','boca-pez',242],
 [242,'Hacia el 134','La avenida gira hacia el Grau.'],
 [265,'360° On Air','Busca la tienda al fondo del jardín.','360-on-air',286],
 [286,'Cabañero','El salón da a la calle lateral del supermercado.','cabanero',301],
 [301,'Merca Benisol','Las vigas blancas cruzan la fachada.','merca-benisol',316],
 [316,'San Luis','La terraza hace esquina en La Punta.','pizzeria-san-luis',329],
 [329,'Eurosol · 135','El vallado se extiende junto a la pasarela.',[-198.73,1936.09],349],
 [349,'Bajada de Benisol','Entramos por la escalera junto al estanco.'],
 [358.3,'Pinilla · 138','El estanco está encima del bazar.','bazar-pinilla',365.4],
 [365.4,'El Sol','El rótulo negro está junto a Angelo.','el-sol-ferrandis-salvador',370.7],
 [370.7,'Heladería Angelo','Busca el helado en el centro de las dos vitrinas.','angelo-eurosol',379.2],
 [379.2,'Marydor','La oficina queda entre las dos heladerías.','marydor',387.1],
 [387.1,'Los Jijonencos','Volvemos a la acera por el extremo del patio.','los-jijonencos-ferrandis-salvador',393.8],
 [393.8,'Villalmar','El arco azul está al otro lado de la avenida.','villalmar',409,397],
 [409,'Ambassador · 140','Bajamos a las tiendas y las terrazas del Palmeral.'],
 [418,'Stivan','El salón de helados está al pie de las escaleras.','stivan',424.7],
 [424.7,'Dolores Cortés','El escaparate de baño queda entre Stivan y Eva.','dolores-cortes-playa',429.4],
 [429.4,'Regalos Eva','Las tiendas continúan hasta el portal verde.','regalos-eva',435.4],
 [435.4,'El portal del 140','Cruzamos bajo el vuelo de la entrada.'],
 [440.4,'Isa','El toldo de color lima marca la salida de la galería.','isa',449.2],
 [449.2,'Frutas y Verduras','Pasamos junto a la frutería.','frutas-verduras',455.8],
 [455.8,'La Goldonera','Las sombrillas continúan al doblar la esquina.','la-goldonera',462.2],
 [462.2,'El Palmeral','Salimos por la escalera que da al cruce.'],
 [482,'Paso de peatones','Cruzamos hacia las terrazas de la playa.'],
 [496,'Belumar','El porche y el murete de olas miran a la avenida.','belumar',508],
 [508,'La parada','Buscamos la puerta entre las dos palmeras.'],
 [529,'Hacia el mar','Salimos al paseo entre las terrazas del 139 y el 141.'],
 [543,'Playa de Eurosol','Desde aquí puedes seguir a pie por la arena.']
]
export const galleryFocus=shopFocus(galleryStops,true)


// Follow a row of shop windows in one movement. The main viewing
// direction travels between doors and only returns to the walking
// direction after the end of the row. The time scale of the tour is
// independent of this, including when reduced motion disables all pans.
const rows=[['el-punto','orca-services'],['bazar-pinilla','los-jijonencos-ferrandis-salvador'],
 ['stivan','regalos-eva'],['isa','la-goldonera']].map(([first,last])=>{
 const begin=galleryStops.findIndex(t=>t[3]===first),end=galleryStops.findIndex(t=>t[3]===last)
 const centres=galleryStops.slice(begin,end+1).map(([m,,,,to],j)=>({
   m:(m+to)/2,p:galleryFocus.facades[begin+j]
 }))
 return {begin,end,centres,from:galleryStops[begin][0],to:galleryStops[end][4]}
})
function ease(t){
 const a=clamp(t,0,1)
 return a*a*(3-2*a)
}
export function galleryGlance(tour,p,angle){
 const {index,metres:m}=tour
 const row=rows.find(r=>index>=r.begin&&index<=r.end)
 if(!row)return galleryFocus.glance(tour,p,angle)
 const {centres,from,to}=row
 const next=centres.findIndex(q=>q.m>=m)
 let goal=centres[next<0?centres.length-1:next].p
 if(next>0){
   const a=centres[next-1],b=centres[next],t=(m-a.m)/(b.m-a.m)
   goal=[a.p[0]+(b.p[0]-a.p[0])*t,a.p[1]+(b.p[1]-a.p[1])*t]
 }
 const weight=ease((m-from)/3.719)*ease((to-m)/3.292)
 return weight*clamp(diff(yaw(p,goal),angle),-1.784,1.784)
}

// Look down slightly on the descending flights rather than clipping
// the lintel. This is a camera adjustment, never a change to the path.
export function galleryTilt(m){
 for(const [a,b] of [[0,5.98],[354.87,361.35],[413.48,420.43]]){
   if(m>=a&&m<=b)return -.448-1.068*ease((m-a)/1.13)*ease((b-m)/2.69)
 }
 for(const [a,b] of [[38.51,43.53],[396.19,400.98],[468.13,474.35]]){
   if(m>=a&&m<=b)return -.448+1.23*ease((m-a)/1.277)*ease((b-m)/2.01)
 }
 return -.448
}

// A normal street turn has space for a 2.1 m lookahead. Here some
// landings are only 1.4 m across. Reduce speed for sharp bends and
// restore the selected running pace once the stairs are straight again.
export function guideGallery(s,path,i,q,tour,run){
 const here=tour.metres
 const close=here<47||here>349&&here<497||here>524&&here<535
 const target=ahead(path,i,q,close?.874:2.1)
 const turn=diff(yaw(s.foot,target),s.angle)
 const error=turn-s.steer*.216
 let pace=run?7:3.79-2.27*galleryFocus.attention(tour.index,here)
 if(close){
   let gap=dist([q.x,q.z],path[i+1])
   for(let j=i+1;j<path.length-1&&gap<3.12;j++){
     const delta=Math.abs(diff(yaw(path[j],path[j+1]),yaw(path[j-1],path[j])))
     if(delta>.182)pace=Math.min(pace,1.56+gap*1.347)
     gap+=dist(path[j],path[j+1])
   }
   pace=Math.min(pace,clamp(4.52-9.78*Math.abs(turn),.92,4.52))
 }
 return {up:true,left:error<-.014,right:error>.014,pace}
}
