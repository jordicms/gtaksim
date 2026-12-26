import {caras} from './caras.js'
import {tramo} from '../maritim/tramo.js'
import {quitando} from '../bocas/boca.js'
import vista from './vista.js'

// De la plaza de la torre a Artola 13. Dos caras de torre se quedan con sus terrazas
// medidas (highBalconies.js): no tienen registro y la pared estimada las borraba.
const terrazas=['-65.4,-183.5/-60.6,-183.8/12','-96.9,-182.0/-96.5,-172.6/11']
export default tramo({id:'maritim-artola-sud',vista,nombre:'Passeig Marítim de Bernat Artola, del 13 al 28',via:'Bernat Artola',z0:-430,z1:-132,caras:quitando(caras,terrazas)})
