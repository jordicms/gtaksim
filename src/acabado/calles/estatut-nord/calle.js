import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// L'Estatut, de la plaza a Sant Antoni.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras.
 apliques:[[-898.68,-105.7,-3.049],[-903.67,-26.43,-3.043],[-901.07,-51.4,-3.062],[-904.87,-2.84,-3.042]],
 id:'estatut-nord',vista,nombre:'Carrer de l’Estatut, tramo norte',via:"Estatut",caras:{...caras,...torres},
 zona:[-925,-885,-128,20],relleno:1.5,
 vias:[105892229],
 locales:{direccion:/Estatut, (4|7|8|11|14|17)(?!\d)|esquina con Estatut/}
})
