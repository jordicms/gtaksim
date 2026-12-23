import {screen} from '../parcelasB3/perimetros.js'
import {leaf,post} from '../parcelasB4/huecos.js'

// -7,-2. Chords run left to right as seen from the street. The open plot
// beside Ausiàs March, the pine slope and the park have no fence in the
// dated views, so none is drawn there.
const cal='#f2efe8',grana='#8f2f33',rosa='#d5a9a2',piedra='#cbb591',bloque='#c2bcae',seto='#5b7a4a'

// CP 5652 · la Comba and Montevideo. Stone footing, white railing and the
// little tiled porch over the gate, close to the east end.
const verja={wall:[.987,.247,piedra,'mamposteria'],top:[.913,'barras',cal,1.813],noRim:true}
const montevideo=[
 {id:'comba-22',plot:5652,source:'72j',a:[-1269.1,-244],b:[-1251.5,-241.7],...verja,
   entries:[leaf(15.213,1.113,2.013,cal,'barras',{recess:.313,head:true,canopy:['#c98a5e',2.813,2.413,1.013]})],
   piers:[post(14.287,.487,2.387,rosa),post(16.139,.487,2.387,rosa)],trees:[[4.813,2.813,7.813,'copa',2.013],[10.013,3.213,8.613,'copa',2.187]]},
 {id:'montevideo-2',plot:5652,source:'72j',a:[-1263,-262.7],b:[-1269.1,-244],...verja,...screen([[.413,19.2]],1.813,.787,.313,.813,seto)}
]
// CP 5651 · empty plot. A wall of rubble patched with blockwork holds it up.
const solar={id:'comba-solar',plot:5651,source:'72i',a:[-1251.5,-241.7],b:[-1232.7,-239.2],wall:[1.613,.287,bloque,'viejo'],panels:[[6.813,8.013,.787,.113,'mamposteria','#c4ab84',-.013]]}
// CP 5641 · Uruguay 11. White fence and hedge at the corner.
const blanca={wall:[.713,.213,cal],top:[.813,'barras',cal,1.813],noRim:true}
const uruguay11=[
 {id:'uruguay-11',plot:5641,source:'72k',a:[-1239.3,-277.2],b:[-1256.9,-278.3],...blanca,
   entries:[leaf(2.813,2.813,1.713,cal,'barras',{recess:.187})],piers:[post(1.187,.387,1.813,cal),post(4.439,.387,1.813,cal)],...screen([[5.013,17.213]],1.613,.613,.287,.713,seto)},
 // Montevideo has no pavement and the wall of number 3 stands at the lane.
 // Its arrival uses the wider verge along this hedge.
 {id:'montevideo-seto',plot:5641,source:'72k',frontage:[20126,0],a:[-1257.6,-278.2],b:[-1263,-262.7],...blanca,...screen([[.413,16.013]],1.713,.713,.287,.713,seto)}
]
// CP 5654 · Uruguay 13. Dark red ceramic lattice between white piers.
const celosia={wall:[.913,.287,cal],top:[.613,'perforada',grana,1.213]}
const pilas=(L,n)=>Array.from({length:n+1},(_,k)=>post(.213+(L-.426)*k/n,.387,1.687,cal))
const uruguay13=[
 {id:'uruguay-13',plot:5654,source:'72l',a:[-1255.4,-283.7],b:[-1236.7,-282.4],...celosia,piers:pilas(18.745,6),
   fans:[[5.013,2.413,7.213,1.013],[9.813,3.013,8.413,1.087],[14.213,2.213,6.213,.913]]},
 {id:'uruguay-13-verja',plot:5654,source:'72l',a:[-1252.9,-295],b:[-1256.2,-285.2],...celosia,
   entries:[leaf(5.213,3.413,1.813,grana,'barras',{recess:.187})],piers:[post(.213,.387,1.687,cal),post(3.213,.487,2.013,cal),post(7.213,.487,2.013,cal),post(10.087,.387,1.687,cal)]}
]
// CP 5655, across Montevideo, with its wide dark red gate.
const oeste=[
 {id:'montevideo-3',plot:5655,source:'72m',a:[-1262.4,-282.7],b:[-1257.9,-296.4],wall:[1.013,.287,cal],top:[.813,'barras',grana,1.813],noRim:true,
   entries:[leaf(3.413,4.213,1.713,grana,'barras',{recess:.187})],piers:[post(1.063,.487,1.887,cal),post(5.813,.587,2.013,cal)]},
 {id:'montevideo-3-parque',plot:5655,source:'72m',a:[-1273.9,-285.446],b:[-1262.4,-282.7],wall:[1.013,.287,cal],top:[.813,'barras',grana,1.813],noRim:true}
]
// CP 5436 · 25 d'Abril. Beige footing and green mesh, one grey leaf a house.
const malla={wall:[.613,.213,'#d9cdb6'],top:[1.187,'simple','#5d6b60',2.013],mesh:['cana','#5c7359',.021,1.113,1.813],noRim:true,stiles:[2.438,'#5d6b60',.047]}
// Twelve inferred gardens stood behind this edge. One row replaces each of
// them, so their panel and their collider go together. The 2024 orthophoto
// shows one unbroken pavement: these are doors for people, with no dropped kerb.
const inicio=[-1276,-125.8],largo=97.871,punto=u=>[-1276+20.5*u/largo,-125.8-95.7*u/largo]
const cortes=[0,14.245,19.112,23.99,28.863,33.698,38.591,43.465,48.338,53.158,58.031,65.388,72.672,77.492,97.871]
const jardines=[undefined,19300,19304,19308,19312,19316,19319,19322,19326,19330,19334,19342,19346,undefined]
const puertas=Array.from({length:18},(_,k)=>10.573+4.877*k)
// Houses whose street plate is approached at the fence.
const placas={0:[19299,0],13:[19357,3]}
const este=jardines.map((yard,k)=>{
 const l=cortes[k],r=cortes[k+1],own=puertas.filter(u=>u>l&&u<r).map(u=>u-l)
 return {id:'abril-este-'+(k+1),plot:5436,source:'72q',a:k?punto(l):inicio,b:k<jardines.length-1?punto(r):[-1255.5,-221.5],...malla,...yard&&{yard},...placas[k]&&{frontage:placas[k]},
   entries:own.map(u=>leaf(u,1.013,1.713,'#767f84','chapaVertical',{recess:.113})),piers:own.flatMap(u=>[post(u-.687,.287,1.813,'#e6dcc8'),post(u+.687,.287,1.813,'#e6dcc8')])}
})
const abril=[
 ...este,
 {id:'abril-chaflan',plot:5436,source:'72q',a:[-1255.5,-221.5],b:[-1261,-229],...malla},
 // The 2024 orthophoto shows a flat roof flush with the pavement here, cut off
 // from the garden: read as the car entrance. Its door is estimated.
 {id:'abril-comba',plot:5436,source:'72q',a:[-1261,-229],b:[-1296.1,-232.7],...malla,yard:19350,
   entries:[leaf(17.013,4.213,1.813,'#767f84','chapaVertical',{recess:.113})],piers:[post(14.613,.287,1.913,'#e6dcc8'),post(19.413,.287,1.913,'#e6dcc8')]},
 {id:'abril-noroeste',plot:5436,source:'72q',a:[-1296.1,-232.7],b:[-1304.6,-226.6],...malla},
 {id:'abril-oeste',plot:5436,source:'72q',frontage:[19345,1],a:[-1304.6,-226.6],b:[-1325.4,-137],...malla},
 {id:'abril-suroeste',plot:5436,source:'72q',a:[-1325.4,-137],b:[-1320.1,-128.7],...malla},
 // The pool house of the plot stands on this edge and closes the gap.
 {id:'abril-sur',plot:5436,source:'72q',a:[-1320.1,-128.7],b:[-1304.5,-125.143],...malla},
 {id:'abril-piscina',plot:5436,source:'72q',a:[-1299.6,-124.013],b:[-1284.2,-120.5],...malla},
 {id:'abril-sureste',plot:5436,source:'72q',a:[-1284.2,-120.5],b:[-1276,-125.8],...malla}
]
export const tapiasComba=[...montevideo,solar,...uruguay11,...uruguay13,...oeste,...abril]
// Inferred garden edges these walls replace, segment by segment. Those around
// the training centre (CP 5846) go too: its ground is open to the street.
export const cortesComba=[
 ['b',12938,0,'-1081.7,-230.4/-1086,-229.9',0,1,'72n'],
 ['b',12939,0,'-1086,-229.9/-1090.3,-229.4',0,1,'72n'],
 ['b',12940,0,'-1091.6,-231.4/-1090.3,-236',0,1,'72n'],
 ['b',12941,0,'-1090.3,-236/-1089,-240.6',0,1,'72n'],
 ['b',12942,0,'-1083.6,-259.8/-1082.4,-264.4',0,1,'72n'],
 ['b',12842,0,'-1291.7,-232.2/-1287.3,-231.8',0,1,'72q'],
 ['b',12843,0,'-1287.3,-231.8/-1282.9,-231.3',0,1,'72q'],
 ['b',12844,0,'-1282.9,-231.3/-1278.5,-230.8',0,1,'72q'],
 ['b',12845,0,'-1278.5,-230.8/-1274.2,-230.4',0,1,'72q'],
 ['b',12846,0,'-1274.2,-230.4/-1269.8,-229.9',0,1,'72q'],
 ['b',12847,0,'-1269.8,-229.9/-1265.4,-229.5',0,1,'72q'],
 ['b',12848,0,'-1265.4,-229.5/-1261,-229',0,1,'72q'],
 ['b',12849,0,'-1255.5,-221.5/-1256.5,-216.7',0,1,'72q'],
 ['b',12850,0,'-1256.5,-216.7/-1257.5,-211.9',0,1,'72q'],
 ['b',12851,0,'-1257.5,-211.9/-1258.6,-207.1',0,1,'72q'],
 ['b',12852,0,'-1258.6,-207.1/-1259.6,-202.4',0,1,'72q'],
 ['b',12853,0,'-1259.6,-202.4/-1260.6,-197.6',0,1,'72q'],
 ['b',12854,0,'-1260.6,-197.6/-1261.6,-192.8',0,1,'72q'],
 ['b',12855,0,'-1261.6,-192.8/-1262.7,-188',0,1,'72q'],
 ['b',12856,0,'-1262.7,-188/-1263.7,-183.2',0,1,'72q'],
 ['b',12857,0,'-1263.7,-183.2/-1264.7,-178.4',0,1,'72q'],
 ['b',12858,0,'-1264.7,-178.4/-1265.7,-173.6',0,1,'72q'],
 ['b',12859,0,'-1265.7,-173.6/-1266.8,-168.9',0,1,'72q'],
 ['b',12860,0,'-1266.8,-168.9/-1267.8,-164.1',0,1,'72q'],
 ['b',12861,0,'-1267.8,-164.1/-1268.8,-159.3',0,1,'72q'],
 ['b',12862,0,'-1268.8,-159.3/-1269.8,-154.5',0,1,'72q'],
 ['b',12863,0,'-1269.8,-154.5/-1270.9,-149.7',0,1,'72q'],
 ['b',12864,0,'-1270.9,-149.7/-1271.9,-144.9',0,1,'72q'],
 ['b',12865,0,'-1284.2,-120.5/-1288.7,-121.5',0,1,'72q'],
 ['b',12866,0,'-1288.7,-121.5/-1293.2,-122.5',0,1,'72q'],
 ['b',12867,0,'-1293.2,-122.5/-1297.7,-123.6',0,1,'72q'],
 ['b',12868,0,'-1306.6,-125.6/-1311.1,-126.6',0,1,'72q'],
 ['b',12869,0,'-1311.1,-126.6/-1315.6,-127.7',0,1,'72q'],
 ['b',12870,0,'-1315.6,-127.7/-1320.1,-128.7',0,1,'72q'],
 ['b',12871,0,'-1325.4,-137/-1324.3,-141.7',0,1,'72q'],
 ['b',12872,0,'-1324.3,-141.7/-1323.2,-146.4',0,1,'72q'],
 ['b',12873,0,'-1323.2,-146.4/-1322.1,-151.1',0,1,'72q'],
 ['b',12874,0,'-1322.1,-151.1/-1321,-155.9',0,1,'72q'],
 ['b',12875,0,'-1321,-155.9/-1319.9,-160.6',0,1,'72q'],
 ['b',12876,0,'-1319.9,-160.6/-1318.8,-165.3',0,1,'72q'],
 ['b',12877,0,'-1318.8,-165.3/-1317.7,-170',0,1,'72q'],
 ['b',12878,0,'-1317.7,-170/-1316.6,-174.7',0,1,'72q'],
 ['b',12879,0,'-1316.6,-174.7/-1315.5,-179.4',0,1,'72q'],
 ['b',12880,0,'-1315.5,-179.4/-1314.5,-184.2',0,1,'72q'],
 ['b',12881,0,'-1314.5,-184.2/-1313.4,-188.9',0,1,'72q'],
 ['b',12882,0,'-1313.4,-188.9/-1312.3,-193.6',0,1,'72q'],
 ['b',12883,0,'-1312.3,-193.6/-1311.2,-198.3',0,1,'72q'],
 ['b',12884,0,'-1311.2,-198.3/-1310.1,-203',0,1,'72q'],
 ['b',12885,0,'-1310.1,-203/-1309,-207.7',0,1,'72q'],
 ['b',12886,0,'-1309,-207.7/-1307.9,-212.5',0,1,'72q'],
 ['b',12887,0,'-1307.9,-212.5/-1306.8,-217.2',0,1,'72q'],
 ['b',12888,0,'-1306.8,-217.2/-1305.7,-221.9',0,1,'72q'],
 ['b',12889,0,'-1305.7,-221.9/-1304.6,-226.6',0,1,'72q'],
 ['b',12913,0,'-1255.9,-242.3/-1260.3,-242.8',0,1,'72j'],
 ['b',12914,0,'-1260.3,-242.8/-1264.7,-243.4',0,1,'72j'],
 ['b',12915,0,'-1264.7,-243.4/-1269.1,-244',0,1,'72j'],
 ['b',12918,0,'-1262.4,-282.7/-1266.9,-283.8',0,1,'72m'],
 ['b',12919,0,'-1266.9,-283.8/-1271.3,-284.8',0,1,'72m'],
 ['b',12923,0,'-1271.3,-284.8/-1266.9,-283.8',0,1,'72m'],
 ['b',12924,0,'-1266.9,-283.8/-1262.4,-282.7',0,1,'72m']
]
