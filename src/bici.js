import {move,clamp,segment} from './geo.js'

// Tu bici. Es un vehículo propio del jugador, aparte de los cuatro coches
// del garaje: no tiene pintura, marcas de la subida ni sitio en `fleet`.
// Medio largo, medio ancho y masa en toneladas, con el ciclista encima.
export const bike={id:'bici',bike:true,solo:true,name:'Bici',kind:'Bicicleta',paint:'#1d8f8a',
 size:[.87,.31,.095],roof:1.16,limit:10.95,tone:0,fittings:[]}

// Ajustado a los tiempos medidos en la referencia: 16 km/h a los 2 s,
// 29 a los 4 s y 37 a los 6 s, con una aceleración que va a menos.
export const seated={limit:10.95,push:2.2},standing={limit:13.3,push:2.75}
export const stopping=4.35,hardStop=5.9
const wheel=.56,narrow=.2
const tightest=1.9,grip=5.8

// Al rodar solo restan la rodadura y el aire.
export const drag=v=>.2+.0058*v*v
export const thrust=(v,{limit,push})=>push*(1-(v/limit)**4)
// Radio corto al arrancar. Al ganar velocidad manda la inclinación
// que admite el neumático, no el tope del manillar.
export const curvature=v=>1/(tightest+v*v/grip)
export const leanFor=(v,curve)=>Math.atan(v*v*curve/9.81)

export function cycling(s,{open,height,kerb,sand,path=()=>null}){
 const still=()=>({lean:0,curve:0,crank:0,cadence:0,rolled:0,standing:0,slip:0,drift:0,
   jolt:0,push:0,level:null,bell:-9,pedalling:false})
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
 function step(dt,keys,onRoad){
   const r=s.ride,p=s.car
   const up=clamp(Number(keys.up||0),0,1),down=clamp(Number(keys.down||0),0,1)
   const steer=clamp(Number(keys.right||0)-Number(keys.left||0),-1,1)
   s.steer+=(steer-s.steer)*Math.min(1,dt*10)
   const pavement=kerb(p),way=onRoad?null:path(p)
   const loose=!onRoad&&!pavement&&!way,stairs=way==='escalera'
   const beach=loose&&sand(p)
   const hold=beach?.62:loose?.84:1
   const hard=!!keys.brake
   let v=s.speed
   const braking=v>.05&&(down>0||hard)
   s.braking=braking
   const pushing=up>0&&!down&&!hard
   r.pedalling=pushing
   const stand=pushing&&!!keys.run
   r.standing+=((stand?1:0)-r.standing)*Math.min(1,dt*5)
   const g=slope(p,s.angle)*9.81
   if(braking){
     // Si el neumático de atrás se cruza, frena menos.
     const force=(hard?hardStop*(1-.4*r.drift):stopping*down)*hold+drag(v)
     v=Math.max(0,v-Math.max(.6,force+g)*dt)
     r.push=0
   }else if(pushing){
     r.push=0
     const gear=stand?standing:seated
     const limit=gear.limit*(beach?.42:loose?.74:stairs?.17:1)*(.3+.7*up)
     if(v<0)v=Math.min(0,v+3*dt)
     else{
       const force=v<limit?thrust(v,{limit,push:gear.push*(beach?.7:loose?.86:1)*up}):-drag(v)*(beach||stairs?4:1)
       // En la cuesta más dura del término todavía se avanza despacio.
       v=Math.max(v<1.2?v+.35*dt*up:0,v+(force-g)*dt)
     }
   }else if(down&&v<=.05){
     // Empujar hacia atrás con los pies para salir de un rincón.
     r.push+=dt
     v=r.push>.24?Math.max(-1.15,v-1.7*dt):0
   }else{
     r.push=0
     const resist=drag(Math.abs(v))+(beach?2.3:stairs?3:loose?.5:0)
     // El pie sujeta la bici en una cuesta. Rodando, la gravedad cuenta.
     if(Math.abs(v)<.25)v=0
     else v=v>0?Math.max(0,v-(resist+g)*dt):Math.min(0,v+(resist+2.6)*dt)
   }
   v=clamp(v,-1.15,17)
   // El manillar tarda más en cargar el peso cuanto más deprisa se va.
   const wanted=steer*curvature(Math.abs(v))
   r.curve+=(wanted-r.curve)*(1-Math.exp(-dt/(.1+.016*Math.abs(v))))
   const sliding=hard&&Math.abs(steer)>.35&&v>3.1
   r.drift+=((sliding?1:0)-r.drift)*Math.min(1,dt*(sliding?5:4))
   const rate=v*r.curve*(1+.85*r.drift)*(.7+.3*hold)
   r.slip+=(rate*r.drift*.8-r.slip*(2.1+3.4*(1-r.drift)))*dt
   r.slip=clamp(r.slip,-.62,.62)
   let a=s.angle+(rate+(s.yawKick||0)*.5)*dt
   const step=v*dt
   let q=move(p,a-r.slip,step,(s.skid||0)*dt)
   s.skid*=Math.exp(-dt*5);s.yawKick*=Math.exp(-dt*4.5)
   if(!fits(q,a)){
     const trapped=!fits(p,s.angle)
     if(trapped&&open(q,.26)){/* recién colocada junto a un muro: dejar salir */}
     else{
       const turn=Math.abs(v)>.02&&glance(p,s.angle,step,steer)
       if(turn){
         q=turn.q;a=turn.b;r.curve*=.6;r.slip=0
         v*=1-turn.d*.55
         if(turn.d>.2&&v>2)s.crash=Math.max(s.crash,.14)
       }else{
         if(Math.abs(v)>1.6)s.crash=Math.max(s.crash,Math.min(1,Math.abs(v)/11))
         q=p;a=s.angle;v=0;r.curve=r.slip=r.drift=0
       }
       s.skid=s.yawKick=0
     }
   }
   s.car=q;s.angle=a;s.speed=v
   // Subir un bordillo resta impulso. Bajarlo solo da un golpe.
   const level=kerb(move(q,a,wheel))
   if(r.level!=null){
     const rise=level-r.level
     if(Math.abs(rise)>.045&&Math.abs(v)>.4){
       r.jolt=Math.min(1,Math.abs(rise)*5*(.4+Math.abs(v)/9))
       if(rise>0)s.speed*=1-Math.min(.32,rise*(.9+Math.abs(v)*.08))
     }
   }
   r.level=level
   if(stairs&&Math.abs(v)>.3)r.jolt=Math.max(r.jolt,.35*(1+Math.sin(r.rolled*18)))
   r.jolt*=Math.exp(-dt*7)
   const lean=leanFor(v,r.curve)*(1+.25*r.drift)
   r.lean+=(lean-r.lean)*(1-Math.exp(-dt*11))
   r.rolled+=step
   const cadence=pushing?clamp(Math.abs(v)*(stand?.68:.82),stand?4:3.1,stand?9:9.6)*(.55+.45*up):0
   r.cadence+=(cadence-r.cadence)*Math.min(1,dt*7)
   r.crank=(r.crank+r.cadence*dt)%(2*Math.PI)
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
export function cycleways(roads){
 const grid=new Map(),size=24,key=(x,z)=>x+z*4096
 for(const r of roads){
   if(!r.walk)continue
   const kind=r.kind==='steps'?'escalera':paved.has(r.kind)||/V[ií]a Verd[ae]/i.test(r.name)?'firme':null
   if(!kind)continue
   const w=Math.max(1.1,(r.w||2)/2)
   for(let i=1;i<r.p.length;i++){
     const [a,b]=[r.p[i-1],r.p[i]],part={a,b,w,kind}
     for(let x=Math.floor((Math.min(a[0],b[0])-w)/size);x<=Math.floor((Math.max(a[0],b[0])+w)/size);x++)
       for(let z=Math.floor((Math.min(a[1],b[1])-w)/size);z<=Math.floor((Math.max(a[1],b[1])+w)/size);z++){
         const k=key(x,z)
         if(!grid.has(k))grid.set(k,[])
         grid.get(k).push(part)
       }
   }
 }
 return ([x,z])=>{
   let found
   for(const {a,b,w,kind} of grid.get(key(Math.floor(x/size),Math.floor(z/size)))||[]){
     if(segment(x,z,a,b).d>w)continue
     if(kind==='firme')return kind
     found=kind
   }
   return found
 }
}
export const rung=s=>!!s.vehicle?.bike&&!s.foot&&s.t-s.ride.bell<1.5
