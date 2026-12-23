import {caras} from './caras.js'

// Carrer Bayer, los 60 m que llegan a Sant Tomàs. Prueba de que una calle se
// activa con su ficha: lo que le falta está en docs/fidelidad/acabado-salida/bayer.md
export default {
 id:'bayer-sur',nombre:'Carrer Bayer, tramo sur',
 marco:{x0:-931,x1:-912,z0:-468,z1:-407},
 fachadas:{caras,marco:{x0:-945,x1:-898,z0:-480,z1:-395},mirar:{nombre:'Carrer Bayer',z0:-468,z1:-407}},
 suelo:{kind:'bayer',tramo:{x0:-945,x1:-900,z0:-468,z1:-407},acera:2.16,bordillos:['#b8b2a1']},
 mobiliario:{alcorques:true,tapas:true,bolardos:true,senales:true},
 locales:{direccion:/Bayer|Baier/}
}
