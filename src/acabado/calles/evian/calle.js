import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {masia,dibujadas} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'

// Évian-les-Bains, de la plaza de les Corts a Miquel Peris.
export default tramo({
 id:'evian',nombre:'Carrer d’Évian-les-Bains',via:"d'Evian-les-Bains",caras:quitando({...caras,...torres},[...masia,...dibujadas]),
 zona:[-980,-816,309,357],relleno:1.5,
 vias:[374568960],
 // El juego la dibuja aparte y no trae eje medido: es el de los datos.
 suelo:{ejes:[{id:374568960,w:4.4,sinRigola:true,p:[[-825.5,329.3],[-879.2,334],[-891,335.1],[-903.3,336.2],[-942,339.6],[-999.3,344.8]]}]},
 locales:{direccion:/Évian-les-Bains, (2|4|19)(?!\d)/,vueltas:['uji-tienda']}
})
