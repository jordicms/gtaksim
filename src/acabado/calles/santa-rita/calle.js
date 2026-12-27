import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Santa Àgueda al camino de la Alameda.
export default boca({
 // Faroles de pared estimados, donde la calle quedaba a oscuras.
 apliques:[[-1003.1,-519.05,-2.554],[-989.73,-552.82,0.563],[-1022.82,-506.46,0.615]],
 id:'santa-rita',nombre:'Carrer de Santa Rita',via:'Santa Rita',caras:{...caras,...torres},
 // El 21887 tiene su propio modelo aparte.
 sin:['-1000.7,-478.9/-995.5,-486.2/1','-995.5,-486.2/-992.6,-490.5/1'],
 vias:[23977316,67497964],zona:[-1038,-930,-624,-482],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
