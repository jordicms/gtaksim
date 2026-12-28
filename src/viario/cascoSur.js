import {alignment} from './sections.js'
import {trazos,amarillo} from './trazos.js'
import {bayWidth} from '../town.js'
import {isletas} from './filasCasco.js'

// Marcas sueltas del casco sur, que se pinta con el trazado general (../centre.js).
// Leídas en las fotos públicas de noviembre de 2024; el sitio a lo largo de la calle
// tiene unos dos metros de margen. Todo va en la X de la calle. `k`: lado, a la
// derecha (1) o a la izquierda (-1) del sentido del plano.
const azul='#4f86b8'
const cubells=23970101,sanguesa=23957565,tarrega=24807449,ilustracio=23957833,pere=24020081,evian=374568960
const oliveres=23958107,olivar=586081335,querol=24011190
export function pintaCascoSur(map,{strip,paint,asphalt}){
 const runs=new Map()
 for(const r of map.roads)if([cubells,sanguesa,tarrega,ilustracio,pere,evian,oliveres,olivar,querol].includes(r.id))
   runs.set(r.id,{...alignment(r.p),w:r.w,r,marks:[],openings:[]})
 if(runs.size<9)return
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
 // Plazas de moto junto al 6, con la raya rematada en T, y el vado de después.
 for(const x of [-965,-967.1,-969.2,-971.3]){
   const [d,e]=fila(tarrega,-1,x)
   barra(tarrega,x,d,e+.45,.1);marca(tarrega,d,{a:x-.3,b:x+.3,w:.1})
 }
 vado(tarrega,-1,-971.6,-983)
 // Ceda el paso ante l'Estatut: línea de trazos en la boca y un triángulo en el carril.
 const t=runs.get(tarrega),s=t.chain(-926.4)
 for(let d=-1.5;d<5.4;d+=1.2)linea(t.at(s,d),t.at(s,d+.75),.3)
 const v=[[s-1.6,-.62],[s-1.6,.62],[s-4.6,0]].map(q=>t.at(...q))
 for(let i=0;i<3;i++)linea(v[i],v[(i+1)%3],.2)
 vado(ilustracio,1,-1029.5,-1041.5);espiga(ilustracio,1,-1032.6,-1037)
 // Isletas con árbol en la fila sur, entre los coches: bordillo claro y losa parda.
 for(const t of isletas){
   const q=runs.get(ilustracio),s=q.chain(-1025.3)+(q.chain(-1100.6)>q.chain(-1025.3)?t:-t),m=-(q.w/2+bayWidth(q.r,295,-1)/2)
   linea(q.at(s-1.2,m),q.at(s+1.2,m),1.86,'#d3cdc0',.05)
   linea(q.at(s-1.05,m),q.at(s+1.05,m),1.56,'#a8806b',.062)
 }
 for(const k of [-1,1])vado(pere,k,-1016.5,-1027)
 vado(evian,1,-992.5,-986.3)
 // La fila de la plaza de les Corts va a la cota de la calle, con raya a trazos.
 for(const [a,b] of [[-994.6,-948.4],[-937,-912.4]]){
   const q=runs.get(evian),[d,e]=fila(evian,-1,a),l=q.chain(a),u=q.chain(b),[i,f]=[Math.min(l,u),Math.max(l,u)]
   for(let s=i;s<f;s+=4){const v=Math.min(f,s+4);strip(asphalt,q.at(s,(d+e)/2),q.at(v,(d+e)/2),d-e,0,.021,'#dcd8cc')}
   for(let s=i+.6;s<f-1;s+=4.2)linea(q.at(s,d+.09),q.at(Math.min(f,s+2.35),d+.09),.09)
   linea(q.at(i,e-.07),q.at(f,e-.07),.15,'#dedcd0',.035)
 }
 // Placeta de juegos: bordillo amarillo hasta el paso de les Oliveres. Van en Z.
 vado(oliveres,-1,-205,-187)
 // Bordillo y raya amarilla a trazos ante las cocheras del 5, hasta el paso. Más al
 // sur, el vado de los pilares rayados y la plaza azul del 45.
 const media=runs.get(oliveres).w/2
 marca(oliveres,.12-media,{a:-178,b:-134,c:amarillo})
 marca(oliveres,.42-media,{a:-178,b:-134,trazo:2.1,paso:3.3,c:amarillo})
 vado(olivar,-1,-15.5,1);reservada(olivar,-1,98.6,93.6)
 // Acera roja ante los dos garajes de los pilares rayados.
 for(const [a,b] of [[-14.6,-10],[-3,.8]]){
   const q=runs.get(olivar),d=-(q.w/2+bayWidth(q.r,-10,-1)+1.55)
   linea(q.at(q.chain(a),d),q.at(q.chain(b),d),2.5,'#b9705f',.03)
 }
 // Isleta rayada entre Desert y Bodolz. Las balizas están en ../cascoPiezas.js.
 const isla=(z,d)=>[-1116.8-(z-217.3)*.298+d*.958,z+d*.285]
 linea(isla(221,2.6),isla(226.6,2.6),.3);linea(isla(221,1.2),isla(226.6,1.2),.12)
 for(let z=221.3;z<226.4;z+=1.05)linea(isla(z,1.25),isla(z+.7,2.5),.34)
 zigzag(querol,77,84,1.15,2.05,1.9)
 marca(querol,-1.7,{a:60.4,b:68,c:amarillo})
 zigzag(querol,299.6,305,1.86,3.43);marca(querol,3.57,{a:298.8,b:305,c:amarillo})
 for(const giro of [-1,1])rumbo(evian,-988.5,0,giro)
}
