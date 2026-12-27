import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {firme,muebles} from '../casco/bayer.js'
import {terraza} from '../casco/terrazas.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// Carrer Bayer, de la Pau a Correus, con la plaza de la iglesia y el teatro.
export default {
 id:'bayer-nord',vista,nombre:'Carrer Bayer, de la Pau a Correus',
 marco:{x0:-922,x1:-893,z0:-359,z1:-124},
 fachadas:{caras:quitando({...caras,...torres},dibujadas),marco:{x0:-935,x1:-882,z0:-370,z1:-112},mirar:{nombre:'Carrer Bayer',z0:-345,z1:-124,
   // Pisos altos que asoman de lejos y el guion no alcanza a ver.
   tambien:{'-900.5,-200.5/-895.4,-199.3/4':0,'-919.2,-303.1/-919.0,-299.1/4':0,'-889.7,-235.6/-889.8,-238.2/5':66,'-897.8,-235.2/-897.9,-237.6/6':0}}},
 suelo:{...firme,tramo:{x0:-930,x1:-890,z0:-359.5,z1:-124}},
 mobiliario:{propias:muebles,tapas:true,senales:true},
 terrazas:terraza({x0:-930,x1:-886,z0:-262,z1:-122}),
 locales:{direccion:/(Bayer|Baier), ([1-5]?\d|6\d)(\D|$)|Les Creus, 6/,vueltas:['sapa-entrada','pimienta-side','mejillon-side']}
}
