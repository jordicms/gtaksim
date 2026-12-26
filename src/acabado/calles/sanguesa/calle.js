import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

export default boca({
 id:'sanguesa',nombre:'Carrer de García Sangüesa',caras:{...caras,...torres},vista,
 vias:[23957565],zona:[-1066,-1014,63,87],
 // Los datos no traen farolas en la calle: faroles de pared, estimados.
 apliques:[[-1058.4,80.24,-1.522],[-1015.09,82.23,-1.525],[-1035.7,67.02,1.612]],
 direccion:/Sangüesa, 12/
})
