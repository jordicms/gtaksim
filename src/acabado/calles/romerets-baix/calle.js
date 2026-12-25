import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// El tramo largo hacia el mar.
export default boca({
 id:'romerets-baix',vista,nombre:'Carrer dels Romerets, de la rotonda al final',via:'Romerets',caras:{...caras,...torres},
 vias:[52099244,586081292,586081104,586081291],zona:[-616,-512,356,760],suelo:{soloAceras:true,hondo:3}
})
