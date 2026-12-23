import {caras} from './caras.js'

// Avinguda de Castelló, de Il·lustració a Jutge Manuel Gual, con la plaza de les Corts.
export default {
 id:'castello-corts',nombre:'Avinguda de Castelló, les Corts Valencianes',
 marco:{x0:-1050,x1:-975,z0:286,z1:410},
 fachadas:{caras,marco:{x0:-1075,x1:-950,z0:262,z1:436},mirar:{nombre:'Avinguda de Castelló',z0:284,z1:409}},
 suelo:{kind:'castello',tramo:{x0:-1040,x1:-985,z0:286,z1:409},acera:12,bordillos:['#a39888']},
 mobiliario:{farolas:'castello',bancos:'castello',alcorques:true,tapas:true,bolardos:true,senales:true},
 locales:{direccion:/Castell[oó],? 6\d(?!\d)|^Av\. de Castell[oó]$|esquina con Jutge|Manuel Gual i Miravet, 2,|^Pere el Ceremonios, 2$|Corts Valencianes, sn$/},
 terrazas:{locales:{x0:-1045,x1:-985,z0:286,z1:409}},
 vida:{palomas:[[-1024,296,5],[-990,352,6]],calzadas:{x0:-1040,x1:-985,z0:286,z1:409},vencejos:-1014}
}
