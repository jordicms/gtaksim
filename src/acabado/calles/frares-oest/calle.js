import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'
import {frente} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'

// Els Frares, de la N-340 a Ferrocarril.
export default tramo({
 id:'frares-oest',nombre:'Carrer dels Frares, tramo oeste',via:"Carrer dels Frares",caras:quitando(caras,frente),
 zona:[-1062,-700,860,958],relleno:1.5,
 vias:[224867479],
 locales:{direccion:/Frares$/}
})
