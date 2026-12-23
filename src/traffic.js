import {dist,segment} from './geo.js'
import {centre as turningCentre} from './corte.js'
import {body,overlap} from './contact.js'

// Nodes are split every 18 m for the navigator. An intermediate waypoint
// on a curve or a straight is not an intersection.
export function markJunctions(nodes){
 const crossings=[]
 for(const n of nodes){
   const incident=new Set()
   for(const list of [n.links,n.incoming])for(const {next} of list)incident.add(next)
   n.junction=incident.size>=3
   if(n.junction)crossings.push(n)
 }
 // The map often splits the two sides of the same intersection into
 // different nodes. A short connector cannot store a waiting vehicle.
 for(const node of crossings)if(!node.conflict){
   const area=new Set([node])
   node.conflict=area
   for(const v of area)for(const list of [v.incoming,v.links]){
     for(const {next,e} of list)if(e.l<7.4&&next.junction&&!next.conflict&&dist(node.p,next.p)<12){
       next.conflict=area;area.add(next)
     }
   }
 }
}
// Metros que le faltan a un coche de la vía r para llegar a ese nudo.
function reach(v,node,r){
 if(v.e?.r.id!==r||!v.to)return Infinity
 let from=v.from,at=v.to,d=dist(v.p,at.p)
 while(at!==node&&d<21){
   const link=at.links.find(l=>l.e.r.id===r&&l.next!==from)
   if(!link)return Infinity
   from=at;at=link.next;d+=link.e.l
 }
 return at===node?d:Infinity
}
function nextIntersection(v){
 let from=v.from,node=v.to,d=dist(v.p,node.p)
 for(let i=0;i<8&&d<21;i++){
   if(node.junction)return {node,d,approach:from}
   const edge=node.links.find(link=>link.next!==from)
   if(!edge)break
   from=node;node=edge.next;d+=edge.e.l
 }
}

const alongBends=(p,track)=>track.some((q,i)=>i?segment(...p,track[i-1],q).d<5.22:dist(p,q)<5.22)

// One grant per approach group. Keep the grant through the turn until
// the rear has cleared the conflict area. A queued vehicle must not win
// over the vehicle immediately in front of it.
function approachesPlayer(v,node,d,s){
 if(!s||s.foot||s.speed<.75||s.bridge?.different(s,v)||d<5.4||Math.abs(Math.sin(v.a-s.angle))<.42)return false
 const x=node.p[0]-s.car[0],z=node.p[1]-s.car[1]
 const ahead=x*Math.sin(s.angle)-z*Math.cos(s.angle)
 const side=x*Math.cos(s.angle)+z*Math.sin(s.angle)
 return Math.abs(side)<3.86&&ahead> -3.4&&ahead<(s.speed*1.72+3.4)&&ahead/s.speed<d/Math.max(3,v.v)+1.08
}

export function priorities(group,now,state){
 const requests=new Map(),busy=new Set()
 for(const v of group){
   v.stopAt=Infinity
   if(Number.isFinite(v.lightStop)){v.claim=null;continue}
   if(!v.to||v.trial||v.waiting||v.slide||v.backing||v.damage>=1){v.claim=null;continue}
   const prev=v.claim
   if(prev?.granted&&prev.passed){
     const area=prev.node.conflict
     const dentro=area?.track?alongBends(v.p,area.track):area?[...area].some(node=>dist(v.p,node.p)<5.22):dist(v.p,prev.node.p)<5.22
     if(dentro&&now-prev.grantedAt<(area?.track?20:9)){
       busy.add(area||prev.node)
       continue
     }
     v.claim=null
   }
   const next=nextIntersection(v)
   if(!next){v.claim=null;continue}
   const {node,d}=next
   // Una cebra antes del nudo puede adelantar la espera varios
   // segmentos. Mientras esté ocupada, dejar libre el cruce.
   const queue=v.e?.r.via?.queue?.(v,node,state)
   if(queue?.blocked){v.stopAt=Math.max(0,queue.distance);v.claim=null;continue}
   const c=v.claim=v.claim?.node===node?v.claim:{node,since:now,granted:false}
   c.distance=d;c.approach=next.approach;c.queue=queue?.distance
   c.player=approachesPlayer(v,node,d,state)
   if(c.player)c.granted=false
   if(c.granted&&now-c.grantedAt>7&&v.v<.33){
     c.granted=false;c.since=now;c.defer=now+1.6
   }
   const area=node.conflict||node
   if(c.granted)busy.add(area)
   if(!requests.has(area))requests.set(area,[])
   requests.get(area).push(v)
 }
 for(const [area,cars] of requests){
   // En un codo por turnos pasan seguidos los que van en el mismo sentido,
   // hasta diez segundos si alguien espera enfrente.
   const paso=area.track&&busy.has(area)?area.flow:undefined
   if(!busy.has(area)||paso&&(now-paso.since<10||cars.every(v=>v.claim.node===paso.node))){
     let first,score=Infinity
     for(const v of cars){
       const c=v.claim
       if(c.player||c.defer>now||c.granted||paso&&(c.node!==paso.node||c.approach!==paso.approach))continue
       // Una espera adelantada debe poder solicitar turno desde su línea.
       if(c.distance>12.5&&(c.queue??Infinity)>.6)continue
       // The next car in a queue may have more speed or a longer wait.
       // Give the crossing to the head of its lane, even after a timeout.
       if(cars.some(u=>u.claim.node===c.node&&u.claim.approach===c.approach&&u.claim.distance<c.distance))continue
       // En una fusión señalizada se concede primero el carril que
       // continúa, siempre que el otro coche ya pueda entrar al nudo.
       // Cuenta aunque aún rebase el nudo anterior y no haya pedido este.
       const preferente=v.e.r.via?.yieldTo
       if(preferente&&group.some(u=>!u.claim?.player&&!(u.claim?.defer>now)&&
         !(u.waiting||u.damage>=1)&&reach(u,c.node,preferente)<=12.5))continue
       const priority=(v.e.r.w>=6.2?.48:0)+(v.e.r.kind==='primary'?.58:0)
       const cost=c.distance/Math.max(3.1,v.v)-priority-Math.min(6,(now-c.since)*.61)
       if(cost<score){score=cost;first=v}
     }
     if(first){
       first.claim.granted=true;first.claim.grantedAt=now
       if(area.track&&!paso)area.flow={node:first.claim.node,approach:first.claim.approach,since:now}
     }
   }
   for(const v of cars)if(!v.claim.granted){
     const alFinal=v.from===v.e?.from,codo=v.claim.node.conflict?.track
     const atras=alFinal?v.e?.hold??v.e?.r.via?.hold:v.e?.holdStart
     const nudo=v.claim.node,suyo=alFinal?v.to===nudo:atras&&dist(nudo.p,v.e.r.p[0])<.01
     const hold=codo?9:atras&&suyo?atras:6.5
     v.stopAt=Math.max(0,v.claim.queue??v.claim.distance-hold)
   }
 }
 turningCircle(group,state)
}

// Farcha ends at a very small one-way turning circle. Its approach,
// ring and exit are a single manoeuvre. Queue upstream of the fork
// until the previous driver has joined the southbound lane.
export const onCircle=id=>id===441637358||id===169409378||id===378023310
function turningCircle(group,state){
 const incoming=v=>v.e?.r.id===24842276&&v.to?.p[1]===161.5
 if(!group.some(v=>onCircle(v.e?.r.id)||incoming(v)))return
 let busy=state?.car&&dist(state.car,turningCentre)<11.5
 for(const v of group){
   if(onCircle(v.e?.r.id)){
     busy=true
     v.stopAt=Infinity
   }else if(v.e?.r.id===24842276&&v.from?.p[1]===161.5&&dist(v.p,v.from.p)<5.4)busy=true
 }
 if(busy)for(const v of group)if(incoming(v))v.stopAt=Math.min(v.stopAt,Math.max(0,dist(v.p,v.to.p)-7.2))
}

// Use the orientation and the beam of both cars. Two opposite lanes
// separated by 3.1 m should pass without the old circular stop envelopes.
export function following(v,heading,state,limit){
 const fx=Math.sin(heading),fz=-Math.cos(heading)
 const [length,width]=body(v)
 const playerAngle=state.foot?state.parkAngle:state.angle
 function adjust(p,a,speed,size,other){
   const x=p[0]-v.p[0],z=p[1]-v.p[1]
   if(Math.abs(x)>24||Math.abs(z)>24)return
   const forward=fx*x+fz*z
   if(forward<.15||forward>23)return
   const lateral=Math.abs(-fz*x+fx*z)
   const alignment=Math.cos(heading-a),side=Math.abs(Math.sin(heading-a))
   const cross=side>.51
   const gap=forward-length-(size[0]*Math.abs(alignment)+size[1]*side)
   if(lateral>width+size[1]*Math.abs(alignment)+size[0]*side+(cross?.13:.052))return
   if(state.bridge?.different(v,other))return
   if(cross&&other&&other.stopAt<.1&&v.claim?.granted&&lateral>width+size[1]+.63)return
   const lead=Math.max(0,speed*alignment)
   // Cars waiting behind a crossing keep room for its owner to turn.
   const desired=gap-(cross?1.19:.86)-Math.max(0,v.v)*.28
   const target=Math.min(Math.sqrt(Math.max(0,lead*lead+Math.max(0,desired)*13)),Math.max(0,lead+desired*1.53))
   limit=Math.min(limit,target)
 }
 adjust(state.car,playerAngle,state.foot?0:state.speed,state.vehicle.size)
 for(const other of state.traffic)if(other!==v&&(other!==v.pass?.obstacle||other.slide))adjust(other.p,other.a,other.v,body(other),other)
 if(state.foot&&!state.underpass&&!state.bridge?.different(v,state.foot)){
   const x=state.foot[0]-v.p[0],z=state.foot[1]-v.p[1]
   const ahead=fx*x+fz*z
   if(ahead>0&&Math.abs(fx*z-fz*x)<width+.42)limit=Math.min(limit,Math.max(0,(ahead-length-1.42)*1.44))
 }
 return limit
}

// Traffic drivers normally brake before contact. On a tight bend the
// nose can sweep an adjacent lane even at a standstill. Check rotation
// and translation together, allowing any existing overlap to decrease.
export function sweptClear(v,before,q,group,bridge){
 const shape=body(v)
 for(const u of group){
   if(u===v||u.slide)continue
   const x=u.p[0]-q[0],z=u.p[1]-q[1]
   if(x*x+z*z>28||bridge?.different(v,u))continue
   const candidate=overlap(q,v.a,u,shape)
   if(!candidate)continue
   const previous=overlap(v.p,before,u,shape)
   if(!previous||candidate.depth>=previous.depth)return false
 }
 return true
}

// Trace an exit up to the following junction instead of treating each
// 18 m waypoint as a separate street. Check the actual side of the road.
function openExit(v,choice,obstacles){
 let from=v.to
 for(let i=0,d=0;i<16&&d<68;i++){
   const {next,e}=choice
   const x=next.p[0]-from.p[0],z=next.p[1]-from.p[1],l=Math.hypot(x,z)
   const offset=e&&e.r.w>=5.55?Math.min(2.2,e.r.w*.235):0
   const a=[from.p[0]-z/l*offset,from.p[1]+x/l*offset]
   const b=[a[0]+x,a[1]+z]
   for(const u of obstacles)if(u!==v){
     const q=segment(...u.p,a,b)
     if(d+q.t*l>2.65&&q.d<2.66)return false
   }
   if(next.junction||!next.links)break
   choice=next.links.find(link=>link.next!==from)
   if(!choice)break
   d+=l;from=next
 }
 return true
}

export function exitLink(v,choices,group,rng,blocked=[]){
 if(choices.length<2)return choices[0]
 const obstacles=new Set(blocked)
 for(const u of group)if(u.waiting||u.damage>=1||u.held>3||u.slide)obstacles.add(u)
 const options=obstacles.size?choices.filter(link=>openExit(v,link,obstacles)):choices
 // At an acute fork, a turn of more than 135° swings the car back
 // across its own queue. Keep a through route when one is open.
 let list=options.length?options:choices
 // A turn into a narrow street occupies both lanes until the car
 // straightens. If there is a queue at the mouth, prefer another exit.
 if(list.length>1){
   const open=list.filter(({e,next})=>{
     if(!e||e.r.one||e.r.w>=5.4)return true
     const [x,z]=v.to.p,dx=next.p[0]-x,dz=next.p[1]-z
     return !group.some(u=>u!==v&&u.e?.r===e.r&&dist(u.p,v.to.p)<10&&
       dx*Math.sin(u.a)-dz*Math.cos(u.a)<-.65*e.l)
   })
   if(open.length)list=open
 }
 if(v.from&&list.length>1){
   const [x,z]=v.to.p,dx=x-v.from.p[0],dz=z-v.from.p[1]
   const limit=-Math.SQRT1_2*Math.hypot(dx,dz)
   const forward=list.filter(({next:{p}})=>{
     const u=p[0]-x,w=p[1]-z
     return dx*u+dz*w>=limit*Math.hypot(u,w)
   })
   if(forward.length)return forward[Math.floor(rng()*forward.length)]
 }
 return list[Math.floor(rng()*list.length)]
}
