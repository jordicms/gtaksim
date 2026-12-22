import {tapiasComba,cortesComba} from './tapiasComba.js'

// B2 · casillas -7,-2 y -7,-1.
// Mismas filas que limitesB4 y cortesB4.
export const limitesB2=[
 ...tapiasComba
].map(row=>({b4:true,pierLip:.014,...row}))
export const cortesB2=[
 ...cortesComba
]
