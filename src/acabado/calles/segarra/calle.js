import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// Carrer Metge Segarra, de la plaça de la Font al Ajuntament: asfalto con
// aparcamiento a un lado y aceras estrechas de losa gris. Las farolas, los
// bancos y las palmeras de la Font son de la plaza, que va con Sant Tomàs.
// Cristalería El Canario: mirador corrido de madera en la planta de arriba.
const canario={upper:[],boxes:[[.5,5.62,.434,'#6a4029',1,1,'solana']],teja:true,eave:.3}
export default {
 id:'segarra',vista,nombre:'Carrer Metge Segarra',
 marco:{x0:-1082,x1:-984,z0:-276,z1:-258},
 fachadas:{caras:quitando({...caras,...torres},dibujadas),alzados:{'-1046.4,-263.9/-1040.6,-263.7/2':canario},marco:{x0:-1095,x1:-975,z0:-292,z1:-240},mirar:{nombre:'Metge Segarra',x0:-1072,x1:-975,z0:-290,z1:-240}},
 suelo:{kind:'font',tramo:{x0:-1082,x1:-986,z0:-280,z1:-258},losa:'grande',tono:'#d9d6d0',
   // Explanada de las palmeras, delante del Ajuntament. Los datos la dejan en
   // tierra; el despiece es estimado. Se mete un palmo bajo la acera: si no,
   // entre las dos asomaba una franja de tierra amarilla.
   explanadas:[{p:[[-1016,-270.6],[-1056,-272.4],[-1056.2,-278],[-1046.5,-278],[-1043,-286.6],[-1023.2,-278.4],[-1016,-276]]}]},
 mobiliario:{tapas:true,senales:true},
 locales:{direccion:/(Metge|Mestre) Segarra/}
}
