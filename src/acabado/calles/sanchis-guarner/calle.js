import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Juan Carlos I a la avenida.
export default boca({
 id:'sanchis-guarner',nombre:'Carrer de Manuel Sanchis Guarner',via:'Sanchis Guarner',caras:{...caras,...torres},
 vias:[71810113],zona:[-475,-193,-1526,-1470],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:71810113,w:6.6,acera:0,p:[[-471,-1519.9],[-456.6,-1517.7],[-304.6,-1495.5],[-296.8,-1494.3],[-211.8,-1481.8],[-196.6,-1476.7]]}]}
})
