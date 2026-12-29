import {momentoDe} from './momentos.js'
import {alivio} from './alivio.js'
import {axis,walking} from './motion.js'
import {joinApproaches,signalDistance,canCross,runningLane,laneGuide,committedExit,laneAvailable,walker,followWalk} from './viario/traffic.js'
import {lotAt,lotPath,lotRoad,lotMarks} from './viario/lots.js'
import {garageDoor,inBay} from './ferrocarril.js'
import {niveles} from './viario/d1/niveles.js'
import {pasarela} from './viario/e5/pasarela.js'
import {bridgeLevels} from './comba.js'
import {rides} from './rides.js'
import {tideSections} from './strand.js'
import {navigator as roadNavigator} from './navigation.js'
import {diversions} from './diversions.js'
import {towerWalk} from './towerWalk.js'
import {freePhysics} from './freePhysics.js'
import {incidents} from './incidents.js'
import {bypass} from './bypass.js'
import {giveWay} from './giveWay.js'
import {crossSection,isPromenade,roadMesh} from './heliopolis.js'
import {markJunctions,priorities,following,sweptClear,exitLink,onCircle} from './traffic.js'
import {ascent,uphill,timeLabel,splitLabel} from './hill.js'
import {bends,farcha,schoolLine,schoolRoute} from './guidance.js'
import {album,photos} from './photos.js'
import {culture} from './culture.js'
import {stages,venue} from './venues.js'
import {advance} from './lab.js'
import {react,furniture} from './interaction.js'
import {fleet,byId,preferences,paints,faults,steeringGain} from './vehicles.js'
import {contacts,glide,parkedAt,parkedGrid,dent,overlap} from './contact.js'
import {bike,cycling,cycleways,roadSurface} from './bici.js'
import {paseo,stopDistance} from './paseo.js'
import {reloj} from './reloj.js'
import {neighbours} from './neighbours.js'
import {boarding} from './flight.js'
import {airPin,gate,coastAngle,beachPoint,coastalCoordinates} from './airfield.js'
import {walkToShop} from './shopRoutes.js'
import {stalls,tables} from './shopStands.js'
import premises from '../data/locales.json' with {type:'json'}
import {diff,yaw,move,elevation,dist,inside,clamp,segment,random,lineX,rect,buildingIndex} from './geo.js'
import {bayWidth} from './town.js'
import {centreLane} from './streets.js'
import {onAvenue,inlandWalk} from './terrers.js'
import {visits} from './visits.js'
import {privatePools} from './privatePools.js'
import {painterGates} from './painterGates.js'
import {withDrives} from './parcelasA/desnivel.js'
import {privateGround} from './parcelasA/porches.js'
import {lotPlan} from './parcelasA/parcelas.js'
import {partyWalls} from './partyWalls.js'
import {resultado} from './trazado/cinta.js'
export const {sin,cos,PI}=Math
export {diff,yaw,move}
export const days=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo']
export const hhmm=m=>[Math.floor(m/60)%24,Math.floor(m%60)].map(n=>String(n).padStart(2,'0')).join(':')
export function rhythm(m){
 const day=Math.floor(m/1440)%7,h=m%1440/60
 return {day,h,school:day<5&&h>=7.75&&h<9.5,party:((day===4||day===5)&&h>=20)||((day===5||day===6)&&h<4),
 beach:h>=9&&h<20.5,light:clamp(Math.min(h-6,21.5-h)/1.5,0,1)}
}
// Lo mismo, con la luz del momento del día más cercano. `h` sigue siendo la hora.
function quieta(m){
 const r=rhythm(m),{h}=momentoDe(r.h)
 return {...r,sol:h,light:rhythm(h*60).light}
}
const cell=(x,z)=>Math.floor(x/50)+10000*Math.floor(z/50)
export function network(map,blocked,roadAt){
 const viario=(map.street||map.inland)?.viario
 const vertices=new Map(),edges=[],grid=new Map()
 function node(p){
  const k=p.join(',')
  if(!vertices.has(k))vertices.set(k,{p,links:[],incoming:[]})
  return vertices.get(k)
 }
 for(const r of map.roads)if(!r.walk){
  if(viario&&r.id===24019596)continue
  const path=lotPath(viario,r)??r.p
  for(let i=1;i<path.length;i++){
   const a=path[i-1],b=path[i],l=dist(a,b)
   if(l<.05)continue
   let from=node(a)
   const steps=Math.ceil(l/18)
   for(let j=1;j<=steps;j++){
    const to=node(j===steps?b:a.map((x,k)=>x+(b[k]-x)*j/steps))
    if(r.coastal||inside(from.p,2)&&inside(to.p,2)){
     const road=lotRoad(viario,r,from.p,to.p)
     // Los dos extremos de una calle cortada son destinos distintos.
     // La línea de pintura y la malla siguen hasta el cierre físico.
     const end=road.via?.blockedNode
     if(end&&(dist(from.p,end)<.01||dist(to.p,end)<.01)){from=to;continue}
     const e={from,to,r:road,l:l/steps},key=cell(...from.p)
     if(!grid.has(key))grid.set(key,[])
     grid.get(key).push(e);edges.push(e)
     from.links.push({next:to,e});to.incoming.push({next:from,e})
     if(!road.one){to.links.push({next:from,e});from.incoming.push({next:to,e})}
    }
    from=to
   }
  }
 }
 markJunctions(vertices.values())
 if(viario)joinApproaches(viario,vertices,edges)
 // Terminal service accesses are often split into several graph links.
 // Keep through traffic out of short dead ends and entrances whose end
 // lies inside a solid building. Longer open approaches remain usable.
 for(const e of edges){
   if(e.r.one||e.r.kind!=='service'||e.r.w>4.6)continue
   const dead=e.from.links.length===1?e.from:e.to.links.length===1?e.to:null
   if(!dead)continue
   e.turnout=true
   let length=e.l,prev=e,node=dead===e.from?e.to:e.from
   const spur=[]
   while(!node.junction&&node.links.length===2){
     const link=node.links.find(l=>l.e!==prev)
     if(!link||link.e.r!==e.r)break
     prev=link.e;node=link.next;spur.push(prev);length+=prev.l
   }
   if(spur.length&&(length<=32||blocked(...dead.p,.9)))for(const part of spur)part.turnout=true
 }
 // Only offer routes in the mutually reachable network. One-way dead ends
 // are still drawn, but never used for mandatory deliveries.
 const root=edges.reduce((a,b)=>dist(a.from.p,[-970,-245])<dist(b.from.p,[-970,-245])?a:b).from
 function flood(field){
  const found=new Set([root])
  for(const n of found)for(const {next} of n[field])found.add(next)
  return found
 }
 const back=flood('incoming'),main=[...flood('links')].filter(n=>back.has(n))
 if(main.length<60)throw Error('Red de tráfico desconectada')
 for(const n of main)n.main=true
 // Solo servía para juntar los cruces al montar la red.
 vertices.clear()
 function nearby(p,radius=2){
  let k=cell(...p),list=[]
  for(let i=-radius;i<=radius;i++)for(let j=-radius;j<=radius;j++){
    const l=grid.get(k+i+j*10000);if(l)list.push(...l)
  }
  return list
 }
 function snap(p,connected=false,safe=false){
   const level=roadAt?.(p)
   let best={d:Infinity}
   const scan=list=>{for(const e of list){
     if(level&&e.r!==level)continue
     if(connected&&(!e.from.main||!e.to.main))continue
     const s=segment(...p,e.from.p,e.to.p)
     if(s.d<best.d&&(!safe||!blocked(s.x,s.z,2)))best={...s,e,p:[s.x,s.z]}
   }}
   scan(nearby(p));if(best.d>67)scan(edges)
   if(!best.p)throw Error('Sin acceso por carretera')
   return best
 }
 const gps=(goal,closures,shape)=>roadNavigator(snap,goal,closures,shape)
 return {snap,nearby,gps,edges,main}
}
export const jobs=[
 {id:'maleta',title:'La maleta perdida',intro:'Una turista ha perdido su maleta. Pregunta en la rotonda del Torreón y llévasela al Voramar.',cash:120,clock:5*1440+18*60+32,start:9,steps:[[13,'Para en la rotonda del Torreón'],[1,'Recoge la maleta en L’Almadrava'],[2,'Entrega la maleta en el Voramar']]},
 {id:'timbre',title:'El timbre de las nueve',intro:'Dos mochilas, dos centros y media ciudad en doble fila. Para en las dos entradas.',cash:240,clock:8*60+20,start:6,time:480,gold:240,steps:[[5,'Para en la guardería Doloretes'],[4,'Para en el CEIP Santa Àgueda']]},
 {id:'ultimo-pase',title:'Último pase',intro:'El DJ llega en tren. Recógelo y reparte su equipo entre los dos bares.',cash:260,clock:4*1440+22*60+20,start:7,steps:[[6,'Recoge al DJ en la estación'],[12,'Deja los platos en Els Dolors'],[3,'Lleva al DJ a Sant Tomàs']]},
 {id:'punta',title:'De punta a punta',intro:'Contrarreloj por la costa. Cruza los tres controles antes de que se agote el tiempo.',cash:350,clock:6*1440+11*60,start:10,time:720,gold:340,steps:[[9,'Cruza Els Terrers',true],[13,'Pasa por el Torreón',true],[2,'Meta en el Voramar',true]]},
 {id:'torre',tower:true,title:'Postales de la torre',intro:'Baja del coche en Farcha y cruza el puente. Busca los dos encuadres de la torre a pie.',cash:90,clock:2*1440+19*60,start:0,steps:[[0,'Cruza el puente de Farcha y ve al parque',false,[-9,18]],[0,'Acércate a pie al lado del mar',false,[12,19]]]},
 ...stages,uphill,album
]
// El anfitrión elige el punto de partida una vez creada la red. Sin indicación
// explícita se conserva la primera misión para los recorridos y juegos antiguos.
export function simulation(map,notify=()=>{},records={},garage={},colocar=s=>s.start(0)){
 const street=map.street,inland=street||map.inland
 const viario=inland?.viario
 const {lights,obstacles,sites}=street?{lights:[],obstacles:street.obstacles,sites:[]}:paseo(map)
 if(!street&&inland)obstacles.push(...inland.obstacles)
 let rng=random(115)
 const terrenoPrivado=privateGround(map)
 const buildings=buildingIndex([...obstacles.filter(o=>!o.parked),...privatePools(map).obstacles,...partyWalls(map).obstacles,...lotPlan(map).obstacles,...painterGates(map).obstacles,...(viario?.d1?.volumes?.(terrenoPrivado)??terrenoPrivado),...(map.airfield?.obstacles||[]),...stalls,...tables(map,map.storefronts??premises),{p:rect(.2,8,12.5,13)}])
 const bayDoor=inland?.rail?garageDoor():null
 const solid=(x,z,r=1.2)=>buildings(x,z,r)||!!bayDoor&&!bayDoor.clear(x,z,r)
 const parked=()=>inland?.parked.map(v=>({...v}))||[]
 let parking=parked()
 // Solo mientras nadie mueve un aparcado: al preparar los carriles, dentro de
 // population y al colocar a los vecinos. Fuera de ahí se recorre la lista viva.
 const quiet=parkedGrid()
 let still=false
 // De los dos mil aparcados y cuatrocientos pasos de la ciudad, los de alrededor
 // del jugador. Nada de lo que ocurre lejos los toca. Se rehace al avanzar.
 const ALCANCE=400,ANDA=40
 let cerca=[],pasos=[],cx=NaN,cz=NaN,deLista,cuantos,ultimo,dePasos,cuantosPasos
 const vigente=()=>deLista===parking&&cuantos===parking.length&&ultimo===parking[cuantos-1]
 function alrededor(nuevo){
   const p=player(),cruzan=s.crossers??[]
   if(!nuevo&&vigente()&&dePasos===cruzan&&cuantosPasos===cruzan.length&&Math.abs(p[0]-cx)<ANDA&&Math.abs(p[1]-cz)<ANDA)return cerca
   ;[cx,cz]=p;deLista=parking;cuantos=parking.length;ultimo=parking[cuantos-1];dePasos=cruzan;cuantosPasos=cruzan.length
   const aqui=v=>Math.abs(v.p[0]-cx)<ALCANCE&&Math.abs(v.p[1]-cz)<ALCANCE
   cerca=parking.filter(aqui);pasos=cruzan.filter(aqui)
   return cerca
 }
 const aparcados=(x,z,r)=>still&&r<=2?quiet.near(x,z):Math.abs(x-cx)<ALCANCE-60&&Math.abs(z-cz)<ALCANCE-60&&vigente()?cerca:parking
 function blocked(x,z,r=1.2){
   if(solid(x,z,r))return true
   for(const v of aparcados(x,z,r))if(parkedAt(v,x,z,r))return true
   return false
 }
 let bridge
 const net=network(map,blocked,p=>bridge?.linkFor(p))
 const climbs=inland?.height?.corridor?.profiles.filter(p=>p.rural)||[]
 // The park's number belongs in the centre of its map outline. A
 // driver must arrive at the same entrance as in the shop directory.
 const parkGate=inland?.town?.parque&&(map.storefronts??premises).find(row=>row.id==='aquarama')?.point
 const stops=map.sites.map(([name,p])=>net.snap(name==='Aquarama'&&parkGate?parkGate:p,true,true))
 const schools=[4,5,8].map(i=>stops[i])
 const schoolBays=new Map(schools.map(stop=>{
   // Keep the side street into Doloretes open to turning traffic.
   const before=move(stop.p,stop.yaw,-14)
   const junction=net.nearby(before).some(e=>e.from.junction&&dist(e.from.p,before)<6.6)
   return [stop,junction?[-1,1,2,3]:[-2,-1,1,2]]
 }))
 const garageState=preferences(garage)
 const bartolo=climbs.find(p=>p.kind==='bartolo')?.points[0]
 // `circula` pone coches en marcha por la calle. El juego lo apaga desde main.js.
 // `reloj` hace correr la hora en el paseo libre, y con ella el sol. También.
 const s={circula:true,reloj:true,bayDoor,incidents:incidents(),tour:null,entrance:null,race:null,bests:{},showGhost:true,garage:garageState,vehicle:byId(garageState.id),time:jobs[0].clock,car:[0,0],angle:0,foot:null,speed:0,traffic:[],parked:parking,furniture:furniture(),people:[],records,blocked,net,stops,
   job:-1,step:0,timer:null,goal:null,route:[],near:null,t:0,hold:0,steer:0,crash:0}
 s.guests=inland?.evening?.guests
 s.summerGuests=inland?.summer?.guests
 s.ocioGuests=inland?.town?.ocio?.guests
 s.parque=inland?.town?.parque
 s.sala=inland?.town?.sala
 s.miradorGuests=[...(inland?.town?.miradores?.guests||[]),...(inland?.town?.montornes?.guests||[])]
 s.kartGuests=inland?.town?.kart?.guests
 s.patioGuests=inland?.town?.gual?.guests
 s.poolGuests=inland?.town?.aquatic?.guests
 s.clotGuests=inland?.town?.clot?.guests
 s.bayerGuests=inland?.bayer?.guests
 s.tomasGuests=inland?.tomas?.guests
 s.pinarGuests=inland?.pinar?.guests
 s.nordGuests=inland?.nord?.guests
 s.plazaGuests=inland?.plaza?.guests
 s.ribaltaGuests=inland?.ribalta?.guests
 s.hotelGuests=inland?.hotels?.guests
 s.eurosolGuests=inland?.eurosol?.guests
 // Upper traffic uses the deck. A pedestrian can enter the lower
 // level only from one of the two ends of the passage. Keeping the last
 // actual step prevents a trip, rescue or restart carrying the flag.
 const pass=inland?.pass
 bridge=s.bridge=withDrives(s,bridgeLevels(s,pass,inland?.height),lotPlan(map),pass?.roadHeight)
 if(viario?.d1)bridge=s.bridge=pasarela(s,niveles(s,bridge,inland.height),inland.height)
 let lowerStep
 Object.defineProperty(s,'underpass',{get:()=>!!s.foot&&s.foot===lowerStep})
 s.physics=freePhysics(s,pass?.roadHeight||inland?.height,notify)
 s.diversions=diversions(s,lane)
 const player=()=>s.flight?.p||s.foot||s.car
 const edge=z=>lineX(map.shore,z)
 const tide=tideSections(map.shore)
 function clear(p,r=1.2){return (map.airfield?map.airfield.open(p,r):inside(p,1))&&(p[0]<edge(p[1])-1||tide.land(p[0],p[1],Math.max(1,r)))&&!solid(...p,r)}
 // Quien pone otra lista de aparcados, como algunas pruebas, la quiere entera.
 Object.defineProperty(s,'cerca',{get:()=>s.parked===parking?alrededor():s.parked})
 function safe(p,r=1.2,actor){
   if(!clear(p,r))return false
   const [x,z]=p,list=aparcados(x,z,r)
   for(const v of list)if(parkedAt(v,x,z,r)&&(!actor||!bridge?.different(actor,v)))return false
   return true
 }
 function drivingSpace(q,r,v=s){return clear(q,r)&&(!bridge||bridge.allows(q,r,v))}
 // Un cierre medido puede quedar más cerca del eje de un carril estrecho
 // que el cuerpo de un coche. El eje no se mueve: el carril se arrima al
 // lado libre, sin salir de la calzada. Solo donde el centro no pasa.
 quiet.sync(parking);still=true
 const arrimos=resultado(()=>net.edges.flatMap((e,n)=>{
   if(!e.r.via||runningLane(e,e.from)!==0)return []
   const a=yaw(e.from.p,e.to.p),limit=e.r.via.w/2-.9
   const free=d=>{
     for(let i=0;i<e.l;i+=.42)if(!safe(move(e.from.p,a,i,d),1.02))return false
     return safe(move(e.from.p,a,e.l,d),1.02)
   }
   if(free(0))return []
   for(let d=.06;d<=limit;d+=.06){
     const side=free(d)?d:free(-d)?-d:0
     if(side)return [[n,side]]
   }
   return []
 }))
 for(const [n,side] of arrimos)net.edges[n].bias=side
 still=false
 function walkable(p,r=.32){
   const [x,z]=p
   if(pass&&s.foot){
     if(pass.inside(s.foot,p,s.underpass))return pass.inBore(p,r)
     if(s.underpass&&Math.abs(pass.along(...p))<pass.half)return false
   }
   if(bridge&&!bridge.allows(p,r,s.foot)||s.ciudad?.choca(x,z,r))return false
   return safe(p,r,s.foot)&&(!parkedAt({p:s.car,a:s.parkAngle},x,z,r,s.vehicle.size)||bridge?.different(s,s.foot)===true)
 }
 const streetCars=rides(s,clear)
 const surface=street?.pavement
 const bici=cycling(s,{
   open:(p,r)=>drivingSpace(p,r)&&!s.furniture.blocks(p,r),
   height:()=>bridge?.heightFor(s)||inland?.height,
   kerb:p=>surface?.(p)||0,
   sand:p=>edge(p[1])-p[0]<25,
   path:cycleways(map.roads),
   street:()=>roadSurface(s.near?.e.r)
 })
 const riding=()=>s.vehicle===bike
 const mine=()=>(s.personal?.model||s.vehicle)===bike?'bici':'coche'
 // Cambiar en el sitio el vehículo propio. Lo usan la visita normal y la
 // recuperación del paseo, donde no hay nada que comprobar.
 function own(cycle){
   s.physics.clear();s.vehicle=cycle?bike:byId(garageState.id)
   s.speed=0;repair();bici.reset()
 }
 function repair(){
  s.skid=s.yawKick=s.damage=s.worst=s.dentX=s.dentZ=s.crash=s.steer=0
  s.panels=null;s.dentVersion=0;s.detached=0
  s.braking=false
 }
 function garageReason(id){
   const model=id===bike.id?bike:byId(id)
   if(!model)return 'Modelo desconocido'
   if(s.lab)return 'En Mohino se ensaya con el GT de serie'
   if(s.race?.running)return 'Cambia de coche antes de iniciar la subida'
   if(s.room)return 'Sal a la calle para cambiar de coche'
   if(s.borrowed)return 'Tu '+mine()+' está marcad'+(mine()==='bici'?'a':'o')+' con una P turquesa. Vuelve a él para cambiar el modelo o la pintura.'
   if(s.underpass||s.foot&&(dist(s.car,s.foot)>5||bridge?.different(s,s.foot)))return riding()?'Acércate a tu bici para cambiarla':'Acércate a tu coche para cambiarlo'
   if(!s.foot&&(Math.abs(s.speed)>.15||Math.abs(s.skid)>.2))return riding()?'Detén la bici para usar el garaje':'Detén el coche para usar el garaje'
   if(model===s.vehicle)return ''
   const a=s.foot?s.parkAngle:s.angle,[l,w]=model.size
   for(const d of [w-l,0,l-w]){
     const p=move(s.car,a,d)
     if(!drivingSpace(p,w+.08)||s.foot&&dist(s.foot,p)<w+.32)return 'Busca más espacio para el cambio'
   }
   for(const v of [...s.traffic,...s.parked])if(overlap(s.car,a,v,model.size)&&!bridge?.different(s,v))return 'Hay otro vehículo demasiado cerca'
   return ''
 }
 function equip(id,color=garageState.colors[id]){
   const reason=garageReason(id)
   if(reason)return reason
   if(id===bike.id){if(!riding())own(true);return ''}
   if(!Number.isInteger(color)||!paints[color])return 'Color desconocido'
   const model=byId(id)
   if(s.vehicle!==model){
     s.physics.clear()
     s.vehicle=model
     s.furniture.scraps.length=0
     if(!s.foot)s.speed=0
     repair()
   }
   garageState.id=id;garageState.colors[id]=color
   return ''
 }
 function target(goal,guide){
  s.hint=null;s.goal=goal;s.hold=0;s.diversions.detour=null
  if(goal&&!guide){
    guide=net.gps(goal,s.diversions,path=>{
      const route=bends(farcha(viario?laneGuide(viario.runs,path,viario.channels):path),s.vehicle,safe)
      return s.rhythm?.school&&!s.foot?schoolRoute(route,schools,s.vehicle,safe):route
    })
  }
  if(goal?.trail)guide=walkToShop(s,goal,guide)
  s.guide=guide||null;s.route=goal?guide(player()):[]
 }
 function resetCrossing(w){
  w.crossing=false
  w.dir=w.initialDir
  const {mark,dir}=w
  const start=mark.coast?(dir>0?-(mark.from??4.95):mark.far):-6.19*dir
  w.p=move(mark.p,w.axis,0,start);w.a=w.axis+dir*PI/2
  w.reaction=null;w.v=w.flinch=w.untilSafe=0
  w.until=s.t+w.delay
 }
 const coastalStop=i=>!!map.airfield&&(i===map.airfield.index||!!i?.e?.r.coastal)
 function travel(i){
  s.airReturn=null
  if(s.flight)s.pilot.leave(true)
  s.photos.close();s.tour=null
  s.culture.reset();repair();s.physics.clear();s.incidents.reset();s.diversions.clear();s.furniture.reset();s.parked=parking=parked()
  const cycle=s.job<0&&mine()==='bici'
  streetCars.reset();bayDoor?.reset();s.extras=[];endTrial();s.vehicle=cycle?bike:byId(garageState.id);bici.reset()
  for(const w of s.crossers)resetCrossing(w)
  // A map pin can bring the player to La Ratlla but never beyond it.
  const pt=coastalStop(i)?{...net.snap(beachPoint(2),true,true),yaw:coastAngle}:i.p?i:stops[i]
  let a=pt.yaw
  // The park's access lane is mapped southbound. Start towards the
  // north exit for the station, on the right of that two-way lane.
  if((i===9||i===7&&parkGate&&!pt.e.r.one)&&cos(a)<0)a+=PI
  let p=move(pt.p,a,0,pt.e.r.via?lane(pt.e):centreLane(pt.e.r)?0:Math.min(2.4,pt.e.r.w*.22))
  if(!safe(p,1.35)||net.snap(p).d>pt.e.r.w*.48)p=pt.p.slice()
  s.speaker=null;s.crash=0;s.braking=false;s.event='';s.hint=null
  refresh=0;s.steer=0;s.angle=a;s.parkAngle=a;s.car=p;s.foot=null;s.speed=0;s.traffic=[];s.people=[];ritmo()
  bridge?.travel(pt.e.r);s.near=net.snap(p)
  if(s.guide)s.route=s.guide(p)
 }
 function endTrial(){
  if(!s.lab)return
  s.lab.engine?.dispose()
  s.traffic=s.traffic.filter(v=>!v.trial)
  s.lab=null
 }
 let labHeight,road
 function impactTrial(){
  s.vehicle=fleet[0]
  labHeight??=inland?.height||elevation(map)
  road??=roadMesh(map,labHeight,s.car)
  const target={p:move(s.car,s.angle,43,.83),a:s.angle,seed:.3,v:0,waiting:true,trial:true}
  s.traffic.push(target)
  s.lab={target,road,axis:crossSection(map),pavement:street?.pavement,height:labHeight,mode:'alcance',start:s.car.slice(),origin:target.p.slice(),angle:s.angle,walls:obstacles.filter(o=>o.mohino),
    frame:0,remainder:0,engine:null,pending:false,debug:false,impact:null}
 }
 function visit(i){
  free();s.time=655;standAt(i)
 }
 function standAt(i){
  const [,dest,,point,parking]=visits[i]
  // The service lane at site 1 crosses the promenade. Leave the car
  // on the inland street behind the villa so the walk stays clear.
  const behind=i===1?[-140,-376]:i===2?[-171.7,-831.4]:null
  travel(behind?net.snap(behind,true,true):parking);s.parkAngle=s.angle
  s.foot=point.slice();s.angle=yaw(point,dest);s.near=net.snap(point)
  s.speaker=null;s.crash=0;refresh=0
 }
 function toVenue(place){
  s.culture.leave();free()
  s.entrance={place,task:['enter','Entra en '+place.name,place.id]}
  stage()
 }
 function nearStart(){
  return !!bartolo&&!s.lab&&s.job===-1&&!s.goal&&!s.foot&&Math.abs(s.speed)<.5&&
    Math.hypot(s.car[0]-bartolo.x,s.car[1]-bartolo.z)<26
 }
 let tower
 function stage(){
  const job=jobs[s.job],task=s.culture.active()
  if(task)return s.culture.direct(task,target)
  if(job.photos)return s.photos.stage()
  const [id,, ,walk]=job.steps[s.step]
  let point=stops[id]
  if(walk){
   point={...point,p:walk}
   target(point,tower.route(walk))
   return
  }
  target(point)
 }
 function finishAscent(ms,improved,delta,penalty){
  const i=s.job,fresh=!records[i],time=timeLabel(ms)
  const title=improved?(delta==null?'Primera subida':'Nueva mejor marca'):'Meta · El Bartolo'
  const detail=[s.vehicle.name,time,delta==null?'':splitLabel(delta),penalty?'Rescates +'+penalty/1000+' s':'',fresh?'+'+jobs[i].cash+' €':''].filter(Boolean).join(' · ')
  records[i]=Math.min(records[i]||Infinity,Math.ceil(ms/1000))
  s.speed=0;s.skid=s.yawKick=s.steer=0
  free();notify(title+' · '+detail,true)
  s.dialog={at:'finish',role:'12 controles · 2,94 km',name:title,line:detail,options:['Repetir subida','Paseo libre'],
    resolve:index=>{if(index===0)start(i)}}
 }
 function choose(i){
   const d=s.dialog
   if(!d||!d.options[i])return
   s.dialog=null
   d.resolve?.(i)
 }
 function start(i,challenge=false){
  if(s.flight)s.pilot.leave(true)
  const j=jobs[i]
  let profile
  if(j.hill){
    profile=(inland?.height||elevation(map)).corridor?.profiles.find(p=>p.kind==='bartolo')
    if(!profile)return notify('La pista del Bartolo no está disponible')
  }
  s.race=null;s.entrance=null;target(null)
  s.goldRun=!!j.gold&&challenge===true;s.readyToGo=s.goldRun
  s.job=i;s.step=0;s.time=j.clock;s.timer=s.goldRun?j.gold:j.time||null;s.began=s.t
  if(j.hill){
    travel(20)
    s.race=ascent(s,profile,repair,target,notify,finishAscent)
    s.race.reset()
    return
  }
  if(j.tower){
    tower??=towerWalk(map,s,j.steps[0][3])
    tower.park();stage();return
  }
  if(j.photos)return s.photos.jump()
  if(j.venue)s.culture.visit(venue(j.venue))
  else travel(j.start)
  stage()
 }
 const ritmo=()=>s.rhythm=(s.reloj?rhythm:quieta)(s.time)
 // Pone la hora sin mover a nadie de sitio.
 s.ponHora=t=>{s.time=(t%10080+10080)%10080;return ritmo()}
 function free(id){
  s.airReturn=null
  if(s.flight)s.pilot.leave(true)
  s.photos.close();s.tour=null;s.race=null;s.entrance=null
  endTrial()
  if(id!=null)s.culture.leave()
  s.goldRun=s.readyToGo=false
  if(map.airfield&&id===map.airfield.index)id=airPin(s)
  s.timer=null;s.job=-1;target(id==null?null:id.p?id:stops[id]);s.custom=id
 }
 function boardCar(v){
   const changed=v!==s
   streetCars.change(v)
   s.foot=null;s.angle=s.parkAngle;s.speed=s.steer=0;s.speaker=null
   s.near=net.snap(s.car);refresh=0
   if(changed)notify(s.vehicle.name+(s.borrowed?' · Coche de la calle':riding()?' · Es la tuya':' · Tu coche'))
   if(riding())bici.reset()
 }
 function recoverReason(){
   if(!s.personal)return 'Ya tienes tu '+mine()
   if(s.room||s.flight||s.tour||s.lab||s.job>=0)return 'Disponible en paseo libre'
   if(!s.foot&&Math.abs(s.speed)>.15)return 'Detente para volver'
   if(s.personal.slide)return 'Espera a que tu '+mine()+' se detenga'
   return ''
 }
 function recoverCar(){
   if(recoverReason())return false
   boardCar(s.personal)
   if(s.guide)s.route=s.guide(s.car)
   return true
 }
 function toggle(target){
  if(s.flight)return s.pilot.back()
  if(!s.tour&&s.pilot?.board())return
  if(s.readyToGo)return notify('Acelera para iniciar el reto')
  if(s.tour)return s.tour.cancel()
  if(s.photos.active()){free();return rescue()}
  if(s.race)return notify('Elige Paseo libre en Misiones para dejar la subida')
  if(s.room){s.culture.leave();return}
  if(s.foot){
   const options=streetCars.choices()
   const ride=target?options.find(o=>o.target===target):options[0]
   if(!ride)return notify('Acércate a tu bici o a la puerta de un coche parado')
   boardCar(ride.target)
  }else{
   if(Math.abs(s.speed)>2.5)return notify(riding()?'Frena para bajar de la bici':'Frena para bajar del coche')
   const postcards=jobs[s.job]?.tower
   // In the narrow garage, step into the space beside the door or walk
   // around the nose. A normal two-metre exit would cross a party wall.
   const positions=bayDoor&&inBay(s.car,.66)?
     [-1,1].flatMap(sign=>[move(s.car,s.angle,0,sign*(s.vehicle.size[1]+.36)),move(s.car,s.angle,sign*(s.vehicle.size[0]+.44))]):
     (riding()?[-.86,.86,-1.3,1.3]:postcards?[2,3,-2,-3]:[-2,2,-3,3]).map(r=>move(s.car,s.angle,0,r))
   const step=s.culture.active()
   if(step||s.goal?.trail){
     const dest=step?venue(step[2]).door:s.goal.trail[1]
     positions.sort((p,q)=>dist(p,dest)-dist(q,dest))
   }
   const p=positions.find(a=>safe(a,.35,s)&&(!bridge||bridge.allows(a,.35))&&
     !s.traffic.some(v=>parkedAt(v,...a,.35)&&!bridge?.different(s,v)))
   if(!p)return notify('Busca un sitio con más espacio')
   endTrial();s.physics.clear();s.skid=s.yawKick=s.speed=0;s.foot=p;refresh=0;s.parkAngle=s.angle
   bridge?.exit()
   if(step)s.angle=yaw(p,venue(step[2]).door)
   else if(s.goal?.trail&&dist(p,s.goal.p)<12){
     s.angle=yaw(p,s.goal.trail[1])
     if(s.goal.airfield){
       // If the wing is visible through the gate, line up the first step
       // with it. Parked off-axis, follow the normal marked dog-leg.
       const a=yaw(p,s.goal.walk),l=dist(p,s.goal.walk)
       let open=true
       for(let d=0;d<l;d+=.22)if(!walkable(move(p,a,d),.41)){open=false;break}
       if(open)s.angle=a
     }
   }
   if(postcards){
     stage()
     const ahead=s.route.find(q=>dist(q,p)>2)
     if(ahead)s.angle=yaw(p,ahead)
   }
  }
  if(s.culture.active())stage()
 }
 function rescue(){
  if(s.flight)return s.pilot.back()
  s.tour?.cancel()
  if(s.photos.active())return s.photos.jump()
  if(jobs[s.job]?.tower){tower.park();stage();return}
  if(s.race)return s.race.reset()
  s.culture.leave()
  let a=net.snap(s.car,true,true)
  if(a.e.r.coastal&&coastalCoordinates(s.car)[1]>7.72&&dist(s.car,gate)>17){
    a={...net.snap(beachPoint(2),true,true),yaw:coastAngle}
  }
  endTrial()
  s.physics.clear();s.incidents.reset();s.diversions.clear();s.furniture.reset()
  // Keep the new positions, including the player's original car.
  if(!s.changedCar)s.parked=parking=parked()
  for(const w of [...s.crossers,...s.people,...s.extras]){
    if(w.reaction){w.a=w.reaction.a;w.v=w.reaction.v}
    w.reaction=null;w.flinch=w.untilSafe=0
  }
  s.car=a.p;s.angle=a.yaw;s.speed=0;s.foot=null;s.traffic=[];s.near=a;bridge?.travel(a.e.r);repair()
  if(s.culture.active())stage()
  bici.reset()
  notify(riding()?'De vuelta a la calzada':'Coche reparado · De vuelta a la calzada')
 }
 function sprintEnd(i,time,prize){
  const j=jobs[i]
  s.speed=s.skid=s.yawKick=s.steer=0
  s.dialog={at:'sprint',role:j.title+' · '+s.vehicle.name,name:time?'Medalla de oro':'Tiempo agotado',
    line:(time?'Tu tiempo · '+time+' s'+(prize?' · +'+j.cash+' €':''):'Objetivo · '+j.gold+' s')+
      (s.records[i]?' · Mejor marca '+s.records[i]+' s':''),
    options:['Repetir reto','Paseo libre'],resolve:n=>{if(n===0)start(i,true)}}
 }
 function advanceJob(){
  const job=jobs[s.job]
  if(++s.step<job.steps.length){
    stage()
    notify(s.culture.instruction()||job.steps[s.step][1])
  }else{
    const time=Math.max(1,Math.ceil(s.t-s.began-1e-8)),fresh=!records[s.job]
    records[s.job]=Math.min(records[s.job]||Infinity,time)
    const medal=time<=job.gold?' · Oro':''
    const challenge=s.goldRun,i=s.job
    free();notify((fresh?'+'+job.cash+' €  ·  ':'')+job.title+'  ✓  '+time+' s'+medal,true)
    if(challenge)sprintEnd(i,time,fresh)
  }
 }
 function finish(dt){
  if(!s.goal)return
  // A pin on the highway is only reachable on the upper level.
  const below=s.underpass&&pass.lift(...s.goal.p)>0||s.goal.e&&bridge?.different(player(),s.goal)
  const gap=below?Infinity:dist(player(),s.goal.p)
  if(s.entrance){
    s.hint=gap<12&&!s.foot?riding()?'Para y baja de la bici · E':'Aparca y baja del coche · E':null
    return
  }
  if(s.goal.trail){
    s.hint=gap<12&&!s.foot?riding()?'Baja de la bici · E':'Baja del coche · E':null
    if(s.foot&&!s.tour&&dist(s.foot,s.goal.walk)<1.86){
      const {label,airfield}=s.goal
      free();notify(airfield?'Sube a la avioneta · E':'Has llegado a '+label)
    }
    return
  }
  if(s.job<0){if(gap<12){free();notify('Has llegado al destino')}return}
  const job=jobs[s.job],step=job.steps[s.step]
  if(job.photos)return
  if(s.timer!=null&&(s.timer-=dt)<-1e-8){
    const i=s.job,challenge=s.goldRun
    free()
    if(challenge)sprintEnd(i)
    else notify('Tiempo agotado · Reintenta desde Misiones')
    return
  }
  if(job.venue){
   const drive=step[0]==='drive'
   if(s.foot||!drive){
     s.hint=!s.foot&&gap<13?'Baja del coche · E':s.foot&&drive&&gap<5?'Sube al coche · E':null
     return
   }
   s.hint=gap<9&&Math.abs(s.speed)>1?'Frena dentro del círculo':null
   s.hold=gap<9&&!s.hint?s.hold+dt:0
   if(s.hold>.65)advanceJob()
   return
  }
  // Finish the approach on the northbound arm before the GPS looks
  // for the next checkpoint. Farther away it can snap to the return lane.
  const close=gap<(step[3]?4:step[2]?step[0]===13?4:18:9)
  s.hint=close?(step[3]&&!s.foot?'Baja del coche · E':!step[3]&&s.foot?'Sube al coche · E':!step[2]&&Math.abs(s.speed)>2?'Frena dentro del círculo':''):null
  if(job.tower&&!s.foot)s.hint='Baja del coche · E'
  if(job.id==='maleta'&&s.step===2&&!s.foot&&dist(s.car,stops[1].p)<14&&cos(s.angle-stops[1].yaw)>0)
    s.hint='Da la vuelta en la explanada'
  if(close&&!s.hint)s.hold+=dt
  else s.hold=0
  if(s.hold>(step[2]?0:.65))advanceJob()
 }
 // Un paso de quien va a pie. Si hay algo delante, resbala por la pared.
 function anda(q,r=.32){
  const p=s.foot
  if(walkable(q,r))s.foot=q
  else if(s.underpass){
    const slide=pass.slide(q,r)
    if(dist(p,slide)>.0001&&walkable(slide,r))s.foot=slide
  }
  else if(walkable([p[0],q[1]],r))s.foot=[p[0],q[1]]
  else if(walkable([q[0],p[1]],r))s.foot=[q[0],p[1]]
  if(pass&&p!==s.foot)lowerStep=pass.inside(p,s.foot,p===lowerStep)?s.foot:undefined
  return p!==s.foot
 }
 // Lo mismo para cualquier otro personaje: `quien` lleva su sitio y su piso en
 // los puentes, y mientras dura `f` ocupa el puesto del jugador (src/ciudad.js).
 function como(quien,f){
  const yo=s.foot,abajo=lowerStep,piso=bridge.aPie()
  s.foot=quien.p;lowerStep=quien.abajo?quien.p:undefined;bridge.aPie(quien.piso??null);bridge.update()
  try{return f()}finally{
    bridge.update();quien.p=s.foot;quien.abajo=s.underpass;quien.piso=bridge.aPie()
    s.foot=yo;lowerStep=abajo;bridge.aPie(piso)
  }
 }
 function drive(dt,keys){
  const p=player(),onRoad=s.near.d<s.near.e.r.w*.5+(s.near.e.r.via?0:1)
  if(s.foot){
   s.speed=walking(s,keys,dt)
   if(!anda(move(p,s.facing??s.angle,s.speed*dt)))s.speed=0
   return
  }
  if(riding())return bici.step(dt,keys,onRoad)
  const accel=axis(keys.up,keys.down),turn=axis(keys.right,keys.left)
  s.steer+=(turn-s.steer)*Math.min(1,dt*10)
  const sand=!onRoad&&edge(p[1])-p[0]<25
  const soft=!onRoad&&!street?.pavement(p)
  const car=s.vehicle,{loss,pull}=faults(s)
  const grip=soft?Math.min(1,(sand?.76:.87)*car.grip):1
  const brake=!!keys.brake||accel*s.speed<(s.lab?.engine ? -.15 : 0)
  s.braking=brake||!!(s.lab?.engine&&keys.run)
  if(s.lab?.engine){
   try{return s.lab.engine.step(dt,{accel,steer:s.steer,brake,hand:!!keys.run})}
   catch(error){
     console.warn(error)
     endTrial();notify('Física clásica restaurada')
   }
  }
  // Resolve the rolling component of gravity in the direction of travel.
  // Limit it at kerbs and keep a stopped car held on steep roads.
  const grade=pass?.lift(...p)>0?(bridge?.heightFor(s)||pass.roadHeight):bridge?.grade?.(p)??(p[0]< -1800?inland?.height:null)
  const rise=!s.lab&&grade?
    clamp((grade(...move(p,s.angle,1.5))-grade(...move(p,s.angle,-1.5)))/3,-.2,.2):0
  const gravity=rise*9.81
  if(!accel||keys.brake||brake){
   const drag=brake?car.stop*grip:2.1+Math.abs(s.speed)*.11+(1-grip)*7
   s.speed=Math.sign(s.speed)*Math.max(0,Math.abs(s.speed)-(drag+Math.sign(s.speed)*gravity)*dt)
  }else{
   // Keep enough torque to limp back uphill after a hard frontal impact.
   const cruise=car.limit*(1-.76*loss)*(soft?Math.min(1,(sand?29:35)*car.grip/42):1)
   const power=car.power*grip*(1-.58*loss)
   const thrust=accel>0?(soft||loss?clamp((cruise-s.speed)*1.6,-4,power):power): -Math.min(6,car.power*.75)*grip
   // A partial tilt lets the driver creep out of a parking bay.
   const pedal=Math.abs(accel)
   const requested=(accel>0?cruise:car.reverse)*pedal
   const force=pedal===1?thrust:Math.sign(accel)*clamp((requested-Math.abs(s.speed))*1.6,-4,Math.abs(thrust)*pedal)
   s.speed=clamp(s.speed+dt*(force-gravity),-car.reverse,car.limit)
  }
  const yawRate=(s.steer+pull)*grip*clamp(s.speed*steeringGain(car,s.speed),-car.yaw,car.yaw)*(keys.brake?1.4:1)
  const a=s.angle+dt*(s.yawKick+yawRate)
  const [length,width]=car.size,tip=Math.sign(s.speed||1)*(length-1.14),r=width+.06
  const q=move(p,a,s.speed*dt,s.skid*dt),front=move(q,a,tip)
  s.skid*=Math.exp(-dt*5*grip);s.yawKick*=Math.exp(-dt*4.5*grip)
  if(!drivingSpace(q,width+.18)||!drivingSpace(front,r)||!drivingSpace(move(q,a,-tip),r)){
   dent(s,Math.abs(s.speed),0,-Math.sign(s.speed))
   if(Math.abs(s.speed)>1.3)s.crash=Math.max(s.crash,Math.min(1,Math.abs(s.speed)/12))
   s.skid=s.yawKick=s.speed=0
  }else{s.car=q;s.angle=a}
 }
 function lane(e,from=e.from,seed){
   if(e.r.via)return runningLane(e,from,seed)
   // The southbound arm at Farcha joins the right lane of the avenue.
   // Aiming at the middle of the fork traps both streams nose to nose.
   if(e.r.id===378023310)return 1.16
   if(e.r.id===24842277)return .76
   return centreLane(e.r)||e.r.one&&e.r.w<=4.6?0:Math.min(2.2,e.r.w*.235)
 }
 function sidewalk(e,from){
   if(e.r.coastal)return from===e.from?4.95:12.45
   if(inland?.terrers&&onAvenue(e.r.id,e.from.p,e.to.p)){
     const z=(e.from.p[1]+e.to.p[1])*.5
     if(from!==e.from)return -inlandWalk(z)
     return inland.terrers.footway(z)
   }
   if(isPromenade(e.r.id,e.from.p,e.to.p)){
     const z=e.from.p[1]
     if(z>3931&&e.to.p[1]<3980)return 10.66
     return z>3391.6&&e.to.p[1]<3434?9.45:7.94
   }
   const promenade=e.r.name.includes('Ferrandis')&&e.from.p[1]>396&&e.from.p[1]<1050
   if(street&&promenade){
     const z=e.from.p[1]
     return z>940&&z<981?6.65:6.31
   }
   const bay=inland?bayWidth(e.r,(e.from.p[1]+e.to.p[1])*.5,from===e.from?1:-1):0
   return e.r.w/2+bay+(promenade?1.69:.92)
 }
 function spawn(near,foot=false){
  const walks=foot&&lotAt(viario,...player())?.walks
  if(walks?.length){
    const w=walker(walks,player(),rng,safe)
    if(w&&!s.people.some(o=>dist(o.p,w.p)<2))s.people.push(w)
    return
  }
  const e=near[Math.floor(rng()*near.length)]
  // Por la autopista no anda nadie.
  if(foot&&e?.r.kind.startsWith('motorway'))return
  if(!e||!foot&&e.r.coastal&&dist(e.to.p,gate)<68||!foot&&(e.turnout||e.r.local||onCircle(e.r.id)))return
  // A single public turning head serves the entire new road. When a GPS
  // route is active, populate its returning lane and keep the last spaces
  // available for the arriving driver instead of spawning a standing queue.
  const inbound=!foot&&e.r.coastal&&s.goal?.airfield
  const flip=inbound||!e.r.one&&rng()<.5,from=flip?e.to:e.from,to=flip?e.from:e.to
  if(!foot&&e.narrow&&!laneAvailable(e,from,s.traffic))return
  const intended=!foot&&(e.r.via?.kind==='gran'||e.r.via?.turn)?rng():undefined
  const a=yaw(from.p,to.p),offset=foot?sidewalk(e,from):lane(e,from,intended)
  let p=move(from.p,a,rng()*e.l,offset)
  if(!foot&&s.rhythm.school)p=schoolLine(p,schools,e.r)
  if(dist(p,player())<(foot?10:34)||!foot&&dist(p,s.car)<17+Math.abs(s.speed)*.93||!safe(p,foot?.3:1))return
  const group=foot?s.people:s.traffic
  if(!foot&&(from.junction&&dist(p,from.p)<6.6||to.junction&&dist(p,to.p)<6.6))return
  if(group.some(v=>dist(p,v.p)<(foot?2:e.r.coastal?31:8)))return
  group.push({p,a,from,to,e,offset,seed:intended??rng(),v:0,pace:foot?1+rng()*.7:7+rng()*6})
 }
 // Aparte: hay miles, y dentro de una función tan larga cada vuelta crea un objeto.
 function averiados(lista){for(let i=0;i<cerca.length;i++){const v=cerca[i];if(v.damage>0||v.left)lista.push(v)}}
 function population(dt){
  const era=reloj.pon?.('trafico')
  const p=player(),r=s.rhythm,school=r.school&&schools.some(stop=>dist(stop.p,p)<170)
  const party=r.party&&[3,12].some(i=>dist(stops[i].p,p)<180)
  s.event=school?s.circula?'Hora punta · Doble fila':'Entrada al cole':party?(dist(stops[12].p,p)<dist(stops[3].p,p)?'Verbena · Els Dolors':'Verbena · Sant Tomàs'):r.beach&&edge(p[1])-p[0]<115?'Día de playa':''
  const list=net.nearby(p,3)
  // Narrow roads near the summit cannot absorb a town's rush-hour traffic.
  const climb=p[0]< -2380&&climbs.find(q=>q.distance(...p)<21)
  const trafficLimit=!s.circula?0:s.near.e.r.coastal?5:climb?(climb.kind==='bartolo'?2:5):school?38:Math.round((r.light<.4?7:17)*alivio.trafico)
  const walkerLimit=climb?3:Math.round((party?40:r.beach||school?25:10)*alivio.trafico)
  s.incidents.update(s,p,school)
  s.diversions.refresh()
  if(s.circula&&!s.lab&&school&&s.traffic.length<38){
   for(const stop of schools){
    if(dist(stop.p,p)>145)continue
    for(const slot of schoolBays.get(stop)){
     const q=move(stop.p,stop.yaw,slot*7,stop.e.r.w/2-.65)
     if(!safe(q,1)||dist(q,s.car)<5||s.traffic.some(v=>dist(v.p,q)<5))continue
     s.traffic.push({p:q,a:stop.yaw,seed:rng(),waiting:true,v:0})
    }
   }
  }
  s.people=s.people.filter(v=>dist(v.p,p)<195)
  for(let i=0;!s.lab&&i<10;i++){
   if(!s.goldRun&&s.traffic.length<trafficLimit)spawn(list)
   if(s.people.length<walkerLimit)spawn(list,true)
  }
  reloj.pon?.('gente')
  if(pasos.length){
    for(const w of pasos){
      // Si el radio de actividad corta una cebra, terminar el cruce
      // en marcha. Congelarlo dentro del carril deja retenida la cola
      // incluso al otro lado de la calle. No iniciar otro desde lejos.
      if(dist(p,w.p)>145&&!w.crossing&&!w.reaction)continue
      if(react(w,s,dt,safe))continue
      if(w.until>s.t){w.v=0;continue}
      const {mark,axis,dir}=w,dx=w.p[0]-mark.p[0],dz=w.p[1]-mark.z
      const d=dx*cos(axis)+dz*sin(axis),error=dz*cos(axis)-dx*sin(axis)
      const q=move(w.p,axis,clamp(error,-dt,dt),dir*dt*1.35)
      const entering=mark.coast?dir>0?d<(mark.kerb?.[0]??mark.enter??-4.45):d>(mark.kerb?.[1]??mark.leave??4.8):Math.abs(d)>5.85&&d*dir<0
      if(entering&&mark.signal&&!canCross(mark.signal,s.t)||mark.viario&&!safe(q,.29)||
         dist(q,s.car)<2.78||s.traffic.some(v=>dist(q,v.p)<2.85||entering&&dist(w.mark.p,v.p)<7.3)){
        w.v=0;continue
      }
      w.crossing=true;w.v=1.35;w.travelled+=dt*w.v;w.p=q
      if(dir*d>(mark.coast?(dir>0?mark.far:mark.from??4.95):6.26)){
        w.crossing=false;w.v=0;w.dir*=-1;w.a=axis+w.dir*PI/2;w.until=s.t+18+w.seed*22
      }
    }
  }
  for(const w of s.extras)if(!w.mark)react(w,s,dt,safe)
  reloj.pon?.('trafico')
  let slid=false
  for(let i=0;i<cerca.length;i++)if(cerca[i].slide){glide(cerca[i],dt,drivingSpace);slid=true}
  if(slid)quiet.sync(parking,cerca)
  const walkers=street||inland?.terrers?[...s.people,...pasos].map(w=>w.p):[]
  if(s.foot&&!s.underpass)walkers.push(s.foot)
  const obstacles=s.traffic.filter(v=>v.waiting||v.damage>=1)
  averiados(obstacles)
  if(viario&&!s.lab)for(const v of s.traffic)v.lightStop=signalDistance(viario.signals,v,s.t)
  if(!s.lab)priorities(s.traffic,s.t,s)
  for(const group of [s.traffic,s.people]){
  reloj.pon?.(group===s.people?'gente':'trafico')
  for(const v of group){
   if(v.trial&&s.lab?.engine)continue
   const walk=group===s.people
   if(!walk&&v.backing&&(v.slide||v.damage>=1||v.reroute))v.backing=null
   if(walk?react(v,s,dt,safe):glide(v,dt,drivingSpace))continue
   if(walk&&v.line){followWalk(v,safe,dt);continue}
   if(!walk&&!s.lab&&giveWay(v,s,dt,walkers))continue
   if(v.reroute){
     v.reroute=false;v.pass=v.diversion=null;v.blink=0
     const {e,yaw:a}=net.snap(v.p)
     const flip=!e.r.one&&cos(v.a-a)<0
     v.from=flip?e.to:e.from;v.to=flip?e.from:e.to;v.e=e;v.offset=lane(e,v.from,v.seed)
   }
   const schoolLane=!walk&&r.school
   // Un giro obligatorio puede tener su tangencia antes del centro del cruce.
   const turn=!walk&&v.e.r.via?.turn
   let aim=turn?.tangent&&dist(v.to.p,turn.node)<.01?turn.tangent:move(v.to.p,yaw(v.from.p,v.to.p),0,v.offset)
   if(schoolLane)aim=schoolLine(aim,schools,v.e.r)
   if(dist(v.p,aim)<.72||v.pass&&segment(...v.p,v.from.p,v.to.p).t>=.995){
    let choices=v.to.links.filter(l=>l.next!==v.from)
    if(!walk&&choices.length>1){
      if(choices.some(l=>l.e.turnout)&&choices.some(l=>!l.e.turnout))choices=choices.filter(l=>!l.e.turnout)
      // A turning circle has no through road. Leave on the first pass
      // and continue south, instead of randomly taking another lap.
      const id=v.e.r.id===169409378?378023310:v.e.r.id===378023310?24842276:null
      const exit=id&&choices.find(l=>l.e.r.id===id)
      if(exit)choices=[exit]
    }
    if(!choices.length)choices=v.to.links
    if(!walk&&viario)choices=committedExit(v,choices.filter(l=>!l.e.r.local))
    if(!walk&&choices.length>1&&choices.some(l=>l.e.narrow)){
      const free=choices.filter(l=>laneAvailable(l.e,v.to,s.traffic))
      if(free.length)choices=free
    }
    if(!choices.length){v.p=[9999,9999];continue}
    const choose=(list,rand)=>exitLink(v,list,s.traffic,rand,obstacles)
    const l=walk?choices[Math.floor(rng()*choices.length)]:s.diversions.choice(v,choices,rng,choose)
    if(v.claim?.node===v.to)v.claim.passed=true
    v.from=v.to;v.to=l.next;v.e=l.e;v.offset=walk?sidewalk(v.e,v.from):lane(v.e,v.from,v.seed)
    aim=move(v.to.p,yaw(v.from.p,v.to.p),0,v.offset)
    if(schoolLane)aim=schoolLine(aim,schools,v.e.r)
   }
   if(!walk&&v.from.junction&&dist(v.p,v.from.p)<4.5&&v.e.l>6.1){
     // Settle on the outgoing lane before aiming at the far end of the edge.
     const along=segment(...v.p,v.from.p,v.to.p).t*v.e.l
     aim=move(v.from.p,yaw(v.from.p,v.to.p),Math.min(v.e.l,along+3.45),v.offset)
     if(schoolLane)aim=schoolLine(aim,schools,v.e.r)
   }
   if(!walk&&!s.lab){
     aim=bypass(v,s,obstacles,walkers)||aim
     if(v.diversion||v.destination)s.diversions.signal(v)
   }
   const a=yaw(v.p,aim),before=v.a
   v.a+=diff(a,v.a)*Math.min(1,dt*6)
   let speed=v.pace,remaining=Infinity
   if(!walk){
    if(r.school){
      // A single short stop at the entrance. Drivers on a parallel
      // street slow down in the school zone without stopping at random.
      let nearest=Infinity,gate
      for(const stop of schools){
        const d=dist(v.p,stop.p)
        if(d<nearest){nearest=d;gate=stop}
      }
      if(nearest<110){
        if(nearest<6&&v.e?.r===gate.e.r&&v.seed<.23&&v.schoolStop!==gate){
          v.schoolStop=gate;v.schoolUntil=s.t+3+v.seed*8
        }
        speed=s.t<v.schoolUntil?0:2.35+(v.pace-2.35)*clamp((nearest-26)/84,0,1)
      }else v.schoolStop=null
    }
    if(climb&&v.e?.r.kind==='service')speed=Math.min(speed,4.25+v.seed*1.5)
    remaining=street?street.yieldDistance(v,walkers):Math.min(stopDistance(lights,v,s.t),inland?.yieldDistance?.(v,walkers)??Infinity)
    remaining=Math.min(remaining,v.stopAt??Infinity,v.waitForGap??Infinity,v.lightStop??Infinity)
    if(v.pass)speed=Math.min(speed,5.6)
    if(v.e?.r.id===169409378)speed=Math.min(speed,4.4)
    speed=Math.min(speed,Math.sqrt(9*remaining))
    if(v.claim?.distance<8&&v.claim.node.links.length>1)speed=Math.min(speed,8.5)
    speed=following(v,a,s,speed)
    v.held=v.v<.15?(v.held||0)+dt:0
   }
   v.braking=!walk&&speed<v.v-1
   v.v+=(speed-v.v)*Math.min(1,dt*(speed?2:9))
   v.v=Math.min(v.v,remaining/Math.max(.00001,dt))
   if(v.v<.002&&!speed)v.v=0
   const q=move(v.p,v.recover?v.a:a,dt*v.v)
   if(v.recover)v.recover=Math.max(0,v.recover-dt)
   if(!walk&&!s.lab&&(v.v>.001||Math.abs(v.a-before)>.0001)){
     if(!sweptClear(v,before,q,s.traffic,bridge)){v.a=before;v.v=0;v.braking=true;continue}
   }
   if(safe(q,walk?.25:.84,v)&&(!bridge||bridge.allows(q,walk?.25:.84,v))){
     v.travelled=(v.travelled||0)+dt*v.v
     v.p=q
   }
   else if(v.recover){v.v=0}
   else if(v.e.r.one&&!walk)v.p=[9999,9999]
   else {const temp=v.to;v.to=v.from;v.from=temp}
  }
  }
  reloj.pon?.(era)
 }
 let refresh=0
 function tick(dt,keys={}){
  if(s.flight){
    if(s.dialog)return
    s.t+=dt;s.time=(s.time+(s.reloj?dt*.65:0))%10080;ritmo()
    return s.pilot.advance(dt,keys)
  }
  if(s.readyToGo){
    if(!keys.up&&!keys.down)return
    s.readyToGo=false;s.began=s.t
  }
  if(!s.dialog&&!s.photos.lens&&!s.physics.advance(dt,keys,simulate))advance(s,dt,keys,simulate)
 }
 function simulate(dt,keys){
  bayDoor?.tick(s,dt)
  if(s.lab){
    const {start,angle}=s.lab
    const across=(s.car[0]-start[0])*cos(angle)+(s.car[1]-start[1])*sin(angle)
    if(s.foot||dist(s.car,start)>100||Math.abs(across)>12){
      endTrial();notify('Fin de la prueba · Paseo libre')
    }
  }
  if(s.tour)keys=s.tour.input(dt,keys)
  const clock=s.tour?s.tour.paused?0:(s.tour.evening||s.tour.galleries||s.tour.streets)?.24:.8:s.job<0?1.6:s.job===1?40/(s.goldRun?jobs[1].gold:jobs[1].time):.32
  // La del colegio cuenta con que lleguen las nueve.
  s.t+=dt;s.time=(s.time+(s.reloj||s.job===1?dt*clock:0))%10080;ritmo();s.crash=Math.max(0,s.crash-dt*3)
  if(s.foot&&keys.lookX&&!s.tour)s.angle+=keys.lookX*dt
  if(s.room)return s.culture.tick(dt,keys)
  bridge?.update()
  const update=(refresh-=dt)<=0
  if(update){
    s.near=net.snap(player());s.route=s.guide?s.guide(player()):[];refresh=.18;alrededor(true)
  }
  s.physics.before()
  drive(dt,keys)
  bridge?.update()
  if(s.race)return s.race.tick(dt,keys)
  if(!s.tour){
    quiet.sync(parking,alrededor());still=true
    try{population(dt)}finally{still=false}
  }
  if(!s.lab?.engine)contacts(s,drivingSpace,s.physics.after(dt,drivingSpace))
  if(riding())bici.settle()
  s.furniture.tick(s,dt,clear);finish(dt)
  if(update){
    const era=reloj.pon?.('gente')
    quiet.sync(parking,alrededor());still=true
    try{s.neighbours()}finally{still=false}
    reloj.pon?.(era)
  }
  s.tour?.after()
 }
 // Used only immediately before starting the traffic comparison.
 // travel() resets the population and schedules the crossings at s.t.
 s.resetTrafficClock=(semilla=115)=>{s.t=0;rng=random(semilla)}
 Object.assign(s,{rides:streetCars.choices,recoverReason,recoverCar,own,ring:bici.ring,riding,choose,toVenue,nearStart,coastalStop,player,safe,walkable,anda,como,garageReason,equip,impactTrial,start,visit,travel,free,toggle,rescue,tick,edge})
 s.crossers=[...(street?.marks||[]),...(street?.coastMarks||[]),...(inland?.terrers?.marks||[]),...(inland?.corte?.marks||[]),...lotMarks(inland?.viario)].map((mark,i)=>{
   const index=mark.coast?i-(street?.marks.length||0):i
   const initialDir=(index%2?1:-1)*(mark.coast?-1:1)
   return {mark,axis:mark.coast?mark.a:0,initialDir,travelled:0,seed:(.127+index*.22)%1,delay:3+(index%7)*(mark.coast?2:5)}
 })
 s.flight=s.airReturn=null;s.hasAirport=!!map.airfield;s.airIndex=map.airfield?.index
 if(s.hasAirport)s.pilot=boarding(s,inland?.height||elevation(map),notify)
 s.culture=culture(s,jobs,notify,advanceJob,stage,yaw)
 s.photos=photos(s,map,jobs,standAt,target,advanceJob,yaw)
 neighbours(s,move,sites)
 colocar(s);ritmo()
 return s
}
