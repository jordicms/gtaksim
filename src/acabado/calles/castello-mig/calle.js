import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {bocas} from '../castello-nord/cruces.js'
import vista from './vista.js'
import {barbero} from './barbero.js'

// Avinguda de Castelló, de Colón al cruce de Il·lustració.
export default {
 id:'castello-mig',nombre:'Avinguda de Castelló, de Colón a Il·lustració',
 marco:{x0:-1034,x1:-978,z0:152,z1:286},vista,
 fachadas:{caras:{...caras,...torres},marco:{x0:-1060,x1:-955,z0:128,z1:310},mirar:{nombre:'Avinguda de Castelló',z0:146,z1:286}},
 suelo:{kind:'castello',tramo:{x0:-1024,x1:-982,z0:152,z1:286},acera:5,bordillos:['#a39888'],losa:'rosa',limpiar:{pintura:[bocas.colon,bocas.desert,bocas.albeniz]}},
 mobiliario:{farolas:'castello',bancos:'castello',alcorques:true,tapas:true,bolardos:true,senales:true},
 locales:{escaparate:true,direccion:/Castell[oó],? (19|2[135]|31|46|5\d)(?!\d)|Castell[oó], esquina con Il|^Desert, 2$|T[àa]rrega, 2[BC]$/,
   // Laterales de los locales de esquina.
   vueltas:['shopping-side','colchon-side','hung-side','sedano-puerta','sedano-lateral'],esquinas:['neutral','clinica-dental']},
 terrazas:{locales:{x0:-1024,x1:-982,z0:152,z1:286}},
 vida:{palomas:[[-1008,172,4],[-1003,265,4]],calzadas:{x0:-1024,x1:-982,z0:152,z1:286},vencejos:-1004},
 montar:barbero
}
