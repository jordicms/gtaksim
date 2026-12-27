import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 5 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-05',nombre:'Gran Avinguda Jaume I, Z -10 a 270',via:'Gran Avinguda Jaume I',caras:{...caras,...torres},vista,
 zona:[-468,-431,-10,270],relleno:1.5,suelo:{losa:'panos'},
 vias:[169409385,169409386,467794271,467794274,467794275,467794277,468909405,1017310423]
})
