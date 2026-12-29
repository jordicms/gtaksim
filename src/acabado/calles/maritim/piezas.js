import {offset} from '../../../ratlla.js'
import {OBRA as O} from '../ferrandis/obra.js'

// Mobiliario del paseo en volumen. Cada pieza va en su marco q=[x,z,giro], con x
// hacia el mar y z a lo largo. Sitios y tamaños son los que ya tenía el juego.
const negro='#23282b',negro2='#2f3639',crema='#d8cdbb'
const punto=(o,q,x,z,y)=>{const [X,Z]=offset(q,x,z);return [X,o.height(q[0],q[1])+y,Z]}

// Murete de la arena: cuerpo de mortero áspero y albardilla ancha de hormigón
// claro, con los cantos gastados.
export function murete(o,q,l){
 o.caja(q,O.hormigon,'#a99c88',0,0,.2,.36,.52,l+.02,{piso:.6,sin:'t'})
 o.caja(q,O.granito,crema,0,0,.485,.47,.09,l+.012,{bisel:.022})
}
// Farola de fundición: basa acampanada, fuste liso con anillos y farol de
// cristal, más ancho arriba, bajo una tapa plana. Fotos de 2018 y 2024.
export function farol(o,q,h=3.34,{x=0,z=0,suelo=0,ligera=false}={}){
 const n=ligera?5:12,P=(r,y)=>[r,y+suelo]
 const torno=(perfil,c,lados=n)=>o.tubo(perfil.map(([,y])=>punto(o,q,x,z,y)),perfil.map(([r])=>r),O.metal,c,lados)
 if(ligera){torno([P(.17,.03),P(.12,.12),P(.1,.8),P(.055,.86),P(.05,h-.3),P(.11,h-.02)],negro);cabeza(o,q,x,z,h+suelo,ligera);return}
 torno([P(.17,.03),P(.17,.09),P(.135,.11),P(.125,.34),P(.1,.42),P(.092,.7),P(.115,.74),P(.115,.8),P(.07,.86)],negro,8)
 torno([P(.058,.85),P(.05,h-.3)],negro2)
 for(const y of [1.02,h-.42])torno([P(.052,y-.03),P(.074,y-.012),P(.074,y+.012),P(.052,y+.03)],negro)
 torno([P(.05,h-.32),P(.075,h-.24),P(.05,h-.16),P(.11,h-.06),P(.115,h-.02)],negro)
 cabeza(o,q,x,z,h+suelo,ligera)
}
export function cabeza(o,q,x,z,h,ligera){
 const a=.105,b=.19,alto=.44
 const cara=(i,j,k,l)=>o.cara([punto(o,q,x+i*a,z+j*a,h),punto(o,q,x+k*a,z+l*a,h),punto(o,q,x+k*b,z+l*b,h+alto),punto(o,q,x+i*b,z+j*b,h+alto)],O.bombilla,'#e9e2cf')
 cara(-1,-1,-1,1);cara(-1,1,1,1);cara(1,1,1,-1);cara(1,-1,-1,-1)
 if(!ligera)for(const i of [-1,1])for(const j of [-1,1])o.tubo([punto(o,q,x+i*a,z+j*a,h-.01),punto(o,q,x+i*b,z+j*b,h+alto)],.012,O.metal,negro,4,false)
 o.caja(q,O.metal,negro,x,z,h-.012,.25,.03,.25)
 o.caja(q,O.metal,negro,x,z,h+alto+.02,.52,.05,.52,{bisel:.018});o.caja(q,O.metal,negro2,x,z,h+alto+.08,.3,.08,.3,{bisel:.03})
}
// Banco de listones con dos pies de fundición, mirando al mar.
export function banco(o,q,l,ligero){
 const madera=['#4a352c','#523b31','#432f27','#4d382e'],liston=(i,x,y,w,h,rz)=>o.caja(q,O.madera,madera[i%4],x,0,y,w,h,l,{rz,bisel:ligero?0:.009})
 for(let i=0;i<5;i++)liston(i,.235-i*.105,.452-.012*Math.sin(i/4*Math.PI),.088,.034,i?0:-.16)
 for(let i=0;i<4;i++)liston(i+1,-.262-i*.032,.555+i*.112,.032,.092,.27)
 for(const k of [-1,1]){
   const z=k*(l/2-.3),t=(pts,r)=>o.tubo(pts.map(([x,y])=>punto(o,q,x,z,y)),r,O.metal,negro,ligero?4:7)
   t([[.23,.04],[.15,.12],[.1,.26],[.13,.38],[.25,.425]],.021)
   t([[-.27,.04],[-.18,.12],[-.12,.26],[-.16,.4],[-.26,.52],[-.375,.93]],.021)
   t([[.26,.42],[-.2,.42]],.018)
   if(!ligero){t([[.12,.3],[-.14,.3]],.013);for(const x of [.23,-.27])o.caja(q,O.metal,negro,x,z,.045,.11,.022,.08)}
 }
}
export function fuente(o,q){
 o.caja(q,O.granito,'#b9b4a8',0,0,.06,.5,.12,.44,{bisel:.015})
 o.poste(q,O.metal,'#2f4a50',0,0,.1,.2,.17,8,.13);o.poste(q,O.metal,'#36565c',0,0,.2,1.0,.125,8,.115);o.poste(q,O.metal,'#2f4a50',0,0,1.0,1.06,.15,8,.17)
 o.poste(q,O.metal,'#8f9a9b',0,0,1.055,1.075,.12,10)
 o.tubo([[0,1.06],[0,1.2],[.05,1.25],[.12,1.23]].map(([x,y])=>punto(o,q,x,0,y)),.014,O.metal,'#b9c2c4',6)
 o.caja(q,O.metal,'#7d8788',.2,0,.52,.16,.03,.26,{bisel:.008})
}
// Papelera redonda de chapa junto a la farola. Se ve en 2018 ante Coloma 1528.
export function papelera(o,q,x,z){
 o.poste(q,O.metal,negro2,x,z,.36,.9,.15,12,.2);o.poste(q,O.metal,negro,x,z,.9,.93,.215,12)
 o.poste(q,O.metal,negro,x,z,.02,.4,.03,6)
}
// Cubo azul de la playa, apoyado en el murete por el lado de la arena.
export function cubo(o,q){
 o.caja(q,O.liso,'#2a62a8',0,0,.46,.44,.82,.46,{bisel:.05});o.caja(q,O.liso,'#1f4f8e',0,0,.9,.5,.07,.52,{bisel:.03})
}
// Bordillo del césped: pieza clara, enrasada por fuera y un dedo por encima.
export function bordillo(o,plan,a,b,d,{w=.15,c='#cdc1ac'}={}){
 const n=Math.max(1,Math.round((b-a)/3.45))
 for(let i=0;i<n;i++){
   const u=plan.at(a+(b-a)*i/n,d),v=plan.at(a+(b-a)*(i+1)/n,d),l=Math.hypot(v[0]-u[0],v[1]-u[1])
   o.caja([(u[0]+v[0])/2,(u[1]+v[1])/2,Math.atan2(v[0]-u[0],v[1]-u[1])],O.granito,c,0,0,.058,w,.1,l+.004,{bisel:.014,sin:'ns'})
 }
}
export {punto}
