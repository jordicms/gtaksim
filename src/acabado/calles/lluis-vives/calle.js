import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {quitando} from '../bocas/boca.js'

// Su valla va pegada al muro y el acabado se la llevaría con la fachada antigua.
const aparte=['-304.2,1089.9/-300.0,1044.6/1']

// Lluís Vives, dels Frares a els Terrers.
export default tramo({
 id:'lluis-vives',nombre:'Carrer de Lluís Vives',via:'de Lluís Vives',caras:quitando({...caras,...torres},aparte),
 zona:[-326,-291,1048,1150],relleno:1.5,
 vias:[24018718]
})
