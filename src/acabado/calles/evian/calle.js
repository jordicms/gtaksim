import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {masia,dibujadas} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'
import vista from './vista.js'

// Évian-les-Bains, de la plaza de les Corts a Miquel Peris.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-947.62,333.24,1.49],[-962.9,334.51,1.471],[-977.9,335.83,1.496]],
 id:'evian',vista,nombre:'Carrer d’Évian-les-Bains',via:"d'Evian-les-Bains",caras:quitando({...caras,...torres},[...masia,...dibujadas]),
 zona:[-980,-816,309,357],relleno:1.5,
 vias:[374568960],
 // El juego la dibuja aparte y no trae eje medido: es el de los datos.
 suelo:{ejes:[{id:374568960,w:4.4,sinRigola:true,p:[[-825.5,329.3],[-879.2,334],[-891,335.1],[-903.3,336.2],[-942,339.6],[-999.3,344.8]]}],
   // El Passatge del Sagrat Cor, pavimentado de casa a casa. Sigue en Músic Albéniz.
   explanadas:[{p:[[-944.9,309],[-934.8,309],[-935.7,319.4],[-934.4,322.9],[-936.3,324.6],[-937,332.4],[-947,332.6],[-945.8,319.6]]}]},
 locales:{direccion:/Évian-les-Bains, (2|4|19)(?!\d)/,vueltas:['uji-tienda']}
})
