import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'
import {tramos} from '../../parcelasG/cierres.js'

// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
// Frentes que dan al monte y no tienen cierre.
const abiertos=new Set([])
// Calles que cruzan el linde: [finca, x, z, medio ancho].
const pasos=[]
export const limitesHCentro=tramos('h-centro',vallas,lindes,abiertos,pasos)
export const cortesHCentro=cortesLindes
