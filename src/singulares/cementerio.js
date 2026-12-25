import {observa} from './observados.js'
// Cementerio municipal (finca 12). El Catastro lo da como un solo edificio de 4.000 m² y
// la ortofoto enseña un recinto: hileras de nichos, patios de tumbas y cipreses. Al sur,
// los patios blancos nuevos, que no están en el mapa. Contornos del PNOA, ±0,5 m. No hay
// foto de fachada: el dibujo de los nichos y las alturas son estimados.
const source='Ortofoto PNOA. Alzado estimado',plot=12
const cal='#f3f1ea',teja='#c79a74'
const nichos={tone:'#cfcbc2',trim:cal,b:'',bb:'',bp:''}
const v=(p,h,acabado)=>({plot,source,p,levels:1,h,acabado})
const tejado=(p,h=3.1,barro=teja)=>v(p,h,{...nichos,teja:'ridge',caida:.2,alero:.3,barro})
const plano=(p,h=3.3,azotea='#a9aaa8',tone=cal)=>v(p,h,{...nichos,tone,azotea})
export const nichosVistos=observa([
 // Hileras pegadas a la tapia, norte y poniente.
 tejado([[-1201.7,-1066.4],[-1155.7,-1077.9],[-1155,-1075.6],[-1201.1,-1064.1]]),
 tejado([[-1201.3,-1063.6],[-1198.9,-1063],[-1194.9,-1045.6],[-1197.2,-1045]]),
 tejado([[-1197.1,-1044.4],[-1194.8,-1044.9],[-1185.4,-1004.2],[-1187.7,-1003.7]]),
 // Los dos panteones de teja y la capilla del noreste.
 tejado([[-1197.6,-1062.7],[-1182.4,-1066.4],[-1181.5,-1062.5],[-1196.7,-1058.8]],3.3,'#cba58c'),
 tejado([[-1194.4,-1053.8],[-1179.4,-1057.4],[-1178.5,-1053.6],[-1193.5,-1050]],3.3,'#b8707a'),
 v([[-1160,-1072.5],[-1155.5,-1073.6],[-1153.7,-1066],[-1158.2,-1064.9]],3.9,{tone:cal,trim:'#dcd6c8',b:'P1.6#nogal',bp:'~V1x1.2#carbon',teja:'hip',caida:.25,alero:.35,barro:'#d0945f'}),
 // La hilera doble que separa el patio viejo del nuevo.
 tejado([[-1185.7,-1026.7],[-1156.3,-1034],[-1155.2,-1029.6],[-1184.6,-1022.3]],3.6,'#cf9b80'),
 // Patio de hormigón: dos alas grises con la cruz de cipreses en medio.
 plano([[-1181.4,-1015.3],[-1176.5,-1016.5],[-1177,-1018.4],[-1171.7,-1019.7],[-1170.4,-1014.6],[-1174,-1013.7],[-1170.9,-1000.5],[-1165.6,-1001.8],[-1164.4,-996.8],[-1170.9,-995.2],[-1171.4,-996.9],[-1176.7,-995.6]],3.7,'#8f918f','#d8d6d0'),
 plano([[-1168.4,-1020.6],[-1163.6,-1021.8],[-1163.1,-1019.9],[-1158.3,-1021.1],[-1153.6,-1001.5],[-1158.2,-1000.4],[-1157.7,-998.3],[-1162.6,-997.1],[-1163.6,-1001.2],[-1159.3,-1002.3],[-1162.6,-1016.2],[-1167.2,-1015]],3.7,'#9b9d9b','#d8d6d0'),
 tejado([[-1176,-988],[-1153.2,-993.7],[-1152.6,-991.3],[-1175.4,-985.6]],3.1,'#c58a63'),
 // Entrada: caseta gris y el porche de la floristería, de techo rosado.
 plano([[-1149.4,-1018.2],[-1145.2,-1019.2],[-1143.9,-1013.9],[-1148.1,-1012.9]],3.2,'#8fa0ad'),
 plano([[-1147.8,-1011.6],[-1145.2,-1012.2],[-1141.4,-996.8],[-1144,-996.2]],2.9,'#d9b3a4'),
 // Ampliación del sur: patios blancos con cubierta plana clara.
 plano([[-1175.9,-984.1],[-1158,-988.5],[-1157.3,-985.7],[-1175.2,-981.3]],3.4,'#b5b6b3'),
 plano([[-1174.6,-975.9],[-1164.2,-978.4],[-1160.1,-961.2],[-1170.5,-958.7],[-1171.2,-961.6],[-1165.7,-962.9],[-1168.7,-975.5],[-1174,-974.3]],3.4,'#adafae'),
 plano([[-1160.4,-981],[-1156.9,-981.8],[-1152.3,-962.4],[-1155.8,-961.6]],3.4,'#b2b3b1'),
 plano([[-1183.1,-976.4],[-1179.8,-977.2],[-1175.3,-958.3],[-1178.6,-957.5]],3.4,'#e3e1da'),
 plano([[-1178.1,-956.6],[-1173.9,-957.6],[-1171.5,-947.4],[-1175.7,-946.4]],3.4,'#aeb0af'),
 plano([[-1170.4,-954.7],[-1155.2,-958.4],[-1154.5,-955.4],[-1169.7,-951.7]],3.4,'#b7b8b5'),
 plano([[-1168.6,-946.9],[-1150.9,-951.2],[-1150.3,-948.9],[-1168,-944.6]],3.4,'#eceae4')
])
// Volúmenes que llevan lápidas: todos menos la capilla, la caseta gris y el porche.
export const conLapidas=nichosVistos.filter((_,i)=>![5,10,11].includes(i))
// Lo que se ve de cerca dentro del recinto. Ver ./vista.js.
export const recinto=[[-1201.9,-1066.4],[-1155.3,-1078],[-1137.6,-993.4],[-1150.2,-990.2],[-1157.4,-960],[-1149.6,-948],[-1175.8,-945.6],[-1183.5,-977.5]]
export const patioDeTierra=[[-1177.6,-1066],[-1163,-1069.6],[-1159.6,-1057.6],[-1174.4,-1054]]
export const cipreses=[[-1180.3,-1068.8],[-1164.4,-1071.8],[-1161.2,-1062.9],[-1160.3,-1058.8],[-1177.2,-1053.2],[-1174.6,-1056.4],[-1173.6,-1050.4],[-1191.6,-1042.6],[-1189,-1031.4],[-1158.6,-1053.6],[-1156.4,-1037.8],[-1170.6,-1035.2],[-1174.2,-1034],[-1170,-1011.8],[-1169,-1007.2],[-1150.4,-994.6],[-1180.4,-986.4]]
// Tumbas: filas de losas entre el patio de tierra y la hilera doble: [x, z] del centro.
export const tumbas=(()=>{
 const eje=[.9704,-.2415],salida=[]
 for(let f=0;f<4;f++)for(let k=0;k<13;k++){
   if((f*5+k*3)%7===0||f===3&&k>8)continue
   const s=2.55*k+(f%2)*.8,x=-1188.4+eje[0]*s+f*3.15*.2415,z=-1043.4+eje[1]*s+f*3.15*.9704
   salida.push([+x.toFixed(2),+z.toFixed(2),(f*13+k)%5])
 }
 return salida
})()
