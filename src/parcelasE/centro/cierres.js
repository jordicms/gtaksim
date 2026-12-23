// E centro · trece casillas: X de -8 a -1 en Z 8, y X de -5 a -1 en Z 9.
// Mismas filas que limitesB4 y cortesB4. vallas.js dice cómo es cada cierre y
// lindes.js, por dónde pasa, a qué calle da y dónde abre.
import {fila} from '../../parcelasC/casco/cierres.js'
import {vallas} from './vallas.js'
import {lindes,calles,cortesLindes} from './lindes.js'

const lado=(v,calle='')=>Object.entries(v.lados??{}).find(([k])=>calle.toLowerCase().includes(k.toLowerCase()))?.[1]??v.st
export const limitesECentro=[...lindes].filter(([cp])=>vallas.has(cp)).flatMap(([cp,[lines,gates,yards]])=>{
 const v=vallas.get(cp)
 return lines.map((line,j)=>fila(cp,{...v,st:{hoja:[],...lado(v,calles.get(cp)?.[j])}},line,j,gates,yards[j],'centro'))
})
export const cortesECentro=cortesLindes
