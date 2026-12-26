import {caras} from './caras.js'
import vista from './vista.js'
import {boca} from '../bocas/boca.js'

// El restaurante y su mirador (finca 216).
export default boca({
 id:'desert-restaurant',nombre:'Restaurant del Desert',via:'',caras,vista,
 vias:[318128063],zona:[-4485,-4415,490,565],campo:true,
 // La planta alta está dibujada con sus ventanas y barandillas.
 sin:['-4467.0,506.0/-4462.7,497.4/2','-4453.7,501.9/-4458.1,510.5/2','-4458.1,510.5/-4467.0,506.0/2'],
 // El restaurante es su único local.
 direccion:/^Desert de les Palmes$/
})
