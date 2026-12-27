import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'

// El cobertizo de la finca 99 y sus dos casetas, en el campo junto a la Parreta.
// El camino más cercano pasa a 78 m.
const calle=boca({
 id:'cobert-parreta',nombre:'Camí de la Parreta, cobertizo',via:'',caras,
 vias:[219103139],zona:[-2520,-2290,3300,3480],campo:true,propios:[3381,3382,3383],vecinas:0
})
Object.assign(calle.fachadas.mirar,{fondo:130})
export default calle
