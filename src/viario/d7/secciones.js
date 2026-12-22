import {abreBocas} from '../lote.js'
import {perfiles as enD1} from '../d1/secciones.js'
import {perfiles as enD2} from '../d2/secciones.js'

// Mas dels Frares, Mas de Xiva y Tossalet, con la N-340 entre el enlace de
// Castelló y Aquarama. Lecturas sobre la ortofoto del PNOA (vuelo 2024-07,
// ±0,5 m) y vistas de calle fechadas. Ver docs/fidelidad/viario/d7.
export const norte=170245647,nacional=24004567,salidaN=1536899605,salida=23912713,
 enlace=23912689,ramal=23912687,bajada=23912688,union=263078643,pista=24811688,
 frares=23972583,xiva=23972584,tossalet=24260215,
 gasolinera=469217220,incorpora=469217221
// Explanada de tierra al sur del kart: un anillo y sus seis entradas.
export const anillo=[26182662,26182665,26182667,26182657,26182658,46581982,515062905,515062906]

// D2 lleva la Nacional desde que cruza X = −1080 y una franja de 1,4 m junto a
// ella, para no partirla. Al oeste solo queda la vía del tren y sus sendas.
export const limites=[[-1620,-1081.4,720,900],[-1081.4,-1080,720,869],[-1620,-1260,900,1080]]
export const enD7=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)

export const deD1=[norte,salida,bajada,ramal,union,pista,xiva]
const rural=(w,tipo='b1')=>[w,0,0,tipo]
export const perfiles=new Map([
 ...deD1.map(id=>[id,enD1.get(id)]),[nacional,enD2.get(nacional)],
 [salidaN,rural(5.5)],[enlace,rural(5.4)],[incorpora,rural(4.4)],[gasolinera,rural(4.4)],
 // Asfalto viejo hasta la batería del kart. Tossalet sigue en tierra apisonada.
 [frares,rural(4.4)],[tossalet,rural(4.2,'b1-hormigon')],
 ...anillo.map(id=>[id,rural(4.4,'b1-hormigon')])
])
export const ensanches=[
 // La Nacional se abre a cuatro carriles y arcenes: de −8,2 a +8,1 m.
 [norte,1,742,770,1],[norte,1,770.05,801,2.2],[norte,-1,786,801,2.4],
 [nacional,1,801.5,858,2.2],[nacional,-1,801.5,858,2.35],
 [pista,-1,868,722,.9],[pista,1,868,722,.4],
 [frares,-1,-1110,-1360,.4],
 [xiva,-1,842,745,.9],[xiva,1,842,745,.9],[xiva,-1,744.9,726,.4],[xiva,1,744.9,726,.4]
]
export const guiadas=new Set(perfiles.keys())
export const acceso=new Set([pista,xiva,gasolinera,...anillo])
export const bocas=abreBocas(perfiles,enD7)
