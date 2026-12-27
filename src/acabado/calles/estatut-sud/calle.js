import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {frente,dibujadas} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'
import vista from './vista.js'

// L'Estatut, de Cristóbal Colón a Albéniz.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-941.25,268.2,0.104],[-932.35,176.53,0.096],[-939.25,248.64,0.097,2],[-937.37,229.62,0.099],[-933.85,191.8,0.105]],
 id:'estatut-sud',vista,nombre:'Carrer de l’Estatut, tramo sur',via:"Estatut",caras:quitando({...caras,...torres},[...frente,...dibujadas]),
 zona:[-951,-911,157,280],relleno:1.5,
 vias:[23946322],
 // Sin eje medido en el registro: es el de los datos.
 suelo:{ejes:[{id:23946322,w:4.4,sinRigola:true,p:[[-937.4,276.7],[-936.4,267],[-931.1,216.4],[-925.6,164.1],[-924.8,156.6]]}]},
 locales:{direccion:/Estatut, 45(?!\d)/}
})
