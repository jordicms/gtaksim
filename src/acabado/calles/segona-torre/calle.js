import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'

// Viales interiores junto a la plaza de la Torre.
export default boca({
 id:'segona-torre',nombre:'Interior de la Torre Sant Vicent',via:'Passeig',caras,
 vias:[1006525326,1006525327],zona:[-182,-30,36,106],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:1006525326,w:2.75,acera:0,p:[[-30.1,38.1],[-35.3,38.5],[-119.3,45.8],[-156.4,53.8],[-180.7,52.9]]},
   {id:1006525327,w:2.75,acera:0,p:[[-43.4,91],[-56.2,92],[-84.4,97.1],[-113.8,102.8],[-132.1,105.4],[-137.5,105.7],[-144.2,104.1],[-147.3,101.6],[-151,95.4],[-153,90.2],[-155.1,84.8],[-157.2,79.2],[-160.9,69.7],[-162.5,65.6],[-160.6,59.7],[-158.5,56],[-156.4,53.8]]}]}
})
