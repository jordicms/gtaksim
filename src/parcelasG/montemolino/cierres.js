import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'
import {tramos} from '../cierres.js'

// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
// Frentes que dan al monte o al camino y no tienen cierre: el final de Alfons XIII
// sigue como camino hacia el huerto, y en la 4779/1 la casa llega a la calle.
const abiertos=new Set(['540/0','4779/1'])
// Calles que cruzan el linde: [finca, x, z, medio ancho].
const pasos=[]
export const limitesGMontemolino=tramos('g-montemolino',vallas,lindes,abiertos,pasos)
export const cortesGMontemolino=cortesLindes
