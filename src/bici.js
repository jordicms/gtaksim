import {move,clamp,segment} from './geo.js'
import {pavedLane} from './streets.js'
import {tiled} from './viario/curbs.js'

// Tu bici. Es un vehículo propio del jugador, aparte de los cuatro coches
// del garaje: no tiene pintura, marcas de la subida ni sitio en `fleet`.
// Medio largo, medio ancho y masa en toneladas, con el ciclista encima.
export const bike={id:'bici',bike:true,solo:true,name:'Bici',kind:'Bicicleta',paint:'#1d8f8a',
 size:[.87,.31,.095],roof:1.16,limit:10.95,tone:0,fittings:[]}

// Ajustado a los tiempos medidos en la referencia: 16 km/h a los 2 s,
// 29 a los 4 s y 37 a los 6 s, con una aceleración que va a menos.
export const seated={limit:10.95,push:2.26},standing={limit:13.3,push:2.82}
export const stopping=4.75,hardStop=6.3
const wheel=.56,narrow=.2
const tightest=1.9,grip=5.8

// Al rodar solo restan la rodadura y el aire.
export const drag=v=>.2+.0058*v*v
export const thrust=(v,{limit,push})=>push*(1-(v/limit)**4)
// Radio corto al arrancar. Al ganar velocidad manda la inclinación
// que admite el neumático, no el tope del manillar.
export const curvature=v=>1/(tightest+v*v/grip)
export const leanFor=(v,curve)=>Math.atan(v*v*curve/9.81)

// Qué se nota de cada suelo: aspereza de 0 a 1 y ritmo del temblor.
// `roce` es lo que frena de más al rodar sin pedalear.
export const firmes={
 asfalto:{aspero:.05,ritmo:1,roce:0},hormigon:{aspero:.13,ritmo:.8,roce:.01},
 baldosa:{aspero:.3,ritmo:.72,roce:.03},adoquin:{aspero:.78,ritmo:1,roce:.08},
 tierra:{aspero:.55,ritmo:.55,roce:0},arena:{aspero:.3,ritmo:.35,roce:0},
 escalera:{aspero:.5,ritmo:.8,roce:0}
}
// Vías que el viario pinta con adoquín sin decirlo en sus datos: Vallet,
// Faro, El Cid y las dos losas de E3.
const paintedSetts=new Set([24018929,586081031,586081032,1546318946,1546495954])
const setts=/^(paving_stones|sett|cobblestone)/,dirt=/^(ground|dirt|gravel|unpaved|compacted|grass)/
export function roadSurface(r){
 if(!r)return 'asfalto'
 const kind=r.via?.kind
 if(tiled({kind})||setts.test(r.surface)||paintedSetts.has(r.id))return 'adoquin'
 if(kind==='concrete'||kind==='b1-hormigon')return 'hormigon'
 // Una calle con sección medida se dibuja con firme, diga lo que diga el mapa.
 return r.via?'asfalto':pavedLane(r)?'adoquin':dirt.test(r.surface)?'tierra':/^concrete/.test(r.surface)?'hormigon':'asfalto'
}

// Muelle amortiguado con su solución exacta: da lo mismo partir un segundo
// en 30 pasos que en 120. Devuelve posición y velocidad.
export function spring(x,v,goal,dt,w,z=1){
 const y=x-goal,e=Math.exp(-z*w*dt)
 if(z>=1){const q=v+w*y;return [goal+e*(y+q*dt),e*(v-w*q*dt)]}
 const wd=w*Math.sqrt(1-z*z),c=Math.cos(wd*dt),n=Math.sin(wd*dt)
 return [goal+e*(y*c+(v+z*w*y)/wd*n),e*(v*c-(z*w*v+w*w*y)/wd*n)]
}
const ease=(x,goal,dt,k)=>goal+(x-goal)*Math.exp(-dt*k)
// Metros por vuelta de pedal. Cambia sola, con margen para no dudar.
const gears=[3.3,5.1,7.7,9.8],shift={up:[7.9,7.9,9.4,99],down:[0,4.2,4.6,6.6]}
// El temblor avanza con los metros, pero nunca tan deprisa que a 30
// fotogramas por segundo parezca otro. Son dos ondas que no se repiten.
export const buzz=r=>(r.rough||0)*(.6*Math.sin(r.shake||0)+.4*Math.sin((r.shake||0)*1.37+1))
export const mostLean=.6
const wheelbase=1.03

export function cycling(s,{open,height,kerb,sand,path=()=>null,street=()=>'asfalto'}){
 const still=()=>({lean:0,leanV:0,curve:0,curveV:0,crank:0,cadence:0,gear:0,rolled:0,standing:0,slip:0,drift:0,
   jolt:0,push:0,step:0,behind:[],loss:0,hits:0,hit:0,arms:0,armsV:0,seat:0,seatV:0,nod:0,nodV:0,
   load:0,effort:0,brake:0,ground:'asfalto',rough:0,shake:0,bell:-9,pedalling:false})
 s.ride=still()
 // El cuadro y las dos ruedas, no solo el centro.
 const fits=(p,a)=>open(p,.3)&&open(move(p,a,wheel),narrow)&&open(move(p,a,-wheel),narrow)
 function slope(p,a){
   const h=height()
   return h?clamp((h(...move(p,a,.8))-h(...move(p,a,-.8)))/1.6,-.24,.24):0
 }
 // Sortear una pared rozándola: el menor cambio de rumbo que deja pasar.
 // De frente se para. Desde ahí solo pivota hacia donde se gira.
 function glance(p,a,step,steer){
   const slow=Math.abs(s.speed)<2.2
   if(slow&&Math.abs(steer)<.2)return
   for(const d of slow?[.03,.06,.1,.16,.24,.34,.48,.66,.88]:[.03,.06,.1,.16,.24,.34])for(const k of s.ride.curve<0?[-1,1]:[1,-1]){
     if(slow&&k*steer<0)continue
     const b=a+k*d,q=move(p,b,step)
     if(fits(q,b))return {q,b,d}
   }
 }
 // Un escalón bajo una rueda. La de delante la encajan los brazos y la de
 // atrás llega un metro después, por el sillín.
 function knock(rise,v,back){
   const r=s.ride,force=Math.min(1,Math.abs(rise)*5*(.4+v/9))*(back?.75:1)
   r.jolt=Math.max(r.jolt,force);r.hit=force;r.hits++
   if(back)r.seatV+=force*1.1
   else r.armsV+=force*1.75
   // Subir resta impulso, repartido entre las dos ruedas. Bajar, no.
   if(rise>.045)r.loss+=v*Math.min(.32,rise*(.9+v*.08))*(back?.4:.6)
 }
 function kerbs(q,a,v,step){
   const r=s.ride,fast=Math.abs(v),way=v<0?-1:1
   // Se compara con lo pisado unos centímetros antes, no con el fotograma
   // anterior: una rampa suave no es un golpe por ir más deprisa.
   const gap=Math.max(.12,Math.abs(step)),rise=kerb(move(q,a,way*wheel))-kerb(move(q,a,way*(wheel-gap)))
   const more=rise-r.step
   if(fast>.4&&Math.abs(rise)>Math.max(.028,.22*gap)&&rise*more>0&&Math.abs(more)>.02){
     knock(more,fast)
     if(v>0&&r.behind.length<6)r.behind.push([r.rolled+wheelbase,more])
     r.step=rise
   }else if(Math.abs(rise)<Math.abs(r.step)||rise*r.step<0)r.step=Math.abs(rise)<.012?0:rise
   while(r.behind.length&&r.rolled>=r.behind[0][0]){
     const [,h]=r.behind.shift()
     if(fast>.4)knock(h,fast,true)
   }
 }
 function step(dt,keys,onRoad){
   const r=s.ride,p=s.car
   const up=clamp(Number(keys.up||0),0,1),down=clamp(Number(keys.down||0),0,1)
   const steer=clamp(Number(keys.right||0)-Number(keys.left||0),-1,1)
   s.steer=ease(s.steer,steer,dt,10)
   const pavement=kerb(p),way=onRoad?null:path(p)
   const loose=!onRoad&&!pavement&&!way,stairs=way==='escalera'
   const beach=loose&&sand(p)
   const hold=beach?.62:loose?.84:1
   const hard=!!keys.brake
   r.ground=onRoad?pavement>.05?'baldosa':street():way?path.surface?.(p)||'baldosa':pavement?'baldosa':beach?'arena':'tierra'
   const under=firmes[r.ground]||firmes.asfalto
   let v=s.speed
   const before=v
   const braking=v>.05&&(down>0||hard)
   s.braking=braking
   const pushing=up>0&&!down&&!hard
   r.pedalling=pushing
   const stand=pushing&&!!keys.run
   r.standing=ease(r.standing,stand?1:0,dt,5)
   // Las piernas cargan el pedal y las manetas muerden poco a poco.
   r.load=ease(r.load,pushing?1:0,dt,pushing?7:14)
   r.brake=ease(r.brake,braking?hard?1:down:0,dt,braking?11:22)
   let pull=0
   const g=slope(p,s.angle)*9.81
   if(braking){
     // Si el neumático de atrás se cruza, frena menos.
     const force=(hard?hardStop*(1-.4*r.drift):stopping)*r.brake*hold+drag(v)
     v=Math.max(0,v-Math.max(.6*r.brake,force+g)*dt)
     r.push=0
   }else if(pushing){
     r.push=0
     const gear=stand?standing:seated
     const limit=gear.limit*(beach?.42:loose?.74:stairs?.17:1)*(.3+.7*up)
     if(v<0)v=Math.min(0,v+3*dt)
     else{
       // Al arrancar se nota cada pedalada: cuesta pasar el punto muerto
       // y empuja con la biela en horizontal. En marcha es continuo.
       const stroke=1-.4*Math.max(0,1-v/6)*Math.cos(2*r.crank)
       const force=v<limit?thrust(v,{limit,push:gear.push*(beach?.7:loose?.86:1)*up})*(.35+.65*r.load)*stroke:-drag(v)*(beach||stairs?4:1)
       pull=clamp(thrust(Math.min(v,limit),{limit,push:1})+Math.max(0,g)/2.6,0,1)
       // En la cuesta más dura del término todavía se avanza despacio.
       v=Math.max(v<1.2?v+.35*dt*up:0,v+(force-g)*dt)
     }
   }else if(down&&v<=.05){
     // Empujar hacia atrás con los pies para salir de un rincón.
     r.push+=dt
     v=r.push>.24?Math.max(-1.15,v-1.7*dt):0
   }else{
     r.push=0
     const resist=drag(Math.abs(v))+(beach?2.3:stairs?3:loose?.5:under.roce)
     // El pie sujeta la bici en una cuesta. Rodando, la gravedad cuenta.
     if(Math.abs(v)<.25)v=0
     else v=v>0?Math.max(0,v-(resist+g)*dt):Math.min(0,v+(resist+2.6)*dt)
   }
   v=clamp(v,-1.15,17)
   // Cabeceo: el peso se va hacia delante al frenar y un poco atrás al salir.
   const pushed=dt>1e-6?(v-before)/dt:0
   ;[r.nod,r.nodV]=spring(r.nod,r.nodV,clamp(-pushed*.0062,-.01,.034),dt,11,.72)
   r.effort=ease(r.effort,pull*r.load,dt,4)
   // Lo que quita un bordillo se va en una décima, no en un fotograma.
   if(r.loss){
     const left=r.loss*Math.exp(-dt*16)
     v=v>0?Math.max(0,v-(r.loss-left)):v;r.loss=left<.001?0:left
   }
   // El manillar entra y sale con suavidad, y tarda más en cargar el peso
   // cuanto más deprisa se va.
   const wanted=steer*curvature(Math.abs(v))
   ;[r.curve,r.curveV]=spring(r.curve,r.curveV,wanted,dt,2/(.13+.018*Math.abs(v)))
   const sliding=hard&&Math.abs(steer)>.35&&v>3.1
   r.drift=ease(r.drift,sliding?1:0,dt,sliding?5:4)
   const rate=v*r.curve*(1+.85*r.drift)*(.7+.3*hold)
   const settle=2.1+3.4*(1-r.drift)
   r.slip=ease(r.slip,rate*r.drift*.8/settle,dt,settle)
   r.slip=clamp(r.slip,-.62,.62)
   let a=s.angle+(rate+(s.yawKick||0)*.5)*dt
   const step=v*dt
   let q=move(p,(a+s.angle)/2-r.slip,step,(s.skid||0)*dt)
   s.skid*=Math.exp(-dt*5);s.yawKick*=Math.exp(-dt*4.5)
   if(!fits(q,a)){
     const trapped=!fits(p,s.angle)
     if(trapped&&open(q,.26)){/* recién colocada junto a un muro: dejar salir */}
     else{
       const turn=Math.abs(v)>1e-4&&glance(p,s.angle,step,steer)
       if(turn){
         q=turn.q;a=turn.b;r.curve*=.6;r.curveV*=.6;r.slip=0
         v*=1-turn.d*.55
         if(turn.d>.2&&v>2)s.crash=Math.max(s.crash,.14)
       }else{
         if(Math.abs(v)>1.6)s.crash=Math.max(s.crash,Math.min(1,Math.abs(v)/11))
         q=p;a=s.angle;v=0;r.curve=r.curveV=r.slip=r.drift=r.loss=0
       }
       s.skid=s.yawKick=0
     }
   }
   s.car=q;s.angle=a;s.speed=v
   const fast=Math.abs(v)
   kerbs(q,a,v,step)
   if(stairs&&fast>.3)r.jolt=Math.max(r.jolt,.35*(1+Math.sin(r.rolled*18)))
   r.jolt*=Math.exp(-dt*7)
   ;[r.arms,r.armsV]=spring(r.arms,r.armsV,0,dt,24,.5)
   ;[r.seat,r.seatV]=spring(r.seat,r.seatV,0,dt,17,.55)
   const buzzing=Math.min(1,fast/4)
   r.rough=ease(r.rough,under.aspero*buzzing*buzzing*(3-2*buzzing),dt,9)
   r.shake=(r.shake+dt*2*Math.PI*Math.min(8.5,2+fast*1.1)*under.ritmo)%(2000*Math.PI)
   // La inclinación se adelanta un poco al giro, como al dejarse caer.
   const lean=clamp(leanFor(v,r.curve+.3*(wanted-r.curve))*(1+.25*r.drift),-mostLean,mostLean)
   ;[r.lean,r.leanV]=spring(r.lean,r.leanV,lean,dt,10.5)
   r.rolled+=step
   // La cadencia sale de la velocidad y del piñón. Al soltar, las bielas se
   // paran y descansan en horizontal.
   const turn=n=>2*Math.PI*fast/gears[n]
   if(turn(r.gear)>shift.up[r.gear])r.gear++
   else if(r.gear&&turn(r.gear)<shift.down[r.gear])r.gear--
   r.cadence=ease(r.cadence,pushing?clamp(turn(r.gear),2.1,10.5):0,dt,pushing?6:11)
   r.crank=(r.crank+r.cadence*dt)%(2*Math.PI)
   if(!pushing&&fast>1.5)r.crank=ease(r.crank,Math.PI*(r.crank<Math.PI?.5:1.5),dt,2.6)
 }
 return {
   step,fits,
   reset(){s.ride=still()},
   ring(){s.ride.bell=s.t},
   // La bici no se abolla ni pierde piezas, aunque el choque la pare.
   settle(){s.damage=s.worst=s.dentX=s.dentZ=s.detached=0;s.panels=null}
 }
}
// Carriles bici, paseos y sendas pavimentadas son firme aunque no sean
// calzada. En las escaleras hay que ir al paso.
const paved=new Set(['cycleway','pedestrian','footway','living_street','service','residential'])
const wayUnder=(r,kind,green)=>kind==='escalera'?kind:dirt.test(r.surface)?'tierra':/^(asphalt|paved)$/.test(r.surface)||r.kind==='cycleway'||green?'asfalto':/^concrete/.test(r.surface)?'hormigon':/^(sett|cobble)/.test(r.surface)?'adoquin':'baldosa'
export function cycleways(roads){
 const grid=new Map(),size=24,key=(x,z)=>x+z*4096
 for(const r of roads){
   if(!r.walk)continue
   const green=/V[ií]a Verd[ae]/i.test(r.name),kind=r.kind==='steps'?'escalera':paved.has(r.kind)||green?'firme':null
   if(!kind)continue
   const w=Math.max(1.1,(r.w||2)/2)
   for(let i=1;i<r.p.length;i++){
     const [a,b]=[r.p[i-1],r.p[i]],part={a,b,w,kind,surface:wayUnder(r,kind,green)}
     for(let x=Math.floor((Math.min(a[0],b[0])-w)/size);x<=Math.floor((Math.max(a[0],b[0])+w)/size);x++)
       for(let z=Math.floor((Math.min(a[1],b[1])-w)/size);z<=Math.floor((Math.max(a[1],b[1])+w)/size);z++){
         const k=key(x,z)
         if(!grid.has(k))grid.set(k,[])
         grid.get(k).push(part)
       }
   }
 }
 const find=([x,z])=>{
   let found
   for(const part of grid.get(key(Math.floor(x/size),Math.floor(z/size)))||[]){
     if(segment(x,z,part.a,part.b).d>part.w)continue
     if(part.kind==='firme')return part
     found=part
   }
   return found
 }
 const way=p=>find(p)?.kind
 way.surface=p=>find(p)?.surface
 return way
}
export const rung=s=>!!s.vehicle?.bike&&!s.foot&&s.t-s.ride.bell<1.5
