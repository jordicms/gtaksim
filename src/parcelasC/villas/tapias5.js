import {cerca,contorno,seto} from './lindes.js'

// Cierres de Jorge Comín, Colòmbia, la Bartola, la Parreta, Jaume I y el Mas
// de Sirera. F: fotografía de fachada. E: posición de puerta estimada con la
// ortofoto y las casas.
const cal='#f8f6f0',tapa='#e9e6dd',negro='#34383a',verde='#a9c492',crema='#ece0c8'
const palma=(u,d,h,s=.913)=>[u,d,h,s],pino=(u,d,h,w=5.4)=>[u,d,h,w]

// CP 1271. The supermarket keeps an open car park; no wall is invented.
// CP 1318. White wall, grey mesh and a hedge behind it.
const malla={muro:[1.013,.213,cal],reja:[.687,'rejilla','#c3c5c0',1.013],montantes:[2.313,'#b9bbb6',.053],seto:[1.913,.687,verde,.287],jamba:[.413,1.913,cal]}
const bartola=[
 ...contorno('comin-1318',1318,'F1318',[[-570.9,-763.8],[-654.3,-768]],malla,{0:[[39.5,1.413,1.887,negro],[43.5,4.013,1.787,negro]]},{0:{fans:[palma(12,5,7),palma(61,5,7.6)]}}),
 cerca('bartola-1318',1318,'F1318',[-658.33,-762.53],[-656.76,-625.32],malla,[[30,4.013,1.787,negro],[96,1.413,1.787,negro]]),
 cerca('parreta-1318',1318,'F1318',[-564.42,-626.79],[-567.12,-757.98],malla,[[44,1.413,1.787,negro],[97,4.013,1.787,negro]])
]
// CP 1356 and 1357. Cream walls, clipped hedge, iron gates.
const villa={muro:[.787,.213,crema],reja:[.787,'rombos','#4b4a45',1.013],pilar:[.387,1.713,crema,'#d9c9a8','pico',4.6],seto:[1.913,.687,verde,.313]}
const villas=[
 cerca('comin-1356',1356,'F1356',[-514,-760.9],[-545.5,-762.5],villa,[[21.8,3.413,1.687,'#4b4a45'],[8,1.187,1.687,'#4b4a45']],{fans:[palma(15,3.6,6.4)]}),
 cerca('parreta-1356-sur',1356,'F1356',[-548.04,-757.04],[-549.39,-736.32],villa),cerca('parreta-1356',1356,'F1356',[-549.1,-729.62],[-548.91,-705.12],villa),
 cerca('comin-1357',1357,'F1357',[-487.8,-759.6],[-514,-760.9],villa,[[10.4,1.187,1.687,'#4b4a45'],[21,3.413,1.687,'#4b4a45']],{yard:1307}),
 cerca('jaume-1357',1357,'F1357',[-480.1,-693.2],[-482.1,-753.8],villa)
]
// CP 1373. The fifteen gardens on Jorge Comín were already drawn one by one
// and match the photograph. Only the open stretch between them is new.
const comin=[cerca('comin-1373',1373,'F1373',[-615.99,-779.67],[-597.39,-778.62],{muro:[.787,.213,'#dcc08e','sillar'],reja:[.413,'lamasBlancas',cal,1.813],pilar:[.387,1.413,cal,undefined,undefined,4.6],seto:[1.687,.613,verde,.413]},[[9.3,1.413,1.387,cal,'lamasBlancas']],{parasols:[pino(4.6,3,10.6),pino(14,3.2,11.4)]})]
// CP 1374. White wall with pierced blocks and a long sliding gate.
const calados={muro:[.913,.213,cal],reja:[.787,'calado',cal,1.213],pilar:[.387,1.887,cal,undefined,undefined,5]}
const cubos=[
 cerca('colombia-1374',1374,'F1374',[-593,-874.7],[-604.9,-874.5],calados,[[5.8,4.413,1.787,cal,'lisa']]),
 cerca('colombia-1374-oeste',1374,'F1374',[-604.9,-874.5],[-610.5,-874.33],calados),
 cerca('barcelona-1374',1374,'F1374',[-629.2,-867.9],[-650.9,-836.8],{...calados,seto:[2.013,.613,verde,.313]})
]
// CP 1375. One boundary for each house on Colòmbia: iron over pink or cream
// bases, hedges or white balusters.
const hierro=c=>({muro:[.687,.213,c],reja:[1.187,'barras',negro,1.613],pilar:[.387,1.913,c,tapa,undefined,4.8]})
const balaustre={muro:[.613,.213,cal],reja:[.787,'balaustre',cal,1.413],pilar:[.387,1.613,cal,tapa,'bola',4.6]}
const frondoso={muro:[.787,.213,'#d9bfa2'],seto:[2.013,.687,verde,.187],jamba:[.413,1.813,'#d9bfa2',tapa]}
const casa=(id,a,b,st,o={})=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);return cerca(id,1375,'F1375 · E',a,b,st,[[3.4,3.213,1.713,negro],[Math.min(L-1.1,6.7),1.087,1.713,negro]],o)}
const colombia=[
 casa('colombia-1375-a',[-508.4,-883.5],[-489.8,-883.7],hierro('#e3bfa6')),casa('colombia-1375-b',[-528.5,-883.35],[-513.7,-883.5],frondoso),
 casa('colombia-1375-c',[-543.5,-883.32],[-528.5,-883.35],balaustre),casa('colombia-1375-d',[-558.1,-883.29],[-543.5,-883.32],hierro('#eadbc0'),{yard:1513}),
 casa('colombia-1375-e',[-572.5,-883.27],[-558.1,-883.29],frondoso),casa('colombia-1375-f',[-587.2,-883.28],[-572.5,-883.27],balaustre),
 casa('colombia-1375-g',[-613.92,-883.07],[-587.2,-883.28],hierro('#e3bfa6'),{yard:1525,fans:[palma(15,3,6)]}),
 ...contorno('barcelona-1375',1375,'O',[[-567.72,-953.25],[-584.1,-930.6],[-601.47,-906.48],[-615.8,-886.4]],{muro:[1.087,.213,crema],seto:[2.187,.713,verde,.313]}),
 ...contorno('jaume-1375',1375,'O',[[-485.77,-888.49],[-485.77,-903.4],[-486.21,-918.2],[-485.43,-926.6]],{muro:[1.087,.213,crema],seto:[2.013,.713,verde,.313]},{},{1:{yard:1489}})
]
const jaume=[
 // CP 1378. White portal with a lintel and the number 5.
 cerca('colombia-1378',1378,'F1378',[-510,-875.52],[-537.9,-875.46],{muro:[.913,.213,cal],reja:[.813,'chapa',cal,2.013],jamba:[.487,2.713,cal]},[[7.6,4.013,1.587,cal,'lisa']],
  {beams:[[7.6,5.013,2.787,.387,.24,.487,cal]],yard:1534,numbers:[[10.05,1.613,5,.313,cal,negro]]}),
 // CP 1379. Brick wall, timber sliding gate and the number 22.
 cerca('jaume-1379',1379,'F1379',[-482.95,-798.6],[-483.75,-822.49],{muro:[1.687,.253,'#d3a07c','ladrillo'],jamba:[.413,2.013,'#d3a07c'],seto:[2.387,.613,verde,.387]},[[7.2,5.213,1.787,'#a8623d','vertical'],[11.4,1.087,1.787,'#a8623d','vertical']],{yard:1548,numbers:[[10.4,1.613,22,.147,'#3a4650',cal]]}),
 // CP 1380 and 1381. Hedges on low walls with white louvred gates.
 cerca('colombia-1380',1380,'F1380 · E',[-537.9,-875.46],[-557.7,-875.3],{muro:[.787,.213,'#d9dcc6'],seto:[1.913,.687,verde],jamba:[.387,1.713,'#d9dcc6',tapa]},[[5,3.013,1.613,cal,'lamasBlancas'],[8.3,1.087,1.613,cal,'lamasBlancas']],{yard:1555,fans:[palma(14,3,6.4)]}),
 cerca('colombia-1380-oeste',1380,'F1380 · E',[-557.7,-875.3],[-572.4,-875],{muro:[.787,.213,'#d9dcc6'],seto:[1.913,.687,verde],jamba:[.387,1.713,'#d9dcc6',tapa]},[[6,3.013,1.613,cal,'lamasBlancas']]),
 cerca('colombia-1381',1381,'F1381 · E',[-572.4,-875],[-582.6,-874.8],{muro:[.787,.213,'#d3bd9c'],seto:[1.813,.613,verde],jamba:[.387,1.713,'#d3bd9c',tapa]},[[4,3.013,1.613,cal,'lamasBlancas']],{yard:1558}),
 // CP 1383 and 1384. Pale brick base with grey slats.
 cerca('jaume-1383',1383,'F1383',[-482.4,-780.1],[-482.95,-798.6],{muro:[.613,.213,'#eee6d6','ladrillo'],reja:[1.187,'lamas','#8f9698',2.013],jamba:[.413,1.913,'#eee6d6']},[[12,3.813,1.787,'#8f9698','lamas']],{yard:1560}),
 cerca('comin-1383',1383,'F1383',[-501,-774.9],[-488.9,-774],{muro:[.613,.213,'#eee6d6','ladrillo'],reja:[1.187,'lamas','#8f9698',2.013]}),
 cerca('comin-1384',1384,'F1384',[-518.2,-776.2],[-501,-774.9],{muro:[.613,.213,'#eee6d6','ladrillo'],reja:[1.187,'lamas','#8f9698',2.013],jamba:[.413,1.913,'#eee6d6']},[[12.6,3.813,1.787,'#8f9698','lamas'],[9,1.087,1.787,'#8f9698','lamas']]),
 // CP 1386. Grey stone piers and dark slats.
 cerca('jaume-1386',1386,'F1386',[-483.75,-822.49],[-484.38,-840.29],{muro:[.487,.213,'#c3beb4','laja'],reja:[1.413,'lamas','#575d61',2.313],jamba:[.613,2.013,'#c3beb4']},[[4.4,1.187,1.887,'#575d61','lamas'],[8,4.013,1.887,'#575d61','lamas']]),
 // CP 1387. Dark brown slats over a stone kerb round the corner.
 cerca('jaume-1387',1387,'F1387',[-484.38,-840.29],[-485.53,-873.58],{muro:[.387,.213,'#bfae95','laja'],reja:[1.387,'lamas','#5a4037',2.313]},[],{yard:1577,fans:[palma(24,3,6.4),palma(29,4,5.8)]}),
 cerca('colombia-1387',1387,'F1387',[-486.71,-875.24],[-510,-875.52],{muro:[.387,.213,'#bfae95','laja'],reja:[1.387,'lamas','#5a4037',2.313],jamba:[.287,1.887,'#5a4037']},[[14,4.013,1.787,'#5a4037','lamas'],[17.6,1.087,1.787,'#5a4037','lamas']],{yard:1575,fans:[palma(4,3,6)]})
]
// CP 1398. Brick wall, tall hedges and brown iron gates between planes.
const rojizo={muro:[.813,.253,'#cf9070','ladrillo'],pilar:[.413,1.213,'#cf9070',undefined,undefined,7],seto:[1.987,.813,verde,.387]}
const bloques=[
 cerca('comin-1398',1398,'F1398',[-389,-755.1],[-432.4,-757.7],rojizo,[[12,1.413,1.487,'#8a5a45'],[30,3.813,1.487,'#8a5a45']]),
 cerca('comin-1398-oeste',1398,'F1398',[-432.4,-757.7],[-461.9,-759.5],rojizo,[[14,1.413,1.487,'#8a5a45']]),
 cerca('jaume-1398',1398,'F1398',[-466.17,-754.91],[-465.25,-714.8],rojizo),
 // CP 1399. White picket fence with a wavy head.
 cerca('comin-1399',1399,'F1399',[-355.62,-753.61],[-388.51,-755.45],{muro:[.213,.187,'#d9d5ca'],reja:[1.187,'liston',cal,1.213],seto:[1.413,.713,verde,.487],jamba:[.187,1.487,cal]},[[8,3.613,1.387,cal,'liston'],[17,1.187,1.387,cal,'liston']],{fans:[palma(13,4,6.4)]}),
 // CP 1400. The garden stays open to the pavement behind a low hedge.
 cerca('comin-1400-este',1400,'F1400',[-292.22,-750.08],[-322.72,-751.78],{muro:[.213,.187,'#d9cdb4'],seto:[.913,.613,verde,.213]},[[9,4.013,1,negro,'abierta'],[20,1.813,1,negro,'abierta']],{parasols:[pino(5,5,12),pino(25,6,11.4)]}),
 cerca('comin-1400',1400,'F1400',[-322.72,-751.78],[-355.62,-753.61],{muro:[.213,.187,'#d9cdb4'],seto:[.913,.613,verde,.213]},[[18,1.813,1,negro,'abierta']],{parasols:[pino(8,5,11.6),pino(27,5,12)]}),
 // CP 1401. White wall and black bars; metal roofs over the parking places.
 cerca('comin-1401',1401,'F1401',[-177.12,-743.63],[-254.92,-748],{muro:[.613,.213,cal],reja:[1.187,'barras',negro,1.813],montantes:[2.813,negro,.053],jamba:[.413,1.987,cal]},[[62,4.013,1.813,negro],[66,1.187,1.813,negro]],{beams:[[30,52,2.313,.087,2.8,4.8,'#9fb4ae'],...[5,14,23,32,41,50].map(u=>[u,.087,1.15,2.3,.6,.087,'#7f8b88'])],fans:[palma(70,5,7)]}),
 cerca('comin-1401-oeste',1401,'F1401',[-255.53,-748.03],[-292.22,-750.08],{muro:[.613,.213,cal],reja:[1.187,'barras',negro,1.813],montantes:[2.813,negro,.053],jamba:[.413,1.987,cal]},[[18,1.413,1.813,negro]],{fans:[palma(9,5,7.6),palma(27,5,7)]})
]
// CP 1408. White wall, dark green railing and hedge around the garden.
const verdeJaume={muro:[.913,.213,cal],reja:[.987,'barras','#3f5a48',1.813],montantes:[2.613,'#3f5a48',.053],seto:[1.813,.687,verde,.287],jamba:[.413,1.987,cal]}
const jardin=[
 cerca('jaume-1408-sur',1408,'F1408',[-470.1,-880.7],[-468.26,-821.01],verdeJaume,[[13,4.013,1.813,'#3f5a48'],[17,1.413,1.813,'#3f5a48']],{fans:[palma(25,5,7),palma(40,5,6.4)]}),
 cerca('jaume-1408',1408,'F1408',[-470.35,-921.7],[-470.31,-896.5],verdeJaume),
 cerca('jaume-1408-medio',1408,'F1408',[-470.31,-896.5],[-470.1,-880.7],verdeJaume),
 ...contorno('sirera-1408',1408,'O',[[-377.5,-903.2],[-387.67,-905.21],[-416.37,-912.11],[-439.95,-917.8],[-466.24,-924.14]],verdeJaume),
 cerca('interior-1408',1408,'O',[-465.5,-820.8],[-425,-818.7],{muro:[.587,.213,cal],seto:[1.713,.687,verde]}),
 seto('linde-1408-1409',1408,'O',[-398.6,-819],[-380.4,-894],2.013,.813),
 // CP 1409. Tall hedges, open to the parking places by the green slab.
 cerca('interior-1409',1409,'F1409',[-377.6,-816.1],[-230.5,-808.2],{muro:[.387,.187,cal],seto:[1.913,.787,verde]},[[8,5.013,1,negro,'abierta'],[52,4.013,1,negro,'abierta'],[78,1.813,1,negro,'abierta']]),
 ...contorno('sirera-1409',1409,'O',[[-218,-911.2],[-235.6,-910.1],[-246,-908.3]],{muro:[.387,.187,cal],reja:[2.413,'tenis','#5f7a5f',2.013]}),
 // CP 1410. Red-brown boards between white and stone piers, black gates.
 cerca('bau-1410-sur',1410,'F1410',[-180.2,-804.5],[-175.2,-847.2],{muro:[.587,.213,cal],reja:[.987,'lamas','#76584f',2.313],pilar:[.487,1.787,'#e3dac6',tapa,undefined,5.6],seto:[2.013,.687,verde,.387]},[[36,4.013,1.587,negro],[32,1.187,1.587,negro]]),
 cerca('bau-1410',1410,'F1410',[-175.2,-847.2],[-171.44,-884.05],{muro:[.587,.213,cal],reja:[.987,'lamas','#76584f',2.313],pilar:[.487,1.787,'#e3dac6',tapa,undefined,5.6],seto:[2.013,.687,verde,.387]},[[18,4.013,1.587,negro]],{parasols:[pino(9,5,11),pino(29,5,10.4)]}),
 cerca('bau-1410-norte',1410,'F1410',[-171.44,-884.05],[-168.59,-909.86],{muro:[.587,.213,cal],reja:[.987,'lamas','#76584f',2.313],pilar:[.487,1.787,'#e3dac6',tapa,undefined,5.6],seto:[2.013,.687,verde,.387]},[[14,4.013,1.587,negro]],{trees:[[24.4,1.7,7.2,'cypress',.95]]}),
 // CP 1411. Black bars and hedge; dark timber gates by Conde Bau.
 cerca('bau-1411',1411,'F1411',[-185.67,-757.22],[-181.5,-793.3],{muro:[.587,.213,'#cfc8bb'],reja:[1.187,'barras',negro,1.813],pilar:[.387,1.887,'#cfc8bb',undefined,undefined,5.4],seto:[1.913,.687,verde,.313]},[[12,4.413,1.813,'#5d3f33','lamas'],[16,1.187,1.813,'#5d3f33','lamas']]),
 cerca('comin-1411',1411,'F1411',[-232.47,-759.85],[-185.67,-757.22],{muro:[.587,.213,'#cfc8bb'],reja:[1.187,'barras',negro,1.813],pilar:[.387,1.887,'#cfc8bb',undefined,undefined,5.4],seto:[1.913,.687,verde,.313]}),
 // CP 1412. Low white wall and mixed hedge; openings to the stone paths.
 cerca('comin-1412-este',1412,'F1412',[-324.86,-764.99],[-246.07,-760.6],{muro:[.487,.213,cal],seto:[1.687,.787,verde]},[[23,1.613,1.4,cal,'abierta'],[52,1.613,1.4,cal,'abierta']],{parasols:[pino(12,3,10),pino(40,3,10.6)]}),
 cerca('comin-1412',1412,'F1412',[-462.77,-772.34],[-334.02,-766.28],{muro:[.487,.213,cal],seto:[1.687,.787,verde]},[[26,1.613,1.4,cal,'abierta'],[60,1.613,1.4,cal,'abierta'],[95,1.613,1.4,cal,'abierta']],{parasols:[pino(15,3,10),pino(48,3,11),pino(82,3,10.4),pino(112,3,10)]}),
 cerca('jaume-1412',1412,'F1412',[-468.06,-815.51],[-466.67,-776.32],{muro:[.487,.213,cal],seto:[1.687,.787,verde]},[[20,1.613,1.4,cal,'abierta']],{yard:1926})
]
export const tapias5=[...bartola,...villas,...comin,...cubos,...colombia,...jaume,...bloques,...jardin]
