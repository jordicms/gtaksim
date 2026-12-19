import {abreBocas} from '../lote.js'
import {perfiles as perfilesC2} from '../c2/secciones.js'

// Lote C4 · franja de Doctor Jorge Comín. Seis casillas de 180 m: X = −5 a
// 0 con Z = −5, justo al norte de C2. Datos propios del lote. La
// maquinaria es la común (../lote.js).
//
// Metros desde el eje almacenado de cada vía. Izquierda y derecha siguen
// su sentido almacenado. Estimaciones sobre PNOA (IGN, vuelo 2024-07,
// consultado el 19-12-2026) leídas en tiras enderezadas, ±0,5 m. No son
// medidas de campo. Ver docs/fidelidad/viario-c4.
export const limites=[[-900,180,-900,-720]]
export const sustituidas=new Set()
export function enC4(x,z){
 const i=Math.floor(x/180),j=Math.floor(z/180)
 return j===-5&&i>=-5&&i<=0
}

// Llegan de C2 y conservan su sección: la Gran Avinguda al norte de la
// glorieta y los bulevares de la Bartola y la Parreta.
//
// Los últimos 28 m de la Corte no entran: su paso de peatones queda a 2 m
// del límite con C2 y el rebaje daría una cota de acera distinta a cada
// lado del límite.
export const deC2=[467794307,37524043,23958845]

// Conde Bau sigue al norte, fuera del lote, con esta sección.
export const CONDE_BAU=[4.4,6.6,6.6,'b1']

// [calzada, trasdós izquierdo, trasdós derecho, tipo]. Cero: sin acera.
export const perfiles=new Map([
 ...deC2.map(id=>[id,perfilesC2.get(id)]),
 // Jorge Comín al este de la Gran Avinguda: un carril entre dos filas en
 // línea, unos 8,2 m de asfalto donde el arbolado lo deja ver (s 90–140).
 // Más al oeste la copa de los árboles lo tapa todo: se mantiene la
 // sección y no se dibujan filas.
 [23995945,[4.4,6.4,6.6,'b1']],
 // Tramo de llegada a la Gran Avinguda y tramo central, de dos carriles:
 // bajo el arbolado. Anchura cartográfica, sin lectura.
 [469742615,[6.6,5.5,5.5,'b1']],
 [23958841,[6.6,5.6,5,'b1-eje']],
 // Jorge Comín al oeste de Barcelona: asfalto de −4,4 a +3,5 m, un carril
 // y fila en línea al sur; aceras arboladas, la del sur de 4,5 m.
 [71810116,[4.4,8.8,6.5,'b1']],
 // Colòmbia oeste: asfalto de −2,5 a +4 m, carril y fila en línea al sur
 [24031081,[4.4,5,7.5,'b1']],
 // Colòmbia este: se lee un asfalto de −2,9 a +3,8 m con coches en línea
 // sin marcar al sur y aceras de 1,4 m. Las tapias del modelo dejan solo
 // unos 8 m de paso: se dibuja una calzada de 5,4 m sin fila, con las
 // aceras que caben.
 [470381886,[5.4,3.9,4.1,'b1']],
 // Conde Bau: 8,8 m de asfalto, carril entre dos filas en línea
 [24030582,CONDE_BAU],
 // Gran Avinguda. Hasta Colòmbia se lee un asfalto de unos 13,5 m sin
 // filas; se conserva la sección de C2, con su eje pintado. Más al norte, dos carriles con
 // eje y fila en línea a cada lado.
 [467794300,[...perfilesC2.get(467794307).slice(0,3),'b1-eje']],
 [343272066,[6.6,7.9,7.5,'b1-eje']]
 // Los dos viales interiores de la urbanización entre Comín y Colòmbia
 // (24883289 y 263078629) quedan fuera: unos 4 m entre tapias, con el eje
 // del mapa a menos de 1,1 m de los edificios.
])

export const acceso=new Set()

// [vía, lado, desde, hasta, ancho, tipo]. Coordenada X en las vías
// transversales y Z en las longitudinales, en el sentido almacenado.
export const aparcamiento=[
 // Jorge Comín este: fila al norte hasta donde se ve, cortada en el paso y
 // en la boca de Conde Bau; al sur, solo el tramo visible
 [23995945,1,-102,-172,2.2,'unpainted'],[23995945,1,-194,-254,2.2,'unpainted'],
 [23995945,-1,-194,-218,2,'unpainted'],
 // Jorge Comín oeste: fila al sur, entre los dos pasos
 [71810116,-1,-728,-820,2.2,'unpainted'],
 // Colòmbia
 [24031081,1,-836,-656,2,'unpainted'],
 // Conde Bau
 [24030582,-1,-766,-889,2.2,'unpainted'],[24030582,1,-836,-889,2.2,'unpainted'],
 // Gran Avinguda al norte de Colòmbia
 [343272066,-1,-832,-866,2.5],[343272066,1,-848,-888,2.5],
 // Bulevares: siguen las filas de C2 hasta Jorge Comín
 [37524043,-1,-724,-756,2.2],[37524043,1,-724,-756,2.2],
 [23958845,-1,-752,-724,2.2],[23958845,1,-752,-724,2.2]
]

// El trasdós se ciñe a los edificios que asoman a la acera.
export const aceras=[
 [23958845,-1,(r,s)=>s>33&&s<43?6.5:8.5],
 [24030582,-1,(r,s)=>s>42&&s<55?5.6:6.6],
 [24031081,-1,(r,s)=>s>18&&s<42?2.8:s>173&&s<177?4.8:5],
 [71810116,-1,(r,s)=>s>62?7.6:8.8],
 // Gran Avinguda: tapias y setos que asoman
 [343272066,-1,(r,s)=>s>30&&s<46?7.3:s<6?7.6:7.9],
 [467794300,-1,(r,s)=>s>34?7.6:7.9],
 [467794300,1,(r,s)=>s>14&&s<28?6.9:7.5]]

// Pasos mapeados sobre vías con perfil.
export const pasos=[
 [23995945,-186.1],[469742615,-462.1],[23958841,-488.5],[23958841,-677.4],
 [71810116,-721.9],[71810116,-846],[470381886,-622.6],[24030582,-896.2],
 [467794307,-754.4],[37524043,-763.8],[23958845,-758.9]
]

export const bocas=abreBocas(perfiles,enC4)
