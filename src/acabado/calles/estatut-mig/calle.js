import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {frente,dibujadas} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'
import vista from './vista.js'

// L'Estatut, de Sant Antoni a Cristóbal Colón.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras.
 apliques:[[-914.62,87.79,-3.047],[-907.53,23.99,-3.048],[-927.7,128.25,0.092],[-910.34,52.77,-3.04],[-916.71,108.89,-3.055],[-922.25,72.32,0.108]],
 id:'estatut-mig',vista,nombre:'Carrer de l’Estatut, tramo central',via:"Estatut",caras:quitando({...caras,...torres},[...frente,...dibujadas]),
 zona:[-939,-897,20,157],relleno:1.5,
 vias:[23946322,105892229],
 locales:{direccion:/Estatut, (33|37|43)(?!\d)/,vueltas:['aula-side']}
})
