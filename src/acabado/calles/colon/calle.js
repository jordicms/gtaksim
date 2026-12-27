import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

export default boca({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-937.4,165.49,-1.517],[-961.73,148.36,1.623,2]],
 id:'colon',vista,nombre:'Carrer de Cristóbal Colón',caras:quitando({...caras,...torres},dibujadas),
 vias:[23957571],zona:[-988,-926,143,168],
 direccion:/Colón, [123](?!\d)/
})
