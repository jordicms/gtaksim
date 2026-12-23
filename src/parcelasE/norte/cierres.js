// E norte · nueve casillas: X de -9 a -1 en Z 7. Mismas filas que limitesB4 y
// cortesB4. vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa, a
// qué calle da y dónde abre.
import {fila} from '../../parcelasC/casco/cierres.js'
import {vallas} from './vallas.js'
import {lindes,calles,cortesLindes} from './lindes.js'

// Tapia lisa entre las villas de la playa. No se ve desde la calle: estimada.
const tapia={source:'E',st:{muro:[1.587,.187,'#ebe5d8']}}
const lado=(v,calle='',j)=>v.frentes?.[j]??Object.entries(v.lados??{}).find(([k])=>calle.includes(k))?.[1]??v.st
export const limitesENorte=[...lindes].flatMap(([cp,[lines,gates,yards,,sides=[]]])=>{
 const v=vallas.get(cp)
 return [...lines.map((line,j)=>fila(cp,{...v,st:lado(v,calles.get(cp)?.[j],j)},line,j,gates,yards[j],'enorte')),
  ...sides.map((line,j)=>fila(cp,tapia,line,'m'+j,[],undefined,'enorte'))]
})
export const cortesENorte=cortesLindes
