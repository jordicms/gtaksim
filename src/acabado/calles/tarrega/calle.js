import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

export default boca({
 id:'tarrega',nombre:'Carrer del Guitarrista Tárrega',caras,vista,
 vias:[24807449],zona:[-988,-932,206,227],
 // Los datos no traen farolas en la calle: faroles de pared, estimados.
 apliques:[[-974.9,220.5,-1.566],[-936.3,210.8,1.571],[-954.4,220.7,-1.571]],
 direccion:/Tàrrega, 2[BC]$/
})
