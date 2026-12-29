import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// El bloque de terrazas de la esquina con Bad Salz no tiene registro de fachada.
// Como lo dibujaba el juego: cada tres huecos uno ancho, todos con su balaustrada.
// El reparto es estimado.
const terrazas=n=>{
 const t=j=>(j+.5)/n,ancho=j=>j%3===1
 return {tone:'#f1ede3',trim:'#e9e1d2',belt:'#e4dbca',
   upper:Array.from({length:n},(_,j)=>[t(j),ancho(j)?2.5:1.45,'vidrio',.12,2.4]),
   rails:Array.from({length:n},(_,j)=>[t(j),ancho(j)?2.95:1.85,.42,'balaustre','#ece5d8',1,4])}
}
const bloque={'-1132.6,-66.8/-1119.6,-119.2/5':terrazas(16),'-1121.4,-60.0/-1131.0,-63.6/5':terrazas(3),
 '-1131.0,-63.6/-1132.6,-66.8/5':terrazas(1),'-1119.4,-68.0/-1121.4,-60.0/5':{rows:undefined,...terrazas(2)}}

// Les Oliveres, de Metge Segarra hacia el sur.
export default tramo({
 id:'oliveres-nord',vista,nombre:'Carrer de les Oliveres, tramo norte',via:"de les Oliveres",caras:quitando(caras,dibujadas),
 zona:[-1163,-1077,-275,-30],relleno:1.5,
 vias:[23958107,586081335,937546256],
 alzados:bloque,
 locales:{direccion:/Oliveres, (19|21|23)(?!\d)/,vueltas:['nou-side','arbas-side','dinamic-side','tucolada-glass']}
})
