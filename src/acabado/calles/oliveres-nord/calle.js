import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'

// Les Oliveres, de Metge Segarra hacia el sur.
export default tramo({
 id:'oliveres-nord',nombre:'Carrer de les Oliveres, tramo norte',via:"de les Oliveres",caras,
 zona:[-1163,-1077,-275,-30],relleno:1.5,
 vias:[23958107,586081335,937546256],
 locales:{direccion:/Oliveres, (19|21|23)(?!\d)/,vueltas:['nou-side','arbas-side','dinamic-side','tucolada-glass']}
})
