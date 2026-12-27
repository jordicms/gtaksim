import {random} from '../geo.js'
import {inside} from './dentro.js'

// Árboles sueltos que se ven desde las carreteras de fuera y no estaban: posiciones de la
// ortofoto del PNOA; alturas estimadas en las fotos de calle.
// `cerca` acorta la distancia a la que se dibuja el árbol completo: son filas largas.
const fila=(a,b,paso,h)=>{
 const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(l/paso)
 return Array.from({length:n+1},(_,i)=>{
   const t=i/n,q=Math.sin(i*2.3+a[1])
   return {x:a[0]+(b[0]-a[0])*t+.25*q,z:a[1]+(b[1]-a[1])*t,r:.75,h:h+.9*q,kind:'cypress',width:1,cerca:.4}
 })
}
const matas=(p,n)=>{
 const r=random(640),l=[]
 while(l.length<n){
   const x=-1080+20*r(),z=-636+56*r()
   if(inside(p,x,z)&&!l.some(q=>Math.hypot(q.x-x,q.z-z)<2.1))l.push({x,z,r:.6,h:.7+.7*r(),kind:'scrub',width:.8+.5*r(),cerca:.45})
 }
 return l
}
export const arbolesFuera=[
 // N-340, junto al polígono: la fila de la cuneta de levante y las de las fincas de detrás.
 ...fila([-1722.6,4540],[-1761,4625],3.4,5.6),
 ...fila([-1756,4630.6],[-1724.6,4641.4],3.4,4.6),
 ...fila([-1724,4646],[-1738.4,4704],3.4,5.4),
 ...fila([-1679,4616],[-1700,4707],3.6,5.8),
 // N-340, a la altura de las pistas de tenis.
 ...fila([-1097.2,-1116],[-1097.4,-1052],2.6,4.4),
 // N-340, z 1850: el grupo de cipreses gruesos del lado del mar.
 ...[[-1194.4,1857,7.4],[-1193.6,1852.6,8.2],[-1193.8,1848.4,7.8],[-1192.6,1844.4,7]].map(([x,z,h])=>({x,z,r:1,h,kind:'cypress',width:2})),
 // Cementerio: los cipreses anchos y recortados delante de la tapia y, al sur, los árboles bajos.
 ...[[-1151.9,-1064.4,4.4],[-1147,-1056.2,4.6],[-1148.6,-1051.4,5],[-1147.6,-1046.8,5.4],[-1146.6,-1042.2,4.6],[-1145.2,-1037.6,5.8]].map(([x,z,h])=>({x,z,r:1.4,h,kind:'cypress',width:2.1})),
 ...[[-1143.2,-1027],[-1142,-1021.6],[-1140.8,-1015.4],[-1139.6,-1009.8],[-1138.4,-1004],[-1137,-998.8],[-1136,-993.6],[-1135.4,-987.4]].map(([x,z],i)=>({x,z,r:1.6,h:3.7+.25*(i%3),kind:'orchard',width:.95})),
 // Matas del talud entre la N-340 y la calle del hospital.
 ...matas([[-1062,-634],[-1079,-634],[-1077,-582],[-1062,-588]],46)
]
// Jardín de la torre del sur, frente a la playa: [x, z, altura].
export const palmerasTorre=[[-23.6,2666,8.2],[-18.8,2663.4,8.8],[-23.4,2685.6,8],[-18.4,2683,8.6]]
// Césped de ese jardín y el de delante del cementerio.
export const cespedesTorre=[
 {p:[[-1150.6,-1059.6],[-1146.4,-1060.6],[-1145,-1055.2],[-1149.4,-1054]]},
 {p:[[-1149.4,-1053.6],[-1147,-1054.2],[-1142.6,-1036],[-1145,-1035.4]]},
 {p:[[-20.4,2655.4],[-18.6,2655.4],[-16.4,2662],[-15.8,2670.4],[-21.6,2670.2],[-24.6,2668]]},
 {p:[[-24.6,2679.6],[-17,2679.6],[-17.6,2694],[-33.6,2692.6],[-32.8,2690],[-26,2689]]},
 {p:[[-63,2640.6],[-38.6,2643],[-41.4,2664.6],[-54,2662.4],[-63,2660]]}
]
