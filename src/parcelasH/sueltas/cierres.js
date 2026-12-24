import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'
import {tramos} from '../../parcelasG/cierres.js'
// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
// El camino de la finca 42 pasa por el hueco: [finca, x, z, medio ancho].
const pasos=[[42,-3730.1,-554.8,2.4]]
export const limitesHSueltas=tramos('h-sueltas',vallas,lindes,new Set(),pasos)
export const cortesHSueltas=cortesLindes
