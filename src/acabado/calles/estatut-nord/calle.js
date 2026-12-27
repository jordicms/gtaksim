import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// L'Estatut, de la plaza a Sant Antoni.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-900.18,-89.3,-3.056],[-898.65,-106.1,-3.049,2],[-900.49,-57.41,-3.042],[-904.6,-6.03,-3.042],[-909.87,-40.92,0.09,2]],
 id:'estatut-nord',vista,nombre:'Carrer de l’Estatut, tramo norte',via:"Estatut",caras:{...caras,...torres},
 zona:[-925,-885,-128,20],relleno:1.5,
 vias:[105892229],
 suelo:{losa:'rojiza',tono:'#cdb9ae'},
 locales:{direccion:/Estatut, (4|7|8|11|14|17)(?!\d)|esquina con Estatut/}
})
