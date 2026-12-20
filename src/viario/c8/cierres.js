import {desague} from './cuneta.js'
import {box} from '../../art.js'
import {move,yaw} from '../../geo.js'
import {juan,ejes,cierre,limite} from './trazas.js'

const a=yaw(cierre,[-327.2,-1453])
const b=yaw(...ejes.get(juan))
const banda=(p,u,izq,der,w)=>[move(p,u,-w/2,-izq),move(p,u,-w/2,der),move(p,u,w/2,der),move(p,u,w/2,-izq)]
// Los dos obstáculos conservan el paso longitudinal de la Vía Verde.
// Los cierres de las parcelas contiguas son independientes.
export const solidos=[banda(cierre,a,3.54,2.79,.24),banda(limite,b,5.63,3.04,.121),desague]
export function cierres({height,batch}){
 const pieza=(p,u,d,y,w,h,t,c)=>{
   const [x,z]=move(p,u,0,d)
   batch.add(box,c,x,height(x,z)+y,z,w,h,t,-u)
 }
 // V7–8. Bloque gris con hiladas y malla superior. Se evita una
 // transparencia a dos caras modelando los alambres principales.
 const paño=(d,y,w,h,t,c)=>pieza(cierre,a,d,y,w,h,t,c)
 const o=-.375,ancho=6.33
 paño(o,.486,ancho,1.08,.24,'#ccc9bc')
 paño(o,1.047,ancho+.016,.061,.266,'#b1aa94')
 for(let j=1;j<=4;j++)paño(o,.21*j,ancho,.012,.245,'#aba99f')
 for(let j=0;j<4;j++)paño(-3.49+j*2.08,1.498,.061,.983,.063,'#697d6b')
 for(let j=0;j<=6;j++)paño(o,1.1+j*.14,ancho,j===6?.029:.013,.018,'#657863')
 for(let j=1;j<39;j++)paño(-3.49+j*.16,1.522,.011,.84,.013,'#677764')
 // V13. Remate de la calzada. Se deja abierta la senda en rampa.
 const v=(d,y,w,h,t,c)=>pieza(limite,b,d,y,w,h,t,c)
 for(let j=0;j<5;j++)v(-5.59+2.139*j,.662,.069,1.4,.073,'#6a7779')
 for(const y of [.22,.74,1.31])v(-1.295,y,8.67,.063,.078,'#888f8c')
}
