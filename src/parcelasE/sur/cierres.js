import {fila} from '../../parcelasC/casco/cierres.js'
import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'

// E sur · cinco casillas: X de -5 a -1 en Z 10.
// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
// Mismas filas que limitesB4 y cortesB4.
export const limitesESur=[...lindes].flatMap(([cp,[lines,gates,yards]])=>lines.map((line,j)=>fila(cp,vallas.get(cp),line,j,gates,yards[j],'e-sur')))
export const cortesESur=cortesLindes
