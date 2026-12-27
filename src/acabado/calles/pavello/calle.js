import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// Frente del pabellón municipal, en Mossén Elíes y la Torre Sant Vicent.
export default boca({
 id:'pavello',nombre:'Carrer de Mossén Elíes, pabellón',via:'Carrer',caras:quitando({...caras,...torres},dibujadas),
 vias:[23957917,297971729],zona:[-768,-680,-96,2],suelo:{tono:'#a08578'},
 direccion:/Elíes, 6(?!\d)/,portales:['elies-portal','elies-persiana']
})
