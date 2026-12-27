import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {muebles,luces} from './aplique.js'
import vista from './vista.js'

// Carrer de Sant Antoni, de Santa Àgueda al cruce de Sant Tomàs: asfalto y
// aceras estrechas de losa. Sus vías comparten clase con las de media zona, así
// que se le reconoce por el número.
export default {
 id:'sant-antoni',nombre:'Carrer de Sant Antoni',
 marco:{x0:-1056,x1:-884,z0:-628,z1:-508},vista,
 fachadas:{caras:{...caras,...torres},marco:{x0:-1068,x1:-872,z0:-645,z1:-500},mirar:{nombre:'Carrer de Sant Antoni',z0:-621,z1:-509}},
 suelo:{vias:[23912427,468723581],tramo:{x0:-1052,x1:-893,z0:-624,z1:-512},acera:1.6,losa:'grande',tono:'#d9d2c4',
   // Remate de la acera en el cruce con Sant Tomàs, donde los datos dejan un hueco.
   explanadas:[{p:[[-902.35,-519.6],[-901.45,-520.65],[-898.7,-518.85],[-899.4,-517.65]]},
     // Paso pavimentado entre los dos bloques de arriba, en gris en la ortofoto del PNOA.
     {p:[[-1019.9,-605.9],[-1007.6,-623.4],[-1000.2,-623.5],[-1014.9,-602.7]],tono:'#8b8a86'}]},
 mobiliario:{propias:muebles,tapas:true,senales:true},
 locales:{direccion:/Sant Antoni, \d/,vueltas:['siomara-cristal','siomara-puertas','puente-rejas','puente-paves','puente-11'],portales:['asador-placa','asador-menu','asador-portal','asador-pollos']},
 luces
}
