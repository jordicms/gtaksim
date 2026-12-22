import {tapiasComba,cortesComba} from './tapiasComba.js'
import {tapiasHilera,cortesHilera} from './tapiasHilera.js'

// B2 · casillas -7,-2 y -7,-1.
// Mismas filas que limitesB4 y cortesB4.
export const limitesB2=[
 ...tapiasComba,...tapiasHilera
].map(row=>({b4:true,pierLip:.014,...row}))
export const cortesB2=[
 ...cortesComba,...cortesHilera
]
