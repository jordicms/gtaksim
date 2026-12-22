import './bloques.js'
import './hileras.js'
import './villas.js'
import {filas} from './taller.js'

// Caras a las que el juego deducía una balconada entera: ya tienen las suyas.
const propias=new Set(['15310/2','15323/0','15324/3','15325/0'])
export const alzadosESur=filas().map(row=>propias.has(row[0]+'/'+row[1])?[...row.slice(0,4),{...row[4],ownTerraces:true}]:row)
