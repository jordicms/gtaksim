import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {aparte} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'

// Les Barraques, de Jaume I a Ferrandis.
export default tramo({
 id:'barraques-est',nombre:'Carrer de les Barraques, tramo este',via:'de les Barraques',caras:quitando({...caras,...torres},aparte),
 zona:[-424,-192,1524,1610],relleno:1.5,
 vias:[24018937,24884088],
 locales:{direccion:/Barraques, \d/}
})
