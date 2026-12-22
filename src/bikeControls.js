import {clamp} from './geo.js'

// Un pulgar en cualquier punto de la escena: apoyado pedalea, a los lados
// gira y hacia abajo frena. El origen acompaña al dedo cuando se pasa.
export const reach={dead:9,turn:74,brake:24,firm:70,stand:46}
export function thumbInput(dx,dy){
 const side=clamp((Math.abs(dx)-reach.dead)/(reach.turn-reach.dead),0,1)**1.2*Math.sign(dx)
 const stop=clamp((dy-reach.brake)/(reach.firm-reach.brake),0,1)
 return {up:stop>0?0:1,down:stop>0?.3+.7*stop:0,brake:stop===1&&Math.abs(side)>.35,
   run:dy<-reach.stand,left:Math.max(0,-side),right:Math.max(0,side)}
}
export function bikeThumb(ring){
 let held=null
 const draw=()=>{
   if(!ring)return
   ring.hidden=!held
   if(!held)return
   ring.style.transform='translate('+held.x+'px,'+held.y+'px)'
   const {down,run}=thumbInput(held.dx,held.dy)
   ring.dataset.mode=down?'freno':run?'pie':'pedal'
   ring.firstElementChild.style.transform='translate('+clamp(held.dx,-74,74)+'px,'+clamp(held.dy,-60,74)+'px)'
 }
 return {
   get id(){return held?.id},
   start(e){held={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};draw()},
   move(e){
     held.dx=e.clientX-held.x;held.dy=e.clientY-held.y
     const over=(n,low,high)=>n<low?n-low:n>high?n-high:0
     const sx=over(held.dx,-reach.turn-12,reach.turn+12),sy=over(held.dy,-64,reach.firm+14)
     held.x+=sx;held.dx-=sx;held.y+=sy;held.dy-=sy
     draw()
   },
   end(){held=null;draw()},
   input(){return held?thumbInput(held.dx,held.dy):null}
 }
}

// Inclinar el teléfono como un manillar. El ángulo de reposo es el que
// tiene la mano al activarlo.
export const tiltTurn=degrees=>{
 const n=clamp((Math.abs(degrees)-2.5)/21,0,1)
 return Math.sign(degrees)*n**1.15
}
export function phoneTilt(){
 let on=false,rest=null,angle=0
 const read=e=>{
   if(e.beta==null||e.gamma==null)return
   const turned=screen.orientation?.angle??window.orientation??0
   const roll=turned===90?e.beta:turned===270||turned===-90?-e.beta:turned===180?-e.gamma:e.gamma
   rest??=roll
   angle=roll-rest
 }
 return {
   get on(){return on},
   async toggle(){
     if(on){on=false;removeEventListener('deviceorientation',read);return ''}
     const kind=globalThis.DeviceOrientationEvent
     if(!kind)return 'Este dispositivo no mide la inclinación'
     try{
       if(kind.requestPermission&&await kind.requestPermission()!=='granted')return 'Falta el permiso de movimiento'
     }catch{return 'Falta el permiso de movimiento'}
     rest=null;angle=0;on=true;addEventListener('deviceorientation',read)
     return ''
   },
   recentre(){rest=null;angle=0},
   turn:()=>on?tiltTurn(angle):0
 }
}

// Mando estándar. Solo se consulta en bici y a pie: el coche no cambia.
const dead=(n=0,k=.14)=>Math.abs(n)<k?0:Math.sign(n)*(Math.abs(n)-k)/(1-k)
export function padInput(pad,riding){
 const value=i=>pad.buttons[i]?.value??0,on=i=>value(i)>.4
 const x=dead(pad.axes[0]),y=dead(pad.axes[1])
 const input={lookX:dead(pad.axes[2])*2.6,lookY:-dead(pad.axes[3])*2.2}
 if(riding){
   input.up=Math.max(value(7),0);input.down=Math.max(value(6),0)
   input.left=Math.max(0,-x);input.right=Math.max(0,x)
   input.run=on(0);input.brake=on(1)
 }else{
   const size=Math.min(1,Math.hypot(x,y))
   if(size)input.stick={x,y:-y,value:size}
   input.run=on(0)
 }
 return input
}
// B1 timbre, B2 bajar o subir, B4 cámara y B9 menú.
const orders={2:'KeyH',3:'KeyE',4:'KeyC',9:'KeyP'}
export function gamepad(command){
 let before=[],moved=false
 return {
   get used(){return moved},
   read(riding,active=true){
     const pad=[...(navigator.getGamepads?.()||[])].find(p=>p?.connected&&p.mapping==='standard')
     if(!pad){before=[];return null}
     const now=pad.buttons.map(b=>b.pressed)
     for(const [i,code] of Object.entries(orders))if(now[i]&&!before[i]&&before.length)command(code)
     before=now
     if(!active)return null
     const input=padInput(pad,riding)
     const busy=Object.values(input).some(v=>v&&(typeof v!=='object'||v.value))
     moved||=busy
     return busy?input:null
   }
 }
}
// Suma dos entradas sin que una ausente borre la otra.
export function blend(keys,extra){
 if(!extra)return keys
 const input={...keys,...(extra.stick?{stick:extra.stick}:{})}
 for(const k of ['up','down','left','right'])input[k]=Math.max(Number(keys[k]||0),extra[k]||0)
 for(const k of ['run','brake'])input[k]=!!(keys[k]||extra[k])
 for(const k of ['lookX','lookY'])if(keys[k]||extra[k])input[k]=(keys[k]||0)+(extra[k]||0)
 return input
}
