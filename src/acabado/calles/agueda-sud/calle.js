import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {quitando} from '../bocas/boca.js'

// El 21887 tiene su propio modelo aparte.
const aparte=['-1000.7,-478.9/-995.5,-486.2/1','-995.5,-486.2/-992.6,-490.5/1']

// Santa Àgueda, desde Sant Tomàs.
export default tramo({
 id:'agueda-sud',nombre:'Carrer de Santa Àgueda, tramo sur',via:"Santa Àgueda",caras:quitando({...caras,...torres},aparte),
 zona:[-1054,-951,-520,-385],relleno:1.5,
 // La Sentinella y la Mar a pie: faroles de pared, con el sitio estimado.
 apliques:[[-1003.69,-410.11,-1.759],[-988.15,-428.27,2.62],[-1016.45,-406.5,-1.739],[-1043.2,-425.6,2.501,2],[-948,-408.53,1.517,2]],
 vias:[23912576,23986201,46581987],
 locales:{direccion:/(Santa|Sta\.) Àgueda, [1289](?!\d)/}
})
