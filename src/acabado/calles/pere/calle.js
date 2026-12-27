import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

export default boca({
 id:'pere',nombre:'Carrer de Pere el Cerimoniós',via:'Carrer de Pere el Ceremoniós',caras:{...caras,...torres},vista,
 vias:[24020081],zona:[-1100,-1030,338,362],
 direccion:/Pere (II )?(el )?Cer[ei]moni/
})
