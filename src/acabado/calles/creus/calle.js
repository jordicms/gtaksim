import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {faroles} from '../sant-antoni/aplique.js'
import {formas,vidrios} from '../casco/piezas.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// Carrer de les Creus, de la iglesia a la plaça de l'Estació. El juego pinta sus
// tres vías de corrido, sin medir: los ejes de aquí son los de los datos.
// En los datos no hay ninguna farola de Bayer a la plaza: sitio, número y modelo
// de los faroles de pared son estimados.
const {muebles,luces}=faroles([[-954.58,-230.23,-1.312],[-932.26,-223.32,-1.37],[-887.61,-225.27,1.531,2],[-871.01,-226.09,1.516],[-854.52,-227.07,1.515]])
// Farola y bolardo negros de la acera sur, junto a la iglesia. Se ven en la foto de
// la calle; el sitio es bueno a un metro y el modelo de farola, el más parecido.
const postes=[{tipo:'columna',p:[-929.8,-227.9],a:0,luz:true},{tipo:'bolardoNegro',p:[-927.4,-227.7],a:0}]
const propias={formas:{...muebles.formas,columna:formas.columna,bolardoNegro:formas.bolardoNegro},vidrios:{...muebles.vidrios,columna:vidrios.columna},
 sitios:(v,dentro)=>[...muebles.sitios(v,dentro),...postes.filter(t=>dentro(t.p))]}
export default {
 id:'creus',vista,nombre:'Carrer de les Creus',
 marco:{x0:-958,x1:-848,z0:-236,z1:-205},
 fachadas:{caras:quitando({...caras,...torres},dibujadas),marco:{x0:-972,x1:-838,z0:-262,z1:-192},mirar:{nombre:'Carrer de les Creus',z0:-245,z1:-205,
   // Pisos altos que asoman de lejos y el guion no alcanza a ver.
   tambien:{'-882.3,-240.1/-881.9,-236.0/5':67,'-889.8,-238.2/-893.1,-238.1/5':77}}},
 suelo:{vias:[23946341,170564756,105892226],tramo:{x0:-968,x1:-846,z0:-240,z1:-206},acera:1.55,losa:'grande',tono:'#b5afa8',
   ejes:[
     {id:23946341,w:2.75,p:[[-973.2,-240.8],[-958,-236.8],[-932.2,-230.7],[-905.2,-223.7]]},
     {id:170564756,w:4.4,p:[[-905.4,-221.6],[-889.4,-222.1]]},
     {id:105892226,w:4.4,p:[[-889.4,-222.1],[-863.9,-223],[-858.5,-219.5],[-848.6,-210.1]]}
   ],
   // La rigola del sur cruzaba la calzada de la Plaça de l’Estació.
   limpiar:{rigolas:[[[-846.3,-210.7],[-850,-214.5]]]},
   // Franja de tierra entre la acera y la valla del parque.
   explanadas:[{p:[[-861,-216.9],[-851.1,-207.5],[-852.7,-205.8],[-862.6,-215.2]],alto:.012}]},
 mobiliario:{propias,tapas:true,senales:true},
 // El 5 y el 7 son viviendas: siguen con el dibujo del juego.
 locales:{direccion:/Les Creus, [289](\D|$)/,vueltas:['creus-2','casino-curtains','casino-hall','casino-steps']},
 luces:()=>[...luces(),[-929.8,4,-227.9,'farol']]
}
