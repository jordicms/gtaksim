import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'
import {aMano} from './mano.js'
import {tramos} from '../cierres.js'

// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
// Delante de la cochera de la 1618 el patio está abierto al camino.
const abiertos=new Set(['1618/2'])
export const limitesGTermalisme=tramos('g-termalisme',vallas,new Map([...lindes,...aMano]),abiertos,[])
export const cortesGTermalisme=[...cortesLindes,['w',36,4,'-813.1,-1793.7/-829.7,-1807.1',0,1,'F640']]
