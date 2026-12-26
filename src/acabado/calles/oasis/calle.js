import {caras} from './caras.js'
import vista from './vista.js'
import {boca} from '../bocas/boca.js'

// El hotel de la Parreta (finca 261). Sus cuerpos quedan a más de 42 m de la vía.
const calle=boca({
 id:'oasis',nombre:'Carrerassa de la Parreta, hotel',via:'Parreta',caras,vista,
 vias:[23926841,586081138],zona:[-2415,-2305,3205,3262]
})
Object.assign(calle.fachadas.mirar,{fondo:95})
Object.assign(calle.fachadas.marco,{z0:3085})
export default calle
