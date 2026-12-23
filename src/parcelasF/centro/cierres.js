import {fila} from '../../parcelasC/casco/cierres.js'
import {vallas} from './vallas.js'
import {lindes,cortesLindes,calles} from './lindes.js'

// F centro · Heliòpolis centro y El Palmerar. vallas.js dice cómo es cada
// cierre y lindes.js, por dónde pasa y dónde abre. Al paseo de Ferrandis
// Salvador ya le ponen su valla terrers.js, hasta Z 2805, y heliopolis.js,
// desde Z 3140: esos frentes no se repiten.
const delPaseo=(cp,j,[a,b])=>calles.get(cp)?.[j]?.includes('Ferrandis')&&((a[1]+b[1])/2<2805||(a[1]+b[1])/2>3140)
// Delante de los comercios de las torres 4238 y 4161 el paseo entra en la finca.
// En 3847 y 3850 el linde del Catastro cruza Ibn al-Abbar.
const abiertos=new Set(['4238/0','4161/2','3847/0','3850/0'])
export const limitesFCentro=[...lindes].flatMap(([cp,[lines,gates,yards]])=>lines.flatMap((line,j)=>delPaseo(cp,j,line)||abiertos.has(cp+'/'+j)?[]:[fila(cp,vallas.get(cp),line,j,gates,yards[j],'f-centro')]))
export const cortesFCentro=cortesLindes
