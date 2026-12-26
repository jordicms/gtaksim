import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {adoquinado} from '../casco/firme.js'
import {tramo} from '../terra/tramo.js'
import {dibujadas} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'

// Mossén Oliver, entre Sant Tomàs y les Oliveres.
export default tramo({
 id:'oliver',nombre:'Carrer de Mossén Oliver',via:"Mossén Oliver",caras:quitando({...caras,...torres},dibujadas),
 zona:[-1112,-972,-268,-162],relleno:1.5,
 vias:[23977033,23977069],
 locales:{direccion:/Mossèn Oliver, (4|14)(?!\d)/},
 suelo:adoquinado
})
