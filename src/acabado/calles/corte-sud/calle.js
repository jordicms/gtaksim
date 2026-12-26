import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {colores} from '../ferrandis-corte/colores.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De la plaza de la torre a Ferrandis Salvador.
export default boca({
 id:'corte-sud',vista,nombre:'Carrer de la Corte, de la plaza a Ferrandis',via:'la Corte',caras:{...caras,...torres},sin:colores,
 vias:[24842278,499525337,586081284],zona:[-245,-188,176,372],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:499525337,w:4.4,acera:0,p:[[-191.5,346.6],[-203.6,345.7],[-209.2,343.7]]},
   {id:586081284,w:4.4,acera:0,p:[[-201.7,366.2],[-209.2,343.7]]}]}
})
