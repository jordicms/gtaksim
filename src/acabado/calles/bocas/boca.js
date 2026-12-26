import {faroles} from '../sant-antoni/aplique.js'
import {conservan} from './conservan.js'

// Una bocacalle de la Avinguda de Castelló: la manzana que se ve desde la
// avenida, con el firme, las fachadas y los locales de siempre. Todas comparten
// ficha; cada una da su vía, sus límites y sus locales.
//   zona      [x0,x1,z0,z1] de la calzada y sus aceras
//   vista     lista de lo que no se ve, de oculto.mjs
//   sin       caras que se quedan con el dibujo de siempre, porque la casa está
//             modelada aparte y el muro nuevo la taparía
//   vueltas   costados del propio comercio
//   portales  paños de portal, garaje o vivienda: se levantan con un zaguán vacío
//   propios   sus edificios, si es de torres; de los demás solo entra lo que da a
//             la calle, a menos de `vecinas` metros (15). Evita que no quepa todo
//   campo     fuera de la ciudad: los caminos siguen de tierra, sin aceras ni
//             tapas inventadas
//   piedra    color real de su zócalo de piedra: los datos lo guardan aclarado
//   apliques  faroles de pared estimados, donde los datos no traen farolas
export const quitando=(caras,sin)=>Object.fromEntries(Object.entries(caras).filter(([k])=>!sin.includes(k)))
export const boca=({id,nombre,via,caras:vistas,sin=[],vista,vias,zona:[x0,x1,z0,z1],suelo,direccion,vueltas,esquinas,portales,apliques=[],propios,vecinas,campo,piedra})=>{
 const {muebles,luces}=faroles(apliques),fondo=14,caras=quitando(vistas,[...sin,...conservan])
 const propias=piedra&&{propias:Object.fromEntries(Object.keys(caras).map(k=>[k.split('/')[0],{piedra}]))}
 return {
   id,nombre,marco:{x0,x1,z0,z1},vista,
   fachadas:{caras,...propias,marco:{x0:x0-fondo,x1:x1+fondo,z0:z0-fondo,z1:z1+fondo},mirar:{nombre:via??nombre,trozos:true,x0:x0-2,x1:x1+2,z0:z0-4,z1:z1+4,...propios&&{propios,vecinas}}},
   suelo:{vias,tramo:{x0,x1,z0,z1},...campo&&{campo,soloAceras:true,sinSolera:true,acera:0},...suelo},
   mobiliario:{...apliques.length&&{propias:muebles},tapas:!campo,senales:true,bolardos:true},
   ...direccion&&{locales:{escaparate:true,direccion,vueltas,esquinas,portales}},
   ...apliques.length&&{luces}
 }
}
