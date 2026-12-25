import {caras} from './caras.js'
import {quiosco} from '../torre-placa/quiosco.js'
import {quitando} from '../bocas/boca.js'
import {tramo} from '../maritim/tramo.js'
import vista from './vista.js'

// Del 36 de Bernat Artola a la plaza de la torre: cose con el paseo ya hecho.
export default tramo({id:'maritim-torre',vista,nombre:'Passeig Marítim de Bernat Artola, del 28 a la torre',via:'Ferrandis Salvador',z0:-132,z1:-72,caras:quitando(caras,quiosco),
 locales:{escaparate:true,direccion:/Bernat Artola, 36(?!\d)/}
})
