import {abreBocas} from '../lote.js'
import {profileA} from '../sections.js'

// Lote B3 · estación y ensanche. Cuatro casillas de 180 m: X = −5 a −2 con
// Z = −2. Datos propios del lote. La maquinaria es la común (../lote.js) y
// el reparto de cada eje entre lotes se decide por posición en ../lots.js.
//
// Metros desde el eje almacenado de cada vía. Izquierda y derecha siguen
// su sentido almacenado. Son estimaciones sobre PNOA (IGN, vuelo 2024-07,
// consultado el 18-12-2026) leídas en tiras enderezadas a lo largo del
// eje, con error de ±0,5 m. No son medidas de campo.
// Ver docs/fidelidad/viario-b3.
export const limites=[[-900,-180,-360,-180]]
export const sustituidas=new Set()
export function enB3(x,z){
 const i=Math.floor(x/180),j=Math.floor(z/180)
 return j===-2&&i>=-5&&i<=-2
}

// Ejes que llegan de A. Conservan sus medidas al cruzar Z = −180. El tipo
// pasa a ser el común: los de A llevan reglas ligadas a su propio tramo.
export const deA=[24002847,24003243,24034631,23920891,69908686]
const comoA=(id,tipo='b1')=>[id,[...profileA(id).slice(0,3),tipo]]

// [calzada, trasdós izquierdo, trasdós derecho, tipo]. Cero: sin acera.
export const perfiles=new Map([
 ...deA.map(id=>comoA(id)),
 // Gran Avinguda: dos carriles con eje pintado y cordón a ambos lados
 comoA(467794289,'b1-eje'),
 // Clot: un carril junto al aparcamiento del mercado, separado por una
 // fila de bloques. Acera arbolada solo al este.
 [71810138,[3.2,0,6.6,'b1']],
 // Pérez Bayer: un carril, cordón y seto al este, acera arbolada al oeste
 [316359130,[3.2,2.2,6.5,'b1']],
 // Borriana: estrecha con dos aceras al oeste de Lleida. La lectura da
 // 3,8 m ± 0,5; se toman 3,9 para que quepan los dos sentidos del mapa. Al este la
 // calzada llega a la tapia sur, con coches en línea sin marcar.
 [317109207,[3.9,3,3.4,'b1']],
 [24003246,[5.9,4.4,0,'b1']],
 // José Asín Osés: paseo arbolado al norte hasta el fin del aparcamiento
 [23972443,[5.4,4,4.2,'b1']],
 [24003241,[6,4.6,3.9,'b1']],
 // Ensanche: calzada de tapia a tapia o con aceras de un metro escaso
 [24003245,[5,0,0,'b1']],
 [24034796,[5.2,3.2,3.4,'b1']],
 [1553629397,[4.8,0,0,'b1']],
 // Europa y Las Vegas: fachadas a ras de calzada al norte, acera al sur
 [23995891,[5.4,0,3.4,'b1']],
 [24034795,[4.8,0,3.4,'b1']],
 [24034798,[4.8,0,0,'b1']]
])

// Mossén Escoin sigue siendo solo destino, como en A.
export const acceso=new Set([24034631])
// Su tráfico circula por el centro del callejón, entre las tapias medidas.
export const guiadas=new Set([24034631])

// [vía, lado, desde, hasta, ancho, tipo]. La coordenada es X local en las
// vías transversales y Z en las longitudinales, como en los demás lotes.
export const aparcamiento=[
 // Pérez Bayer: cordón este, interrumpido en el paso de cebra
 [316359130,-1,-358,-272,2.2],[316359130,-1,-262,-236,2.2],
 // Gran Avinguda: continúan los cordones de A
 // desde el mismo límite y con su misma anchura
 [467794289,-1,-180,-250,2.17],[467794289,-1,-262,-290,2.17],
 [467794289,1,-180,-236,2.01],[467794289,1,-262,-296,2.01],
 // Tirant lo Blanc: sigue la banda sin pintar de A hasta Martí
 [24002847,1,-180,-205,2,'unpainted']
]

// El paseo norte de Asín mide unos 7 m hasta X ≈ −722 y luego 4 m.
export const aceras=[[23972443,-1,(r,s)=>s<92?7.2:4],[316359130,-1,0],
 // Borriana oeste: las casas del primer tramo llegan a la calzada.
 [317109207,-1,(r,s)=>s<62?0:3],[317109207,1,(r,s)=>s>28&&s<62?0:3.4]]

// Pasos mapeados sobre vías con perfil.
export const pasos=[
 [71810138,-274.5],
 [316359130,-266.6],[316359130,-357.1],
 [317109207,-811.6],
 [23972443,-809.6],[23972443,-690.7],
 [467794289,-254.1]
]

export const bocas=abreBocas(perfiles,enB3)
