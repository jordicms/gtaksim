import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'
import {tramos} from '../../parcelasG/cierres.js'
// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
export const limitesCampo=tramos('singulares-campo',vallas,lindes,new Set(),[])
export const cortesCampo=cortesLindes
