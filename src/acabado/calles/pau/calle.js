import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {adoquinado} from '../casco/firme.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// La Pau, de Sant Tomàs a la plaza.
export default tramo({
 id:'pau',vista,nombre:'Carrer de la Pau',via:"la Pau",caras:{...caras,...torres},
 zona:[-980,-853,-149,-109],relleno:1.5,
 vias:[23957548],
 locales:{direccion:/La Pau, (1|6|7|18|20|22|24|26)(?!\d)/},
 // Acera gris rosada, más apagada que la de Els Dolors.
 suelo:{...adoquinado,tono:'#c8bcb5'}
})
