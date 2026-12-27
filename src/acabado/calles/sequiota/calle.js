import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

export default boca({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-974.25,27.28,-0.996,2],[-930.39,37.75,2.215,2]],
 id:'sequiota',nombre:'Carrer de la Sequiota',caras:{...caras,...torres},vista,
 vias:[23957692],zona:[-986,-918,2,62],
 direccion:/Sequiota,? (1|3|4)(?!\d)|Sequiota 11 A1/
})
