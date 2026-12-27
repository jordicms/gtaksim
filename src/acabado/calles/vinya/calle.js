import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Bayer a Santa Àgueda.
export default boca({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-967.01,-506.99,2.145],[-989.62,-512.66,-0.972],[-1003.92,-534.05,1.373],[-1033.45,-553.27,2.159],[-953.81,-488.56,-0.972,2],[-1021.18,-532.45,-0.983,2],[-1049.67,-549.78,-0.188]],
 id:'vinya',nombre:'Carrer de la Vinya',via:'la Vinya',caras:{...caras,...torres},
 // El 21887 tiene su propio modelo aparte.
 sin:['-981.3,-507.0/-972.9,-501.3/1'],
 vias:[23977315],zona:[-1050,-918,-562,-464],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
