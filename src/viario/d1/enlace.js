import {dist,move,yaw} from '../../geo.js'
import {box} from '../../art.js'
import {roadArrow} from '../markings.js'
import {ovalo} from './trazas.js'
import {centro} from './islas.js'
import {nacional,defensasBajas} from './rasante.js'

// Líneas de borde de ambos sentidos, tomadas por pares transversales.
// Se completan las cuñas de asfalto entre los ejes de sentido único.
// Las isletas conservan su propio bordillo y su contorno sólido.
const portal=[
 [-1191.34,604.2,-1195.49,615.73],[-1183.07,612.84,-1195.31,627.17],
 [-1178.23,616.12,-1191.89,637.56],[-1171.31,617.77,-1180.36,639.91],
 [-1163.07,621.2,-1171.26,635.98],[-1153.25,617.29,-1160.31,629.94],
 [-1140.2,612.27,-1146.43,625.17],[-1133.78,609.79,-1131.48,619.92],
 [-1122.54,607.26,-1124.87,616.94],[-1111.2,604.62,-1107.53,609.32],
 [-1106.27,602.6,-1104.74,608.36],[-1095.06,597.02,-1092.31,603.89]
]
const acceso=[
 [-1101.31,600.71,-1095.36,604.49],[-1095.03,598.76,-1091.65,602.32],
 [-1084.74,593.11,-1084.38,601.21],[-1071.83,585.35,-1071.04,599.12],
 [-1061.81,577.99,-1058.96,598.86],[-1057.1,574.68,-1048.27,599.87]
]
const recinto=[
 [-1057.06,618.39,-1044.51,622.58],[-1049.95,610.96,-1033.56,617.07],
 [-1045.01,602.02,-1029.98,618.71],[-1046.02,599.51,-1024.32,615.73]
]
const sur=[
 [-1029.64,615.47,-1015.76,609.13],[-1024.54,637.84,-1010.86,617.29],
 [-1030.45,648.87,-1016.61,638.52]
]
const frente=[
 [-1053.74,565.03,-1021.18,577.32],[-1045.51,548.35,-1019.84,561.81],
 [-1030.85,489.53,-1025.02,505.28]
]
const circulo=[
 [-1028.21,571.37,-1019.51,576.61],[-1033.61,586.34,-1015.36,595.23],
 [-1044.6,596.83,-1012.59,619.46]
]
// En la bifurcación el borde exterior no es paralelo al eje de uno
// de los ramales. Sigue la cuneta, común a las dos salidas.
const cuneta=[
 [-1197.68,586.83,-1193.53,586.83],[-1199.08,600.02,-1191.91,600.02],
 [-1199.42,615.91,-1192.12,615.91],[-1198.36,626.75,-1192.69,626.75],
 [-1196.93,638.42,-1190.77,638.42],[-1197.36,645.33,-1190.62,645.33]
]
const arcen=[
 [-1193.43,625.88,-1179.48,633.58],[-1192.75,644.02,-1182.24,643.98],
 [-1200.4,657.96,-1192.76,664.3],[-1203.05,668.47,-1193.64,672.7],
 [-1203.16,680.76,-1194.29,688.6],[-1200.42,694.77,-1192.58,700.12],
 [-1195.34,708.86,-1188.27,711.76]
]
const blanco='#f8f6e8'
export function enlace({height,strip,paint,asphalt,batch,viario,plants}){
 const r=id=>viario.runs.get(id)
 const ground=([x,z],h=.004)=>[x,height(x,z)+h,z]
 const interp=(a,b,u)=>a.map((v,k)=>v+(b[k]-v)*u)
 const linea=(p,q,w=.129,c=blanco,h=.045)=>strip(paint,p,q,w,0,h,c,.009)
 const flecha=roadArrow(linea)
 function banda(pares){
   for(let j=1;j<pares.length;j++){
     const a=pares[j-1],b=pares[j]
     const n=Math.ceil(Math.max(dist(a,b),dist(a.slice(2),b.slice(2)))/2.43)
     const m=Math.ceil(Math.max(dist(a,a.slice(2)),dist(b,b.slice(2)))/2.46)
     const punto=(i,k)=>{
       const q=interp(a,b,i/n)
       return ground(interp(q.slice(0,2),q.slice(2),k/m))
     }
     for(let i=0;i<n;i++)for(let k=0;k<m;k++)
       asphalt.quad(punto(i,k),punto(i+1,k),punto(i+1,k+1),punto(i,k+1),'#ffffff')
   }
 }
 for(const p of [portal,acceso,recinto,sur,frente,circulo,cuneta,arcen])banda(p)
 // V22 y V73. El asfalto de la divergencia prolonga todo el
 // tablero hasta el primer tramo ya paralelo de la vía de salida.
 const via=r(170245647),ramal=r(1536899606)
 banda([[...nacional.at(nacional.l/2,4.76),...nacional.at(nacional.l/2,7.46)],
   [...via.at(8.16,4.68),...ramal.at(0,3.26)]])
 for(const id of ovalo){
   const o=r(id),t=[]
   for(let i=0;i<o.p.length;i++)t.push([...centro,...o.p[i]])
   banda(t)
 }
 function raya(puntos,w=.124){
   for(let i=1;i<puntos.length;i++)linea(puntos[i-1],puntos[i],w)
 }
 // V29–30. Arcenes hasta las defensas, incluida la parte que tapa
 // el tablero en la ortofoto. Los dos taludes de levante son vegetales.
 const borde=(d,k)=>nacional.at(defensasBajas[k]+(k?1:-1)*Math.max(0,Math.abs(d)-9)*.067,d)
 const base=[]
 for(let d=-21;d<=17;d+=2)base.push([...borde(d,0),...borde(d,1)])
 banda(base)
 for(const k of [0,1])for(let i=0;i<10;i++){
   const d=-10.64-i*1.73
   const x=k?8.83+.18*i:-5.51-.21*i
   const p=nacional.at(x,d)
   batch.add(plants.Seto,i%3?'#5c793b':'#6c8646',...ground(p,.72+.08*Math.cos(i)),1.54,2.13,1.91,-nacional.angle+Math.PI/2)
 }
 // El eje continuo separa el carril hacia el polígono. A su derecha
 // se incorporan los dos carriles de salida del paso inferior.
 raya([[-1177.18,616.33],[-1171.31,617.77],[-1163.07,621.2],[-1153.25,617.29],[-1140.2,612.27],
   [-1133.78,609.79],[-1122.54,607.26],[-1111.2,604.62],[-1106.27,602.6]],.113)
 raya([[-1179.37,619.89],[-1172.14,621.31],[-1162.75,624.57],[-1132.61,613.21],
   [-1119.1,609.55],[-1106.3,605.6],[-1093.8,600.7]])
 raya([[-1176.31,640.47],[-1167.96,635.24],[-1158.86,629.26],[-1130.17,619.01],
   [-1106.67,607.43]],.102)
 for(const [a,b] of [
   [[-1176.28,633.76],[-1160.13,626.54]],[[-1160.13,626.54],[-1137.96,618.71]],
   [[-1137.96,618.71],[-1129.78,617.73]],
   [[-1193.82,645.45],[-1200.86,662.93]],[[-1200.86,662.93],[-1200.14,687.67]]
 ]){
   const t=yaw(a,b)
   for(let s=.24;s<dist(a,b);s+=4.13)linea(move(a,t,s),move(a,t,Math.min(s+1.94,dist(a,b))),.125)
 }
 // Líneas diagonales de exclusión. Las puntas llegan hasta el nudo
 // donde comienza la separación de las dos ramas, sin tapar la cebra.
 function cuna(a,b,c,paso=1.44){
   raya([a,b,c,a])
   const n=Math.ceil(Math.max(dist(a,b),dist(a,c))/paso)
   for(let i=1;i<n;i++)linea(interp(a,b,(i-.76)/n),interp(a,c,i/n),.294)
 }
 cuna([-1086.54,596.39],[-1063.47,585.28],[-1061.8,593.91])
 cuna([-1067.41,578.55],[-1084.49,580.67],[-1077.32,586.67])
 cuna([-1059.31,600.91],[-1048.02,604.41],[-1049.83,607.8])
 cuna([-1020.79,633.37],[-1021.57,615.26],[-1016.55,611.11])
 cuna([-1023.16,584.42],[-1020.63,590.47],[-1024.12,591.59])
 cuna([-1049.31,557.39],[-1039.42,552.37],[-1037.46,557.52])
 cuna([-1125.99,701.84],[-1130.34,716.55],[-1121.14,716.55],1.28)
 cuna([-1175.29,522.22],[-1169.51,544.42],[-1159.77,546.66],1.85)
 cuna([-1189.78,636.83],[-1184.52,633.41],[-1188.41,631.69],1.09)
 // Ceda, triángulo hueco y raya gruesa de la aproximación.
 for(const [id,n] of [[23912713,607.53],[202962503,-1061.12],[202962513,557.47],[202962520,585.23]]){
   const o=r(id),s=o.chain(n),p=o.at(s),t=o.angle(s)
   for(let d=-1.87;d<1.6;d+=.93)linea(move(p,t,0,d),move(p,t,0,d+.56),.383)
   const punta=move(p,t,-4.91)
   raya([punta,move(p,t,-2.61,-.77),move(p,t,-2.61,.77),punta],.197)
 }
 // El carril central cede al de la derecha antes de la cuña.
 const unirse=r(373006099),s=unirse.chain(-1156.32)
 const cede=(l,d)=>unirse.at(s+l,d)
 raya([cede(-1.75,0),cede(1.71,-.81),cede(1.71,.81),cede(-1.75,0)],.153)
 const recta=r(373015195),n=recta.project(-1154.77,625.9).s
 flecha(recta.at(n),recta.angle(n),0,1.04)
 const contrario=r(373006095),u=contrario.chain(-1157.52)
 flecha(contrario.at(u),contrario.angle(u),0,1.02)
 cuna([-1136.78,614.73],[-1124.92,610.94],[-1110.66,606.94],1.62)
 for(let i=0;i<4;i++)linea(cede(20.1,-.86+i*.56),cede(20.1,-.53+i*.56),.321)
 for(const {p,q,a,l,baranda} of viario.defensas){
   const [x,z]=interp(p,q,.5),h=height(...p),g=height(...q)
   batch.add(box,'#9b9d98',p[0],h+.244,p[1],.094,1.11,.083,-a)
   const pendiente=Math.atan2(g-h,l)
   batch.add(box,'#b7bcb8',x,(g+h)/2+.667,z,.152,.292,l+.055,-a,pendiente)
   if(baranda){
     const u=move(p,a,l/2,-.26)
     batch.add(box,'#377b69',u[0],(g+h)/2+1.25,u[1],.071,.067,l+.04,-a,pendiente)
     for(let i=0;i<7;i++){
       const [x,z]=move(p,a,l*i/7,-.26)
       batch.add(box,'#477d6c',x,h+(g-h)*i/7+.68,z,.042,1.14,.043,-a)
     }
   }
 }
}

export function defensas(viario){
 const r=id=>viario.runs.get(id),perfiles=[]
 viario.defensas=[]
 function tramo(p,q){
   const a=yaw(p,q),l=dist(p,q)
   viario.defensas.push({p,q,a,l})
   perfiles.push([move(p,a,0,-.076),move(p,a,0,.076),move(q,a,0,.076),move(q,a,0,-.076)])
 }
 for(let i=1;i<cuneta.length;i++){
   const borde=j=>[cuneta[j][0]-.14,cuneta[j][1]]
   const p=borde(i-1),q=borde(i),n=Math.ceil(dist(p,q)/3.27)
   const at=k=>p.map((x,j)=>x+(q[j]-x)*k/n)
   for(let j=0;j<n;j++)tramo(at(j),at(j+1))
 }
 // V2. La barandilla se prolonga junto al arcén norte. El paso
 // libre junto al quitamiedos continúa a la misma distancia que arriba.
 const cv=r(24030353)
 // V130. Fin del pretil al llegar a La Comba.
 for(let i=0;i<38;i++){
   const at=n=>cv.at(n*2.7,-4.78)
   tramo(at(i),at(i+1))
   viario.defensas.at(-1).baranda=true
 }
 // Las defensas del vano se prolongan por los arcenes, sin dibujar
 // el obstáculo en el nivel superior ni atravesar la calzada nacional.
 for(const k of [0,1])for(const lado of [-1,1]){
   const desde=nacional.ancho*lado
   if(!k&&lado>0){
     // La línea de defensa gira al norte con Ricardo de la Cierva.
     // Prolongar la tangente del vano cierra el primer carril de salida.
     const puntos=[nacional.at(defensasBajas[0],desde),[-1163.17,619.36],
       [-1166.41,618.54],[-1171.42,616.72],[-1177.14,615.5]]
     for(let i=1;i<puntos.length;i++)tramo(puntos[i-1],puntos[i])
     continue
   }
   const fin=lado<0?(k? -20.6:-25.8):21
   const n=Math.ceil(Math.abs(fin-desde)/2.9)
   const at=i=>{
     const d=desde+(fin-desde)*i/n
     const margen=Math.max(0,Math.abs(d)-9)*(lado>0?.205:.067)
     return nacional.at(defensasBajas[k]+(k?margen:-margen),d)
   }
   for(let j=0;j<n;j++)tramo(at(j),at(j+1))
 }
 // El ramal se desplaza a la derecha desde el extremo del pretil.
 const salida=r(1536899606)
 const fin=nacional.at(nacional.l/2,7.33)
 const inicio=salida.at(salida.chain(642.7),salida.w/2+.43)
 for(let i=0;i<3;i++){
   const punto=j=>fin.map((v,n)=>v+(inicio[n]-v)*j/3)
   tramo(punto(i),punto(i+1))
 }
 // V20–31. La barrera de seguridad se corta en los portillos.
 // Sobre los dos niveles la barrera se dibuja junto al tablero.
 for(const [id,k,x,z,extra] of [
   [23918629,1,474.2,520.8,.22],[23918629,1,546.11,594.85,.29],
   [263078645,1,650.78,703.19,.44],
   [23912721,1,-1087,-1166.52,.46],[24030353,1,577.2,504.58,.13],
   [214434078,1,555.31,604.38,.05],[170245647,-1,635,712.73,.19],
   [1536899606,1,642.7,687.98,.43]
 ]){
   const o=r(id),u=o.chain(x),v=o.chain(z),n=Math.ceil(Math.abs(v-u)/3.27)
   for(let i=0;i<n;i++){
     const at=j=>o.at(u+(v-u)*j/n,k*(o.w/2+extra))
     tramo(at(i),at(i+1))
   }
 }
 return perfiles
}
