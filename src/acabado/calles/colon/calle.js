import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

export default boca({
 id:'colon',nombre:'Carrer de Cristóbal Colón',caras:quitando({...caras,...torres},dibujadas),
 vias:[23957571],zona:[-988,-926,143,168],
 direccion:/Colón, [123](?!\d)/
})
