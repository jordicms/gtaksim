import {caras} from './caras.js'
import {formas} from '../casco/piezas.js'
import {lotsOf} from '../../../viario/lots.js'

// Carrer dels Dolors con su placeta, de Sant Tomàs a Quatre Camins: calzada de
// adoquín gris, cinta clara y aceras de losa rojiza con bandas. Los muebles son
// los de los datos medidos de la calle; farolas de columna oscuras como las de
// Sant Tomàs y bolardos negros lisos.
const muebles={
 formas,
 sitios({viario},dentro){
   const out=[]
   for(const lot of lotsOf(viario))for(const {kind,p,a,detail} of lot.sites){
     if(!dentro(p))continue
     if(kind==='bollard'&&detail!=='stone')out.push({tipo:'bolardoNegro',p,a})
     if(kind==='lantern')out.push({tipo:'farola',p,a,luz:true,quita:.27})
     if(kind==='tree')out.push({tipo:'alcorqueRas',p,a,arbol:true,y:.026})
   }
   return out
 }
}
export default {
 id:'dolors',nombre:'Carrer dels Dolors y su placeta',
 marco:{x0:-1092,x1:-975,z0:-234,z1:4},
 fachadas:{caras,marco:{x0:-1108,x1:-965,z0:-245,z1:16},mirar:{nombre:'Carrer dels Dolors',z0:-232,z1:-1}},
 suelo:{kind:'dolors',tramo:{x0:-1095,x1:-982,z0:-232,z1:3},acera:3.5,adoquin:['#bbbec2'],cintas:['#faf1dc'],losa:'rojiza',tono:'#e7b5a2'},
 mobiliario:{propias:muebles,tapas:true,senales:true},
 locales:{direccion:/(Dolors|Dolores|dolores), ?([1-9]\d?)(\D|$)/}
}
