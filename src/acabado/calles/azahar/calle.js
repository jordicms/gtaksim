import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'
import {frente} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'

// L'Azahar, junto a Jaume I.
export default tramo({
 id:'azahar',nombre:"Carrer de l'Azahar",via:"de l'Azahar",caras:quitando(caras,frente),
 zona:[-506,-420,1474,1507],relleno:1.5,
 vias:[24035715],
 locales:{direccion:/^(Carrer |C\/ )?Azahar/}
})
