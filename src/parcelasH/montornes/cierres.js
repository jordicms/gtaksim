import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'
import {tramos} from '../../parcelasG/cierres.js'

// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
// Frentes que dan al monte y no tienen cierre.
const abiertos=new Set([])
// Calles que cruzan el linde: [finca, x, z, medio ancho].
const pasos=[[1823,-3012.4,3547.1,3.3],[1890,-3300.86,3282.1,2.1]]
export const limitesHMontornes=tramos('h-montornes',vallas,lindes,abiertos,pasos)
export const cortesHMontornes=cortesLindes
