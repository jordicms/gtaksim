import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import vista from './vista.js'
import {boca} from '../bocas/boca.js'

// Naves de Galileo, Isaac Peral y Ricardo de la Cierva.
export default boca({
 id:'poligon',nombre:'Polígono de Galileo',via:'Carrer',caras:{...caras,...torres},vista,
 vias:[24883036,170245643,170245642,23972494],zona:[-1345,-1208,290,456],
 // Al este de la calle hay césped.
 suelo:{tramo:{x0:-1345,x1:-1218.5,z0:290,z1:456}},
 direccion:/(Galileo|Isaac Peral|Ricardo de la Cierva|Font Tallada)/
})
