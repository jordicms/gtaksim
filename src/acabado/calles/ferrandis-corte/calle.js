import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {colores} from './colores.js'
import {quitando} from '../bocas/boca.js'
import {extremo} from '../ferrandis-extremos/tramo.js'
import vista from './vista.js'

// De la rotonda del Torreón a Z 397, donde ya seguía el acabado.
export default extremo({id:'ferrandis-corte',vista,nombre:'Avinguda de Ferrandis Salvador, Z 152 a 397',x0:-240,x1:-50,z0:152,z1:396.6,numeros:'15|16',caras:quitando({...caras,...torres},colores)})
