import {paseo} from './montar.js'
import {quitando} from '../bocas/boca.js'
import {conservan} from '../bocas/conservan.js'

// Un tramo del Passeig Marítim: todos comparten ficha y cada uno da su vía, sus
// límites y lo que tenga de particular.
//   cada       fajas intermedias del pavimento, en metros
//   cubos, papeleras   sitios vistos en las fotos: [z,d] y z de su farola
//   propio     generador con lo que solo tiene ese tramo
export const tramo=({id,nombre,via,z0,z1,caras,x0=-150,x1=20,fachadas,cada,cubos,papeleras,propio,...resto})=>({
 id,nombre,marco:{x0,x1,z0,z1},
 fachadas:{caras:quitando(caras,conservan),marco:{x0:x0-20,x1:x1+10,z0:z0-14,z1:z1+14},mirar:{nombre:via,trozos:true,apie:true,z0:z0-6,z1:z1+6,fondo:75},...fachadas},
 montar:paseo({z0,z1,cada,cubos,papeleras,propio}),
 ...resto
})
