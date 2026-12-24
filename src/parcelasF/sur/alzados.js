import './g1.js'
import './g2.js'
import './g3.js'
import './g4.js'
import './g5.js'
import './g6.js'
import './g7.js'
import './g8.js'
import {filas} from './taller.js'
export {pilares as pilaresFSur} from './taller.js'

// Caras a las que el juego deducía una balconada entera: ya tienen las suyas.
const propias=new Set(['9702/1','10489/3','10543/6','12106/1','12111/1','12110/1','12113/2','12112/1'])
export const alzadosFSur=filas().map(row=>propias.has(row[0]+'/'+row[1])?[...row.slice(0,4),{...row[4],ownTerraces:true}]:row)
