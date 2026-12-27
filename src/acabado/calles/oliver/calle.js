import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {adoquinado} from '../casco/firme.js'
import {tramo} from '../terra/tramo.js'
import {dibujadas} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'

// Mossén Oliver, entre Sant Tomàs y les Oliveres.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras.
 apliques:[[-1053.6,-239.89,1.586],[-1004.5,-254.9,0.039],[-1016.0,-239.88,1.642],[-1065.46,-211.22,-2.313],[-1069.31,-234.11,1.67],[-1033.49,-227.92,-1.643]],
 id:'oliver',nombre:'Carrer de Mossén Oliver',via:"Mossén Oliver",caras:quitando({...caras,...torres},dibujadas),
 zona:[-1112,-972,-268,-162],relleno:1.5,
 vias:[23977033,23977069],
 locales:{direccion:/Mossèn Oliver, (4|14)(?!\d)/},
 suelo:adoquinado
})
