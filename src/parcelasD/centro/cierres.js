// D centro y Frares · doce casillas: X de -5 a 0 en Z 3, X de -9 a -6 en Z 4, y X -9 y -8 en Z 5.
// Mismas filas que limitesB4 y cortesB4. vallas.js dice cómo es cada cierre y
// lindes.js, por dónde pasa, a qué calle da y dónde abre.
import {fila} from '../../parcelasC/casco/cierres.js'
import {corre} from '../../calleviva/portones.js'
import {vallas} from './vallas.js'
import {lindes,calles,cortesLindes} from './lindes.js'

const lado=(v,calle='')=>Object.entries(v.lados??{}).find(([k])=>calle.toLowerCase().includes(k.toLowerCase()))?.[1]??v.st
export const limitesDCentro=corre('centro',lindes).flatMap(([cp,[lines,gates,yards]])=>{
 const v=vallas.get(cp)
 return lines.map((line,j)=>fila(cp,{...v,st:{hoja:[],...lado(v,calles.get(cp)?.[j])}},line,j,gates,yards[j],'centro'))
})
export const cortesDCentro=cortesLindes
