import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {bloques} from './bloques.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// Las torres de Les Agulles y sus bloques.
export default boca({
 id:'castell-montornes',vista,nombre:'Carrer del Castell de Montornés',via:'Castell de Montorn',caras:{...caras,...bloques,...torres},
 vias:[24000883],zona:[-388,-240,-745,-640],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24000883,w:4.4,acera:0,p:[[-245.5,-651.4],[-254.1,-655],[-283.8,-656.3],[-373.3,-660.5],[-379.6,-658.7]]}]}
})
