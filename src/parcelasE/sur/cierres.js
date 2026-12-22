import {fila} from '../../parcelasC/casco/cierres.js'
import {vallas} from './vallas.js'
import {lindes,cortesLindes,calles} from './lindes.js'

// E sur · cinco casillas: X de -5 a -1 en Z 10.
// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
// Mismas filas que limitesB4 y cortesB4.
//
// El jardín 14736 (Ferrocarril, al sur de Z 1960) comparte valla con la finca
// vecina 4474, que queda fuera de las 167 casillas. Los dos siguen con la suya.
const compartidos=new Set([14736])
const valla=(cp,j)=>{const v=vallas.get(cp),[calle,st]=v.otra??[];return st&&calles.get(cp)?.[j]?.includes(calle)?{...v,st}:v}
export const limitesESur=[...lindes].flatMap(([cp,[lines,gates,yards]])=>lines.flatMap((line,j)=>compartidos.has(yards[j])?[]:[fila(cp,valla(cp,j),line,j,gates,yards[j],'e-sur')]))
export const cortesESur=cortesLindes
