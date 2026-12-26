import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'
import {cortesFerrandis} from './cortesFerrandis.js'
import {tramos} from '../parcelasG/cierres.js'
// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
// La entrada de la N-340 y el paso del camí del Cigaler quedan abiertos.
const pasos=[[740,-1269.6,2277.1,4.4]]
export const limitesGrandes=tramos('singulares',vallas,lindes,new Set(),pasos)
export const cortesGrandes=[...cortesLindes,...cortesFerrandis]
