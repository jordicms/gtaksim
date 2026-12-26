import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// Hasta donde empieza el paseo de Voramar.
export default boca({
 id:'barcelona-baix',vista,nombre:'Avinguda de Barcelona, de Baladres a Voramar',via:'Avinguda de Barcelona',caras:{...caras,...torres},
 vias:[866472330],zona:[-290,-70,-1670,-1400],suelo:{soloAceras:true,hondo:3}
})
