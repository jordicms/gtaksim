import './grandes.js'
import {filas,lotes} from './taller.js'
import {alzadosFabrica} from './fabrica.js'
import {teja} from '../parcelasG/taller.js'
// La nave verde y el almacén de riego llevan chapa a dos aguas, no teja.
const naves=new Set([4,45].flatMap(cp=>lotes.get(cp).map(v=>v.bu)))
const chapa=([bu,...r])=>naves.has(bu)&&r.at(-1).ridge?[bu,...r.slice(0,-1),{...r.at(-1),ridge:Object.assign([...r.at(-1).ridge],{8:'persiana'})}]:[bu,...r]
export const alzadosGrandes=[...filas().map(teja).map(chapa),...alzadosFabrica]
