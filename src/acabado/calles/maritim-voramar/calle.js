import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {montar,luces} from './hotel.js'
import vista from './vista.js'

// Extremo norte del paseo: la plaza del hotel Voramar, con su aparcamiento, el
// arranque de la Avinguda de Barcelona y la terraza. El hotel va aparte, en
// hotel.js. La terraza conserva sus mesas y sus sombrillas.
// El tramo final de Barcelona (866472330) lleva la loseta de la avenida: es de barcelona-baix.
const vias=[45561371,24030997,24030998,839714417,586081338]
export default {
 id:'maritim-voramar',nombre:'Passeig Marítim, plaza del Voramar',
 marco:{x0:-110,x1:22,z0:-1775,z1:-1670},vista,
 fachadas:{caras:{...caras,...torres},marco:{x0:-150,x1:40,z0:-1800,z1:-1655},mirar:{nombre:'Pilar Coloma',trozos:true,z0:-1760,z1:-1662,fondo:75}},
 suelo:{vias,tramo:{x0:-110,x1:22,z0:-1775,z1:-1668.6},soloAceras:true,
   // Isleta entre las dos calles y rincón junto a la tapia: en la ortofoto son losa.
   explanadas:[{p:[[-30.8,-1717.4],[-24,-1712.9],[-21.6,-1722.5],[-20.4,-1731.5],[-23.5,-1728.5]],alto:.07},{p:[[-34,-1707],[-28.6,-1708],[-26.8,-1700],[-27.6,-1695]],alto:.03}]},
 mobiliario:{tapas:true,senales:true,bolardos:true},
 montar,luces
}
