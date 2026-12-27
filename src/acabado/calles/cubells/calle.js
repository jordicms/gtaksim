import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

export default boca({
 id:'cubells',nombre:'Carrer del Mestre Cubells',caras:{...caras,...torres},vista,
 vias:[23970101],zona:[-1068,-1014,138,159],
 // Los datos no traen farolas en la calle: faroles de pared, estimados.
 apliques:[[-1059.9,155.27,-1.518],[-1014.29,157.6,-1.511],[-1037.2,155.42,-1.531]],
 direccion:/Cubells, 10(?!\d)/
})
