import {abreBocas} from '../lote.js'
import * as t from './trazas.js'
import {calleHospital} from './hospital.js'

// N-340 fuera de los lotes D y E: el tronco al norte de Z 271 y al sur de Z 1682,
// sus ramales, el enlace de Heliòpolis, la carretera de Castelló y las rotondas
// de Heliòpolis y de la Paella. Lecturas sobre la ortofoto del PNOA (vuelo
// 2024-07, ±0,5 m). Ver docs/fidelidad/viario/n340.md.
const rural=w=>[w,0,0,'b1']

export const troncoNorte=[23931889,871703504,32148522,1433878291,470381808,264589738,264589739,24033381,263078640,263078636,470381813,
 214434051,214434037,214434066,214434101,263078638,263078641,241676151,907038003,297971732,1020931532,1535906772,23926799,1020931533,170564759,170564762]
// Junto a D1 la calzada se estrecha hasta la suya.
export const empalmeD1=[1564376261,1564376260]
export const troncoSur=[1201351788,1201351793,1201351790,844839757,844839755,844839758]
export const enlaceTronco=[214434061,1536899601,1536899600,470381819,t.norteTronco,t.puente,t.surTronco,618302481,1536899597,1434709194,1536899596]
export const troncoFinal=[214434116,262195541,262195542,1536899591,214434036,470381824,214434069,844839760,844839762,469675240,844839763,214434086,350810005]
export const tronco=[...troncoNorte,...empalmeD1,...troncoSur,...enlaceTronco,...troncoFinal]

export const parreta=[t.parretaE0,t.parretaE,t.parretaE2,t.bajoPuente,t.parretaO1,t.parretaO2,t.parretaO]
export const ramalesH=Object.keys(t.ejes).map(Number)
export const servicio=470381817
// Ramales menores: norte, gasolineras y los dos del sur.
export const norteSalida=1536899610,norteSalida2=470381815,norteBaja=23977519,norteGira=23977518,norteEntra=23977516,norteEntra2=23977515,
 gasolinera=23912575,gasolineraSale=1535906773,medio=1536899592,medio2=133524494,sur1=133524495,sur2=469675238
export const ramalesMenores=[norteSalida,norteSalida2,norteBaja,norteGira,norteEntra,norteEntra2,gasolinera,gasolineraSale,medio,medio2,sur1,sur2]

// Rotonda de Heliòpolis: anillo, brazos y las dos calzadas a la Paella.
export const anilloH=[991415870,991415871,991415869,911735411]
export const llegaParreta=911735406,saleParreta=911735412,atajo=911735414,saleSur=32790105,llegaSur=1017329976,
 llegaFerrocarril=1147380531,saleFerrocarril=1147380532,llegaMohino=911735407,saleMohino=911735413,
 haciaPaella=999678160,desdePaella=991415873,finPaella=991415874
export const brazosH=[llegaParreta,saleParreta,atajo,saleSur,llegaSur,llegaFerrocarril,saleFerrocarril,llegaMohino,saleMohino]
// Rotonda de la Paella.
export const anilloP=[23944918,664892707,664892741,664892708]
export const llegaCostera=144430387,saleCostera=144430391,saleCastello=24921420,llegaCastello=223151939
export const brazosP=[llegaCostera,saleCostera,saleCastello,llegaCastello]
export const biciRotonda=911735410,biciCastello=1217387229,biciPaella=24851154
// Caminos de tierra que cruzaban un ramal con su franja.
export const caminos=[1536899595,262195562]

export const perfiles=new Map([
 ...troncoNorte.map(id=>[id,rural(10.6)]),...empalmeD1.map(id=>[id,rural(10.3)]),
 ...[...troncoSur,...enlaceTronco,...troncoFinal].map(id=>[id,rural(12)]),
 ...parreta.map(id=>[id,rural(8.2)]),...calleHospital.map(id=>[id,rural(6.4)]),
 ...ramalesH.map(id=>[id,rural(5.4)]),...ramalesMenores.map(id=>[id,rural(5)]),[servicio,rural(4)],
 ...anilloH.map(id=>[id,rural(8.6)]),...anilloP.map(id=>[id,rural(8.6)]),
 ...brazosH.map(id=>[id,rural(4.6)]),[saleSur,rural(5.4)],[llegaSur,rural(7.6)],
 [haciaPaella,rural(8.4)],[desdePaella,rural(8.4)],[finPaella,rural(8.4)],
 [llegaCostera,rural(5.6)],[saleCostera,rural(5.6)],[saleCastello,rural(8)],[llegaCastello,rural(7.6)]
])
export const enteras=new Set([...perfiles.keys(),biciRotonda,biciCastello,...caminos])
export const guiadas=new Set(perfiles.keys())
// El puente sobre la Comba (src/comba.js) distingue sus dos alturas por la vía
// de siempre: se dibuja aquí, pero el tráfico no cambia de vía.
export const propias=new Set([170564759])
export const acceso=new Set([servicio])
export const sustituidas=new Set([biciRotonda,biciCastello,biciPaella,...caminos])
export const ejesMedidos=new Map(Object.entries(t.ejes).map(([id,p])=>[+id,p]))

// Ámbito: la franja de la carretera, sin entrar en ningún otro lote. Dentro no
// se siembran las farolas y los pinos generales.
const franja=[
 [-900,-480,-2720,-2380],[-920,-820,-2390,-1890],[-1030,-890,-1905,-1630],[-1090,-1004,-1645,-1480],[-1125,-1058,-1505,-1000],
 [-1132,-1040,-1000,-600],[-1118,-1066,-600,-290],[-1135,-1085,-300,-205],[-1215,-1105,-206,75],[-1228,-1178,70,271],
 [-1225,-1165,1685,1960],[-1282,-1196,1960,2340],[-1318,-1245,2330,2610],[-1346,-1280,2600,2895],
 [-1425,-1190,2895,3310],[-1192,-1104,2950,3110],[-1290,-1120,3110,3500],[-1392,-1350,3310,3500],[-1425,-1375,3500,3700],
 [-1345,-1232,3500,3735],[-1510,-1405,3700,3930],[-1612,-1475,3930,4225],[-1765,-1572,4225,4600],[-1905,-1740,4600,4915]
]
export const limites=[[-1425,-1190,2900,3240],[-1345,-1232,3560,3630]]
export const enN340=(x,z)=>franja.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)

export const glorietas=[
 {c:[-1136.7,2993.9],isla:23.1,gorjal:23.1,fuera:31.7,bordillo:'bicolor',relleno:'#b9b1a2',loma:.35,lineas:[],
   parterres:[{hacia:-.075,corte:10.1,color:'#4f7a3f'},{hacia:3.05,corte:12.2,color:'#4f7a3f'}],
   plantas:[['olivo',-1144,2978.6,4.6],['olivo',-1135.9,2978.9,3.8],['adelfa',-1151.8,2982.2,1.5],['adelfa',-1126,2981.6,1.6],
     ['olivo',-1140.6,3007.6,4.4],['olivo',-1134.7,3009.3,3.8],['adelfa',-1144,3012,1.4],['adelfa',-1128.5,3008.6,1.4]]},
 {c:[-1287.6,3593.4],isla:27.7,gorjal:27.7,fuera:36.3,bordillo:'bicolor',orla:2.1,orlaColor:'#b06a56',relleno:'#a5a5a1',loma:.3,
   plantas:[['olivo',-1293.4,3579.2,4.4],['olivo',-1284.4,3580.6,4],['olivo',-1278,3586.4,4.6],['olivo',-1290.4,3608,4.2],['olivo',-1279,3603,3.8],['olivo',-1302.6,3592.6,4],['adelfa',-1300,3587,1.6],
     ['adelfa',-1301.4,3598.8,1.8],['adelfa',-1298.4,3598,1.5],['mata',-1296,3606,1],['mata',-1281,3604,1],['mata',-1274,3597,.9]]}
]
const abre=abreBocas(perfiles,()=>true)
export function bocas(runs,map,borde,trasdos){abre(runs,map,borde,trasdos)}
