import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'

// El restaurante y su mirador (finca 216).
export default boca({
 id:'desert-restaurant',nombre:'Restaurant del Desert',via:'',caras,
 vias:[318128063],zona:[-4485,-4415,490,565],
 // El restaurante es su único local.
 direccion:/^Desert de les Palmes$/
})
