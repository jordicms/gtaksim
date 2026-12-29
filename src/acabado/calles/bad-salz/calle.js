import {caras} from './caras.js'
import {adoquinado} from '../casco/firme.js'
import {tramo} from '../terra/tramo.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// Bad Salzdetfurth, de Sant Tomàs a les Oliveres.
export default tramo({
 id:'bad-salz',vista,nombre:'Carrer de Bad Salzdetfurth',via:"Bad Salzdetfurth",caras:quitando(caras,dibujadas),
 zona:[-1124,-985,-140,-99],relleno:1.5,
 vias:[23970225],
 locales:{direccion:/Salzdetfurth, (2|7|9|9B|11)(?!\d)/},
 suelo:adoquinado
})
