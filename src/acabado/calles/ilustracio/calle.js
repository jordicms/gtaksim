import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

export default boca({
 id:'ilustracio',nombre:'Carrer de la Il·lustració',caras:{...caras,...torres},vista,
 vias:[23957833],zona:[-1100,-1022,276,316],
 direccion:/(Ilustraci[oó]n?|Il·lustració),? [2-7](?!\d)/
})
