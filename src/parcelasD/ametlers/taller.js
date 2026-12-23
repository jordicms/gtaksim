// Fachadas de D · Ametlers y Cervantes con el mismo lenguaje del casco y el
// plano medido de esta zona.
import plano from './plano.js'
import {exentos} from '../exentos.js'
export {vanos,casa,tinta} from '../exentos.js'
export const {lotes,filas,finca,marquesina,casita,pilares}=exentos(plano)
