import {tapiasComba,cortesComba} from './tapiasComba.js'
import {tapiasHilera,cortesHilera} from './tapiasHilera.js'
import {tapiasCasco,cortesCasco} from './tapiasCasco.js'

// B2 · -7,-2, -7,-1 y los jardines de las casillas del casco.
// Mismas filas que limitesB4 y cortesB4.
export const limitesB2=[
 ...tapiasComba,...tapiasHilera,...tapiasCasco
].map(row=>({b4:true,pierLip:.014,...row}))
export const cortesB2=[
 ...cortesComba,...cortesHilera,...cortesCasco
]
