import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// Carrer Sant Tomàs entero, de la salida al cruce sur.
export default {
 id:'sant-tomas',vista,nombre:'Carrer Sant Tomàs',
 // Donde manda el acabado. Fuera se apaga poco a poco en 24 m.
 marco:{x0:-1085,x1:-865,z0:-535,z1:22},
 // Qué piezas no se ven desde cada trozo: scripts/acabado/oculto.mjs.
 fachadas:{
   caras:quitando({...caras,...torres},dibujadas),marco:{x0:-1055,x1:-835,z0:-565,z1:50},
   // Desde dónde mira scripts/acabado/fachadas.mjs para hacer la lista.
   mirar:{nombre:'Sant Tomàs',z0:-525,z1:14},
   // Lo que se eligió a mano en la casa de muestra; en el resto sale por sorteo.
   propias:{'-985.3,-190.2':{contador:.405,clima:[.235,1],encendidas:[2],recerco:true}}
 },
 suelo:{
   // Sus ejes son los de este tipo dentro del tramo. `manda` decide a favor de
   // esta calle dónde acaba su acera y empieza la de una que cruza.
   kind:'tomas',tramo:{x0:-1012,x1:-866,z0:-541,z1:23},manda:.6,acera:3.31,losa:'rosa',
   alcance:{x0:-1071,x1:-841,z0:-559,z1:46},
   // Plaça de la Font del Senyor y la boca de Metge Segarra: rosa sin franjas.
   llano:[{x0:-992,x1:-969,z0:-279,z1:-247}],
   // Donde se pisan los trazados de cuatro calles: todo asfalto, sin tapas.
   cruces:[[[-897.7,-513.3],[-895.7,-511.3],[-890.9,-509.4],[-879,-512.8],[-879.8,-515.0],[-880.7,-517.0],[-881.6,-519.1],[-882.7,-519.3],[-888.4,-518.0],[-888.8,-518.4],[-890.2,-520.1],[-890.9,-520.2]]],
   // Bandas y bordillos que se quitan de encima del asfalto, en el sur.
   limpiar:{z1:-359,areas:[[[-881,-511.4],[-876.6,-511.4],[-877.2,-514.6],[-878.1,-517.8],[-879.6,-521],[-883,-521]]],
     lineas:[{ancho:1.5,p:[[-883.2,-522.4],[-875.6,-528.5]]}],
     // Rigolas que quedaban sueltas en medio del cruce.
     rigolas:[[[-889.2,-518.1],[-887.7,-519.2]],[[-883.2,-523.1],[-876.4,-528.4]],[[-882.1,-518.6],[-879.8,-520.45]],[[-879.9,-513.8],[-876.8,-514.2]]]},
   // Matas y piedras de los solares: [x0,x1,z0,z1,cuántas].
   matas:[[-930,-866,-540,-486,430],[-1008,-930,-540,-430,150]],sinMatas:[[-901,-884,-528,-517]]
 },
 mobiliario:{farolas:'tomas',plaza:true,bancos:'tomas',bolardos:true,senales:true,alcorques:true,tapas:true},
 locales:{direccion:/Sant Tom|Santo Tom/,
   vueltas:['charquito-side','mamma-side','bazar-side','sabadell-side','seguros-side','marhhe-side','marhhe-return','chornet-tobacco'],esquinas:['fotoestudi-marti']},
 terrazas:{plan:'tomas',gente:'tomasGuests',locales:{x0:-1012,x1:-960,z0:-470,z1:30}},
 vida:{
   // Sitios donde se posan las palomas: la plaza, junto a los bancos y ante la
   // iglesia. No son obstáculos: levantan el vuelo antes de que llegues.
   palomas:[[-987,-260.5,7],[-968.4,-241,4],[-984.8,-205,4],[-969.8,-176,4],[-990.4,-96,4],[-977.5,-318,5],[-962.8,-352,4]],
   calzadas:{x0:-1050,x1:-900,z0:-440,z1:-20},vencejos:-977
 }
}
