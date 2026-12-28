import {abreBocas} from '../lote.js'
import {profileA} from '../sections.js'
import {perfiles as perfilesC1} from '../c1/secciones.js'
import {MOSCATELL} from '../c3/secciones.js'

// Lote C2 · franja de Carles Sarthou. Seis casillas de 180 m: X = −5 a 0
// con Z = −4, justo al norte de C1. Datos propios del lote. La maquinaria
// es la común (../lote.js).
//
// Metros desde el eje almacenado de cada vía. Izquierda y derecha siguen
// su sentido almacenado. Estimaciones sobre PNOA (IGN, vuelo 2024-07,
// consultado el 18-12-2026) leídas en tiras enderezadas, ±0,5 m. No son
// medidas de campo. Ver docs/fidelidad/viario-c2.
export const limites=[[-900,180,-720,-540]]
export const sustituidas=new Set()
export function enC2(x,z){
 const i=Math.floor(x/180),j=Math.floor(z/180)
 return j===-4&&i>=-5&&i<=0
}

// La Corte llega de A por B5 y C1 y conserva sus medidas.
export const deA=[169409381]
// Font Pollosa y Agulles llegan de C1 y conservan su sección.
export const deC1=[24000884,24000882]

// Gran Avinguda: dos carriles con eje pintado y cordón a ambos lados, la
// misma sección que al sur de Violant en C1.
const GRAN=[6.6,7.9,7.5,'b1-eje']
// Bulevares del ensanche norte: un carril, fila en línea pintada a cada
// lado y aceras arboladas de unos 4 m.
const BULEVAR=[3.8,8.5,8.5,'b1']

// [calzada, trasdós izquierdo, trasdós derecho, tipo]. Cero: sin acera.
export const perfiles=new Map([
 [169409381,[...profileA(169409381).slice(0,3),'b1']],
 ...deC1.map(id=>[id,perfilesC1.get(id)]),
 // Carles Sarthou al oeste de la glorieta: dos calzadas de un carril con
 // fila en línea al lado exterior y un seto de 1,8 m entre ambas. La
 // izquierda de cada una es la mediana; la derecha, una acera de 6 m.
 [37524041,[4.6,3.2,10.5,'b1']],
 [23958842,[4.6,3.2,10.5,'b1']],
 // Cortes de la mediana frente a Parreta y Bartola
 [37524042,[6.6,0,0,'b1']],
 [23958844,[6.6,0,0,'b1']],
 // Carles Sarthou al este: dos calzadas de un carril, sin fila legible,
 // y una mediana ajardinada de unos 6 m.
 [24002475,[4.2,5.1,9.5,'b1']],
 [24002474,[4.2,5.1,9.5,'b1']],
 // Gran Avinguda a ambos lados de la glorieta
 [597036558,GRAN],
 [545878493,GRAN],
 [597036557,GRAN],
 [467794307,[9.9,7.9,7.5,'b1']],
 // Bulevares
 [24000995,[4,8.5,8.5,'b1']],
 [24000883,[4,7.5,6.5,'b1']],
 [37524043,BULEVAR],
 [23958845,BULEVAR],
 [24019904,BULEVAR],
 // Almadrava: asfalto de 5,7 m pegado a la tapia norte, con una fila en
 // línea dentro, al sur. El carril real queda descentrado respecto de este
 // eje, así que se dibuja la calzada entera y no la fila.
 [24002371,[5.2,0,5.5,'b1']],
 // Urbanización al oeste: Torre d'en Doménec, 6,4 m con coches en línea
 // sin marcar dentro; Albocàsser y Balma, callejones entre tapias.
 [24019955,[6.4,4.2,4.3,'b1']],
 [24019998,[4.4,0,0,'b1']],
 [24019977,[4.8,0,0,'b1']],
 // Esquina oeste. Juan Carlos I y la Avinguda de Barcelona no entran en
 // el lote: ya tienen arbolado, setos y carril bici propios, que una
 // sección genérica borraba. L'Alameda: camino del parque.
 [23977352,[4,6.3,0,'b1']],
 [23977351,MOSCATELL]
])

// Balma: el callejón mide 4,8 m entre tapias y el eje del mapa va 36 cm
// más cerca de las del este. Se centra, con los nudos en su sitio.
export const guiadas=new Set([24019977])
export const ejes=new Map([[24019977,[[-638,-535.5],[-638.78,-540.03],[-638.67,-541.47],[-648.2,-596.66],[-648.98,-599.06],[-649.9,-604.4]]]])
export const acceso=new Set([24019998,24019977,37853194,329262103,
 // Pasillos de aparcamiento. Sigue siendo posible llegar en coche.
 320407265,436727243,530853970,562037954,562037955,562037956,562037957,562037958,562037959,
 777340848,777340849,777340850])

// Glorieta de la Gran Avinguda con Carles Sarthou: centro y radios
// leídos en la ortofoto, ±0,5 m. Isleta ajardinada, sin gorjal.
export const glorietas=[{c:[-469.3,-611.7],isla:15.2,gorjal:15.2,fuera:22,bordillo:'bicolor',relleno:'#8a7563'}]

// [vía, lado, desde, hasta, ancho, tipo]. Coordenada X en las vías
// transversales y Z en las longitudinales, en el sentido almacenado.
export const aparcamiento=[
 // La Corte: sigue el cordón este de C1, libre frente a la boca de
 // Almadrava
 [169409381,1,-570,-705.4,2.04],
 [169409381,1,-705.4,-718.7,2.04,'existing'],
 // Carles Sarthou oeste: fila al lado exterior de cada calzada. La acera
 // avanza hasta el carril en cada paso, como en la ortofoto.
 [37524041,1,-786,-701,2.3],[37524041,1,-688,-573,2.3],[37524041,1,-561,-503,2.3],
 [23958842,1,-503,-561,2.3],[23958842,1,-573,-688,2.3],[23958842,1,-701,-790,2.3],
 // Gran Avinguda. Al sur de la glorieta la parada de autobús ocupa el
 // lado este; al norte, un zigzag pintado ocupa el oeste.
 [597036558,-1,-545,-578,2.17],
 [545878493,1,-646,-673,2.01],
 [597036557,-1,-677,-705,2.17],[597036557,1,-677,-705,2.01],
 // Bulevares, a ambos lados y entre pasos
 [24000995,-1,-373,-265,2.2],[24000995,1,-373,-265,2.2],
 [24000883,-1,-260,-367,2.2],[24000883,1,-260,-367,2.2],
 [37524043,-1,-628,-716,2.2],[37524043,1,-628,-716,2.2],
 [23958845,-1,-716,-630,2.2],[23958845,1,-716,-630,2.2],
 [24019904,-1,-684,-732,2.2],[24019904,1,-684,-732,2.2],
 [24000884,-1,-644,-624,2.2],[24000884,1,-644,-624,2.2],
 [24000884,-1,-587,-571,2.2],[24000884,1,-587,-571,2.2],
 [24000884,-1,-559,-544,2.2],[24000884,1,-559,-544,2.2],
 [24000882,-1,-584,-637,2.1],[24000882,1,-584,-637,2.1]
]

// La calzada de la Corte llega 1,5 m más al oeste que el perfil de A,
// como en B5 y C1.
export const ensanches=[[169409381,-1,-720,-540,1.5,4.6],
 [467794307,-1,-706.9,-720,.58],
 [597036557,-1,-698.4,-706.9,2.23],[597036557,1,-698.4,-706.9,1.65]]

// El seto de la mediana de Carles Sarthou, en X. Se dibuja en mediana.js.
export const setos=[[-793.5,-721],[-707.5,-697.6],[-691.5,-670.5],[-657.7,-569.9],[-564.3,-561.5],[-549.6,-503]]
// Donde hay seto la mediana no es acera: solo queda el bordillo, también al pie de la farola de cada punta.
const mediana=(r,s)=>{const x=r.at(s)[0];return setos.some(([a,b])=>x>a-2&&x<b+2)?2.9:3.2}

// Dos edificios asoman a la acera de Carles Sarthou.
export const aceras=[
 [23958842,-1,mediana],[37524041,-1,mediana],
 // L'Alameda: en la curva del final las casas salen a la acera.
 [23977352,-1,(r,s)=>s>60.5?4.3:s>55?5.9:6.3],
 // Almadrava: el pilar de la esquina con la Corte deja 0,6 m de acera.
 [24002371,1,(r,s)=>s>123.2?3.2:5.5],
 [23958842,1,(r,s)=>s>157&&s<166?9.2:10.5],
 [37524041,1,(r,s)=>s>271&&s<280?9:10.5]]

// Pasos mapeados sobre vías con perfil.
export const pasos=[
 [37524041,-796],[23958842,-796],[37524041,-694.5],[23958842,-694.4],
 [37524041,-567.1],[23958842,-567.1],[37524041,-496.5],[23958842,-496.6],
 [24002475,-439.2],[24002474,-438.7],
 [37524043,-621.6],[23958845,-623.9],[24019904,-677.6],[24019904,-737.9],
 [24000995,-378.9],[24000995,-259],[24002371,-235.8],
 [24000883,-254.1],[24000883,-373.3],
 [24000884,-650.1],[24000884,-565.3],[24000882,-578],[24000882,-642.8],
 [169409381,-550]
]

export const bocas=abreBocas(perfiles,enC2)
