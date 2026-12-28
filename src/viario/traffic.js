import {maniobra} from './maniobras.js'
import {clamp,dist,move,segment,yaw} from '../geo.js'
import {centre as turningCentre} from '../corte.js'
import {inA,lotPoint} from './sections.js'
import {edge,opening,outer} from './curbs.js'
import {responde} from '../trazado/cinta.js'

// Algunas bocas de una misma intersección se han cartografiado como
// nudos separados. Comparten la prioridad, conservando el grafo del GPS.
export function joinApproaches(viario,vertices,edges=[]){
 // Una misma calzada puede cambiar de nombre o de lote en mitad de
 // un estrechamiento. Ningún nudo interior es una zona de espera.
 const groups=new Map()
 for(const lot of viario.lots)for(const ids of lot.singleLane||[]){
   for(const id of ids)groups.set(Math.abs(id),{ids,reverse:id<0})
 }
 for(const e of edges){
   if(e.r.via?.turnout?.(e))e.turnout=true
   const lane=groups.get(e.r.id)
   if(lane)e.narrow=lane
 }
 // Un separador en una carretera de doble sentido da lugar a dos
 // líneas de un solo sentido. No se espera en mitad de su embocadura.
 for(const plan of viario.lots)for(const p of plan.dividers||[]){
   const node=vertices.get(p.join(','))
   if(node?.junction&&node.incoming.length===2&&node.links.length===2)node.junction=false
 }
 for(const lot of viario.lots)for(const r of lot.runs.values())if(r.turn?.only){
   const node=vertices.get(r.turn.node.join(','))
   if(node)mandatoryTurn(node,r.id,r.turn.only)
 }
 // En un codo de una vía estrecha no caben dos coches de frente. Se pasa por
 // turno, como en un cruce, y cada grupo de codos es una sola zona.
 for(const lot of viario.lots)for(const points of lot.elbows||[]){
   const shared=new Set()
   for(const p of points){
     const n=vertices.get(p.join(','))
     if(!n)continue
     n.junction=true
     for(const node of n.conflict||[n])shared.add(node)
   }
   // El turno dura hasta salir del último codo, y se espera más atrás para
   // que quien sale pueda enderezarse.
   shared.track=points
   for(const node of shared)node.conflict=shared
 }
 // Espera más atrás en una incorporación de ángulo cerrado sin perfil propio.
 const holds=new Map(viario.lots.flatMap(lot=>lot.holds||[]))
 // Un id negativo retrasa la espera de quien llega al principio de la vía.
 for(const e of edges){
   if(holds.has(e.r.id))e.hold=holds.get(e.r.id)
   if(holds.has(-e.r.id))e.holdStart=holds.get(-e.r.id)
 }
 for(const lot of viario.lots)for(const points of lot.junctions||[]){
   const shared=new Set()
   for(const p of points){
     const n=vertices.get(p.join(','))
     if(n?.junction)for(const node of n.conflict)shared.add(node)
   }
   for(const node of shared)node.conflict=shared
 }
}

// La vía sigue siendo bidireccional para el GPS. El tráfico de paso
// elige otro ramal si el carril ya está ocupado en sentido contrario.
// La misma reserva rige al poblar la zona, antes del primer fotograma.
export function laneAvailable(e,from,traffic){
 const lane=e.narrow
 if(!lane)return true
 const forward=(edge,start)=>(start===edge.from)!==edge.narrow.reverse
 const direction=forward(e,from)
 return !traffic.some(v=>v.e?.narrow?.ids===lane.ids&&forward(v.e,v.from)!==direction)
}

// Giro obligatorio desde una entrada en sentido de avance. Para el árbol
// inverso del GPS, llegar a esta boca por el ramal solo permite avanzar
// por el tramo autorizado hasta la primera salida pública. El tráfico
// y las colisiones conservan los mismos nodos físicos y los mismos ejes.
// Los estados de paso comparten la posición, nunca se añaden al mapa.
function mandatoryTurn(node,id,exit){
 const arrival=node.incoming.find(l=>l.e.r.id===id&&l.e.to===node)
 if(!arrival)return
 const path=[]
 let from=node,previous=arrival.next
 for(let i=0;i<60;i++){
   const choices=from.links.filter(l=>l.next!==previous&&!l.e.r.local)
   if(i&&choices.length!==1)break
   const l=i?choices[0]:choices.find(l=>l.e.r.id===exit)
   if(!l)break
   path.push([from,l])
   if(l.e.r.one)break
   previous=from
   from=l.next
 }
 if(!path.length)return
 const entry={p:node.p,incoming:[]}
 entry.incoming.push({...arrival,arrive:entry})
 arrival.e.gpsTo=entry
 node.gpsIncoming=(node.gpsIncoming??node.incoming).filter(l=>l!==arrival)
 let via=entry
 for(const [i,[at,{next,e}]] of path.entries()){
   const end=i===path.length-1
   const to=end?next:{p:next.p,incoming:[]}
   const incoming={next:via,e,arrive:to}
   if(end)(to.gpsIncoming??=[...to.incoming]).push(incoming)
   else to.incoming.push(incoming)
   // Un destino a mitad de la avenida también es alcanzable.
   const entries=e.gpsEntries??=[]
   entries.push({via,forward:at===e.from})
   via=to
 }
}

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

// Distances to the right of the direction of travel. At Gran the
// northbound through lane is always the outside one. Southbound, the
// centre lane moves west across the junction as its turn lane ends.
function offset(r,along,z,turn){
 if(r.kind!=='gran')return r.w/4
 const taper=clamp((-z-103.2)/29,0,1)
 if(along)return (turn&&z>=-75.7?0:3.3)-taper*1.65
 if(z>=-64)return 3.3
 if(turn&&z<=-75.7)return 3.3-taper*1.65
 return clamp((z+83.7)/19.7,0,1)*3.3+taper*1.65
}

// Use a stable decision before the stop line so the chosen turn and
// approach lane agree. Both turns lead west into the one-way stretch.
export function committedExit(v,choices){
 const turn=v.e.r.via?.turn
 if(turn&&dist(v.to.p,turn.node)<.01){
   const lane=choices.filter(l=>turn.only?l.e.r.id===turn.only:turn.accept(l.e.r.id,v.seed,l.next.p))
   return lane.length?lane:choices
 }
 if(v.to.p[0]!==-455.3||v.to.p[1]!==-75.7)return choices
 if(v.e.r.id!==467794281&&v.e.r.id!==467794284)return choices
 const lane=choices.filter(l=>(l.e.r.id===297971729)===(v.seed<.31))
 return lane.length?lane:choices
}
export function runningLane(e,from,seed=1){
 const r=e.r.via
 if(!r)return
 if(r.lane)return r.lane(from===e.from,seed,e)
 // sim.js arrima el carril cuando un cierre medido estrecha el paso.
 if(e.r.one||r.w<4)return e.bias?(from===e.from?e.bias:-e.bias):0
 const to=from===e.from?e.to:e.from
 return offset(r,from===e.from,to.p[1],seed<.31)
}

// Shift only straight, two-way guide segments in the surveyed area.
// Keep the guide's start, final pin and every unrelated road untouched.
export function laneGuide(runs,path,channels=[]){
 if(path.length<3)return path
 path=maniobra(path)
 const wide=[...runs.values()].filter(r=>r.w>=4&&r.kind!=='alameda')
 const exit=runs.get(1075174455)
 const result=[path[0]]
 for(let i=1;i<path.length-1;i++){
   const p=path[i],next=path[i+1],prev=path[i-1]
   // The long van's outer front corner sweeps the parked row opposite
   // the north exit. Start the turn inside the mouth, then return to
   // the lane centre. A car already on la Corte keeps its straight line.
   if(exit&&dist(p,exit.p.at(-1))<.01&&prev[0]<p[0]-3&&next[1]<p[1]-3){
     result.push(move(p,exit.angle(exit.length),-.49))
     continue
   }
   // Tramos con carril de giro medido. La guía conserva los anclajes
   // del grafo y gana el centro del carril antes de la línea de detención.
   let onLane=false
   for(const r of channels){
     const n=p[r.axis],a=r.p[0][r.axis],b=r.p.at(-1)[r.axis]
     if(!r.metros&&(n<Math.min(a,b)-.01||n>Math.max(a,b)+.01))continue
     const h=r.project(...p)
     if(h.d>.01)continue
     const prevIn=dist(p,prev)>.04&&r.project(...prev).d<.03
     if(!prevIn&&(dist(p,next)<.04||r.project(...next).d>=.03))continue
     const forward=Math.cos((prevIn?yaw(prev,p):yaw(p,next))-r.angle(h.s))>0
     const d=r.guide(forward,path,i,h.s)
     const mix=Math.min(1,dist(path[0],p)/10,dist(path.at(-1),p)/10)
     // En las bocas oblicuas la intersección de las tangentes puede
     // desplazarse también longitudinalmente respecto al nudo.
     result.push(Array.isArray(d)?p.map((x,j)=>x+(d[j]-x)*mix):r.at(h.s,(forward?1:-1)*d*mix))
     onLane=true
     break
   }
   if(onLane)continue
   if(p[0]<-1081||p[0]>-170||p[1]>0||p[1]<-360){result.push(p);continue}
   // The two nodes on the cycle/foot links at la Corte split the last
   // tangent into 1.7 m pieces. Keep the nodes in the graph, give the
   // existing bend solver the full distance to the stop line.
   if((p[0]===-179.7&&p[1]===-57.5||p[0]===-179.5&&p[1]===-59.2)&&
      path.slice(i+1,i+5).some(q=>q[0]<=-184&&q[1]<-60))continue
   // In the turn from Torre into Elíes, the last diagonal and the
   // first 3.6 m of Elíes cross the exit lane. Use the intersection of
   // the two *running* tangents. The Moll keeps its diagonal approach.
   if(p[0]===-753.5&&p[1]===-91.7&&next[0]===-757.9&&path[i+2]?.[0]===-759.5&&
     path[i+3]?.[1]>-90&&dist(prev,p)>3){
     result.push([-761.19,-92.68])
     i+=2;continue
   }
   if(p[0]>-433){result.push(p);continue}
   const candidates=wide.filter(r=>r.project(...p).d<.01)
   const enters=dist(p,prev)>.04&&candidates.find(r=>r.project(...prev).d<.03)
   const exits=dist(p,next)>.04&&candidates.find(r=>r.project(...next).d<.03)
   const r=enters||exits
   if(!r){result.push(p);continue}
   const {s}=r.project(...p),a=r.angle(s)
   const along=Math.cos((enters?yaw(prev,p):yaw(p,next))-a)>0
   const turn=r.kind==='gran'&&path.slice(i,i+12).some(q=>q[0]<-460&&Math.abs(q[1]+76)<3)
   const d=offset(r,along,p[1],turn)
   const q=move(p,a,0,(along?1:-1)*d)
   if(i===1&&dist(q,prev)<.56)continue
   result.push(q)
 }
 result.push(path.at(-1))
 // A short, nearly collinear link (cycle intersection, car park mouth,
 // zebra) can leave too little tangent for bends(). Keep graph nodes,
 // initial lane choice, bends, pin and all guides outside A unchanged.
 const guide=[result[0]]
 for(let i=1;i<result.length-1;i++){
   const p=result[i],a=guide.at(-1),b=result[i+1]
   if(i>1&&p[0]<-133&&inA(...p)&&Math.min(dist(a,p),dist(p,b))<9.5&&segment(...p,a,b).d<.31)continue
   guide.push(p)
 }
 guide.push(result.at(-1))
 return guide
}

// People on a one-way street can use either footway. Preserve the same
// side across changes in parking depth. A street with no footway is shared.
export function pedestrianLines(runs,torreon,blocked,closures){
 const lines=[],cerrado=closures&&responde(()=>closures)
 for(const r of runs.values())for(const k of [-1,1]){
   if(r.walkSide!=null&&k!==r.walkSide)continue
   if(r.kind==='lot'||r.kind==='aisle'&&k<0||r.kind==='peris'&&k<0||r.id===223025593||r.kind==='head'&&k<0)continue
   let strip=[]
   function finish(){
     if(strip.length>6)lines.push(strip)
     strip=[]
   }
   for(let s=1.5;s<r.length-1.5;s+=1.46){
     if(opening(r,s,k)||r.kind==='alameda'&&s>r.length-5.3){finish();continue}
     const d=edge(r,s,k),outside=outer(r,s,k)
     let width=d
     if(outside){
       // A continuous pedestrian line, even in front of empty bays.
       for(const b of r.bays)if(b.k===k)width=Math.max(width,r.w/2+(b.inset||0)+b.width)
       width+=clamp((outside-width)*.65,.42,2.1)
       // Between the plane trees and the municipal pool hedge.
       if(k<0&&r.kind==='high'&&s>136&&s<204)width=5.26
     }else width=r.kind==='alameda'?1.2:d-(r.walkSide?.32:.49)
     // Un cierre medido puede entrar en la banda inferida. El peatón
     // se acerca al eje hasta librarlo. En una calle sin acera comparte
     // la calzada. Si no cabe, el itinerario se corta.
     if(closures){
       while(width>.3&&cerrado(...r.at(s,k*width),.46))width-=.1
       if(cerrado(...r.at(s,k*width),.46)){finish();continue}
     }
     strip.push(r.at(s,k*width))
   }
   finish()
 }
 // Keep pedestrians on the mapped bridge, timber walk and beach links
 // when the player is by the sea, and on the central path at la Corte.
 for(const path of torreon?.paths??[])lines.push(path.p)
 if(runs.has(1075174454))lines.push([lotPoint(-13.3,0),lotPoint(16,0)])
 if(!blocked)return lines
 // Do this once with the local spatial index. Walkers still check for a
 // moved car as they step. Never pick an isolated spawn between two pits.
 const clear=[]
 let a,d,angle,n
 // Los cuatro pasos que hay desde el punto `i` hasta el siguiente.
 const libre=responde(()=>(x,z,i)=>{
   for(let step=0;step<4;step++){
     const p=move(a,angle,d*(i+step/4)/n)
     // Three foot links in the source end on the motor ring itself.
     // End the walk above the approach instead of spawning in traffic.
     if(p[1]>142&&dist(p,turningCentre)<6.94||blocked(...p,.39))return false
   }
   return true
 })
 for(const line of lines){
   let part=[]
   function finish(){
     if(part.length>=7)clear.push(part)
     part=[]
   }
   for(let j=1;j<line.length;j++){
     const b=line[j]
     a=line[j-1];d=dist(a,b);angle=yaw(a,b)
     n=Math.max(1,Math.ceil(d/1.49))
     for(let i=0;i<n;i++){
       const q=move(a,angle,d*i/n)
       if(libre(q[0],q[1],i))part.push(q)
       else finish()
     }
   }
   finish()
 }
 return clear
}
// Un lote grande reparte cientos de aceras. Se sortea solo entre las que
// pasan cerca, o la mayoría de los intentos caen fuera del alcance.
const cercanas=new WeakMap()
function alcance(lines,p){
 if(lines.length<=120)return lines
 const key=Math.round(p[0]/40)+','+Math.round(p[1]/40),last=cercanas.get(lines)
 if(last?.key===key)return last.rows
 const rows=lines.filter(l=>l.some(q=>Math.abs(q[0]-p[0])<150&&Math.abs(q[1]-p[1])<150))
 cercanas.set(lines,{key,rows})
 return rows
}
export function walker(all,p,rng,safe){
 const lines=alcance(all,p)
 const line=lines[Math.floor(rng()*lines.length)]
 if(!line)return
 const i=Math.floor(rng()*(line.length-2))+1,q=line[i]
 if(Math.abs(q[0]-p[0])>170||Math.abs(q[1]-p[1])>170||dist(p,q)<12||!safe(q,.34))return
 const dir=rng()<.5?1:-1
 return {line,i:i+dir,dir,p:q.slice(),a:yaw(q,line[i+dir]),v:0,pace:1.04+rng()*.58,seed:rng()}
}
export function followWalk(v,safe,dt){
 const line=v.line
 if(dist(v.p,line[v.i])<.12){
   if(v.i===0||v.i===line.length-1)v.dir*=-1
   v.i+=v.dir
 }
 v.a=yaw(v.p,line[v.i])
 const q=move(v.p,v.a,v.pace*dt)
 if(safe(q,.29)){
   v.v=v.pace;v.p=q;v.travelled=(v.travelled||0)+dt*v.pace
 }else{
   v.dir*=-1;v.i=clamp(v.i+v.dir,0,line.length-1);v.v=0
 }
}
