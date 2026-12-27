import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// Hasta donde empieza el paseo de Voramar.
export default boca({
 id:'barcelona-baix',nombre:'Avinguda de Barcelona, de Baladres a Voramar',via:'Avinguda de Barcelona',caras:quitando({...caras,...torres},dibujadas),
 vias:[866472330],zona:[-290,-70,-1670,-1400],suelo:{tramo:{x0:-290,x1:-14,z0:-1760,z1:-1400},losa:'recuadros',soloAceras:true,hondo:3}
})
