import './f1.js'
import {filas} from './taller.js'
export {pilares as pilaresFCentro} from './taller.js'

// Caras a las que el juego deducía una balconada entera: ya tienen las suyas.
const propias=new Set(['12081/1','12082/2','12085/1','12086/2','12090/1','12094/2','12099/2','12102/1','13028/1','13030/2','13032/1','13033/2'])
export const alzadosFCentro=filas().map(row=>propias.has(row[0]+'/'+row[1])?[...row.slice(0,4),{...row[4],ownTerraces:true}]:row)
