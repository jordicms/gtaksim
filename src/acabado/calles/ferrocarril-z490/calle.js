import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// Avinguda del Ferrocarril, de Boniche a Joanot Martorell. A un lado, villas con jardín: no se
// pavimenta hasta la casa. Al otro, la antigua vía.
export default tramo({
 id:'ferrocarril-z490',nombre:'Avinguda del Ferrocarril, Z 490 a 650',via:'del Ferrocarril',caras:quitando(caras,dibujadas),
 zona:[-780,-732,490,650],relleno:1.5,
 vias:[563917383,563917387,563917394,971135155,971135157,563917389,563917390]
})
