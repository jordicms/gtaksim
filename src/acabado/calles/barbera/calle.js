import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {adoquinado} from '../casco/firme.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Josep Barberà i Ceprià, de Sant Tomàs a la plaza.
export default tramo({
 id:'barbera',vista,nombre:'Carrer del Escriptor Josep Barberà i Ceprià',via:"Escriptor Josep Barberà i Ceprià",caras:{...caras,...torres},
 zona:[-984,-850,-95,-57],relleno:1.5,
 vias:[23957512],
 locales:{direccion:/Ceprià, (4|6|7|10|12|17|18|31)(?!\d)/},
 suelo:{...adoquinado,tono:'#ccb2a8'}
})
