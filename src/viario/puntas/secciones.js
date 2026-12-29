import {abreBocas} from '../lote.js'
import {medidas} from '../g1/medidas.js'

// Puntas de calle que quedaban con el ancho del mapa entre lotes ya medidos. Lecturas
// sobre la ortofoto del PNOA (±0,3 m). Ver docs/fidelidad/viario/puntas. Las cotas van en
// metros desde donde empieza cada tramo dentro del ámbito.
export const vilaroig=443035435,camino=24277288,entra=24050757,sale=505873610,avenida=586081097
export const limites=[
 [-860,-720,-1620,-1260], // Vila-roig, de C7 a G2
 [900,915,4313,4364]      // Ferrandis Salvador, al sur de la rotonda de la Ratlla
]
// El camino al este de Montemolino, de D1 a G1, cruza la reserva de B1, que no lo mide.
export const prestado=[[-1620,-1590,88,360]]
export const dentro=(x,z)=>[...limites,...prestado].some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)
export const enteras=new Set([entra,sale,avenida])
export const calles=new Map([
 [vilaroig,[4,0,0,'b1']],[camino,[4.4,0,0,'b1']],
 // Dos ramales de un carril, con la gota pintada entre ellos, y la calle de dos carriles.
 // Sus aceras las pone src/ratllaSur.js.
 [entra,[4.2,0,0,'b1']],[sale,[3.8,0,0,'b1']],[avenida,[7,0,0,'b1']]
])
// Del eje del mapa al borde del asfalto: [metros, distancia], izquierda y derecha.
const vila=[[0,2.69],[3,2.69],[13,3.5],[35,3.3],[58,2.6],[90,2.3],[130,2.25],[210,2.2],[270,2.1],[330,2.05],[371,2]]
export const bordes=new Map([
 [vilaroig,[vila,vila]],
 [camino,[[[0,3.02],[15,3.1],[40,3.4],[60,2.6],[75,2.2],[90,2.3],[110,2.5],[130,2.9],[150,3.5],[166,2.6],[190,2.5],[205,2.2]],
          [[0,3.02],[15,3],[40,3.9],[60,4.5],[75,4.8],[95,4],[110,3.4],[130,3.9],[150,3],[166,3],[190,2.3],[205,2.2]]]]
])
const m=medidas(calles,bordes)
export const {perfiles,aceras,paso}=m
export const ensanches=m.ensanches
export const guiadas=new Set(perfiles.keys()),acceso=new Set(),sustituidas=new Set()
export const pasos=[],bocas=abreBocas(perfiles,dentro)
