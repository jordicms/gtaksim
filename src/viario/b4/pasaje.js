import {box} from '../../art.js'
import {move,yaw} from '../../geo.js'

// Pasaje entre los bloques de Peris y Albéniz (vía 563917379). La foto de
// noviembre de 2024 muestra una hoja corredera gris, otra peatonal a su
// lado, una placa de vado y un muro al fondo. Va enrasado con la esquina
// del bloque violeta. La luz se ajusta a las dos fachadas del juego.
const norte=[-812.75,248.55],sur=[-812.45,253.35]
const largo=Math.hypot(sur[0]-norte[0],sur[1]-norte[1]),rumbo=yaw(norte,sur)
const en=(s,d=0)=>move(norte,rumbo,s,d)
export const cierre=[en(0,-.07),en(largo,-.07),en(largo,.07),en(0,.07)]
export function verja({height,batch}){
 // El patio cae 0,8 m de norte a sur. El canto superior va a nivel y el
 // faldón y los postes bajan hasta el suelo de cada extremo.
 const cota=s=>height(...en(s)),alto=cota(0)+2.02
 const pieza=(s,y0,y1,w,l,c)=>{
   const p=en(s)
   batch.add(box,c,p[0],(y0+y1)/2,p[1],w,y1-y0,l,-rumbo,0,0)
 }
 const gris='#7d858d',oscuro='#4d565f',puerta=1.12
 for(const s of [.05,puerta,largo-.05])pieza(s,cota(s)-.05,alto+.03,.11,.1,s===puerta?'#9aa1a6':oscuro)
 for(const [a,b] of [[.1,puerta-.05],[puerta+.05,largo-.1]]){
   const m=(a+b)/2,l=b-a,zocalo=cota(a)+.5
   pieza(m,cota(b)+.05,zocalo,.045,l,gris)
   for(const y of [zocalo,alto-.06])pieza(m,y,y+.06,.065,l,oscuro)
   const n=Math.round(l/.135)
   for(let i=1;i<n;i++)pieza(a+l*i/n,zocalo+.06,alto-.06,.026,.026,oscuro)
 }
}
