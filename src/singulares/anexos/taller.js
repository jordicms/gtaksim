import plano from './plano.js'
import cubiertas from './cubiertas.js'
import {barrio} from '../../parcelasG/taller.js'
import {lienzos} from '../../parcelasC/casco/fachada.js'
export {F,E,lados,ciego} from '../../parcelasG/taller.js'
const zona=barrio(plano),{lotes,filas}=zona
export {filas}
export const altos=new Map()
// Cuerpos traseros de una finca con la calle ya medida: mismo tono y material que su
// fachada, huecos de patio estimados y la cubierta con el color de la ortofoto.
//   tejas  cuerpos con tejado inclinado; los demás son terraza
//   alto   metros por planta, si la fachada medida los trae
//   vol    lo que cambia en un cuerpo suelto
export function resto(cp,fuente,{vol={},tejas=[],teja='ridge',alto,...s}){
 const propios={}
 for(const v of lotes.get(cp)){
  if(v.hecho)continue
  if(alto&&!v.volado)altos.set(v.bu,[v.levels,+(v.levels*alto).toFixed(2)])
  propios[v.bu]={...(cubiertas[v.bu]?{azotea:cubiertas[v.bu],barro:cubiertas[v.bu]}:{}),...vol[v.bu]}
 }
 // Los aleros dan a la calle: el tejado se orienta con el paño más largo que la mira.
 const calle=lotes.get(cp).filter(v=>!v.hecho).flatMap(lienzos).filter(r=>'sSt'.includes(r.c)).sort((a,b)=>b.length-a.length)[0]
 zona.finca(cp,fuente,{...(teja==='ridge'&&calle?{hilera:calle.mira}:{}),trim:'#efe8d8',v:'blanco',hoja:'persiana',p:'aluminio',baranda:'barras',hierro:'#3b3f42',liso:true,azotea:'#c9b7ab',
  b:'~V1.2',a:'~V1.2',bb:'~V1.2',aa:'~V1.2',bp:'~V1.1 P.85',ap:'~V1.1',hueco:2.6,...(tejas.length?{teja,tejas,caida:.16,alero:.3}:{}),...s,vol:propios})
}
