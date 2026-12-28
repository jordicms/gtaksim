import {cerca,contorno,seto} from './lindes.js'

// Cierres de València, Puig, Albufera, Oviedo, Joan Fuster, Vilaroig, Pascual
// Tirado y Bisbe Serra. F: fotografía de fachada. E: posición de puerta
// estimada. O: ortofoto.
const cal='#f8f6f0',tapa='#e9e6dd',negro='#34383a',verde='#a9c492',crema='#ecd6a4',pardo='#7a4a30',beige='#e3cba4'
const palma=(u,d,h,s=.913)=>[u,d,h,s],pino=(u,d,h,w=5.4)=>[u,d,h,w]

// CP 1495 a 1508. White walls with a hedge, brown or white gates.
const blanca={muro:[1.587,.213,cal],jamba:[.387,1.813,cal,tapa]}
const conSeto={muro:[.987,.213,cal],seto:[1.913,.687,verde],jamba:[.387,1.813,cal,tapa]}
const coche=(u,c=pardo,leaf='lamas')=>[u,2.813,1.713,c,leaf],pie=(u,c=pardo,leaf='lamas')=>[u,1.013,1.713,c,leaf]
// Esquina con Albufera: lamas blancas anchas sobre un zócalo gris, en la foto de noviembre de 2024.
const lamasBlancas={muro:[.713,.213,'#b5b1a8'],reja:[1.087,'lamasBlancas',cal,1.813],jamba:[.387,1.813,cal,tapa]}
const valencia=[
 cerca('valencia-1495',1495,'F1495',[-304.56,-1190.38],[-323.92,-1183.28],conSeto,[pie(9),coche(13)]),
 cerca('oviedo-1495',1495,'O',[-324.85,-1182.23],[-328.7,-1168.88],conSeto),
 cerca('valencia-1496-a',1496,'E',[-301.49,-1192.1],[-304.56,-1190.38],blanca),
 cerca('valencia-1496-b',1496,'F1496',[-297.35,-1193.67],[-301.49,-1192.1],blanca,[coche(2.2)]),
 cerca('valencia-1496-c',1496,'E',[-292.9,-1193.8],[-297.35,-1193.67],blanca,[pie(2.2)]),
 cerca('valencia-1497-a',1497,'F1497',[-284.69,-1195.35],[-291.72,-1195.3],blanca,[coche(4.4)]),
 cerca('valencia-1497-b',1497,'E',[-282.5,-1194.8],[-284.69,-1195.35],blanca),
 cerca('valencia-1498',1498,'F1498',[-274.1,-1192.5],[-282.5,-1194.8],blanca,[pie(1.6),coche(5)]),
 cerca('albufera-1498',1498,'E',[-269,-1165.2],[-272.07,-1190.68],conSeto),
 cerca('albufera-1501',1501,'F1501',[-266.54,-1190.21],[-264.12,-1169.74],conSeto,[pie(4)]),
 cerca('valencia-1501-a',1501,'E',[-263.08,-1192.53],[-266.54,-1190.21],lamasBlancas),
 cerca('valencia-1501',1501,'E',[-254.6,-1191.6],[-263.08,-1192.53],blanca,[coche(4,cal,'lisa')]),
 cerca('valencia-1502',1502,'F1502',[-245.7,-1190.6],[-254.6,-1191.6],{muro:[.487,.213,cal],reja:[1.213,'brezo','#a58a6a',1.813],jamba:[.387,1.813,cal,tapa]},[coche(3.4),pie(7)]),
 cerca('valencia-1503-a',1503,'E',[-239,-1188.7],[-243.3,-1188.6],blanca),
 cerca('valencia-1503',1503,'F1503',[-234.38,-1190.61],[-239,-1188.7],{muro:[.487,.213,cal],reja:[1.213,'brezo','#a58a6a',1.813],jamba:[.387,1.813,cal,tapa]},[coche(2.6)]),
 cerca('valencia-1503-b',1503,'E',[-231.89,-1190.32],[-234.38,-1190.61],blanca),
 // CP 1504. Wrought iron gates on an ochre base.
 cerca('valencia-1504',1504,'F1504',[-225.59,-1189.75],[-231.89,-1190.32],{muro:[.813,.213,'#d9a860'],reja:[.913,'barras','#5f4238',1.613],jamba:[.113,1.813,'#5f4238']},[[3.1,3.213,1.813,'#5f4238']]),
 cerca('valencia-1504-a',1504,'F1504',[-220,-1188.2],[-225.59,-1189.75],{muro:[.813,.213,'#d9a860'],reja:[.913,'barras','#5f4238',1.613],jamba:[.113,1.813,'#5f4238']}),
 cerca('valencia-1505-a',1505,'E',[-214.76,-1188.7],[-220,-1188.2],conSeto),
 cerca('valencia-1505',1505,'F1505',[-206.11,-1187.7],[-214.76,-1188.7],conSeto,[coche(3),pie(6.2)]),
 cerca('valencia-1506',1506,'F1506',[-200.34,-1187.3],[-206.11,-1187.7],conSeto,[coche(2.8)]),
 cerca('valencia-1506-a',1506,'E',[-194.9,-1185.6],[-200.34,-1187.3],conSeto),
 cerca('valencia-1507-a',1507,'E',[-189.45,-1186.24],[-195.1,-1185.6],conSeto),
 cerca('valencia-1507',1507,'F1507',[-182.57,-1185.53],[-189.45,-1186.24],conSeto,[coche(3.4)]),
 // CP 1508. White panel gates between brick piers.
 cerca('valencia-1508',1508,'F1508',[-176.75,-1185.01],[-182.57,-1185.53],{muro:[1.587,.213,cal],jamba:[.387,1.913,'#b5744f']},[[2.8,3.213,1.787,cal,'lamasBlancas']]),
 cerca('valencia-1508-a',1508,'F1508',[-171,-1183],[-176.75,-1185.01],{muro:[1.587,.213,cal],jamba:[.387,1.913,'#b5744f']})
]
// CP 1494. Low wall and hedge; CP 1499, tall hedge and pink piers.
const oviedoSt={muro:[.687,.213,'#ecdcb2'],seto:[1.787,.787,verde],jamba:[.413,1.713,'#ecdcb2',tapa]}
const albufera=[
 cerca('serra-1494',1494,'F1494',[-344.24,-1106.69],[-302.95,-1098.65],oviedoSt,[[27,1.413,1.613,granate(),'barras']],{fans:[palma(8,4,7),palma(33,4,6.6)]}),
 // Vista de noviembre de 2024: murete crema y barrotes grises, sin seto.
 cerca('oviedo-1494',1494,'V2024',[-329.47,-1169],[-348.71,-1111.36],{muro:[.913,.213,'#ecdcb2'],reja:[.913,'barras','#85898d',1.613],jamba:[.413,1.913,'#ecdcb2',tapa]},[[12,4.813,1.613,'#85898d','barras'],[27,1.413,1.613,'#85898d','barras']]),
 cerca('albufera-1494',1494,'E',[-261.5,-1122.9],[-259.7,-1135.6],oviedoSt),
 cerca('albufera-1499',1499,'F1499',[-259.1,-1139.6],[-255.6,-1162.7],{muro:[1.187,.213,'#d98f86'],seto:[2.187,.787,verde],jamba:[.487,1.987,'#d98f86']},[[16,3.813,1.813,negro,'barras']]),
 cerca('albufera-1499-norte',1499,'O',[-256.96,-1163.75],[-277.87,-1165.61],{muro:[1.187,.213,'#d98f86'],seto:[2.187,.787,verde],jamba:[.487,1.987,'#d98f86']}),
 // CP 1500. Brick base and piers with blue slats.
 cerca('albufera-1500',1500,'F1500',[-249.19,-1169.37],[-252.21,-1147.69],{muro:[.813,.253,'#b9614a','ladrillo'],reja:[.887,'lamas','#46598a',1.813],pilar:[.487,1.813,'#b5744f','#c98f6e',undefined,3.2]},[[6,1.213,1.687,'#46598a','lamas'],[17,3.613,1.687,'#46598a','lamas']]),
 // CP 1511. Beige piers and railings; the arcades stay open to the street.
 cerca('serra-1511',1511,'V2024',[-233.67,-1086.75],[-155.98,-1073.64],{muro:[.713,.213,'#b7a18e','ladrillo'],pilar:[.487,1.613,'#a98a70',undefined,undefined,5.6],seto:[2.113,.913,verde,.187]},[[14,4.013,1.513,negro],[20,1.413,1.513,negro]],{parasols:[pino(30,5,11),pino(58,5,12)]}),
 cerca('bau-1511',1511,'E',[-149.56,-1077.77],[-145.34,-1119.91],{muro:[.587,.213,beige],reja:[.913,'barras','#5f6466',1.813],pilar:[.487,1.613,beige,tapa,undefined,4.1],seto:[1.687,.687,verde,.313]},[],{parasols:[pino(30,5,11)]}),
 cerca('bau-1511-norte',1511,'E',[-145.34,-1119.91],[-144.62,-1132.28],{muro:[.587,.213,beige],reja:[.913,'barras','#5f6466',1.813],pilar:[.487,1.613,beige,tapa,undefined,4.1]},[[6.6,4.013,1.513,negro]]),
 // CP 1512. En València el seto llega al borde de la acera, mide unos tres metros y tapa la valla (foto de 2024).
 // Cream wall with a grey railing and a cypress hedge behind.
 ...contorno('residencia-1512',1512,'F1512',[[-399.5,-1185.1],[-404.7,-1178.4],[-421.36,-1155.34],[-443.56,-1124.95],[-442.29,-1123.45],[-388.33,-1114.29]],{muro:[1.013,.213,crema],reja:[.913,'barras','#9aa0a2',1.613],seto:[2.413,.787,verde,.313]},{},{2:{fans:[palma(10,5,7),palma(24,6,7.6)]}}),
 cerca('serra-1512',1512,'E',[-371.95,-1111.5],[-358.4,-1109.3],{muro:[.613,.213,crema],jamba:[.413,1.613,crema]},[[4,5.013,1.6,negro,'abierta'],[10,1.813,1.6,negro,'abierta']]),
 ...contorno('oviedo-1512',1512,'F1512',[[-353.06,-1121.93],[-338.7,-1162.5],[-333.9,-1176.4]],{muro:[1.013,.213,crema],reja:[.913,'barras','#85898d',1.613],jamba:[.413,1.987,crema]},{0:[[18,1.613,1.813,'#8f9698'],[24,4.013,1.813,'#8f9698']]}),
 ...contorno('valencia-1512',1512,'F1512',[[-336.22,-1181.21],[-345.92,-1182.39],[-364.66,-1184.86],[-396.8,-1188.7]],{muro:[.313,.213,crema],seto:[2.987,.913,verde,.053]})
]
function granate(){return '#8d4a3c'}
// CP 1635. Black slats before the hedge; CP 1636, white wall; CP 1638, brick
// piers with railings.
const lamasNegras={muro:[.313,.213,cal],reja:[1.487,'barras',negro,1.413],seto:[1.813,.687,verde,.313],jamba:[.387,1.987,cal]}
const pilares={muro:[.587,.213,'#b7a18e','ladrillo'],reja:[.913,'barras','#5f6466',1.813],pilar:[.487,1.613,'#c9a585',tapa,undefined,4],seto:[1.687,.687,verde,.313]}
// Seto del Micalet, a tramos de distinto alto y tono para que no parezca recortado.
const micalet=[2.587,3.013,2.713,3.287,2.887,2.487,3.113,2.787,3.187,2.613].map((h,j,q)=>{
 const en=i=>[-280.4+66.4*i/q.length,-1348.15+20.8*i/q.length].map(v=>+v.toFixed(2)),machon=j===0?[[.27,.487,1.413,'#a98468']]:j===5?[[.3,.413,1.187,cal]]:undefined
 const r=cerca('micalet-norte-'+j,1639,'V2019',en(j),en(j+1),{muro:[.487,.213,'#d9b5a4'],seto:[h,.913+j%3*.2,['#c3cc96','#d0c998','#b4c48a'][j%3],.113+j%2*.12]},[],machon?{piers:machon}:{})
 // Sin hueco entre un tramo y el siguiente.
 for(const s of [r.clipped[0],r.solids[0]]){s[0]=0;s[1]=6.95}
 return r
})
// En València, sin seto ni reja: pilares de ladrillo y dos travesaños ocres (foto de 2024).
const pilaresVigas={muro:[.487,.213,'#a98468','ladrillo'],pilar:[.487,1.513,'#a98468',undefined,undefined,4]}
const vigas=[[.187,.147,'#c9a36c'],[.613,.147,'#c9a36c']]
const puig=[
 cerca('valencia-1635',1635,'F1635',[-197.42,-1192.56],[-144.5,-1186.85],lamasNegras,[[8,4.013,1.813,negro],[13.4,1.213,1.813,negro]]),
 // El brezo y el machón del farol, de la vista de 2024 en la esquina de València.
 cerca('bau-1635-0',1635,'V2024',[-144.5,-1186.85],[-146.18,-1206.78],{muro:[.387,.213,cal],reja:[1.287,'chapaVertical','#a3917a',1.213]},[],{piers:[[.27,.413,1.787,cal,tapa,'farol']]}),
 cerca('bau-1635-0-norte',1635,'E',[-146.18,-1206.78],[-147.82,-1226.3],lamasNegras,[[4,4.013,1.813,negro]]),
 cerca('bau-1635-1',1635,'E',[-147.82,-1226.3],[-146.86,-1255.6],lamasNegras,[[14,1.213,1.813,negro]]),
 cerca('puig-1635',1635,'E',[-220.81,-1259.89],[-234.62,-1246.53],lamasNegras,[[7,4.013,1.813,negro]]),
 cerca('valencia-1636',1636,'E',[-271.61,-1198.41],[-254.38,-1196.85],{muro:[1.187,.213,'#dccfb6'],seto:[1.987,.687,verde],jamba:[.413,1.813,'#dccfb6',tapa]},[[8,1.013,1.613,pardo,'lisa'],[11.4,2.813,1.613,pardo,'lisa']],{yard:3297}),
 cerca('valencia-1636-a',1636,'E',[-254.38,-1196.85],[-238.4,-1195.2],{muro:[1.187,.213,'#dccfb6'],seto:[1.987,.687,verde]}),
 ...contorno('puig-1636',1636,'O',[[-236.68,-1243.41],[-254.61,-1224.36],[-274.88,-1204.91]],{muro:[1.187,.213,'#dccfb6'],seto:[1.987,.687,verde]}),
 cerca('barcelona-1638',1638,'F1638',[-352.8,-1249.6],[-388.17,-1201.18],pilares,[[14,4.013,1.513,negro],[26,4.813,1.5,negro,'abierta'],[36,1.413,1.513,negro]]),
 ...contorno('valencia-1638',1638,'V2024',[[-388.45,-1195.17],[-357.55,-1191.19],[-331.6,-1188.2],[-320.42,-1192.66],[-280.72,-1207.98]],pilaresVigas,{3:[[34,1.413,1.513,negro]]},[0,1,2,3].map(()=>({travesanos:vigas}))),
 // Micalet, lado norte: seto silvestre alto sobre un murete rosado, con un machón de ladrillo
 // en la esquina de Barcelona. Fotos de 2019 y 2024; el alto y el final son estimados.
 ...micalet
]
// Vilaroig, by the north of Joan Fuster.
const malla={muro:[.287,.187,'#cfc8bb'],reja:[1.413,'alambre','#6e7f6a',2.313],montantes:[2.413,'#6e7f6a',.047]}
const vilaroig=[
 cerca('tirado-1413',1413,'F1413',[-617.9,-1221.85],[-621.1,-1209.1],malla,[[6,3.213,1.613,'#6e7f6a']]),
 ...contorno('vilaroig-1413',1413,'O',[[-542.2,-1190.63],[-557.99,-1201.89],[-581.3,-1214.5],[-599.25,-1220.9],[-611.83,-1224.5]],malla),
 cerca('cami-1414',1414,'O',[-574.35,-1192.2],[-594.1,-1197.69],{muro:[1.387,.213,'#ecdcb2'],jamba:[.387,1.713,'#ecdcb2',tapa]},[[8,2.813,1.613,pardo,'lisa'],[11.4,1.013,1.613,pardo,'lisa']]),
 cerca('cami-1414-a',1414,'O',[-562.32,-1190.17],[-574.35,-1192.2],{muro:[1.387,.213,'#ecdcb2'],seto:[2.087,.687,verde]}),
 cerca('cami-1415',1415,'F1415',[-537.27,-1183.89],[-555.94,-1188.66],{muro:[1.013,.213,cal],jamba:[.387,1.613,cal,tapa]},[[5,1.013,1.513,cal,'lisa'],[9,2.813,1.513,cal,'lisa']],{araucarias:[[13,3,9,2.6]]}),
 // CP 1417. Ochre wall with white pierced blocks and an arched iron gate.
 cerca('vilaroig-1417',1417,'F1417',[-469.71,-1165.13],[-517.8,-1177.4],{muro:[.987,.213,'#d9a24e'],reja:[.613,'calado',cal,1.413],seto:[1.913,.687,verde,.313],jamba:[.413,2.313,'#d9a24e']},[[30,1.413,2.187,negro],[38,3.013,1.813,negro]],{yard:1938}),
 // CP 1418. Low red wall; both entrances stay open.
 cerca('vilaroig-1418',1418,'F1418',[-442.69,-1158.01],[-458.64,-1162.21],{muro:[.687,.213,'#c23b33'],jamba:[.213,.787,'#c23b33']},[[10,5.013,2,negro,'abierta']]),
 cerca('barcelona-1418',1418,'F1418',[-464,-1118.8],[-452.7,-1134.3],{muro:[.687,.213,'#c23b33'],jamba:[.213,.787,'#c23b33']},[[12,5.013,2,negro,'abierta']]),
 cerca('barcelona-1589',1589,'F1589',[-416.6,-1183.6],[-401.7,-1204.1],{muro:[.813,.213,'#e4c08c'],seto:[1.913,.787,verde],jamba:[.413,1.813,'#e4c08c']},[[8,3.613,1.613,negro]],{parasols:[pino(16,4,12),pino(21,6,11)]}),
 cerca('barcelona-1588',1588,'O',[-401.7,-1204.1],[-392.8,-1216.4],{muro:[1.187,.213,cal],seto:[2.187,.787,verde],jamba:[.413,1.813,cal]},[[7,4.013,1.713,negro]]),
 ...contorno('estelles-1588',1588,'E',[[-547,-1258],[-549.55,-1250.15],[-552.28,-1241.56]],{muro:[1.187,.213,cal],seto:[2.187,.787,verde],jamba:[.413,1.813,cal]},{1:[[4.4,1.213,1.713,negro]]}),
 cerca('vilaroig-1592',1592,'F1592',[-535,-1196.1],[-527.1,-1190.6],{muro:[.387,.213,'#d9c9ac'],seto:[1.713,.913,verde],jamba:[.387,1.713,'#d9c9ac']},[[4.6,3.613,1.613,cal]]),
 // CP 1593. Concrete and white panels, grey-blue gates.
 cerca('vilaroig-1593',1593,'F1593',[-627.76,-1237.93],[-586.3,-1226.2],{muro:[.887,.213,'#b9b6ae'],reja:[.713,'barras',cal,1.613],pilar:[.387,1.713,'#c9c6bd',undefined,undefined,4.4]},[[10,3.213,1.613,'#93a4b5'],[27,3.613,1.613,'#93a4b5']]),
 ...contorno('vilaroig-1593-b',1593,'F1593',[[-586.3,-1226.2],[-577.4,-1223.2],[-572.5,-1220.3]],{muro:[.887,.213,'#b9b6ae'],reja:[.713,'barras',cal,1.613]},{0:[[4,1.213,1.613,'#93a4b5']]}),
 cerca('estelles-1593',1593,'E',[-566.8,-1222.5],[-560.5,-1242.9],{muro:[.887,.213,'#b9b6ae'],reja:[.713,'barras',cal,1.613],jamba:[.387,1.713,'#c9c6bd']},[[14,3.213,1.613,'#93a4b5']],{yard:3020}),
 // CP 1602. White blockwork with steel mesh.
 cerca('vilaroig-1602',1602,'F1602',[-557.92,-1212.04],[-540.6,-1199.7],{muro:[.987,.213,'#dedbd2'],reja:[.813,'alambre','#b9bec0',2.313],montantes:[2.413,'#b9bec0',.047]}),
 ...contorno('estelles-1602',1602,'F1602',[[-553,-1239.3],[-557.3,-1225.5],[-559.5,-1217.5]],{muro:[.987,.213,'#dedbd2'],reja:[.813,'alambre','#b9bec0',2.313],montantes:[2.413,'#b9bec0',.047],jamba:[.413,1.913,'#dedbd2']},{0:[[8,3.013,1.713,negro]]},{0:{yard:3129}})
]
// CP 1423 and 1425 by Carles I and Vilaroig.
const carles=[
 cerca('carles-1423',1423,'E',[-707.9,-1260.4],[-712.86,-1251.49],{muro:[1.013,.213,'#ecdab4'],seto:[1.913,.687,verde],jamba:[.387,1.813,'#ecdab4',tapa]},[[6,2.813,1.613,pardo,'lisa']]),
 ...contorno('carles-1423',1423,'E',[[-715.8,-1246.2],[-723.1,-1233.4],[-728.8,-1223.2],[-734.6,-1212.6]],{muro:[1.013,.213,'#ecdab4'],seto:[1.913,.687,verde],jamba:[.387,1.813,'#ecdab4',tapa]},{0:[[7,2.813,1.613,pardo,'lisa']],1:[[6,2.813,1.613,pardo,'lisa']],2:[[6,2.813,1.613,pardo,'lisa']]}),
 ...contorno('vilaroig-1423',1423,'E',[[-662.5,-1241],[-685,-1253.4],[-700.4,-1262]],{muro:[1.013,.213,'#ecdab4'],seto:[1.913,.687,verde],jamba:[.387,1.813,'#ecdab4',tapa]},{0:[[12,2.813,1.613,pardo,'lisa']],1:[[8,2.813,1.613,pardo,'lisa']]}),
 cerca('vilaroig-1425',1425,'F1425',[-642,-1233.5],[-657.5,-1238.5],{muro:[1.587,.213,'#d3bd98','ladrillo'],jamba:[.413,1.813,'#d3bd98']},[[8,3.613,1.613,'#7a6a58','lamas']]),
 cerca('vilaroig-1425-a',1425,'F1425',[-631.3,-1230.3],[-642,-1233.5],{muro:[1.587,.213,'#d3bd98','ladrillo'],jamba:[.413,1.813,'#d3bd98']},[[5,1.013,1.613,'#7a6a58','lamas']]),
 cerca('tirado-1425',1425,'E',[-628.9,-1211.1],[-626.3,-1223.2],{muro:[1.587,.213,'#d3bd98','ladrillo']})
]
// Joan Fuster and Pascual Tirado.
const oscura=(c,muro=cal,h=.987)=>({muro:[h,.213,muro],reja:[1.8-h,'lamas',c,1.813],jamba:[.413,1.913,muro]})
const fuster=[
 // CP 1419. Rustic fence of branches; CP 1420, white wall with a hedge.
 cerca('fuster-1419',1419,'F1419',[-511.1,-1123.3],[-477.1,-1115.6],{muro:[.287,.187,'#cfc8bb'],reja:[1.413,'brezo','#a58a6a',1.813],jamba:[.287,1.813,'#b9b0a0']},[[14,1.013,1.613,pardo,'lisa'],[24,3.013,1.613,pardo,'lisa']],{fans:[palma(8,4,6.4),palma(11,5,7)]}),
 cerca('fuster-1420',1420,'F1420',[-530.6,-1127.7],[-511.1,-1123.3],{muro:[.587,.213,cal],seto:[1.687,.787,verde],jamba:[.387,1.713,cal,tapa]},[[9,1.013,1.613,pardo,'lisa'],[14,2.813,1.613,pardo,'lisa']],{yard:1946}),
 cerca('fuster-1424',1424,'F1424',[-493.7,-1093.3],[-562,-1109.3],malla,[[40,3.213,1.613,'#6e7f6a']],{yard:2032,parasols:[pino(20,6,12),pino(31,5,11),pino(52,7,12)]}),
 cerca('tirado-1427',1427,'E',[-642.11,-1158.88],[-637.98,-1175.15],{muro:[.987,.213,cal],reja:[.787,'barras',cal,1.413],jamba:[.413,1.913,cal]},[],{yard:2035}),
 ...contorno('fuster-1427',1427,'F1427',[[-728.1,-1172.7],[-667.2,-1158.8],[-648.6,-1154.6]],{muro:[.987,.213,cal],reja:[.787,'barras',cal,1.413],jamba:[.413,1.913,cal]},{0:[[9,1.013,1.713,'#5a4c44','lamas'],[13,3.213,1.713,'#5a4c44','lamas'],[31,1.013,1.713,'#5a4c44','lamas'],[35,3.213,1.713,'#5a4c44','lamas'],[52,1.013,1.713,'#5a4c44','lamas'],[56,3.213,1.713,'#5a4c44','lamas']],1:[[8,1.013,1.713,'#5a4c44','lamas'],[12,3.213,1.713,'#5a4c44','lamas']]}),
 cerca('tirado-1429',1429,'O',[-621.1,-1209.1],[-628,-1181.3],malla,[[18,3.013,1.613,'#6e7f6a']],{yard:2039}),
 cerca('fuster-1431',1431,'O',[-563.4,-1109.6],[-575.10,-1112.25],malla,[[6,3.013,1.613,'#6e7f6a']]),
 // CP 1432. Brown slats over brick, two leaves for the car.
 cerca('fuster-1432',1432,'F1432',[-632.43,-1125.17],[-645.83,-1128.19],{muro:[.987,.213,'#c3a582','ladrillo'],reja:[.813,'lamas','#5a4238',1.813],jamba:[.413,1.913,'#c3a582']},[[3,4.013,1.8,'#5a4238','lamas'],[8.4,1.013,1.8,'#5a4238','lamas']]),
 ...contorno('carles-1433',1433,'E',[[-738.76,-1146.09],[-746.97,-1136.78],[-752.7,-1132.4],[-759.1,-1129],[-773,-1125.4]],{muro:[.587,.213,cal],reja:[1.187,'alambre','#6e7f6a',2.313],montantes:[2.413,'#6e7f6a',.047],jamba:[.387,1.813,cal]},{2:[[3.6,1.213,1.713,negro]]}),
 ...contorno('carles-1427',1427,'F1427',[[-739.7,-1197.2],[-735.8,-1190.5],[-733.4,-1183.8],[-731.9,-1176.9]],{muro:[.987,.213,cal],reja:[.787,'barras',cal,1.413],jamba:[.413,1.913,cal]}),
 cerca('fuster-1433',1433,'E',[-645.83,-1128.19],[-733.64,-1148.14],{muro:[.587,.213,cal],reja:[1.187,'alambre','#6e7f6a',2.313],montantes:[2.413,'#6e7f6a',.047],jamba:[.387,1.813,cal]},[[44,4.013,1.713,negro]]),
 cerca('fuster-1434',1434,'F1434',[-585.5,-1114.6],[-608.81,-1119.86],{...oscura('#4b4f51'),jamba:[.613,2.313,cal]},[[15,4.013,1.913,'#4b4f51','lamas'],[19.4,1.013,1.913,'#4b4f51','lamas']],{fans:[palma(8,4,7),palma(10.5,5,6)]}),
 cerca('fuster-1435',1435,'E',[-608.81,-1119.86],[-627.34,-1124.03],oscura('#4b4f51'),[[15,4.013,1.813,'#4b4f51','lamas'],[11,1.013,1.813,'#4b4f51','lamas']]),
 // CP 1436. Brown slat gates between grey piers.
 cerca('tirado-1436',1436,'F1436',[-628,-1181.3],[-631.56,-1166.93],{muro:[.987,.213,'#cfccc4'],reja:[.813,'lamas','#4a342c',1.813],jamba:[.413,1.987,'#cfccc4']},[[5,4.013,1.813,'#4a342c','chapaVertical'],[11,1.013,1.813,'#4a342c','chapaVertical']]),
 cerca('tirado-1436-b',1436,'F1436',[-632.96,-1161.31],[-634,-1157.1],{muro:[.987,.213,'#cfccc4'],reja:[.813,'lamas','#4a342c',1.813],jamba:[.413,1.987,'#cfccc4']}),
 cerca('fuster-1436',1436,'E',[-629.8,-1150.3],[-611.9,-1146.2],{muro:[1.787,.213,'#cfccc4']}),
 cerca('fuster-1437-a',1437,'F1437',[-611.9,-1146.2],[-603.71,-1144.34],{muro:[.887,.213,'#cfccc4'],reja:[.913,'lamas','#eceeec',1.813],jamba:[.413,1.987,'#cfccc4']}),
 cerca('fuster-1437',1437,'F1437',[-599.91,-1143.47],[-586.4,-1140.4],{muro:[.887,.213,'#cfccc4'],reja:[.913,'lamas','#eceeec',1.813],jamba:[.413,1.987,'#cfccc4']},[[3,4.413,1.887,'#eceeec','lamas'],[8,1.013,1.887,'#eceeec','lamas']])
]
export const tapias7=[...valencia,...albufera,...puig,...vilaroig,...carles,...fuster]
