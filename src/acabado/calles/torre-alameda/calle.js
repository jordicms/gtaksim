import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {quiosco} from '../torre-placa/quiosco.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// La alameda peatonal, del Passeig Marítim a la Corte. El suelo ya trae sus
// franjas y su canal: aquí no se rellena nada a los lados.
export default boca({
 id:'torre-alameda',vista,nombre:'Carrer de la Torre Sant Vicent, alameda',via:'Torre Sant Vicent',caras:{...caras,...torres},
 vias:[23921073],zona:[-179,-17,-82,-28],suelo:{soloAceras:true},
 // El quiosco acristalado del Torreón.
 sin:quiosco,
 direccion:/Torre Sant Vicent, [124](?!\d)/
})
