import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// L'Estatut, de Sant Antoni a Cristóbal Colón.
export default tramo({
 id:'estatut-mig',nombre:'Carrer de l’Estatut, tramo central',via:"Estatut",caras:{...caras,...torres},
 zona:[-939,-897,20,157],relleno:1.5,
 vias:[23946322,105892229],
 locales:{direccion:/Estatut, (33|37|43)(?!\d)/,vueltas:['aula-side']}
})
