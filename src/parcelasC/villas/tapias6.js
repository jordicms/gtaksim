import {cerca,contorno,seto} from './lindes.js'

// Cierres de Barcelona, Colòmbia, Jaume I, Mas Vell, Mas de Sirera y Bisbe
// Serra. F: fotografía de fachada. E: posición de puerta estimada. O: ortofoto.
const cal='#f8f6f0',tapa='#e9e6dd',negro='#34383a',verde='#a9c492',crema='#ecdcb2'
const palma=(u,d,h,s=.913)=>[u,d,h,s],pino=(u,d,h,w=5.4)=>[u,d,h,w]

// CP 1377. Green railing on a cream base around the car park; the shop and
// its forecourt on Barcelona stay open.
const parking={muro:[.613,.213,crema],reja:[1.187,'barras','#3f6a50',1.813],montantes:[2.613,'#3f6a50',.053]}
const mercado=[cerca('jaume-1377',1377,'F1377',[-485.04,-948.38],[-480.09,-998.68],parking,[[4,1.813,2,negro,'abierta'],[39,5.013,2,negro,'abierta'],[45,1.813,2,negro,'abierta']])]
// CP 1422. The entrance, its hedges, the long pierced wall and the pool were
// modelled before from photographs and stay. White wall, dark slats and palms
// close the southern stretch; wire and hedges the other two sides. West of
// (-817.7,-1043.5) an inner lane runs on the boundary: no fence there.
// En la avinguda de Barcelona, tapia de bloque visto con machones blancos.
const bloque={muro:[2.013,.213,'#b9b3a6','sillar'],pilar:[.413,2.187,cal,cal,undefined,4.2],seto:[2.387,.787,verde,.313],jamba:[.487,2.187,cal,tapa]}
const camping={muro:[.813,.213,cal],reja:[1.013,'lamas','#5b6166',2.313],seto:[2.213,.787,verde,.313],jamba:[.487,2.187,cal,tapa]}
const bonterra=[
 cerca('barcelona-1422-sur',1422,'F1422',[-628.97,-889.65],[-588.39,-946.74],bloque,[[66,6.013,2,negro,'abierta']],{fans:[palma(14,3,7.6),palma(38,3,8),palma(58,3,8.4)]}),
 ...contorno('colombia-1422',1422,'O',[[-808.76,-901.96],[-777.79,-899.75],[-676.39,-892.56]],{muro:[.587,.213,'#e3ddcc'],reja:[1.413,'alambre','#6e8a6a',2.313],seto:[2.213,.787,verde,.313]}),
 cerca('colombia-1422-este',1422,'O',[-664.9,-891.74],[-628.97,-889.65],{muro:[.587,.213,'#e3ddcc'],reja:[1.413,'alambre','#6e8a6a',2.313],seto:[2.213,.787,verde,.313]}),
 cerca('colombia-1422-oeste',1422,'O',[-850.29,-905.42],[-829.16,-903.29],{muro:[1.587,.213,cal]}),
 ...contorno('cami-1422',1422,'O',[[-796.4,-1107.9],[-817.7,-1043.5]],{muro:[.387,.213,'#e3ddcc'],reja:[1.613,'alambre','#6e8a6a',2.313],seto:[2.113,.787,verde,.313]})
]
// CP 1471. White base and hedge, piers with globe lamps at the gate.
const globos={muro:[.813,.213,cal],seto:[1.687,.687,verde],jamba:[.487,1.787,cal,tapa,'bola']}
const sirera=[
 cerca('jaume-1471',1471,'F1471',[-464.2,-995.9],[-469.7,-938.2],globos,[[24,5.013,1.613,negro],[29.6,1.413,1.613,negro]],{fans:[palma(47,6,7)]}),
 cerca('sirera-1471',1471,'F1471',[-465.34,-930.57],[-390.37,-912.51],globos),
 cerca('vell-1471',1471,'E',[-384.6,-915.9],[-373.3,-965.9],globos,[[34,4.013,1.613,negro]],{parasols:[pino(20,5,11)]}),
 // CP 1472. White wall and piers with panels of grey mesh; bus stop outside.
 cerca('jaume-1472',1472,'F1472',[-459,-1051.8],[-462.8,-1010.9],{muro:[.787,.213,cal],reja:[.787,'alambre','#b9bec0',2.313],pilar:[.387,1.687,cal,tapa,undefined,4.1],seto:[1.913,.687,verde,.313]},[[23,1.413,1.587,'#8f979b'],[29,4.013,1.587,'#8f979b']],{yard:2104,fans:[palma(35,6,6.4),palma(38,8,5.8)]}),
 // CP 1473. White base with pale blue railings and gate.
 cerca('jaume-1473',1473,'F1473',[-454.2,-1105.1],[-459,-1051.8],{muro:[.713,.213,cal],reja:[.913,'barras','#5f8fc0',1.613],pilar:[.387,1.813,cal,tapa,undefined,5.4],seto:[1.913,.687,verde,.313]},[[14,1.413,1.687,'#5f8fc0'],[19,4.013,1.687,'#5f8fc0']],{parasols:[pino(8,5,11),pino(36,6,10.4)]}),
 cerca('serra-1473',1473,'F1473',[-409.7,-1107.7],[-441.4,-1113],{muro:[1.413,.213,'#e9c766'],jamba:[.387,1.713,'#e9c766']},[],{parasols:[pino(9,4,10.6),pino(23,4,10)]}),
 // CP 1474. New white wall; brick pergola inside the garden.
 cerca('serra-1474',1474,'F1474',[-347.2,-1097.3],[-409.7,-1107.7],{muro:[.587,.213,cal],reja:[1.013,'barras','#c9ccd0',1.813],pilar:[.387,1.687,cal,tapa,undefined,6.2]},[[28,3.013,1.613,negro,'abierta']],{fans:[palma(10,6,6.4),palma(20,6,6.8),palma(48,6,6)]}),
 ...contorno('vell-1474',1474,'F1474',[[-355.7,-1043.8],[-350.7,-1066.1],[-344.8,-1092.7]],{muro:[.587,.213,cal],reja:[1.013,'barras','#c9ccd0',1.813]},{0:[[10,4.013,1.613,'#c9ccd0']]}),
 // CP 1475. Stone base with black iron.
 cerca('vell-1475',1475,'F1475',[-366.3,-997.1],[-357.5,-1036.1],{muro:[.687,.253,'#d9cfb8','mamposteria'],reja:[.987,'barras',negro,1.813],jamba:[.413,1.813,'#d9cfb8']},[[11,5.013,1.613,negro],[15.6,1.413,1.613,negro]],{parasols:[pino(5,5,12),pino(27,5,11)],fans:[palma(21,4,6.4)]}),
 // CP 1476. Pale stone kerb, black bars before a hedge and a yellow door.
 cerca('vell-1476',1476,'F1476',[-373,-967.5],[-367,-993.8],{muro:[.587,.213,'#cfc8bb'],reja:[1.187,'barras',negro,1.413],seto:[1.713,.687,verde,.313],jamba:[.287,2.187,'#8f9294']},[[7,4.013,1.813,negro,'chapaVertical'],[17,2.413,1.987,'#e0b13c','lisa']],{numbers:[[15.5,1.613,12,.213,'#8f9294',cal]]}),
 cerca('jaume-1476',1476,'O',[-463.6,-1001.8],[-464.2,-995.9],{muro:[1.587,.213,'#cfc8bb']},[[3,1.387,1.587,negro]])
]
// The bays of Mas Vell reach 2.7 m into the plot, as in the aerial view, so
// the hedge stands behind them.
// CP 1488. Clipped hedges round the park of the two slabs; vehicle and foot
// entrances by Mas Vell, Mas de Sirera, Bisbe Serra and Conde Bau.
const parque={muro:[.313,.187,'#d9d5ca'],seto:[1.687,.913,verde,.113],jamba:[.387,1.713,cal]}
const olivos=[
 // Vista de noviembre de 2024: al norte, malla con seto artificial delante del pinar.
 cerca('vell-1488',1488,'V2024',[-332.62,-1089.45],[-352.791,-999.688],{muro:[.187,.187,'#c9c5ba'],reja:[1.513,'brezo','#3d6a43',2.413],montantes:[1.787,'#4d6a52',.047]},[[20,4.013,1.587,'#4d6a52'],[66,1.813,1.6,negro,'abierta']],{parasols:[pino(6,5,12),pino(12,5,11),pino(26,5,13),pino(34,7,12),pino(44,6,12),pino(54,5,13),pino(72,5,12),pino(80,6,11)]}),
 cerca('vell-1488-sur',1488,'V2024',[-352.791,-999.688],[-371.04,-918.48],{...parque,seto:[2.013,.913,verde,.113]},[[33,4.013,1.587,'#4d6a52'],[60,1.813,1.6,negro,'abierta']],{parasols:[pino(74,6,11)]}),
 cerca('bau-1488',1488,'V2024',[-157.32,-1007.76],[-156.59,-1020.03],{muro:[1.387,.213,cal],jamba:[.387,1.713,cal]},[[4.4,1.413,1.613,negro],[8.6,3.613,1.613,negro]]),
 // CP 1491. White ramp wall and brick piers by the granite steps.
 cerca('bau-1491',1491,'F1491',[-156.59,-1020.03],[-152.94,-1044.85],{muro:[.913,.213,cal],pilar:[.487,1.587,'#c69a76',undefined,undefined,6.2],seto:[1.713,.687,verde,.313]},[[2.9,3.613,1.487,negro],[18.5,2.813,1.487,negro]]),
 // CP 1492. White rendered wall and hedge. Cars go in by Conde Bau.
 cerca('bau-1492',1492,'F1492',[-167.93,-915.88],[-164.3,-947.38],{muro:[.987,.213,cal],seto:[1.913,.687,verde],jamba:[.387,1.813,cal]},[[5,3.813,1.613,negro],[9,1.187,1.613,negro]],{fans:[palma(20,4,6)]}),
 // CP 1493. Pierced grey gates and pale panels between dark piers.
 cerca('bau-1493-sur',1493,'F1493',[-164.06,-949.47],[-161.22,-977.51],{muro:[.987,.213,'#e6e0d4'],reja:[.613,'calado','#b7bbba',1.413],pilar:[.413,1.713,'#8b8780',undefined,undefined,4.6]},[[8.9,4.813,1.613,'#b7bbba','calado']]),
 cerca('bau-1493',1493,'F1493',[-161.22,-977.51],[-157.98,-1002.16],{muro:[.987,.213,'#e6e0d4'],reja:[.613,'calado','#b7bbba',1.413],pilar:[.413,1.713,'#8b8780',undefined,undefined,4.6]},[[10.6,1.413,1.613,'#b7bbba','calado'],[15,4.813,1.613,'#b7bbba','calado']])
]
export const tapias6=[...mercado,...bonterra,...sirera,...olivos]
