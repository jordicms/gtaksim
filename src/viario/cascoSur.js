import {alignment} from './sections.js'
import {trazos,amarillo} from './trazos.js'
import {bayWidth} from '../town.js'

// Marcas sueltas del casco sur, que se pinta con el trazado general (../centre.js).
// Leídas en las fotos públicas de noviembre de 2024; el sitio a lo largo de la calle
// tiene unos dos metros de margen. Todo va en la X de la calle. `k`: lado, a la
// derecha (1) o a la izquierda (-1) del sentido del plano.
const azul='#4f86b8'
const cubells=23970101,sanguesa=23957565,tarrega=24807449,ilustracio=23957833,pere=24020081,evian=374568960
const oliveres=23958107,querol=24011190
export function pintaCascoSur(map,{strip,paint}){
 const runs=new Map()
 for(const r of map.roads)if([cubells,sanguesa,tarrega,ilustracio,pere,evian,oliveres,querol].includes(r.id))
   runs.set(r.id,{...alignment(r.p),w:r.w,r,marks:[],openings:[]})
 if(runs.size<8)return
 const {linea,marca,barra,rumbo,zigzag,cebreado}=trazos({viario:{runs},strip,paint})
 // Bordes de la fila de coches: la calzada y el bordillo.
 const fila=(id,k,x)=>{const q=runs.get(id),[,z]=q.at(q.chain(x));return [k*q.w/2,k*(q.w/2+bayWidth(q.r,z,k))]}
 const vado=(id,k,a,b)=>marca(id,fila(id,k,a)[1]-k*.16,{a,b,c:amarillo})
 const espiga=(id,k,a,b)=>{const [d,e]=fila(id,k,a);zigzag(id,a,b,d+k*.1,e-k*.3)}
 // Plaza reservada: cuadro azul, cierre blanco y, al lado, el hueco rayado.
 function reservada(id,k,a,b,raya){
   const q=runs.get(id),[d,e]=fila(id,k,a),m=(d+e)/2,s=q.chain((a+b)/2)
   linea(q.at(s-.75,m),q.at(s+.75,m),1.5,azul,.036)
   for(const x of [a,b])barra(id,x,d,e-k*.1,.1)
   marca(id,d,{a,b,w:.1})
   if(raya!==undefined)cebreado(id,Math.min(b,raya),Math.max(b,raya),d+k*.1,e-k*.2,{paso:.8,sesgo:.7,w:.16})
 }
 vado(cubells,-1,-1014.5,-1036);espiga(cubells,-1,-1015.5,-1023.5);reservada(cubells,-1,-1023.8,-1028.8,-1030.2)
 vado(sanguesa,-1,-1011,-1023.2);barra(sanguesa,-1023.2,...fila(sanguesa,-1,-1023),.11,amarillo)
 vado(sanguesa,-1,-1066,-1079);reservada(sanguesa,-1,-1077.5,-1072,-1070.4)
 reservada(tarrega,1,-857.4,-852.4)
 // Ceda el paso ante l'Estatut: línea de trazos en la boca y un triángulo en el carril.
 const t=runs.get(tarrega),s=t.chain(-926.4)
 for(let d=-1.5;d<5.4;d+=1.2)linea(t.at(s,d),t.at(s,d+.75),.3)
 const v=[[s-1.6,-.62],[s-1.6,.62],[s-4.6,0]].map(q=>t.at(...q))
 for(let i=0;i<3;i++)linea(v[i],v[(i+1)%3],.2)
 vado(ilustracio,1,-1029.5,-1041.5);espiga(ilustracio,1,-1032.6,-1037)
 for(const k of [-1,1])vado(pere,k,-1016.5,-1027)
 vado(evian,1,-992.5,-986.3)
 // Placeta de juegos: bordillo amarillo hasta el paso de les Oliveres. Van en Z.
 vado(oliveres,-1,-205,-187)
 zigzag(querol,77,84,1.15,2.05,1.9)
 for(const giro of [-1,1])rumbo(evian,-988.5,0,giro)
}
