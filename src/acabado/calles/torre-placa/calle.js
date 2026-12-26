import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {quiosco} from './quiosco.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// La plaza de la torre Sant Vicent y el paseo hasta el puente de Farcha. El
// pavimento, los pinos y la tarima son los de src/torreonView.js.
export default boca({
 id:'torre-placa',nombre:'Plaza de la Torre Sant Vicent',via:'Ferrandis Salvador',caras:quitando({...caras,...torres},dibujadas),
 vias:[169409377,106837217,106837212],zona:[-78,41,-72,152],suelo:{soloAceras:true},
 sin:quiosco,
 direccion:/Bernat Artola, 2(?!\d)|Ferrandis Salvador, [68](?!\d)/
})
