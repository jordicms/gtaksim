import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Bayer a Santa Àgueda.
export default boca({
 id:'vinya',nombre:'Carrer de la Vinya',via:'la Vinya',caras:{...caras,...torres},
 // El 21887 tiene su propio modelo aparte.
 sin:['-981.3,-507.0/-972.9,-501.3/1'],
 vias:[23977315],zona:[-1050,-918,-562,-464],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
