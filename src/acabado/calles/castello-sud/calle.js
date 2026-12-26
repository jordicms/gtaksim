import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {farolas,luces} from './farolas.js'
import vista from './vista.js'

// Avinguda de Castelló, de les Corts a la rotonda de la salida sur.
export default {
 id:'castello-sud',nombre:'Avinguda de Castelló, salida sur',
 marco:{x0:-1056,x1:-995,z0:410,z1:572},vista,
 fachadas:{caras:{...caras,...torres},marco:{x0:-1085,x1:-965,z0:390,z1:600},mirar:{nombre:'Avinguda de Castelló',z0:409,z1:572}},
 suelo:{kind:'b1',vias:[202962513],soloAceras:true,tramo:{x0:-1052,x1:-1008,z0:409,z1:572},acera:3},
 mobiliario:{alcorques:true,tapas:true,bolardos:true,senales:true,propias:farolas},
 luces,
 locales:{escaparate:true,direccion:/Castell[oó],? 45(?!\d)/,
   // Laterales de los locales de esquina.
   vueltas:['mara-ventana','mara-ventanas']},
 vida:{calzadas:{x0:-1050,x1:-1000,z0:409,z1:572},vencejos:-1024}
}
