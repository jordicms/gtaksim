import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'

export default boca({
 id:'ilustracio',nombre:'Carrer de la Il·lustració',caras,
 vias:[23957833],zona:[-1100,-1022,276,316],
 direccion:/(Ilustraci[oó]n?|Il·lustració),? [2-7](?!\d)/
})
