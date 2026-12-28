import {abreBocas} from '../lote.js'
import {perfiles as perfilesC2} from '../c2/secciones.js'

// Franja de Doctor Jorge Comín. Estimaciones sobre PNOA (IGN, 2024-07)
// enderezado, ±0,5 m cuando no lo tapan las copas. Ver también las
// vistas de calle y reservas en docs/fidelidad/viario/c4r.
export const limites=[[-900,180,-900,-720]]
export const sustituidas=new Set()
export function enC4(x,z){
 const i=Math.floor(x/180),j=Math.floor(z/180)
 return j===-5&&i>=-5&&i<=0
}

export const deC2=[169409381,467794307,37524043,23958845]
export const CONDE_BAU=[3.35,4.94,5.14,'b1']
export const perfiles=new Map([
 ...deC2.map(id=>[id,perfilesC2.get(id)]),
 // Comín, dos bandas discontinuas al este, incluso bajo las copas.
 // Dos carriles de entrada en la boca de la avenida y doble sentido a poniente.
 [23995945,[4.4,6.4,6.6,'b1']],
 [469742615,[6.6,5.5,5.5,'b1']],
 [23958841,[6.1,6.65,5,'b1-eje']],
 // Entradas y salidas convergentes junto a Barcelona. La banda de
 // llegada comparte el primer metro y medio con la de sentido opuesto.
 [71810115,[5.04,0,0,'b1']],[71810133,[3.32,0,0,'b1']],
 [515062903,[3.44,0,0,'b1']],
 [71810116,[4.4,8.8,6.5,'b1']],
 // Colòmbia. Al este se desplaza el eje útil al norte dentro de la sección
 // existente. Se conserva el hueco de las tapias y los dos nodos extremos.
 [24031081,[4.4,5,7.5,'b1']],
 [470381886,[3.23,3.1,4.72,'b1']],
 [24030582,CONDE_BAU],
 // Entradas al paseo, sin duplicar la loseta de villas.js.
 [24034513,[6.92,0,0,'b1-ras']],[46261227,[6.56,0,0,'b1-ras']],
 // Gran Avinguda. Tres carriles y banda de resguardo antes de Colòmbia.
 [467794300,[...perfilesC2.get(467794307).slice(0,3),'b1-eje']],
 [343272066,[6.6,7.9,7.5,'b1-eje']]
])
// Servicio interior y destinos sin salida. El GPS sigue pudiendo
// llegar y salir. El tráfico de paso no los utiliza como atajos.
export const acceso=new Set([24034513,46261227,37853194,24883289,263078629,983051741,
 // Entrada y pasillos del estacionamiento comercial entre C2 y C4.
 320407265,530853967,562037953,562037957,777340847,777340848])
export const guiadas=new Set([71810115,71810133,515062903,169409381,467794307,467794300,469742615,23958841,343272066,470381886])
export const ejes=new Map([
 [470381886,[[-627.2,-881.5],[-622.6,-879.3],[-614.4,-879.91],[-595,-880.09],[-503,-880.28],[-490,-880.14],[-477.8,-879.6]]]
])
export const ensanches=[
 [169409381,-1,-720,-747.9,1.5,4.6],
 [169409381,1,-725.8,-740.6,1.86,5.36],
 [467794307,-1,-720,-766.7,.58],
 [467794300,-1,-766.7,-818.9,.58],
 [343272066,-1,-818.9,-833,2.23],
 [343272066,1,-818.9,-833,1.65]]

export const aparcamiento=[
 // Comín. Se interrumpe el cordón al acercarse a los pasos y a los giros.
 // Los últimos metros antes del cruce de X −186 llevan el bordillo amarillo y van sin
 // coches. En X −339, al norte, hay un contenedor. Fotos de noviembre de 2024.
 [23995945,1,-104,-158,2.2],[23995945,1,-158,-172,2.2,'existing'],[23995945,1,-194,-335.5,2.2],[23995945,1,-335.5,-343,2.2,'existing'],[23995945,1,-343,-413,2.2],
 [23995945,-1,-117,-156,2],[23995945,-1,-156,-178,2,'existing'],[23995945,-1,-194,-415,2],
 [23958841,-1,-499,-536,2.04],[23958841,-1,-566,-658,2.04],
 [71810116,-1,-728,-837,2.2],
 // Colòmbia. El tramo oriental no tiene línea de delimitación.
 [24031081,1,-836,-656,2],
 [470381886,1,-614,-605,2,'unpainted'],[470381886,1,-584,-563,2,'unpainted'],
 [470381886,1,-552,-541,2,'unpainted'],[470381886,1,-535,-523,2,'unpainted'],
 // Conde Bau
 [24030582,-1,-766,-889,1.93,'unpainted'],[24030582,1,-836,-889,1.93,'unpainted'],
 // Gran Avinguda al norte de Colòmbia
 [343272066,-1,-833,-871,2.23],[343272066,1,-833,-895,2.2],
 // Bulevares: siguen las filas de C2 hasta Jorge Comín
 [37524043,-1,-724,-756,2.2],[37524043,1,-724,-756,2.2],
 [23958845,-1,-752,-724,2.2],[23958845,1,-752,-724,2.2]
]

// El trasdós se ciñe a los edificios que asoman a la acera.
export const aceras=[
 [23958845,-1,(r,s)=>s>33&&s<43?6.5:8.5],
 [24030582,-1,(r,s)=>s<42?5.38:4.94],
 [24031081,-1,(r,s)=>s>18&&s<42?2.8:s>173&&s<177?4.8:5],
 [71810116,-1,(r,s)=>s>62?7.6:8.8],
 // Gran Avinguda: tapias y setos que asoman
 [343272066,-1,(r,s)=>s>30&&s<46?7.3:s<6?7.6:7.9],
 [467794300,-1,(r,s)=>s>34?7.6:7.9],
 [467794300,1,(r,s)=>s>14&&s<28?6.9:7.5]]

// Pasos mapeados sobre vías con perfil.
export const pasos=[
 [169409381,-722.1],[24034513,-767.8],
 [23995945,-186.1],[469742615,-462.1],[23958841,-488.5],[23958841,-677.4],
 [71810116,-721.9],[71810116,-846],[470381886,-622.6],[24030582,-896.2],
 [467794307,-754.4],[37524043,-763.8],[23958845,-758.9]
]

export const bocas=abreBocas(perfiles,enC4)
