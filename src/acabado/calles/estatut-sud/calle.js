import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {frente,dibujadas} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'
import vista from './vista.js'

// L'Estatut, de Cristóbal Colón a Albéniz.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras.
 apliques:[[-931.06,267.68,-3.033],[-938.34,239.41,0.096],[-933.18,185.44,0.105]],
 id:'estatut-sud',vista,nombre:'Carrer de l’Estatut, tramo sur',via:"Estatut",caras:quitando({...caras,...torres},[...frente,...dibujadas]),
 zona:[-951,-911,157,280],relleno:1.5,
 vias:[23946322],
 // Sin eje medido en el registro: es el de los datos.
 suelo:{ejes:[{id:23946322,w:4.4,sinRigola:true,p:[[-937.4,276.7],[-936.4,267],[-931.1,216.4],[-925.6,164.1],[-924.8,156.6]]}]},
 locales:{direccion:/Estatut, 45(?!\d)/}
})
