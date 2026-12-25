import {finca,lados,F,E} from './taller.js'
const alto=h=>({extra:{storeys:[1,h]}})
// Tanatorio (finca 7): cuerpo de piedra arenisca con cristalera y visera de hormigón, y
// el muro blanco del costado con su reja.
finca(7,F,{tone:'#d9c3a5',trim:'#b9b6ae',liso:true,cubierta:true,azotea:'#a7a8a5',obra:'laja',v:'aluminio',p:'aluminio',hoja:'vidrio',
 lados:lados(r=>({b:r.length>15?'H3x2.6 P1.8#aluminio H3x2.6 _2 R1.2#blanco':r.length>9?'R1.2#blanco':''})),
 vol:{5:alto(3.9),6:{...alto(3.9),lados:lados({b:''})}},remate:['ático',.3,1,'#c9c6bd']})
// Los cuatro pabellones de la finca 1322, a medio acabar: blancos, de una planta, con
// teja a cuatro aguas. El grande tiene el porche de pilares hacia el camino.
const pabellon={tone:'#f1efe8',trim:'#ddd8cb',teja:'hip',caida:.17,alero:.7,barro:'#d79d77',cubierta:true,liso:true,hoja:'carbon',v:'#5b5d5c',p:'#4b4844',dentro:'#8b867b',porche:2.4}
finca(1322,F,{...pabellon,lados:lados(r=>({b:r.length>20?'W5 W5 W5 v1x.8 v1x.8':r.length>12?'W4.2 v1x.8 W4.2':r.length>6?'v1x.8 P1.4 v1x.8':''})),
 vol:Object.fromEntries([1174,1175,1176,1177].map(b=>[b,alto(3.4)]))})
// Los módulos del recinto de juegos (finca 868). Sin foto: muro claro y cubierta gris.
finca(868,E,{tone:'#e3ded2',trim:'#c9c6bd',liso:true,cubierta:true,azotea:'#a3a5a4',v:'aluminio',p:'#5b6f63',
 lados:lados(r=>({b:r.length>16?'V1.4 P1 V1.4 P1 V1.4':r.length>12?'V1.4 V1.4':r.length>7?'P1 V1.2':''}))})
// Almacén de riego (finca 4): nave larga de cubierta gris, con oficina blanca y torrecilla.
finca(4,F,{tone:'#f2f1ec',trim:'#d6d4cc',teja:'ridge',caida:.12,alero:.3,barro:'#a9acab',cubierta:true,liso:true,v:'aluminio',p:'#8d9193',g:'#a9b0b2',
 lados:lados(r=>({b:r.length>30?'G3.6 V1.4 V1.4 G3.6 V1.4 V1.4':r.length>8?'G3.4 V1.2':r.length>4?'P1 V1.1':''})),vol:{2:alto(4.4)}})
// Nave verde (finca 45): muro liso y cubierta de chapa blanca a dos aguas.
finca(45,F,{tone:'#3f6a58',trim:'#39604f',teja:'ridge',caida:.2,alero:.7,barro:'#f4f6f6',cubierta:true,liso:true,v:'#2f4c40',g:'#355a4b',
 lados:lados(r=>({b:r.length<16?'v.9 G2.8':''})),vol:{13876:alto(4.2)}})
