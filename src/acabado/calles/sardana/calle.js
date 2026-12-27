import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// Entre Korinto y la avenida.
export default boca({
 id:'sardana',nombre:'Carrer de la Sardana',via:'Sardana',caras:quitando({...caras,...torres},dibujadas),
 vias:[356914243],zona:[-471,-323,-1338,-1282],suelo:{soloAceras:true,sinSolera:true,hondo:3},
 direccion:/De la Sardana 12/
})
