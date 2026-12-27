import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {frente,dibujadas} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'
import vista from './vista.js'

// L'Estatut, de Sant Antoni a Cristóbal Colón.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-914.59,87.4,-3.047],[-929.85,151.6,0.092],[-910.34,52.77,-3.04],[-907.38,22.4,-3.048,2],[-915.16,103.8,-3.017,2],[-918.63,138.88,-3.053,2],[-922.12,70.7,0.086],[-927.37,124.66,0.092,2]],
 id:'estatut-mig',vista,nombre:'Carrer de l’Estatut, tramo central',via:"Estatut",caras:quitando({...caras,...torres},[...frente,...dibujadas]),
 zona:[-939,-897,20,157],relleno:1.5,
 vias:[23946322,105892229],
 suelo:{losa:'rojiza',tono:'#cbbdb2'},
 locales:{direccion:/Estatut, (33|37|43)(?!\d)/,vueltas:['aula-side']}
})
