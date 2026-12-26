import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import vista from './vista.js'
import {boca} from '../bocas/boca.js'

// El camino de Aquarama, con el frente del parque y su aparcamiento.
export default boca({
 id:'aquarama',nombre:'Camino de Aquarama',via:'',caras:{...caras,...torres},vista,
 vias:[23945576],zona:[-1130,-1028,1085,1228],
 // Bordillo y desgaste, solo en el camino. El mapa da losa al aparcamiento y se respeta.
 suelo:{tramo:{x0:-1130,x1:-1098,z0:1085,z1:1228},alcance:{x0:-1144,x1:-1098,z0:1071,z1:1242}}
})
