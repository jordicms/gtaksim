import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// Leopoldo Querol, de la Estación a Cristóbal Colón.
export default tramo({
 id:'querol-nord',vista,nombre:'Carrer de Leopoldo Querol, tramo norte',via:'Leopoldo Querol',caras:quitando({...caras,...torres},dibujadas),
 // Donde los datos no traen farolas, faroles de pared: sitio y forma, estimados.
 apliques:[[-862.4,-8.47,0.088],[-855.11,14.97,-3.029],[-857.9,42.49,-3.042],[-861.83,106.69,-3.065],[-878.39,144.51,0.083],[-870.85,170.1,-3.044],[-857.27,77.69,-3.076,2],[-875.12,113.7,0.088]],
 zona:[-890,-837,-72,180],relleno:1.5,
 vias:[24011190],
 locales:{direccion:/Querol, (3|18|27|28|29|33)(?!\d)/,vueltas:['cebo-side']}
})
