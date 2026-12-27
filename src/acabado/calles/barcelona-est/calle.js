import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// La salida hacia Orpesa.
export default boca({
 id:'barcelona-est',nombre:'Avinguda de Barcelona, salida a Orpesa',via:'Avinguda de Barcelona',caras:quitando({...caras,...torres},dibujadas),
 vias:[519121768,215836453],zona:[157,418,-1962,-1816],suelo:{losa:'recuadros',soloAceras:true,hondo:3,ejes:[
   {id:519121768,w:6.6,acera:0,p:[[321.8,-1890.6],[268.5,-1873.7],[252.6,-1867.5],[157.2,-1821]]},
   {id:215836453,w:6.6,acera:0,p:[[413.1,-1955.9],[351.9,-1905.4],[339.9,-1897.1],[321.8,-1890.6]]}]}
})
