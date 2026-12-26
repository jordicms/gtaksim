import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'

// Avinguda del Ferrocarril, de Joanot Martorell a Quatre Vents. A un lado, villas con jardín.
// Al otro, la antigua vía. La sección solo está medida hasta Z 720: de ahí al sur
// sigue con el mismo ancho, estimado.
export default tramo({
 id:'ferrocarril-z650',nombre:'Avinguda del Ferrocarril, Z 650 a 852',via:'del Ferrocarril',caras,
 zona:[-776,-722,650,852],relleno:1.5,
 vias:[24035564,224867482,971135157],
 suelo:{ejes:[
   {id:24035564,w:4.1,acera:0,p:[[-699.9,944.7],[-702.2,935.7],[-708.8,924.2],[-720.2,915.2],[-731.4,908.7],[-736.7,904.2],[-739.6,897.6],[-750.2,763.8],[-753.7,720]]},
   {id:224867482,w:4.4,acera:0,p:[[-733.6,880.5],[-736.1,842.8]]}]}
})
