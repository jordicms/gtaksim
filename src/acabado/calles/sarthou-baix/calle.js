import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De Jaume I a la Font Pollosa.
export default boca({
 id:'sarthou-baix',vista,nombre:'Carrer de Carles Sarthou Carreres, de Jaume I a la Font Pollosa',via:'Carles Sarthou',caras:{...caras,...torres},
 vias:[24002474,24002475],zona:[-452,-380,-632,-585],suelo:{soloAceras:true,hondo:3}
})
