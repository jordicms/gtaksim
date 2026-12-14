import {freePhysics} from './freePhysics.js'
import {incidents} from './incidents.js'
import {bypass} from './bypass.js'
import {crossSection,isPromenade,roadMesh} from './heliopolis.js'
import {markJunctions,priorities,following,exitLink} from './traffic.js'
import {ascent,uphill,timeLabel,splitLabel} from './hill.js'
import {bends} from './guidance.js'
import {album,photos} from './photos.js'
import {culture} from './culture.js'
import {stages,venue} from './venues.js'
import {advance} from './lab.js'
import {react,furniture} from './interaction.js'
import {fleet,byId,preferences,paints,faults,steeringGain} from './vehicles.js'
import {contacts,glide,parkedAt,dent,overlap} from './contact.js'
import {paseo,stopDistance} from './paseo.js'
import {neighbours} from './neighbours.js'
import {elevation,dist,inside,clamp,segment,random,lineX,rect,buildingIndex} from './geo.js'
import {bayWidth} from './town.js'
import {centreLane} from './streets.js'
import {onAvenue,inlandWalk} from './terrers.js'
import {visits} from './visits.js'
export const {sin,cos,PI}=Math
export const diff=(a,b)=>Math.atan2(sin(a-b),cos(a-b))
export const yaw=(a,b)=>Math.atan2(b[0]-a[0],a[1]-b[1])
export const move=(p,a,d,r=0)=>[p[0]+sin(a)*d+cos(a)*r,p[1]-cos(a)*d+sin(a)*r]
export const days=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo']
export const hhmm=m=>[Math.floor(m/60)%24,Math.floor(m%60)].map(n=>String(n).padStart(2,'0')).join(':')
export function rhythm(m){
 const day=Math.floor(m/1440)%7,h=m%1440/60
 return {day,h,school:day<5&&h>=7.75&&h<9.5,party:((day===4||day===5)&&h>=20)||((day===5||day===6)&&h<4),
 beach:h>=9&&h<20.5,light:clamp(Math.min(h-6,21.5-h)/1.5,0,1)}
}
const cell=(x,z)=>Math.floor(x/50)+10000*Math.floor(z/50)
export function network(map,blocked){
 const vertices=new Map(),edges=[],grid=new Map()
 function node(p){
  const k=p.join(',')
  if(!vertices.has(k))vertices.set(k,{p,links:[],incoming:[]})
  return vertices.get(k)
 }
 for(const r of map.roads)if(!r.walk){
  for(let i=1;i<r.p.length;i++){
   const a=r.p[i-1],b=r.p[i],l=dist(a,b)
   if(l<.05)continue
   let from=node(a)
   const steps=Math.ceil(l/18)
   for(let j=1;j<=steps;j++){
    const to=node(j===steps?b:a.map((x,k)=>x+(b[k]-x)*j/steps))
    if(inside(from.p,2)&&inside(to.p,2)){
     const e={from,to,r,l:l/steps},key=cell(...from.p)
     if(!grid.has(key))grid.set(key,[])
     grid.get(key).push(e);edges.push(e)
     from.links.push({next:to,e});to.incoming.push({next:from,e})
     if(!r.one){to.links.push({next:from,e});from.incoming.push({next:to,e})}
    }
    from=to
   }
  }
 }
 markJunctions(vertices.values())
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
 function nearby(p,radius=2){
  let k=cell(...p),list=[]
  for(let i=-radius;i<=radius;i++)for(let j=-radius;j<=radius;j++){
    const l=grid.get(k+i+j*10000);if(l)list.push(...l)
  }
  return list
 }
 function snap(p,connected=false,safe=false){
   let best={d:Infinity}
   const scan=list=>{for(const e of list){
     if(connected&&(!e.from.main||!e.to.main))continue
     const s=segment(...p,e.from.p,e.to.p)
     if(s.d<best.d&&(!safe||!blocked(s.x,s.z,2)))best={...s,e,p:[s.x,s.z]}
   }}
   scan(nearby(p));if(best.d>67)scan(edges)
   if(!best.p)throw Error('Sin acceso por carretera')
   return best
 }
 // A shortest-path tree is computed once per destination, shared by every GPS update.
 function gps(goal){
   const links=new Map(),cost=new Map(),heap=[]
   function push(n,d,via){
     if(d>=(cost.get(n)??Infinity))return
     cost.set(n,d);links.set(n,via)
     let i=heap.length
     while(i>0&&heap[(i-1)>>1][1]>d){heap[i]=heap[(i-1)>>1];i=(i-1)>>1}
     heap[i]=[n,d]
   }
   for(const n of (goal.e.r.one?[goal.e.from]:[goal.e.from,goal.e.to]))push(n,dist(n.p,goal.p),null)
   while(heap.length){
    const [n,d]=heap[0],tail=heap.pop()
    if(heap.length){
      let i=0
      while(i*2+1<heap.length){
       let j=i*2+1
       if(j+1<heap.length&&heap[j+1][1]<heap[j][1])j++
       if(heap[j][1]>=tail[1])break
       heap[i]=heap[j];i=j
      }
      heap[i]=tail
    }
    if(d===cost.get(n))for(const {next,e} of n.incoming)push(next,d+e.l*(e.r.w<5?1.3:1),n)
   }
   return p=>{
    const a=snap(p,true),path=[p,a.p]
    if(a.e!==goal.e||a.e.r.one&&dist(a.p,a.e.from.p)>dist(goal.p,a.e.from.p)){
      const score=n=>dist(n.p,a.p)+cost.get(n)
      let n=!a.e.r.one&&score(a.e.from)<score(a.e.to)?a.e.from:a.e.to
      while(n){path.push(n.p);n=links.get(n)}
    }
    path.push(goal.p)
    return path
   }
 }
 return {snap,nearby,gps,edges,main}
}
export const jobs=[
 {id:'maleta',title:'La maleta perdida',intro:'Una turista ha perdido su maleta. Pregunta en la rotonda del Torreón y llévasela al Voramar.',cash:120,clock:5*1440+18*60+32,start:9,steps:[[13,'Para en la rotonda del Torreón'],[1,'Recoge la maleta en L’Almadrava'],[2,'Entrega la maleta en el Voramar']]},
 {id:'timbre',title:'El timbre de las nueve',intro:'Dos mochilas, dos centros y media ciudad en doble fila. Para en las dos entradas.',cash:240,clock:8*60+20,start:6,time:240,steps:[[5,'Para en la guardería Doloretes'],[4,'Para en el CEIP Santa Àgueda']]},
 {id:'ultimo-pase',title:'Último pase',intro:'El DJ llega en tren. Recógelo y reparte su equipo entre los dos bares.',cash:260,clock:4*1440+22*60+20,start:7,steps:[[6,'Recoge al DJ en la estación'],[12,'Deja los platos en Els Dolors'],[3,'Lleva al DJ a Sant Tomàs']]},
 {id:'punta',title:'De punta a punta',intro:'Contrarreloj por la costa. Cruza los tres controles antes de que se agote el tiempo.',cash:350,clock:6*1440+11*60,start:10,time:340,steps:[[9,'Cruza Els Terrers',true],[13,'Pasa por el Torreón',true],[2,'Meta en el Voramar',true]]},
 {id:'torre',title:'Postales de la torre',intro:'Aparca y baja del coche. Busca los dos encuadres de la torre a pie.',cash:90,clock:2*1440+19*60,start:0,steps:[[0,'Ve a pie al lado del parque de la torre',false,[-9,18]],[0,'Acércate a pie al lado del mar',false,[12,19]]]},
 ...stages,uphill,album
]
export function simulation(map,notify=()=>{},records={},garage={}){
 const street=map.street,inland=street||map.inland
 const {lights,obstacles,sites}=street?{lights:[],obstacles:street.obstacles,sites:[]}:paseo(map)
 if(!street&&inland)obstacles.push(...inland.obstacles)
 const rng=random(115),solid=buildingIndex([...obstacles.filter(o=>!o.parked),...map.buildings,{p:rect(.2,8,12.5,13)}])
 const parked=()=>inland?.parked.map(v=>({...v}))||[]
 let parking=parked()
 const blocked=(x,z,r=1.2)=>solid(x,z,r)||parking.some(v=>parkedAt(v,x,z,r))
 const net=network(map,blocked)
 const climbs=inland?.height?.corridor?.profiles.filter(p=>p.rural)||[]
 const stops=map.sites.map(([,p])=>net.snap(p,true,true))
 const garageState=preferences(garage)
 const bartolo=climbs.find(p=>p.kind==='bartolo')?.points[0]
 const s={incidents:incidents(),tour:null,entrance:null,race:null,bests:{},showGhost:true,garage:garageState,vehicle:byId(garageState.id),time:jobs[0].clock,car:[0,0],angle:0,foot:null,speed:0,traffic:[],parked:parking,furniture:furniture(),people:[],records,blocked,net,stops,
   job:-1,step:0,timer:null,goal:null,route:[],near:null,t:0,hold:0,steer:0,crash:0}
 s.physics=freePhysics(s,inland?.height,notify)
 const player=()=>s.foot||s.car
 const edge=z=>lineX(map.shore,z)
 function clear(p,r=1.2){return inside(p,1)&&p[0]<edge(p[1])-1&&!solid(...p,r)}
 function safe(p,r=1.2){return clear(p,r)&&!parking.some(v=>parkedAt(v,...p,r))}
 function walkable([x,z],r=.32){
   return safe([x,z],r)&&!parkedAt({p:s.car,a:s.parkAngle},x,z,r,s.vehicle.size)
 }
 function repair(){
  s.skid=s.yawKick=s.damage=s.worst=s.dentX=s.dentZ=s.crash=s.steer=0
  s.panels=null;s.dentVersion=0;s.detached=0
  s.braking=false
 }
 function garageReason(id){
   const model=byId(id)
   if(!model)return 'Modelo desconocido'
   if(s.lab)return 'En Mohino se ensaya con el GT de serie'
   if(s.race?.running)return 'Cambia de coche antes de iniciar la subida'
   if(s.room)return 'Sal a la calle para cambiar de coche'
   if(s.foot&&dist(s.car,s.foot)>5)return 'Acércate a tu coche para cambiarlo'
   if(!s.foot&&(Math.abs(s.speed)>.15||Math.abs(s.skid)>.2))return 'Detén el coche para usar el garaje'
   if(model===s.vehicle)return ''
   const a=s.foot?s.parkAngle:s.angle,[l,w]=model.size
   for(const d of [w-l,0,l-w]){
     const p=move(s.car,a,d)
     if(!clear(p,w+.08)||s.foot&&dist(s.foot,p)<w+.32)return 'Busca más espacio para el cambio'
   }
   for(const v of [...s.traffic,...s.parked])if(overlap(s.car,a,v,model.size))return 'Hay otro vehículo demasiado cerca'
   return ''
 }
 function equip(id,color=garageState.colors[id]){
   const reason=garageReason(id)
   if(reason)return reason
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
  s.hint=null;s.goal=goal;s.hold=0
  if(goal&&!guide){
    const road=net.gps(goal)
    guide=p=>bends(road(p),s.vehicle,safe)
  }
  s.guide=guide||null;s.route=goal?guide(player()):[]
 }
 function resetCrossing(w){
  w.dir=w.initialDir
  const {mark,dir}=w
  const start=mark.coast?(dir>0?-(mark.from??4.95):mark.far):-6.19*dir
  w.p=move(mark.p,w.axis,0,start);w.a=w.axis+dir*PI/2
  w.reaction=null;w.v=w.flinch=w.untilSafe=0
  w.until=s.t+w.delay
 }
 function travel(i){
  s.photos.close();s.tour=null
  s.culture.reset();repair();s.physics.clear();s.incidents.reset();s.furniture.reset();s.parked=parking=parked()
  s.extras=[];endTrial();s.vehicle=byId(garageState.id)
  for(const w of s.crossers)resetCrossing(w)
  const pt=i.p?i:stops[i]
  let a=pt.yaw
  if(i===9&&cos(a)<0)a+=PI
  let p=move(pt.p,a,0,centreLane(pt.e.r)?0:Math.min(2.4,pt.e.r.w*.22))
  if(!safe(p,1.35)||net.snap(p).d>pt.e.r.w*.48)p=pt.p.slice()
  s.speaker=null;s.crash=0;s.braking=false;s.event='';s.hint=null
  refresh=0;s.steer=0;s.angle=a;s.parkAngle=a;s.car=p;s.foot=null;s.speed=0;s.traffic=[];s.people=[];s.near=net.snap(p);s.rhythm=rhythm(s.time)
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
 function stage(){
  const job=jobs[s.job],task=s.culture.active()
  if(task)return s.culture.direct(task,target)
  if(job.photos)return s.photos.stage()
  const [id,, ,walk]=job.steps[s.step]
  let point=stops[id]
  if(walk){
   point={...point,p:walk}
   target(point)
   s.guide=p=>p[1]<16&&p[0]<7?[p,[-11,-2],[-10,18],walk]:[p,walk]
   s.route=s.guide(player())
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
 function start(i){
  const j=jobs[i]
  let profile
  if(j.hill){
    profile=(inland?.height||elevation(map)).corridor?.profiles.find(p=>p.kind==='bartolo')
    if(!profile)return notify('La pista del Bartolo no está disponible')
  }
  s.race=null;s.entrance=null;target(null)
  s.job=i;s.step=0;s.time=j.clock;s.timer=j.time||null;s.began=s.t
  if(j.hill){
    travel(20)
    s.race=ascent(s,profile,repair,target,notify,finishAscent)
    s.race.reset()
    return
  }
  if(j.photos)return s.photos.jump()
  if(j.venue)s.culture.visit(venue(j.venue))
  else travel(j.start)
  stage()
 }
 function free(id){
  s.photos.close();s.tour=null;s.race=null;s.entrance=null
  endTrial()
  if(id!=null)s.culture.leave()
  s.timer=null;s.job=-1;target(id==null?null:id.p?id:stops[id]);s.custom=id
 }
 function toggle(){
  if(s.tour)return s.tour.cancel()
  if(s.photos.active()){free();return rescue()}
  if(s.race)return notify('Elige Paseo libre en Misiones para dejar la subida')
  if(s.room){s.culture.leave();return}
  if(s.foot){
   if(dist(s.car,s.foot)>5)return notify('Acércate al coche para subir')
   s.foot=null;s.angle=s.parkAngle;s.speed=0;s.speaker=null
  }else{
   if(Math.abs(s.speed)>2.5)return notify('Frena para bajar del coche')
   const positions=[-2,2,-3,3].map(r=>move(s.car,s.angle,0,r))
   const step=s.culture.active()
   if(step){
     const dest=venue(step[2]).door
     positions.sort((p,q)=>dist(p,dest)-dist(q,dest))
   }
   const p=positions.find(a=>safe(a,.35)&&!s.traffic.some(v=>parkedAt(v,...a,.35)))
   if(!p)return notify('Busca un sitio con más espacio')
   endTrial();s.physics.clear();s.skid=s.yawKick=s.speed=0;s.foot=p;refresh=0;s.parkAngle=s.angle
   if(step)s.angle=yaw(p,venue(step[2]).door)
  }
  if(s.culture.active())stage()
 }
 function rescue(){
  s.tour?.cancel()
  if(s.photos.active())return s.photos.jump()
  if(s.race)return s.race.reset()
  s.culture.leave()
  const a=net.snap(s.car,true,true)
  endTrial()
  s.physics.clear();s.incidents.reset();s.furniture.reset();s.parked=parking=parked()
  for(const w of [...s.crossers,...s.people,...s.extras]){
    if(w.reaction){w.a=w.reaction.a;w.v=w.reaction.v}
    w.reaction=null;w.flinch=w.untilSafe=0
  }
  s.car=a.p;s.angle=a.yaw;s.speed=0;s.foot=null;s.traffic=[];s.near=a;repair()
  if(s.culture.active())stage()
  notify('Coche reparado · De vuelta a la calzada')
 }
 function advanceJob(){
  const job=jobs[s.job]
  if(++s.step<job.steps.length){
    stage()
    notify(s.culture.instruction()||job.steps[s.step][1])
  }else{
    const time=Math.max(1,Math.ceil(s.t-s.began)),fresh=!records[s.job]
    records[s.job]=Math.min(records[s.job]||Infinity,time)
    free();notify((fresh?'+'+job.cash+' €  ·  ':'')+job.title+'  ✓  '+time+' s',true)
  }
 }
 function finish(dt){
  if(!s.goal)return
  const gap=dist(player(),s.goal.p)
  if(s.entrance){
    s.hint=gap<12&&!s.foot?'Aparca y baja del coche · E':null
    return
  }
  if(s.job<0){if(gap<12){free();notify('Has llegado al destino')}return}
  const job=jobs[s.job],step=job.steps[s.step]
  if(job.photos)return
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
  const close=gap<(step[3]?4:step[2]?18:9)
  s.hint=close?(step[3]&&!s.foot?'Baja del coche · E':!step[3]&&s.foot?'Sube al coche · E':!step[2]&&Math.abs(s.speed)>2?'Frena dentro del círculo':''):null
  if(close&&!s.hint)s.hold+=dt
  else s.hold=0
  if(s.hold>(step[2]?0:.65))advanceJob()
  else if(s.timer!=null&&(s.timer-=dt)<=0){free();notify('Tiempo agotado · Reintenta desde Misiones')}
 }
 function drive(dt,keys){
  const accel=Number(!!keys.up)-Number(!!keys.down),turn=Number(!!keys.right)-Number(!!keys.left)
  s.steer+=(turn-s.steer)*Math.min(1,dt*10)
  const p=player(),onRoad=s.near.d<s.near.e.r.w*.5+1
  if(s.foot){
   s.angle+=s.steer*dt*2.7
   s.speed=accel*(keys.run?7:4)
   const q=move(p,s.angle,s.speed*dt)
   if(walkable(q))s.foot=q
   else if(walkable([p[0],q[1]]))s.foot=[p[0],q[1]]
   else if(walkable([q[0],p[1]]))s.foot=[q[0],p[1]]
   else s.speed=0
   return
  }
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
  const rise=!s.lab&&inland?.height&&p[0]< -1800?
    clamp((inland.height(...move(p,s.angle,1.5))-inland.height(...move(p,s.angle,-1.5)))/3,-.2,.2):0
  const gravity=rise*9.81
  if(!accel||keys.brake||brake){
   const drag=brake?car.stop*grip:2.1+Math.abs(s.speed)*.11+(1-grip)*7
   s.speed=Math.sign(s.speed)*Math.max(0,Math.abs(s.speed)-(drag+Math.sign(s.speed)*gravity)*dt)
  }else{
   // Keep enough torque to limp back uphill after a hard frontal impact.
   const cruise=car.limit*(1-.76*loss)*(soft?Math.min(1,(sand?29:35)*car.grip/42):1)
   const power=car.power*grip*(1-.58*loss)
   const thrust=accel>0?(soft||loss?clamp((cruise-s.speed)*1.6,-4,power):power): -Math.min(6,car.power*.75)*grip
   s.speed=clamp(s.speed+dt*(thrust-gravity),-car.reverse,car.limit)
  }
  const yawRate=(s.steer+pull)*grip*clamp(s.speed*steeringGain(car,s.speed),-car.yaw,car.yaw)*(keys.brake?1.4:1)
  const a=s.angle+dt*(s.yawKick+yawRate)
  const [length,width]=car.size,tip=Math.sign(s.speed||1)*(length-1.14),r=width+.06
  const q=move(p,a,s.speed*dt,s.skid*dt),front=move(q,a,tip)
  s.skid*=Math.exp(-dt*5*grip);s.yawKick*=Math.exp(-dt*4.5*grip)
  if(!clear(q,width+.18)||!clear(front,r)||!clear(move(q,a,-tip),r)){
   dent(s,Math.abs(s.speed),0,-Math.sign(s.speed))
   if(Math.abs(s.speed)>1.3)s.crash=Math.max(s.crash,Math.min(1,Math.abs(s.speed)/12))
   s.skid=s.yawKick=s.speed=0
  }else{s.car=q;s.angle=a}
 }
 function lane(e){return centreLane(e.r)||e.r.one&&e.r.w<=4.6?0:Math.min(2.2,e.r.w*.235)}
 function sidewalk(e,from){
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
  const e=near[Math.floor(rng()*near.length)]
  if(!e)return
  const flip=!e.r.one&&rng()<.5,from=flip?e.to:e.from,to=flip?e.from:e.to
  const a=yaw(from.p,to.p),offset=foot?sidewalk(e,from):lane(e)
  const p=move(from.p,a,rng()*e.l,offset)
  if(dist(p,player())<(foot?10:34)||!foot&&dist(p,s.car)<17+Math.abs(s.speed)*.93||!safe(p,foot?.3:1))return
  const group=foot?s.people:s.traffic
  if(!foot&&(from.junction&&dist(p,from.p)<6.6||to.junction&&dist(p,to.p)<6.6))return
  if(group.some(v=>dist(p,v.p)<(foot?2:8)))return
  group.push({p,a,from,to,e,offset,seed:rng(),v:0,pace:foot?1+rng()*.7:7+rng()*6})
 }
 function population(dt){
  const p=player(),r=s.rhythm,school=r.school&&[4,5,8].some(i=>dist(stops[i].p,p)<170)
  const party=r.party&&[3,12].some(i=>dist(stops[i].p,p)<180)
  s.event=school?'Hora punta · Doble fila':party?(dist(stops[12].p,p)<dist(stops[3].p,p)?'Verbena · Els Dolors':'Verbena · Sant Tomàs'):r.beach&&edge(p[1])-p[0]<115?'Día de playa':''
  const list=net.nearby(p,3)
  // Narrow roads near the summit cannot absorb a town's rush-hour traffic.
  const climb=p[0]< -2380&&climbs.find(q=>q.distance(...p)<21)
  const trafficLimit=climb?(climb.kind==='bartolo'?2:5):school?38:r.light<.4?7:17
  const walkerLimit=climb?3:party?40:r.beach||school?25:10
  s.incidents.update(s,p,school)
  if(!s.lab&&school&&s.traffic.length<38){
   for(const i of [4,5,8]){
    const stop=stops[i]
    if(dist(stop.p,p)>145)continue
    for(const slot of [-2,-1,1,2]){
     const q=move(stop.p,stop.yaw,slot*7,stop.e.r.w/2-.65)
     if(!safe(q,1)||dist(q,s.car)<5||s.traffic.some(v=>dist(v.p,q)<5))continue
     s.traffic.push({p:q,a:stop.yaw,seed:rng(),waiting:true,v:0})
    }
   }
  }
  s.people=s.people.filter(v=>dist(v.p,p)<195)
  for(let i=0;!s.lab&&i<10;i++){
   if(s.traffic.length<trafficLimit)spawn(list)
   if(s.people.length<walkerLimit)spawn(list,true)
  }
  if(s.crossers.length){
    for(const w of s.crossers){
      if(dist(p,w.p)>145||react(w,s,dt,safe))continue
      if(w.until>s.t){w.v=0;continue}
      const {mark,axis,dir}=w,dx=w.p[0]-mark.p[0],dz=w.p[1]-mark.z
      const d=dx*cos(axis)+dz*sin(axis),error=dz*cos(axis)-dx*sin(axis)
      const q=move(w.p,axis,clamp(error,-dt,dt),dir*dt*1.35)
      const entering=mark.coast?dir>0?d<(mark.enter??-4.45):d>(mark.leave??4.8):Math.abs(d)>5.85&&d*dir<0
      if(dist(q,s.car)<2.78||s.traffic.some(v=>dist(q,v.p)<2.85||entering&&dist(w.mark.p,v.p)<7.3)){
        w.v=0;continue
      }
      w.v=1.35;w.travelled+=dt*w.v;w.p=q
      if(dir*d>(mark.coast?(dir>0?mark.far:mark.from??4.95):6.26)){
        w.v=0;w.dir*=-1;w.a=axis+w.dir*PI/2;w.until=s.t+18+w.seed*22
      }
    }
  }
  for(const w of s.extras)if(!w.mark)react(w,s,dt,safe)
  for(const v of parking)if(v.slide)glide(v,dt,clear)
  const walkers=street||inland?.terrers?[...s.people,...s.crossers].map(w=>w.p):[]
  if(s.foot)walkers.push(s.foot)
  const obstacles=s.traffic.filter(v=>v.waiting||v.damage>=1)
  for(const v of parking)if(v.damage>0)obstacles.push(v)
  if(!s.lab)priorities(s.traffic,s.t,s)
  for(const group of [s.traffic,s.people])for(const v of group){
   if(v.trial&&s.lab?.engine)continue
   const walk=group===s.people
   if(walk?react(v,s,dt,safe):glide(v,dt,clear))continue
   if(v.reroute){
     v.reroute=false;v.pass=null;v.blink=0
     const {e,yaw:a}=net.snap(v.p)
     const flip=!e.r.one&&cos(v.a-a)<0
     v.from=flip?e.to:e.from;v.to=flip?e.from:e.to;v.e=e;v.offset=lane(e)
   }
   let aim=move(v.to.p,yaw(v.from.p,v.to.p),0,v.offset)
   if(dist(v.p,aim)<.72||v.pass&&segment(...v.p,v.from.p,v.to.p).t>=.995){
    let choices=v.to.links.filter(l=>l.next!==v.from)
    if(!choices.length)choices=v.to.links
    if(!choices.length){v.p=[9999,9999];continue}
    const l=walk?choices[Math.floor(rng()*choices.length)]:exitLink(v,choices,s.traffic,rng,obstacles)
    if(v.claim?.node===v.to)v.claim.passed=true
    v.from=v.to;v.to=l.next;v.e=l.e;v.offset=walk?sidewalk(v.e,v.from):lane(v.e)
    aim=move(v.to.p,yaw(v.from.p,v.to.p),0,v.offset)
   }
   if(!walk&&v.from.junction&&dist(v.p,v.from.p)<4.5&&v.e.l>6.1){
     // Settle on the outgoing lane before aiming at the far end of the edge.
     const along=segment(...v.p,v.from.p,v.to.p).t*v.e.l
     aim=move(v.from.p,yaw(v.from.p,v.to.p),Math.min(v.e.l,along+3.45),v.offset)
   }
   if(!walk&&!s.lab)aim=bypass(v,s,obstacles,walkers)||aim
   const a=yaw(v.p,aim)
   v.a+=diff(a,v.a)*Math.min(1,dt*6)
   let speed=v.pace,remaining=Infinity
   if(!walk){
    if(school)speed=v.seed<.23&&sin(s.t*.43+v.seed*30)>.05?0:2.35
    if(climb&&v.e?.r.kind==='service')speed=Math.min(speed,4.25+v.seed*1.5)
    remaining=street?street.yieldDistance(v,walkers):Math.min(stopDistance(lights,v,s.t),inland?.yieldDistance?.(v,walkers)??Infinity)
    remaining=Math.min(remaining,v.stopAt??Infinity,v.waitForGap??Infinity)
    if(v.pass)speed=Math.min(speed,5.6)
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
   if(safe(q,walk?.25:.84)){
     v.travelled=(v.travelled||0)+dt*v.v
     v.p=q
   }
   else if(v.recover){v.v=0}
   else if(v.e.r.one&&!walk)v.p=[9999,9999]
   else {const temp=v.to;v.to=v.from;v.from=temp}
  }
 }
 let refresh=0
 function tick(dt,keys={}){
  if(!s.dialog&&!s.photos.lens&&!s.physics.advance(dt,keys,simulate))advance(s,dt,keys,simulate)
 }
 function simulate(dt,keys){
  if(s.lab){
    const {start,angle}=s.lab
    const across=(s.car[0]-start[0])*cos(angle)+(s.car[1]-start[1])*sin(angle)
    if(s.foot||dist(s.car,start)>100||Math.abs(across)>12){
      endTrial();notify('Fin de la prueba · Paseo libre')
    }
  }
  if(s.tour)keys=s.tour.input(dt,keys)
  s.t+=dt;s.time=(s.time+dt*(s.tour?s.tour.paused?0:.8:s.job<0?1.6:s.job===1?.16:.32))%10080;s.rhythm=rhythm(s.time);s.crash=Math.max(0,s.crash-dt*3)
  if(s.room)return s.culture.tick(dt,keys)
  const update=(refresh-=dt)<=0
  if(update){
    s.near=net.snap(player());s.route=s.guide?s.guide(player()):[];refresh=.18
  }
  s.physics.before()
  drive(dt,keys)
  if(s.race)return s.race.tick(dt,keys)
  if(!s.tour)population(dt)
  if(!s.lab?.engine)contacts(s,clear,s.physics.after(dt,clear))
  s.furniture.tick(s,dt,clear);finish(dt)
  if(update)s.neighbours()
  s.tour?.after()
 }
 Object.assign(s,{choose,toVenue,nearStart,player,safe,walkable,garageReason,equip,impactTrial,start,visit,travel,free,toggle,rescue,tick,edge})
 s.crossers=[...(street?.marks||[]),...(street?.coastMarks||[]),...(inland?.terrers?.marks||[]),...(inland?.corte?.marks||[])].map((mark,i)=>{
   const index=mark.coast?i-(street?.marks.length||0):i
   const initialDir=(index%2?1:-1)*(mark.coast?-1:1)
   return {mark,axis:mark.coast?mark.a:0,initialDir,travelled:0,seed:(.127+index*.22)%1,delay:3+(index%7)*(mark.coast?2:5)}
 })
 s.culture=culture(s,jobs,notify,advanceJob,stage,yaw)
 s.photos=photos(s,map,jobs,standAt,target,advanceJob,yaw)
 neighbours(s,move,sites)
 start(0);s.rhythm=rhythm(s.time)
 return s
}
