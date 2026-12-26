import {caras} from './caras.js'
import {bloques} from './bloques.js'
import {boca} from '../bocas/boca.js'

// De Bisbe Serra a València, con los bloques de nueve plantas.
export default boca({
 id:'oviedo',nombre:'Carrer de la Mare Maria Antònia de Oviedo',via:'Antonia de Oviedo',caras:{...caras,...bloques},
 vias:[24030818],zona:[-402,-290,-1232,-1104],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24030818,w:4.4,acera:0,p:[[-356.7,-1104.3],[-330.7,-1176.6],[-331,-1183.2]]}]}
})
