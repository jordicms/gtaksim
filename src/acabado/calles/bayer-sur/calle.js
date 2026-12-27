import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {firme,muebles} from '../casco/bayer.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// Carrer Bayer, de Correus a la esquina con Sant Tomàs. En los datos este tramo
// no trae acera ni casa con la clase de vía del resto: se le reconoce por su
// número y la acera la pone el suelo nuevo.
export default {
 id:'bayer-sur',vista,nombre:'Carrer Bayer, tramo sur',
 marco:{x0:-931,x1:-908,z0:-468,z1:-358},
 fachadas:{caras:quitando({...caras,...torres},dibujadas),marco:{x0:-945,x1:-892,z0:-480,z1:-345},mirar:{nombre:'Carrer Bayer',z0:-468,z1:-345,
   // Pisos altos que asoman de lejos y el guion no alcanza a ver.
   tambien:{'-892.8,-400.7/-893.1,-403.5/5':0,'-893.1,-403.5/-893.4,-408.4/5':113,'-901.1,-461.2/-903.0,-461.4/6':94,'-900.6,-442.0/-900.8,-443.9/4':56,'-900.8,-443.9/-894.9,-444.3/4':0,'-894.1,-417.1/-894.4,-420.9/5':0}}},
 suelo:{...firme,tramo:{x0:-945,x1:-900,z0:-468,z1:-359.5},
   // Bandas de Sant Tomàs que asomaban por encima del adoquín en la esquina.
   limpiar:{z1:-468,areas:[[[-927.2,-468],[-926,-456],[-919.6,-456],[-920.9,-468]]]}},
 mobiliario:{propias:muebles,tapas:true,senales:true},
 locales:{direccion:/Bayer, (59|7\d|8\d|9\d|1\d\d)|Baier, 77/}
}
