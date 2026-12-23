import {abreBocas} from '../lote.js'
import {profileA} from '../sections.js'
import {perfiles as perfilesB3} from '../b3/secciones.js'

// Lote B5 · conexión litoral. Cinco casillas de 180 m en tres piezas:
// −1,−2 y 0,−2 al norte del Torreón, 0,−1 sobre la playa y −1,1 con 0,1
// al sur. Datos propios del lote. La maquinaria es la común (../lote.js).
//
// Solo la primera casilla tiene calles rodadas sin tratar: la Corte y los
// finales de Europa y Las Vegas. Ferrandis Salvador (−1,1) ya está
// resuelta por ../../corte.js y aquí no se repite. Las otras tres casillas
// son paseo, playa o mar y no llevan sección: ver docs/fidelidad/viario-b5.
//
// Metros desde el eje almacenado. Estimaciones sobre PNOA (IGN, vuelo
// 2024-07, consultado el 18-12-2026), ±0,5 m. No son medidas de campo.
export const limites=[[-180,180,-360,-180],[0,180,-180,0],[-180,180,180,360]]
export const sustituidas=new Set()
export const enB5=(x,z)=>limites.some(([x0,x1,z0,z1])=>x>=x0&&x<x1&&z>=z0&&z<z1)

// La Corte llega de A y conserva sus medidas al cruzar Z = −180.
export const deA=[169409381]
// Europa y Las Vegas llegan de B3 y conservan su sección hasta la Corte.
export const deB3=[23995891,24034795]

export const perfiles=new Map([
 [169409381,[...profileA(169409381).slice(0,3),'b1']],
 ...deB3.map(id=>[id,perfilesB3.get(id)])
])

export const acceso=new Set()

// [vía, lado, desde, hasta, ancho]. Coordenada Z. El cordón oeste de la
// Corte continúa el de A, con su misma anchura, y se interrumpe en los
// pasos y en las bocas de Las Vegas y Europa.
export const aparcamiento=[
 [169409381,1,-180,-221,2.04],[169409381,1,-243,-294,2.04],[169409381,1,-306,-359,2.04]
]

// La calzada real llega 1,5 m más al oeste que el perfil de A, como en
// los últimos metros de A: bordillo a 3,1 m del eje y tapias a 4,6 m.
export const ensanches=[[169409381,-1,-360,-180,1.5,4.6]]

// Europa: junto a la Corte, la tapia norte sigue al bordillo y no hay acera. Las
// Vegas: el arranque del chaflán deja 0,6 m.
export const aceras=[
 [23995891,1,(r,s)=>s>4&&s<21?0:3.4],
 [24034795,1,(r,s)=>s>11&&s<13.2?3:3.4]]

// Los dos pasos mapeados de la Corte, a cada lado de la boca de Las Vegas.
export const pasos=[[169409381,-225.4],[169409381,-238.4]]

export const bocas=abreBocas(perfiles,enB5)
