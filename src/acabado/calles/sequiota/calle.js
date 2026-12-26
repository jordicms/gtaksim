import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

export default boca({
 id:'sequiota',nombre:'Carrer de la Sequiota',caras:{...caras,...torres},vista,
 vias:[23957692],zona:[-986,-918,2,62],
 direccion:/Sequiota,? (1|3|4)(?!\d)|Sequiota 11 A1/
})
