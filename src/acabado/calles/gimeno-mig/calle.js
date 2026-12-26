import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Gimeno Tomás, al cruzar las vías.
export default tramo({
 id:'gimeno-mig',nombre:'Avinguda de Gimeno Tomás, tramo central',via:'de Gimeno Tomás',caras:{...caras,...torres},
 zona:[-757,-706,1433,1622],relleno:1.5,
 vias:[101972176,101972181,586081264,340598774]
})
