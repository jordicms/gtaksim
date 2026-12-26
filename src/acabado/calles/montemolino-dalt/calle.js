import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De la carretera del Desert a Alfons XIII y hasta la primera curva.
const calle=boca({
 id:'montemolino-dalt',nombre:'Avinguda de Montemolino, tramo norte',via:'Montemolino',caras:{...caras,...torres},
 vias:[33181252,1150499669],zona:[-1852,-1606,466,640],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
// Solo lo que da a la avenida: los chalés de detrás llevan el acabado ligero.
calle.fachadas.mirar.fondo=26
export default calle
