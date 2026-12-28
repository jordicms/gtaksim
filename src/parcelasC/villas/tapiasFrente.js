import {cerca,contorno,seto,tapia} from './lindes.js'

// Cierres del paseo de Pilar Coloma, del Conde Bau y de sus calles. Vistas
// de noviembre de 2024 en las calles y panorámicas de 2018 y 2024 en el
// paseo. Las puertas marcadas «sin foto» están situadas por la ortofoto.
const cal='#f8f6f0',tapa='#e9e6dd',negro='#2f3234',verde='#a9c492'
const palma=(u,d,h,s=.913)=>[u,d,h,s]
const paseo='P2018/2024',bau='V2024'

// CP 1655. Low white wall with a dark railing under pink oleanders.
const adelfas={muro:[.913,.213,cal],reja:[.813,'barras',negro,1.813],seto:[2.013,.913,'#c3b8a0',.387]}
const torres=[
 cerca('coloma-torres',1655,paseo,[-31.6,-1175.9],[-37.3,-1244.5],adelfas,[[34.3,1.313,1.813,negro]],{fans:[palma(12,5,8),palma(27,6,9),palma(46,5,8.4),palma(60,6,8)]}),
 // Vuelta corta hasta el cierre de la 1654, que lleva Voramar.
 tapia('coloma-torres-rincon',1655,paseo,[-37.3,-1244.5],[-38.65,-1244.45],1.587),
 cerca('bau-torres-norte',1655,bau,[-136.74,-1254.7],[-137.39,-1229.01],{muro:[.387,.213,cal],reja:[1.187,'brezo','#8b745a',2.213],seto:[1.913,.687,verde,.287]},[],{yard:3361}),
 cerca('bau-torres',1655,bau,[-137.39,-1229.01],[-134.6,-1192.9],{muro:[.387,.213,cal],reja:[1.187,'brezo','#8b745a',2.213],seto:[1.913,.687,verde,.287]},[[9,3.613,1.713,'#4b4f50','lisa'],[13,1.187,1.713,'#4b4f50','lisa']]),
 cerca('bau-torres-sur',1655,bau,[-134.6,-1192.9],[-133.9,-1186.1],{muro:[.387,.213,cal],reja:[1.187,'brezo','#8b745a',2.213],seto:[1.913,.687,verde,.287]})
]
// CP 1530. White piers with a moulded head, dark mesh and an open gate to
// the terrace of the villa. A panelled green gate on Conde Bau.
const capilla=[
 cerca('coloma-1530',1530,paseo,[-34.5,-1145.9],[-33,-1170.8],{muro:[.487,.287,cal],reja:[1.013,'lamas','#6b5a4a',1.613],pilar:[.487,1.813,cal,tapa,'pico',3.6]},[[10.9,2.413,1.8,negro,'abierta'],[21.6,1.413,1.713,negro]],{fans:[palma(3.4,4,9),palma(16.2,5,10,.987)],fronds:[palma(19.5,3.4,6.2)]}),
 cerca('bau-1530',1530,bau,[-132.61,-1181.3],[-132.7,-1156.7],{muro:[.487,.213,cal],reja:[1.187,'brezo','#6f6555',2.213],jamba:[.413,1.713,cal,tapa]},[[11.5,3.987,1.713,'#35423d','lisa']])
]
// CP 1531 · Villa Isabel. Pink plinth, dark railing and clipped hedge.
const isabel=[
 cerca('coloma-isabel',1531,paseo,[-35.8,-1131.7],[-34.5,-1145.9],{muro:[.387,.213,'#dba48b'],reja:[1.113,'barras','#33413a',1.813],seto:[1.513,.613,verde]},[[7.2,1.287,1.587,'#33413a']],{fans:[palma(2.6,4,7.6),palma(11.4,5,8.6)]}),
 cerca('bau-isabel',1531,bau,[-132.7,-1156.7],[-133.67,-1143.49],{muro:[.713,.213,'#ead9b2'],reja:[.713,'forja','#4a4d4d',1.613],pilar:[.387,1.587,'#d9a878',undefined,undefined,3.3],seto:[1.787,.613,verde]},[[10.6,2.613,1.487,'#4d6b69']])
]
// CP 1532. Stone plinth and dark green gates between hedges.
const verdin=[
 cerca('coloma-1532',1532,paseo,[-36.7,-1121.9],[-35.8,-1131.7],{muro:[.387,.213,'#cfc5b0','piedra'],reja:[1.187,'trama','#3c4f42',1.813],seto:[1.687,.613,verde]},[[5.7,1.387,1.687,'#33463b']],{fans:[palma(2.4,5,9.4)]}),
 cerca('bau-1532',1532,bau,[-133.67,-1143.49],[-134.32,-1132.08],{muro:[.613,.213,'#ead9b2'],jamba:[.413,1.413,'#d9a878'],seto:[2.013,.713,verde]},[[2.7,2.513,1.413,'#4d6b69']])
]
// CP 1533 and 1534. White piers and wall, black railing, one gate each.
const pilares={muro:[.587,.213,cal],reja:[.913,'barras',negro,1.813],pilar:[.387,1.587,cal,tapa,'pico',2.6]}
const gemelas=[
 cerca('coloma-1533',1533,paseo,[-37.8,-1111.9],[-36.9,-1120.2],pilares,[[4.1,1.313,1.487,negro]],{numbers:[[3.2,1.187,10,.113,'#3c4a6b',cal]]}),
 cerca('coloma-1534',1534,paseo,[-38.7,-1104.2],[-37.8,-1111.9],pilares,[[3.9,1.313,1.487,negro]],{numbers:[[3,1.187,11,.113,'#3c4a6b',cal]]}),
 cerca('bau-1533',1533,bau,[-134.32,-1132.08],[-134.64,-1125.17],{muro:[1.187,.213,cal],jamba:[.387,1.587,cal],seto:[1.913,.613,verde]},[[3.4,2.413,1.513,'#8a8f8d','lisa']]),
 cerca('bau-1534',1534,bau,[-134.64,-1125.17],[-135.36,-1117.57],{muro:[1.187,.213,cal],jamba:[.387,1.587,cal],seto:[1.913,.613,verde]},[[3.8,2.413,1.513,'#8a8f8d','lisa']])
]
// CP 1535. Building plot without houses (2024): white wall, heather and a
// black sheet gate.
const obra={muro:[.687,.213,cal],reja:[.987,'brezo','#6e5b48',2.213],pilar:[.387,1.713,cal,undefined,undefined,3.1]}
const solar=[
 ...contorno('bau-1535',1535,bau,[[-135.46,-1116.89],[-136.3,-1107],[-136.7,-1102.3]],obra),
 cerca('bau-1535-sur',1535,bau,[-136.7,-1102.3],[-139.6,-1070.7],obra,[[6.4,3.987,1.713,'#34373a','lisa']]),
 cerca('serra-1535',1535,'V2024',[-139.6,-1070.7],[-89.7,-1062.1],{muro:[1.387,.213,'#ece6d8']})
]
// CP 1536. Dark grey sheets on a white base with a yellowish hedge.
const chalet=[cerca('coloma-1536',1536,paseo,[-41.2,-1080.6],[-38.7,-1104.2],{muro:[.413,.213,cal],reja:[.987,'chapaVertical','#4b5054',1.813],seto:[1.687,.613,'#c9cf8e']},[[2.4,1.187,1.487,'#4b5054','lisa']],{fans:[palma(18.6,6,5.4)]})]
// CP 1537. Pale wall, black railing and hedge; steel gate by the drive.
const blanca=[
 cerca('coloma-1537',1537,paseo,[-44,-1055.3],[-42.3,-1071.1],{muro:[.813,.213,'#e9e9e4'],reja:[.813,'barras',negro,1.813],seto:[1.613,.713,'#bccd94']},[],{fans:[palma(6.5,8,10),palma(9.6,7,9.4,.987)]}),
 cerca('coloma-1537-norte',1537,paseo,[-42.3,-1071.1],[-41.2,-1080.6],{muro:[.813,.213,'#e9e9e4'],reja:[.813,'barras',negro,1.813],seto:[1.613,.713,'#bccd94']},[[1.6,1.387,1.887,'#3f464b','lisa']]),
 cerca('serra-1537',1537,paseo,[-59.7,-1057.57],[-44,-1055.3],{muro:[.813,.213,'#e9e9e4'],reja:[.813,'barras',negro,1.813],seto:[1.613,.713,'#bccd94']}),
 cerca('serra-1537-fondo',1537,paseo,[-89.7,-1062.1],[-83.1,-1060.93],{muro:[1.813,.213,'#e9e9e4']})
]
// CP 1529 is a public garden, open at both ends, with rubble piers and an
// open gate on the paseo. CP 1528. Pale stone blocks under a clipped hedge.
const sillares={muro:[.713,.287,'#d9ccb0','sillar'],seto:[1.313,.913,verde,.213]}
const pinar=[
 cerca('coloma-1529',1529,paseo,[-52.9,-985.8],[-51.2,-1001],{muro:[.413,.287,'#ddd0b4','tosca'],reja:[.887,'barras',negro,1.413],pilar:[.487,1.587,'#b5a88f',undefined,undefined,2.3]},[[4.5,2.813,1.287,negro,'abierta']]),
 cerca('coloma-1528',1528,paseo,[-51.2,-1001],[-46.4,-1044.6],sillares,[[26.3,1.387,1.313,negro]],{fans:[palma(8,5,8),palma(19,6,9)],parasols:[[13.5,7,10.4,5.72],[33.5,8,9.6,5.2]]}),
 // La tapia sigue el borde del pavimento rojo de la vista aérea, no la parcela.
 ...contorno('serra-1528',1528,'V2024',[[-46.4,-1044.6],[-48.85,-1048.34],[-104.29,-1056.27],[-138.9,-1060.2]],{muro:[.813,.213,cal],seto:[1.413,.813,verde,.313],jamba:[.387,1.413,cal]},{2:[[11.43,3.813,1.413,cal,'abierta'],[15.63,1.187,1.413,negro]]}),
 cerca('bau-1528',1528,bau,[-141,-1058.8],[-146,-1015.3],{muro:[.313,.287,'#b9ad97','mamposteria'],seto:[1.513,.913,verde,.187]},[],{parasols:[[13,2.6,9.6,5.72],[27,2.8,10.4,6.24]]}),
]
// CP 1478. White piers and brown timber panels with a wavy head under a
// tall hedge; ivy over a stone plinth on Conde Bau.
const ondas={muro:[.387,.287,cal],reja:[.813,'madera','#5a4436',2.013],pilar:[.413,1.313,cal,tapa,'pico',4.27],seto:[2.213,.813,verde,.347]}
const hiedra={muro:[.587,.313,'#bdb3a0','mamposteria'],seto:[1.787,.713,'#9dba88',.187]}
const cala=[
 cerca('coloma-1478',1478,paseo,[-58.1,-939.2],[-52.9,-985.8],ondas,[],{parasols:[[8,7,10.6,6.24],[31,8,11,6.24]],fans:[palma(19,5,7)]}),
 cerca('bau-1478-sur',1478,bau,[-150.5,-975.6],[-153.5,-949.5],{...hiedra,jamba:[.387,1.613,cal,tapa]},[[2.6,3.813,1.513,'#6b5342'],[6.1,1.187,1.513,'#6b5342']])
]
// CP 1479. Black railing on a white base before the lawn of the tower,
// a tennis court and lamp-topped piers on Conde Bau.
const faro=[
 cerca('coloma-1479',1479,paseo,[-61.3,-909.8],[-58.1,-939.2],{muro:[.487,.213,cal],reja:[.887,'barras',negro,1.813],montantes:[2.413,negro,.047],jamba:[.413,1.613,cal,tapa]},[[4.2,1.413,1.313,negro]],{araucarias:[[8.4,6,14,3.3]],fans:[palma(13,4,7),palma(22,7,8)],parasols:[[27,9,9,5.2]]}),
 cerca('bau-1479-pista',1479,bau,[-153.5,-949.5],[-155,-936.4],{muro:[3.313,.213,'#6d9a78']}),
 cerca('bau-1479',1479,bau,[-155,-936.4],[-156.9,-919.6],{muro:[.913,.213,cal],pilar:[.413,1.687,cal,tapa,'farol',5.6],seto:[1.687,.613,verde]},[[1.6,1.087,1.613,negro],[6.1,3.413,1.613,negro]],{parasols:[[9.6,3.2,9,5.72],[13.4,3.4,9.6,5.72]]})
]
// CP 1480. White wall that steps up at the gate, clipped hedge above.
const acero=[
 cerca('coloma-1480',1480,paseo,[-63.9,-886.5],[-61.3,-909.8],{muro:[.587,.213,cal],pilar:[.413,1.587,cal,tapa,undefined,6.4],seto:[1.513,.713,verde]},[[10.2,2.013,1.387,negro]],{parasols:[[17,6.5,8.6,6.24]]}),
 cerca('bau-1480',1480,bau,[-156.9,-919.6],[-159.27,-898.7],{muro:[.887,.213,cal],seto:[1.587,.713,verde],jamba:[.387,1.613,cal]},[[6.6,3.187,1.513,cal,'lamasBlancas'],[9.2,1.013,1.513,cal,'lamasBlancas']],{parasols:[[13,3.4,8.4,5.72],[19,3.6,8.8,5.72]]})
]
// CP 1484. Black railing before the restored villa; bluish slats with a
// tall hedge behind on Conde Bau.
const lamas={muro:[.387,.213,'#ecebe6'],reja:[1.413,'chapaVertical','#66737c',2.013],seto:[2.313,.713,verde,.287]}
const villa84={muro:[.313,.213,cal],reja:[1.513,'barras',negro,1.413],montantes:[2.413,negro,.053],jamba:[.487,1.913,cal,tapa]}
const vila=[
 cerca('coloma-1484',1484,paseo,[-69.7,-835.1],[-66.26,-865.81],villa84,[[8.3,1.613,1.813,negro]],{fans:[palma(5,5,8.4),palma(15.4,4.4,7.6),palma(21,5,9),palma(29.5,6,8)]}),
 // Portada de piedra con dintel blanco y tejadillo, de la panorámica de 2018.
 cerca('coloma-1484-portada',1484,paseo,[-66.26,-865.81],[-65.48,-872.76],villa84,[[3.5,4.087,1.787,negro]],{pierFinish:'tosca',piers:[[.987,.913,2.687,'#ddd0b4'],[6.013,.913,2.687,'#ddd0b4']],
   beams:[[3.5,5.987,2.93,.487,.46,.93,cal],[3.5,6.687,3.217,.087,.46,1.71,cal],[3.5,6.613,3.317,.113,.46,1.59,'#a3917b'],[3.5,6.487,3.427,.107,.46,1.03,'#97866f'],[3.5,6.387,3.527,.093,.46,.45,'#a3917b']]}),
 cerca('coloma-1484-norte',1484,paseo,[-65.48,-872.76],[-64.3,-883.3],villa84),
 cerca('bau-1484',1484,bau,[-159.9,-893.5],[-163.3,-862.4],lamas),
 cerca('bau-1484-sur',1484,bau,[-163.3,-862.4],[-167.08,-825.88],lamas,[[4.8,1.613,1.813,'#66737c','chapaVertical'],[33.4,3.613,1.813,'#66737c','chapaVertical']])
]
// CP 1481. Cane over a white base; piers with blue tiles and a ball.
const cana={muro:[.413,.213,cal],reja:[1.413,'cana','#8d7758',2.013]}
const pareja=[cerca('coloma-1481',1481,'V2024',[-73.9,-796.3],[-71.9,-815.4],{...cana,jamba:[.513,2.013,cal,'#8f8a7c','bola']},[[9.4,3.013,1.787,'#a08a6b','cana']],{panels:[[7.63,.187,1.287,.413,'azulejo','#ffffff',-.013],[11.17,.187,1.287,.413,'azulejo','#ffffff',-.013]],fans:[palma(4.4,4,6.6),palma(13.4,3.6,8.8,.987)]})]
// CP 1482.
const estrecho=[cerca('coloma-1482',1482,'V2024',[-75,-786.3],[-73.9,-796.3],{muro:[.887,.213,cal],seto:[1.813,.613,verde],jamba:[.387,1.713,cal,tapa]},[[6.6,2.613,1.613,cal,'lamasBlancas']],{araucarias:[[3,4.6,13,2.9]]}),
 cerca('bau-1482',1482,bau,[-169.84,-798.95],[-170.31,-793.86],{muro:[.913,.213,cal],jamba:[.387,1.713,cal]},[[2.6,2.813,1.613,'#5a6a5f','lisa']])]
// CP 1483 · Los Príncipes. White base, two brown boards and a hedge that
// follow the bend; black gates on Jorge Comín, a rusty car port by the wall
// of Conde Bau.
const tablas=(l,r)=>[[l,r,.713,.113,'#6b4a38',.053,.047],[l,r,.987,.113,'#6b4a38',.053,.047]]
const curva=[[-106.9,-753.7],[-103.4,-754.2],[-100,-755.2],[-96.6,-756.6],[-92.5,-758.7],[-88.2,-761.5],[-84.5,-764.7],[-81.8,-767.9],[-79.3,-771.9],[-77.6,-775.7],[-76.3,-779.5],[-75.4,-783.9]]
const principes=[
 ...contorno('principes-curva',1483,'V2024',curva.slice(1),{muro:[.613,.213,cal],seto:[1.287,.587,verde,.313]},{},Object.fromEntries(curva.slice(2).map((b,j)=>[j,{bands:tablas(.05,Math.hypot(b[0]-curva[j+1][0],b[1]-curva[j+1][1])-.05),...(j%4===1?{fans:[palma(2,3.4,8.6)]}:{})}]))),
 cerca('comin-principes',1483,'F1483',[-136.6,-755.2],[-109.1,-753.7],{muro:[.487,.213,'#d7cdb6'],reja:[.913,'barras',negro,1.813],pilar:[.387,1.513,'#d7cdb6','#c3b99f',undefined,5.4],seto:[1.313,.587,verde,.313]}),
 cerca('comin-principes-oeste',1483,'F1483',[-164.6,-756.7],[-136.6,-755.2],{muro:[.487,.213,'#d7cdb6'],reja:[.913,'barras',negro,1.813],pilar:[.387,1.513,'#d7cdb6','#c3b99f',undefined,5.4]},[[5.4,3.613,1.413,negro],[9.2,1.187,1.413,negro]],{numbers:[[14.3,1.013,'LOS PRINCIPES',.187,'#e9e4d6','#2f3234']]}),
 cerca('bau-principes',1483,bau,[-170.61,-791.27],[-173.67,-761.45],{muro:[.913,.213,cal]},[[25,3.413,1.413,negro]],{bands:[...tablas(.1,22.9).map(t=>[t[0],t[1],t[2]+.34,...t.slice(3)])],beams:[[11.5,21.5,2.213,.087,2.7,4.6,'#a86f52'],[2,.087,1.1,2.2,1.2,.087,'#5a4a40'],[11.5,.087,1.1,2.2,1.2,.087,'#5a4a40'],[21,.087,1.1,2.2,1.2,.087,'#5a4a40']]})
]
// CP 1477. Cream wall topped with pierced blocks, green gate.
const cremaVerde=[cerca('bau-1477',1477,bau,[-167.08,-825.88],[-169.74,-799.75],{muro:[.813,.213,'#e6d5a8'],reja:[.413,'calado','#efe4c6',1.213],pilar:[.387,1.413,'#e6d5a8','#d5c08c',undefined,4.6]},[[14.4,3.613,1.413,'#47765a'],[18.2,1.187,1.413,'#47765a']])]
// CP 1402. Tall clipped hedge behind a white kerb wall.
const andamio={muro:[.313,.213,cal],seto:[1.987,.813,'#a0bd88',.187]}
const comin=[
 cerca('comin-1402',1402,'F1402',[-111.39,-740.03],[-177.12,-743.63],andamio,[[21,3.813,1.613,'#5b4a40'],[25,1.187,1.613,'#5b4a40']]),
 cerca('corte-1402',1402,'F1402',[-106.1,-695.2],[-101.4,-732.6],andamio)
]
// CP 1509 and 1510. White walls with a dark hedge above.
const encalada={muro:[.787,.213,cal],seto:[2.013,.713,'#a0bd88',.213],jamba:[.387,1.713,cal]}
const blancas=[
 cerca('valencia-1509',1509,'F1509',[-144.22,-1181.41],[-165.87,-1183.95],encalada,[[14,1.187,1.613,cal,'lamasBlancas'],[18.4,2.813,1.613,cal,'lamasBlancas']],{
  // Hoja blanca del paso, abierta contra la tapia de la esquina (noviembre de 2024).
  beams:[[1.75,2.9,.75,1.1,-.42,.05,cal],...[0,1,2,3,4,5].map(j=>[1.75,2.86,.3+j*.17,.05,-.46,.03,'#d9d6cc'])]}),
 cerca('bau-1509',1509,'V2024',[-144.06,-1173.39],[-144.22,-1181.41],encalada),
 cerca('bau-1510',1510,'V2024',[-143.78,-1158],[-144.06,-1173.39],encalada,[[4.6,2.813,1.613,'#7a5a44','lisa'],[7.6,1.087,1.613,'#7a5a44','lisa']],{yard:2276})
]
// Party lines, read from the aerial view: low hedges between gardens. They
// stop before every house and away from the street fences.
const medianiles=[
 seto('linde-1655-1530',1655,'O',[-41,-1177.6],[-131,-1186.6],1.913),
 seto('linde-1530-1531',1530,'O',[-37,-1146.4],[-89,-1151.8],1.613),
 seto('linde-1531-1532',1531,'O',[-39,-1132.2],[-49,-1133.2],1.513),seto('linde-1531-1532-fondo',1531,'O',[-72,-1136.7],[-86,-1138.2],1.613),
 seto('linde-1532-1533',1532,'O',[-39,-1120.5],[-50,-1121.8],1.413),
 seto('linde-1530-senda',1530,'O',[-40,-1172.8],[-131,-1181.2],1.713),
 tapia('linde-1533-1534',1533,'O',[-41,-1112.3],[-50.8,-1113.5],.787,cal),tapia('linde-1533-1534-fondo',1533,'O',[-100,-1120.4],[-132,-1124.6],1.387,cal),
 seto('linde-1534-1536',1534,'O',[-42,-1104.8],[-51.5,-1105.6],1.613),seto('linde-1534-1535',1534,'O',[-84,-1110.6],[-132,-1116.4],1.613),
 seto('linde-1536-1537',1536,'O',[-44,-1080.9],[-84,-1086.4],2.013,.787,'#c9cf8e'),
 seto('linde-1528-1529',1528,'O',[-54,-1001.4],[-143,-1014.8],1.613),seto('linde-1529-1478',1529,'O',[-56,-989.1],[-144,-1002],1.813),
 seto('linde-1478-1479',1478,'O',[-61,-939.4],[-150,-949.1],2.013),seto('linde-1479-1480',1479,'O',[-64,-910.1],[-116,-915.3],1.513),
 seto('linde-1480-camino',1480,'O',[-67,-887.6],[-150,-897.1],1.713),seto('linde-1484-camino',1484,'O',[-67.5,-883.6],[-156,-893],1.813),
 seto('linde-1481-1482',1481,'O',[-77,-796.6],[-104,-799.6],1.713)
]
export const tapiasFrente=[...torres,...capilla,...isabel,...verdin,...gemelas,...solar,...chalet,...blanca,...pinar,...cala,...faro,...acero,...vila,...pareja,...estrecho,...principes,...cremaVerde,...comin,...blancas,...medianiles]

// The promenade used to infer one garden wall along all these plots. The
// sea wall, its openings, the lawns and the furniture do not change.
export function paseoVillas(map){
 if(map.buildings?.[2342]?.p[0]?.join()!=='-56.6,-1106.4'||map.buildings[2146]?.levels!==2)return ()=>false
 return z=>z>=-1246&&z<=-833
}
