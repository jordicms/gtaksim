import {abreBocas} from '../lote.js'
import {profileA} from '../sections.js'
import {perfiles as perfilesB3} from '../b3/secciones.js'
import {MAR} from '../c3/secciones.js'

// Lote C1 · franja de Violant de Casalduch. Seis casillas de 180 m:
// X = −5 a 0 con Z = −3, justo al norte de B3 y B5. Datos propios del
// lote. La maquinaria es la común (../lote.js).
//
// Metros desde el eje almacenado de cada vía. Izquierda y derecha siguen
// su sentido almacenado. Estimaciones sobre PNOA (IGN, vuelo 2024-07,
// consultado el 18-12-2026) leídas en tiras enderezadas, ±0,5 m. No son
// medidas de campo. Ver docs/fidelidad/viario-c1.
export const limites=[[-900,180,-540,-360]]
export const sustituidas=new Set()
export function enC1(x,z){
 const i=Math.floor(x/180),j=Math.floor(z/180)
 return j===-3&&i>=-5&&i<=0
}

// La Corte llega de A por B5 y conserva sus medidas al cruzar Z = −360.
export const deA=[169409381]
// Ejes que llegan de B3 y conservan su sección: Clot, Pérez Bayer,
// Oceania, Àfrica y la Gran Avinguda.
export const deB3=[71810138,316359130,24003243,24034798,467794289]

// [calzada, trasdós izquierdo, trasdós derecho, tipo]. Cero: sin acera.
export const perfiles=new Map([
 [169409381,[...profileA(169409381).slice(0,3),'b1']],
 ...deB3.map(id=>[id,perfilesB3.get(id)]),
 // Violant de Casalduch: un carril central entre dos filas en línea.
 // Unos 8,4 m entre bordillos. Marcas de plaza visibles al oeste de la
 // Gran Avinguda y casi borradas al este.
 [24000816,[3.6,6.5,5,'b1']],
 [23911759,[3.6,5.6,5.4,'b1']],
 // Ramal sin salida de cuatro casas. Las tapias catastrales dejan de
 // 2,5 a 3 m: asfalto de pared a pared, así que hay un solo carril y nadie pasa de largo.
 [24883391,[3,0,0,'b1']],
 // Gran Avinguda al norte de Violant: abocinado del cruce y luego dos
 // carriles con eje pintado y cordón a ambos lados, como en A y B3.
 [467794296,[9.9,6.5,6.5,'b1']],
 [467794293,[6.6,7.9,7.5,'b1-eje']],
 // Bulevares del ensanche norte: un carril, fila en línea a cada lado y
 // aceras arboladas de unos 4 m.
 [24000884,[4,8.5,7.7,'b1']],
 [24000882,[3.8,9,7.5,'b1']],
 [24002399,[4,8.5,7,'b1']],
 // Urbanización al oeste: calzada de 5 a 7 m entre tapias con aceras de
 // un metro escaso. Los coches aparcan dentro de la calzada, sin marcas.
 [24019945,[7,4.5,4.5,'b1']],
 [24019978,[5.3,3.5,3.8,'b1']],
 [24883258,[3.4,0,0,'b1']],
 [24003244,[3.4,2.35,3.5,'b1']],
 [297971727,[5,3.4,3.4,'b1']],
 [563917399,[5,3.3,3.3,'b1']],
 [24739059,[4.7,3.2,3.2,'b1']],
 // Esquina de la estación: el callejón de la Mar llega de C3 con su
 // sección.
 [43941624,MAR]
])

// Carta Pobla este es un callejón de 3,4 m entre tapias: solo destino.
export const acceso=new Set([24883258,43941624,24883391])
export const guiadas=new Set([24883391])
// El eje del mapa roza la tapia este del ramal: se lleva al centro del hueco.
// Girona y Carta Pobla: el eje del mapa se aparta hasta 0,6 m del centro de la
// calzada que enseña la ortofoto, y el bordillo quedaba bajo las tapias. Se
// centra entre las lindes, con los nudos en su sitio y la misma anchura.
export const ejes=new Map([
 [24883391,[[-198.86,-427.6],[-199.69,-421.16],[-202.2,-405.34],[-202.29,-403.33],[-202.1,-398.2]]],
 [24003244,[[-520.5,-382.7],[-527.48,-383.17],[-534,-383.19],[-565.43,-385.32],[-605.33,-388.02],[-644.25,-390.65],[-651.2,-391.54],[-653.5,-391.7]]],
 [24019945,[[-755.3,-525.2],[-747.33,-524.54],[-736.4,-523.16],[-716.57,-521.52],[-701.95,-522.81],[-693.9,-524],
  [-669.7,-529.7],[-664.2,-531.9],[-655.69,-533.07],[-642.16,-534.51],[-638,-535.5],[-636.1,-534.9],[-632.29,-534.74],
  [-628.37,-534.93],[-622.86,-534.96],[-620.65,-535.07],[-618.86,-534.82],[-615.89,-534.29],[-612.7,-534]]]
])

// [vía, lado, desde, hasta, ancho, tipo]. Coordenada X en las vías
// transversales y Z en las longitudinales.
export const aparcamiento=[
 // La Corte: sigue el cordón este de B5. Sin coches frente a la boca de
 // Violant, donde la ortofoto muestra el hueco, ni en el paso.
 [169409381,1,-362,-383,2.04],[169409381,1,-413,-538,2.04],
 // Violant oeste, a ambos lados, interrumpido en los dos pasos y libre
 // frente a las bocas de Terramar, Lleida y Carta Pobla, donde gira el
 // tráfico que sale de ellas
 [24000816,-1,-826,-705,2.3],[24000816,-1,-691,-670,2.3],[24000816,-1,-644,-487,2.3],
 [24000816,1,-826,-670,2.3],[24000816,1,-644,-487,2.3],
 // Violant este, a ambos lados. Al sur se interrumpe ante tres tapias que
 // quedan a 4,5 m del eje: allí la acera ocupa el ancho de la fila.
 [23911759,-1,-448,-150,2.2,'unpainted'],
 [23911759,1,-390,-262,2,'unpainted'],[23911759,1,-239,-207,2,'unpainted'],[23911759,1,-193,-150,2,'unpainted'],
 // Gran Avinguda norte: los cordones de A
 [467794293,-1,-480,-538,2.17],[467794293,1,-480,-538,2.01],
 // Font Pollosa, Agulles y Bonet: fila a cada lado
 [24000884,-1,-538,-439,2.2],[24000884,1,-538,-439,2.2],
 // Agulles: libre frente a la boca de Bonet
 [24000882,-1,-424,-481,2.1],[24000882,-1,-497,-529,2.1],[24000882,1,-424,-529,2.1],
 [24002399,-1,-147,-232,2.1],[24002399,1,-147,-232,2.1],
 // Girona: fila sin marcar junto a la tapia norte
 [24003244,1,-535,-645,1.9,'unpainted']
]

// La calzada de la Corte llega 1,5 m más al oeste que el perfil de A,
// como en B5: bordillo a 3,1 m del eje y tapias a 4,6 m.
// El Clot frente al parque: el carril bici va a cota de calzada, no sobre la acera.
export const carrilClot=[-432,-467],ensancheClot=2.75
export const ensanches=[[169409381,-1,-540,-360,1.5,4.6],[71810138,1,...carrilClot,ensancheClot]]

// Pérez Bayer: el lado este da al aparcamiento de la estación, que ya
// dibuja src/bayerParking.js con su primera fila. Sin acera ni cordón.
export const aceras=[[316359130,-1,0],
 // Tres edificios asoman a la acera: el trasdós se ciñe a su fachada.
 [24000816,-1,(r,s)=>s>349&&s<357?4.8:6.5],
 [24000884,-1,(r,s)=>s>58&&s<66?6.8:8.5],
 [169409381,1,(r,s)=>(s>30&&s<39)||(s>61&&s<66)?4.9:5.36],
 // Violant este: tres tapias del lado sur quedan a 4,5 m del eje.
 // Girona: la fila norte aparca pegada a la tapia, sin acera detrás.
 [24003244,1,(r,s)=>s>r.chain(-533.5)&&s<r.chain(-646.5)?0:3.5],
 // Carta Pobla: entre el bordillo norte y la tapia solo hay unos 0,6 m.
 [24019945,-1,(r,s)=>s>16&&s<57?4.1:4.5],
 [23911759,1,(r,s)=>(s>19&&s<37)||(s>47&&s<66)||(s>200&&s<221)?4.5:5.4]]

// Pasos mapeados sobre vías con perfil.
export const pasos=[
 [24000816,-834.3],[24000816,-664.2],[24000816,-481],
 [316359130,-494.5],[316359130,-414.8],
 [71810138,-361.2],[71810138,-462.6],
 [169409381,-408.2],[467794289,-415],
 [24002399,-140.6],[24002399,-238.6],
 [24000882,-417.6],[24000882,-535.3],
 [24000884,-432.8]
]

export const bocas=abreBocas(perfiles,enC1)
