import {clamp,diff,dist,move,yaw} from '../geo.js'
import {ahead} from '../pursuit.js'
import {canCross,signalDistance} from './traffic.js'

// The pedestrian route joins the public walks to the actual ends of the
// zebra crossings. It is not the reverse of the one-way driving route.
export function streetWalk(plan){
 const r=id=>plan.viario.runs.get(id)
 const at=(id,n,d)=>r(id).at(r(id).chain(n),d)
 const route=[],stops=[]
 const walk=(...ps)=>route.push(...ps)
 function along(id,coords,d=0){for(const n of coords)walk(at(id,n,d))}
 function crossing(id,n,k=1,exit){
  const m=r(id).marks.find(m=>Math.abs(m.p[r(id).axis]-n)<.2)
  const left=move(m.p,m.a,0,-m.from),right=move(m.p,m.a,0,exit??m.far)
  if(k===1)walk(left,right)
  else walk(right,left)
 }
 function tag(name,note){
   stops.push([route.length-1,name,note])
 }
 walk([-966.27,-258.54])
 tag('Sant Tomàs','Cruza frente a la iglesia y sigue hacia la entrada de Els Dolors.')
 crossing(97410879,-257.8,-1)
 walk([-979.62,-256.85])
 crossing(23977033,-980.2,1)
 walk([-978.16,-248.44],[-977.59,-244.04],[-978.48,-239.21],[-980.48,-229.51])
 tag('Els Dolors','La calle de plataforma única lleva a la plaza.')
 along(23976870,[-224.86,-222.8,-196,-174.8,-166.9,-153.4,-121.4,-119.8])
 tag('Bad Salzdetfurth','Salimos de la plaza hacia el paso de Sant Tomàs.')
 along(23970225,[-1048.8,-1020,-995.4,-990.54],.07)
 walk([-989.45,-116.52],[-987.41,-123.31],[-987.09,-127.6])
 crossing(23911143,-129.1,1)
 walk([-977.1,-130.48],[-975.81,-132.47],[-973.41,-134.13])
 tag('La Pau','La calle de la Pau desemboca en la antigua estación.')
 walk([-898.7,-127.36],[-869.2,-124.52],[-857.03,-123.4],[-856.47,-131.46])
 crossing(586081313,-133,-1)
 tag('Plaça de l’Estació','Cruza la plaza hasta el paso del Moll del Raïm.')
 walk([-845.11,-136],[-839.86,-139.07],[-833.38,-139.99],[-831.26,-144.25],[-825.9,-148.3])
 crossing(105892228,-149,1,6.83) // leave the zebra at the Moll pavement
 walk([-813.36,-146.48])
 along(105892228,[-139,-119,-111,-103.08],6.84)
 tag('Moll del Raïm','Seguimos el borde del Moll y cruzamos Mossén Elíes.')
 walk([-809.4,-101.1],[-771.7,-101.3],[-767.5,-99.4],[-764.27,-90.3],[-764.21,-74.7])
 crossing(23957917,-73.3)
 walk([-752.48,-74.28],[-750.8,-83.58])
 tag('Torre Sant Vicent','Pasamos junto al polideportivo, con el carril bici a la izquierda.')
 along(297971729,[-745,-728.2,-697.2,-683,-659],-5.72)
 along(297971729,[-656,-647,-623.9,-609,-592],-5.26)
 along(297971729,[-586,-557.9,-545.7,-541.1,-472.4,-466.6],-5.67)
 tag('Gran Avinguda Jaume I','Para cruzar la avenida hay que desviarse al sur.')
 walk([-463.91,-68.37],[-462.43,-65.38],[-462.2,-60.72])
 const waitAt=route.length
 crossing(467794281,-60)
 // El murete medido del jardín de Consum hace esquina en −447,6. Se rodea.
 walk([-448.02,-60.79],[-448.12,-62],[-447.86,-65.28],[-445.52,-68.52])
 tag('Tramo bajo','El carril bici baja al nivel de la calzada.')
 along(224867485,[-442.4,-416,-383.9,-370.9,-361.3,-328.6,-287.4,-272.9,-189.2,-185.7],-5.72)
 tag('La Corte','Cruzamos la Corte por el paso junto a la parada.')
 walk([-184.31,-54.24],[-183.56,-51.43])
 crossing(169409381,-49.3)
 // Round the measured Bon Repòs hedge outside the stone plinth.
 walk([-175.18,-51.17],[-173.49,-54.9],[-171.07,-58.63])
 tag('Hacia el mar','El tramo arbolado hasta el paseo es peatonal.')
 along(23921073,[-168.1,-92.7,-39.55,-19.7])
 const t=plan.torreon
 tag('Ferrandis Salvador','Seguimos hacia el puente con el mar a la izquierda.')
 walk(t.at(-48),t.at(-11.9),t.at(2.5),t.at(14.1),t.at(31.7),t.at(38.1),t.at(60.4),t.at(91),t.at(101.8))
 tag('Farcha','La calzada termina al otro lado del puente.')
 walk(t.at(120.8,-1.2),t.at(141.12,-1.2),t.at(144,-1.2),t.at(145.66,-.32),t.at(145.4,1.08),t.at(143.76,1.83),t.at(140,1.83))
 tag('Rotonda del Torreón','Volvemos al parque por el lado del mar.')
 walk(t.at(120.8,1.54),t.at(104,1.12),[-44.01,103.07],[-41.7,105.2],[-36.8,108.2],[-14.4,122],[-7,127.2],[1,134.4])
 tag('Tarima','Seguimos las tablas entre los pinos y la playa.')
 walk([.3,113.5],[-8.2,75.2],[-7.5,57.6],[-4.7,49.5],[3.6,36.2],[16.4,19.1],[19.9,7.3])
 tag('Torre de Sant Vicent','La torre queda junto al paseo.')
 let cleared=false
 function speed(s,i){
   if(i===waitAt&&!cleared){
     cleared=canCross('avenue',s.t)
     if(!cleared)return 0
   }
   return Infinity
 }
 return {id:'centro-mar',route,stops,speed}
}


function drive(s,plan){
 s.travel(s.net.snap([-183,-31],true,true))
 s.free(s.net.snap([-791.6,-160],true))
 const route=s.route.filter((p,i,A)=>!i||dist(p,A[i-1])>.04)
 s.free()
 const at=x=>route.findIndex(p=>p[0]<=x)
 const stops=[
   [0,'La Corte','Giramos hacia el centro por Torre Sant Vicent.'],
   [at(-189),'Torre Sant Vicent','Seguimos el sentido único hacia la avenida.'],
   [at(-411),'Gran Avinguda Jaume I','Atención al semáforo y al paso de peatones.'],
   [at(-471),'Oceania y Tramuntana','El carril bici continúa por la izquierda.'],
   [at(-623),'Polideportivo','Pasamos las pistas y la entrada de Tirant lo Blanc.'],
   [at(-745),'Plaça de l’Estació','Seguimos la curva hacia el Moll del Raïm.']
 ]
 function speed(s){
   const ahead=signalDistance(plan.viario.stops,{p:s.car,a:s.angle,v:s.speed},s.t)
   return Math.min(7.7,Math.sqrt(Math.max(0,ahead-.18)*8))
 }
 return {id:'corte-estacio',route,stops,speed}
}

export function streetTrip(s,plan,walk){
 s.free()
 s.time=943
 if(!walk)return drive(s,plan)
 const path=streetWalk(plan)
 s.travel(s.net.snap([-968,-290],true,true))
 s.foot=path.route[0].slice()
 s.angle=yaw(s.foot,path.route[1])
 s.near=s.net.snap(s.foot)
 return path
}

// Take tighter corners on foot without snapping the camera or the player.
// Use the game's analogue input, including its normal collision response.
export function walkInput(s,path,i,q,dt,run){
 const target=ahead(path,i,q,.58)
 const towards=yaw(s.foot,target)
 s.angle+=clamp(diff(towards,s.angle),-2.7*dt,2.7*dt)
 const turn=diff(towards,s.angle)
 const value=Math.max(.24,(run?1:.51)-Math.abs(turn)*.48)
 return {stick:{x:Math.sin(turn),y:Math.cos(turn),value},run}
}
