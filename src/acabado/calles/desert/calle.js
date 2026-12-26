import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

export default boca({
 id:'desert',nombre:'Carrer del Desert',caras:{...caras,...torres},vista,
 vias:[586081324,38620392,23977070,23911012],zona:[-1084,-1022,204,232],
 // Los datos no traen farolas en la calle: faroles de pared, estimados.
 apliques:[[-1052.9,224.3,-1.571],[-1022.9,209.13,1.571],[-1076.2,209.33,1.571]],
 direccion:/^Desert, (2|7|11)(?!\d)/,vueltas:['kinesis-stone']
})
