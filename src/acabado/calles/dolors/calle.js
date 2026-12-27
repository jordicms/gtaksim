import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {formas,vidrios,macetas} from '../casco/piezas.js'
import {terraza} from '../casco/terrazas.js'
import {lotsOf} from '../../../viario/lots.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// Carrer dels Dolors con su placeta, de Sant Tomàs a Quatre Camins: calzada de
// adoquín gris, cinta clara y aceras de losa rojiza con bandas. Los muebles son
// los de los datos medidos de la calle; farolas de columna oscuras como las de
// Sant Tomàs y bolardos negros lisos.
export const muebles={
 formas,vidrios,
 sitios({viario,evening,bayer},dentro){
   const out=macetas(bayer,dentro)
   for(const lot of lotsOf(viario))for(const {kind,p,a,detail} of lot.sites){
     if(!dentro(p))continue
     if(kind==='bollard'&&detail!=='stone')out.push({tipo:'bolardoNegro',p,a})
     if(kind==='lantern')out.push({tipo:'farola',p,a,luz:true,quita:.27})
     if(kind==='tree')out.push({tipo:'alcorqueRas',p,a,arbol:true,y:.026})
     if(kind==='stone')out.push({tipo:'bancoPiedra',p,a:a-Math.PI/2,quita:.6})
     if(kind==='bench')out.push({tipo:'banco',p,a:a-Math.PI/2,quita:1})
   }
   // La placeta la reparte src/evening.js.
   for(const {type,p:[x,z,g]} of evening?.items??[]){
     if(!dentro([x,z]))continue
     const t={p:[x,z],a:-g}
     if(type==='lamp')out.push({tipo:'columna',...t,luz:true,quita:.36})
     if(type==='sphere')out.push({tipo:'esfera',...t,quita:.05})
     if(type==='bench')out.push({tipo:'bancoPiedra',...t,quita:.75})
     if(type==='tree')out.push({tipo:'alcorqueRas',...t,arbol:true,y:.045})
   }
   return out
 }
}
export default {
 id:'dolors',vista,nombre:'Carrer dels Dolors y su placeta',
 marco:{x0:-1092,x1:-975,z0:-234,z1:4},
 fachadas:{caras:quitando({...caras,...torres},dibujadas),marco:{x0:-1108,x1:-965,z0:-245,z1:16},mirar:{nombre:'Carrer dels Dolors',z0:-232,z1:-1,
   // Pisos altos que asoman de lejos y el guion no alcanza a ver.
   tambien:{'-1066.3,-105.3/-1067.8,-97.4/5':0,'-987.2,-235.4/-990.2,-235.8/4':72,'-1027.4,-191.1/-1030.1,-188.1/3':0}}},
 suelo:{kind:'dolors',tramo:{x0:-1095,x1:-982,z0:-232,z1:3},acera:3.5,adoquin:['#bbbec2'],cintas:['#faf1dc'],losa:'rojiza',tono:'#e7b5a2',
   // Del lado de poniente, la placeta es de losa gris hasta las casas.
   tonoEn:(x,z)=>z>-172&&z<-118&&x< -1040-(z+166)*.43?'#e0d3be':undefined,
   // Rincón junto al hotel de la esquina, sin acera en los datos.
   explanadas:[{p:[[-984.15,-216.8],[-986.1,-217.7],[-986.6,-219.6],[-984.6,-221.8],[-984.15,-221.3]]}]},
 mobiliario:{propias:muebles,tapas:true,senales:true},
 terrazas:terraza({x0:-1090,x1:-1015,z0:-215,z1:0},true),
 locales:{direccion:/(Dolors|Dolores|dolores), ?([1-9]\d?)(\D|$)/}
}
