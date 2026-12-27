import {corridas} from './corridas.js'
import {volumen} from './volumen.js'
import {fotos} from './fotos.js'
import {faroles} from '../sant-antoni/aplique.js'
import {quitando} from '../bocas/boca.js'
import {conservan} from '../bocas/conservan.js'

// Lo que comparten las calles del lado de tierra: la plaza de la Estación, Pérez
// Bayer, Ferrocarril, Jaume I y las que salen de ellas. El juego ya trae medida
// su sección; aquí solo se dice de quién es cada vía y qué acabado lleva.
//   zona      [x0,x1,z0,z1] de la calzada y sus aceras
//   via       nombre de la vía desde la que se mira; `mirar` afina el tramo
//   caras     las de caras.js, más las torres que asoman de lejos
//   alzados   fachadas que el registro no tiene, apuntadas a mano
//   relleno   metros entre la acera y la casa que se pavimentan. Con jardines, 0
//   locales   direccion, vueltas… Los portales y viviendas entran siempre
//   apliques  faroles de pared estimados, donde los datos no traen farolas
export const tramo=({id,nombre,via,mirar,caras,vista,vias,zona:[x0,x1,z0,z1],fondo=18,relleno=13,suelo,mobiliario,locales,apliques=[],alzados,...resto})=>{
 const {muebles,luces}=faroles(apliques)
 caras=quitando(caras,conservan)
 return {
   id,nombre,marco:{x0,x1,z0,z1},vista,
   fachadas:{caras,alzados:{...corridas,...volumen,...fotos,...alzados},marco:{x0:x0-fondo,x1:x1+fondo,z0:z0-fondo,z1:z1+fondo},mirar:{nombre:via??nombre,trozos:true,x0:x0-2,x1:x1+2,z0:z0-2,z1:z1+2,...mirar}},
   // Donde los datos no traen acera, como en una mediana o contra la vía, no se inventa.
   suelo:{vias,tramo:{x0,x1,z0,z1},soloAceras:true,relleno,...suelo},
   mobiliario:{...apliques.length&&{propias:muebles},alcorques:true,tapas:true,senales:true,bolardos:true,...mobiliario},
   ...locales&&{locales:{escaparate:true,portales:true,...locales}},
   ...apliques.length&&{luces},
   ...resto
 }
}
