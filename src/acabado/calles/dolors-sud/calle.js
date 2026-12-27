import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {adoquinado} from '../casco/firme.js'
import {muebles} from '../dolors/calle.js'
import {tramo} from '../terra/tramo.js'

// Els Dolors, de Quatre Camins a Desert.
export default tramo({
 id:'dolors-sud',nombre:'Carrer dels Dolors, de Quatre Camins al sur',via:"Carrer dels Dolors",caras:{...caras,...torres},
 zona:[-1131,-1064,4,220],relleno:1.5,
 vias:[23976870],
 locales:{direccion:/Dolor(?:e)?s, (73|75|124|140|142)(?!\d)/},
 suelo:{...adoquinado,acera:3.5},
 mobiliario:{propias:muebles}
})
