import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Con sus dos ramales.
export default boca({
 id:'carta-pobla',nombre:'Carrer de la Carta Pobla',via:'Carta Pobla',caras:{...caras,...torres},
 vias:[24019945,24019978,24883258],zona:[-760,-584,-544,-434],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
