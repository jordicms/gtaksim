import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {adoquinado} from '../casco/firme.js'
import {tramo} from '../terra/tramo.js'
import {dibujadas} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'

// Mossén Oliver, entre Sant Tomàs y les Oliveres.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-1053.6,-239.89,1.586],[-1004.33,-259.69,0.039],[-1066.93,-233.87,1.67],[-1009.47,-245.4,0.039],[-1044.89,-226.07,-1.632],[-1029.58,-227.17,-1.642],[-1012.57,-229.79,-2.211],[-1064.87,-211.76,-2.313,2],[-992.99,-245.5,-1.495]],
 id:'oliver',nombre:'Carrer de Mossén Oliver',via:"Mossén Oliver",caras:quitando({...caras,...torres},dibujadas),
 zona:[-1112,-972,-268,-162],relleno:1.5,
 vias:[23977033,23977069],
 locales:{direccion:/Mossèn Oliver, (4|14)(?!\d)/},
 suelo:adoquinado
})
