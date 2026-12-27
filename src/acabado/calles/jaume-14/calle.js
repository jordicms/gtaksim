import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 14 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-14',nombre:'Gran Avinguda Jaume I, Z 2510 a 2790',via:'Gran Avinguda Jaume I',caras,vista,
 zona:[-870,-732,2510,2790],relleno:1.5,suelo:{losa:'largos'},mirar:{fondo:34},
 vias:[467797000,467797002,467797003,467797004,1017310416,1017310417,1584703515],
 locales:{direccion:/(Jaume I|Gran Avenida), (289|295|364)(?!\d)|Salines de Santa Pola/,vueltas:['tauro-glass','cabana-grille','cabana-menu','pet-letters']}
})
