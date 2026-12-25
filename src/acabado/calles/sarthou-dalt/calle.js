import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// El Ochentaynueve ya tiene su frente negro y rojo modelado: se queda como está.
// Del cruce con la avenida de Barcelona a la Font de la Bartola.
export default boca({
 id:'sarthou-dalt',vista,nombre:'Carrer de Carles Sarthou Carreres, de Barcelona a la Bartola',via:'Carles Sarthou',caras:{...caras,...torres},
 vias:[23958842,37524041],zona:[-822,-660,-632,-590],suelo:{soloAceras:true,hondo:3}
})
