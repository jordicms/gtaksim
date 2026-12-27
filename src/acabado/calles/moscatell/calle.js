import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De la Vinya a l’Alameda.
export default boca({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-935.34,-536.78,-2.519],[-958.35,-519.36,0.608]],
 id:'moscatell',nombre:'Carrer Moscatell',via:'Moscatell',caras:{...caras,...torres},
 // El 21887 tiene su propio modelo aparte.
 sin:['-981.3,-507.0/-972.9,-501.3/1'],
 vias:[23977351],zona:[-970,-885,-612,-496],suelo:{losa:'cinta',soloAceras:true,sinSolera:true,hondo:3},
 direccion:/Moscatell, 7/
})
