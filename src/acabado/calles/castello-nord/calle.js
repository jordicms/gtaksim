import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {bocas,bandas} from './cruces.js'
import vista from './vista.js'

// Avinguda de Castelló, de Quatre Camins a Cristóbal Colón: el tramo con más comercios.
export default {
 id:'castello-nord',nombre:'Avinguda de Castelló, de Quatre Camins a Colón',
 marco:{x0:-1024,x1:-970,z0:8,z1:152},vista,
 fachadas:{caras:{...caras,...torres},marco:{x0:-1050,x1:-950,z0:-12,z1:176},mirar:{nombre:'Avinguda de Castelló',z0:0,z1:152}},
 suelo:{kind:'castello',tramo:{x0:-1016,x1:-976,z0:13,z1:152},acera:4.6,bordillos:['#a39888'],losa:'rosa',limpiar:{areas:[bandas.sanguesa],pintura:[bocas.segarra,bocas.colon]}},
 mobiliario:{farolas:'castello',bancos:'castello',alcorques:true,tapas:true,bolardos:true,senales:true},
 locales:{escaparate:true,direccion:/Castell[oó],? ([1-9]|1[0-7]|2[0248]|30|38|42)(?!\d)/,
   // Laterales de los locales de esquina.
   vueltas:['kailani-side','phone-side','roots-side']},
 terrazas:{locales:{x0:-1016,x1:-976,z0:13,z1:152}},
 vida:{palomas:[[-998.6,41,4],[-989.6,94,4],[-1002.8,136,3]],calzadas:{x0:-1016,x1:-976,z0:10,z1:152},vencejos:-996}
}
