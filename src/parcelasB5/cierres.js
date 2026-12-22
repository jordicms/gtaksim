import {limitesNorte,cortesNorte} from './norte/cierres.js'
import {limitesSur,cortesSur} from './sur/cierres.js'

// B5 · casillas -1,-2, 0,-2, 0,-1, -1,1 y 0,1.
// Mismas filas que limitesB4 y cortesB4.
export const limitesB5=[...limitesNorte,...limitesSur].map(row=>({b4:true,pierLip:.014,...row}))
export const cortesB5=[...cortesNorte,...cortesSur]
