import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

export default boca({
 id:'mestre-segarra',vista,nombre:'Carrer del Mestre Segarra',caras:quitando({...caras,...torres},dibujadas),
 vias:[263078631],zona:[-984,-920,68,92],
 direccion:/^Mestre Segarra, [35](?!\d)|J\. Segarra, 7/
})
