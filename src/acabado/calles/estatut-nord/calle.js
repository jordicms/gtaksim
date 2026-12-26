import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// L'Estatut, de la plaza a Sant Antoni.
export default tramo({
 id:'estatut-nord',vista,nombre:'Carrer de l’Estatut, tramo norte',via:"Estatut",caras:{...caras,...torres},
 zona:[-925,-885,-128,20],relleno:1.5,
 vias:[105892229],
 locales:{direccion:/Estatut, (4|7|8|11|14|17)(?!\d)|esquina con Estatut/}
})
