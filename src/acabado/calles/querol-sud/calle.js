import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {masia,dibujadas} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'
import vista from './vista.js'

// Leopoldo Querol, de Cristóbal Colón a Carles Salvador.
export default tramo({
 id:'querol-sud',vista,nombre:'Carrer de Leopoldo Querol, tramo sur',via:'Leopoldo Querol',caras:quitando({...caras,...torres},[...masia,...dibujadas]),
 // Donde los datos no traen farolas, faroles de pared: sitio y forma, estimados.
 apliques:[[-884.65,204.02,0.124],[-891.27,230.2,0.067],[-894.57,262.44,0.112],[-894.38,290.89,-0.707],[-884.75,347.1,-3.048],[-886.76,368.24,-3.046],[-881.73,272.78,-3.024],[-888.43,384.59,-3.051],[-878.46,260.3,-3.028],[-872.02,182.04,-3.044]],
 zona:[-912,-862,180,417],relleno:1.5,
 vias:[24011190,40850414],
 locales:{direccion:/Querol, (41|53|65)(?!\d)/}
})
