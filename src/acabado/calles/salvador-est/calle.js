import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'
import {masia} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'
import vista from './vista.js'

// Carles Salvador, de Leopoldo Querol a Évian. El juego pinta esta vía de corrido, sin medir: el eje es el de los datos.
export default tramo({
 id:'salvador-est',nombre:'Carrer de Carles Salvador, tramo este',via:'Carles Salvador',caras:quitando(caras,masia),vista,
 zona:[-897,-814,342,415],relleno:1.5,
 vias:[23946286],
 locales:{direccion:/Salvador, (7|11)(?!\d)/},
 suelo:{ejes:[{id:23946286,w:4.4,p:[[-897,399.3],[-885,401.1],[-876,394.7],[-862.2,383.6],[-851.5,376.7],[-837.2,369.4],[-823.2,362.8],[-814.9,356.3]]}]}
})
