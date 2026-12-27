import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import vista from './vista.js'
import {boca} from '../bocas/boca.js'

// Vila-real delante de las tres torres de la finca 5098.
export default boca({
 id:'frares-edifici',nombre:'Carrer de Vila-real, tres torres',via:'Vila-real',caras:{...caras,...torres},vista,
 vias:[24018653],zona:[-292,-206,858,884],
 // Las tres torres de la finca 5098. De las demás, lo que da a la calle.
 propios:[17535,17536,17537,17538,17539,17540,17541,17542,17543,17544,17545,17546,17547,17548,17549,17550,17551,17552,17553,17554,17555]
})
