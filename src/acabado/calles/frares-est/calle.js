import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {quitando} from '../bocas/boca.js'

// La fila de locales de Lluís Vives, con su valla pegada: ver esa calle.
const aparte=['-304.2,1089.9/-300.0,1044.6/1']

// Els Frares, de Jaume I a Ferrandis.
export default tramo({
 id:'frares-est',nombre:'Carrer dels Frares, tramo este',via:"Carrer dels Frares",caras:quitando({...caras,...torres},aparte),
 zona:[-440,-133,999,1048],relleno:1.5,
 vias:[24018662,37524407,515062904],
 locales:{direccion:/Frares, 8/}
})
