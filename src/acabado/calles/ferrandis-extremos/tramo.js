import {avenida} from '../ferrandis/montar.js'
import {plano} from './obra.js'
import {medir} from './fachadas.js'

// Los dos extremos de la avenida comparten ficha: cada tramo da su sitio, sus
// caras y los números de sus locales, para no quitárselos al vecino.
// `atras`: metros antes de z0 en los que aún hay caras suyas.
export const extremo=({id,nombre,x0,x1,z0,z1,caras,numeros,propio,atras=4,...resto})=>({
 id,nombre,marco:{x0,x1,z0,z1},
 fachadas:{caras,medir,marco:{x0:x0-15,x1:x1+15,z0:z0-atras,z1:z1+25},mirar:{nombre:'Ferrandis Salvador',trozos:true,z0,z1}},
 locales:{direccion:new RegExp('Ferrandis Salvador, ('+numeros+')(?!\\d)')},
 vida:{calzadas:{x0,x1,z0,z1}},
 montar:avenida({z0,z1,propio,perfil:plano}),
 ...resto
})
