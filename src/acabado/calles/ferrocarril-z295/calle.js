import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// Avinguda del Ferrocarril, de Évian a Boniche. A un lado, villas con jardín: no se
// pavimenta hasta la casa. Al otro, la antigua vía.
export default tramo({
 id:'ferrocarril-z295',nombre:'Avinguda del Ferrocarril, Z 295 a 490',via:'del Ferrocarril',caras:quitando({...caras,...torres},dibujadas),
 zona:[-800,-742,295,490],relleno:1.5,
 vias:[563917383,563917387,563917394,971135155,971135157,563917389,563917390]
})
