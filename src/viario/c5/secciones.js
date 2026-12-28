import {abreBocas} from '../lote.js'
import {perfiles as c4} from '../c4/secciones.js'

// Desde la entrada de Bonterra hasta el paseo de las Villas.
// PNOA 2024-07, Catastro y observaciones de calle V1–V21, ver ficha C5.
export const limites=[[-900,180,-1080,-900]]
export const enC5=(x,z)=>x>=-900&&x<180&&z>=-1080&&z< -900
export const compartidas=[24030582,343272066]
// La curva de Mas de Sirera entra como máximo 80 cm en C4. Un único
// eje continuo en los dos lados de Z = −900, con sus nodos originales.
// La misma sección continúa en C6, sin crear un destino de giro
// intermedio en las conexiones a Vive y Finca Los Pinos.
export const continuas=new Set([600436503,24030683])
export const enteras=new Set([329262086])
export const anillo=[6.62,0,0,'b1']
export const bisbe=[3.04,4.76,2.88,'b1-ras']
export const vell=[3.42,0,5.65,'b1']
export const perfiles=new Map([
 ...compartidas.map(id=>[id,c4.get(id)]),
 [866472329,[6.6,7.9,7.5,'b1-eje']],
 [625615133,[6.6,6.5,6.24,'b1-eje']],
 // La plaza ajardinada no es circular. Los ramales de entrada y salida
 // son de una vía, con separadores pintados a ras del asfalto.
 ...[980,981,985,989,991].map(j=>[751103000+j,anillo]),
 [751103986,[3.94,0,4.87,'b1']],[751103987,[4.02,0,5.5,'b1']],
 [751103988,[4.07,0,5.72,'b1']],[751103990,[3.9,0,5.7,'b1']],
 [329262084,[3.29,3.02,3.37,'b1-ras']],
 [329262086,[4.35,0,0,'b1-ras']],
 [24030683,vell],[600436503,bisbe],[694118969,[4.3,3.76,3.76,'b1-ras']]
])
// Calles sin salida, aparcamiento bajo cubierta y caminos interiores
// del recinto. Se reservan para llegadas, sin tráfico de paso.
export const acceso=new Set([329262086,983051741,694118969,525637944,525637946,525637947,1201700783,1201700784])
export const guiadas=new Set(perfiles.keys())
export const pasos=[
 [24030582,-911.6],[24030582,-1013],[24030582,-1062.3],
 [866472329,-970.5],[866472329,-1014.7],
 [625615133,-973.8],[625615133,-1016.6],
 [24030683,-964],[600436503,-153.7]
]
export const aparcamiento=[
 // Gran Avinguda. Se deja el acceso del comercio y la parada antes de
 // la isleta. El amarillo delimita una reserva, sin colocar turismos.
 [343272066,1,-904,-921,2.2],
 [866472329,-1,-944.3,-963.9,2.17],[866472329,1,-943,-964.4,2.18],
 [866472329,-1,-976,-982.4,2.17],[866472329,1,-976.2,-987.6,2.18],
 [866472329,1,-990.4,-1009.4,2.16,'bus'],
 // Conde Bau, aparcamiento en línea sin marcas de plaza.
 [24030582,-1,-919,-977,1.93,'unpainted'],[24030582,1,-919,-978,1.93,'unpainted'],
 [24030582,-1,-981,-1000,1.93,'unpainted'],[24030582,1,-981,-1000,1.93,'unpainted'],
 [24030582,-1,-1024,-1037,1.93,'unpainted'],[24030582,1,-1022,-1055,1.93,'unpainted'],
 // Se conserva libre la maniobra de llegada a Finca Los Pinos.
 // Mas Vell. La grava del lado de las pistas se ensancha en el norte.
 [24030683,-1,-1076,-1057.2,4.98,'angle'],[24030683,-1,-1057.2,-1050,4.98,'existing'],
 [24030683,-1,-1050,-1030,4.98,'angle'],[24030683,-1,-1013,-988,4.98,'angle'],
 [24030683,-1,-983,-970.2,4.98,'angle'],[24030683,-1,-958,-944,4.98,'angle'],
 [24030683,-1,-941,-918,2.08,'unpainted'],
 [24030683,1,-1074,-1057.2,2.04,'unpainted'],[24030683,1,-1057.2,-1050,2.04,'existing'],
 [24030683,1,-1050,-1024,2.04,'unpainted'],[24030683,1,-1016,-970,2.04,'unpainted'],
 [24030683,1,-946,-924,2.04,'unpainted'],
 // Mas de Sirera. El camino de tierra del extremo no admite coches.
 [329262086,-1,-222,-245,1.96,'unpainted'],
 [329262086,-1,-254,-272,4.98,'angle'],[329262086,-1,-283,-328,4.98,'angle'],
 [329262086,1,-255,-292,4.98,'angle'],[329262086,1,-305,-338,2,'unpainted'],
 // Bisbe Serra. El último grupo en espiga termina junto a la pista.
 [600436503,1,-222.5,-217.4,4.98,'existing'],[600436503,1,-217.4,-209,4.98,'angle'],[600436503,-1,-219,-198,1.98],
 // Entre los dos grupos el bordillo sigue atrás: no hay oreja en la acera.
 [600436503,-1,-198,-194,1.98,'existing'],[600436503,-1,-194,-162,1.98]
]
export const aceras=[
 [24030582,-1,(r,s)=>r.at(s)[1]< -1037&&r.at(s)[1]> -1064||Math.abs(r.at(s)[1]+1004)<4?4.22:r.left],
 [625615133,-1,(r,s)=>s<32?5.32:6.5],
 [600436503,1,(r,s)=>r.at(s)[0]< -208?7.57:2.88]
]
export const bocas=abreBocas(perfiles,enC5)
