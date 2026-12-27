import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../maritim/tramo.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// De la plaza de la torre a Artola 13.
export default tramo({id:'maritim-artola-sud',vista,nombre:'Passeig Marítim de Bernat Artola, del 13 al 28',via:'Bernat Artola',z0:-430,z1:-132,caras:quitando({...caras,...torres},dibujadas)})
