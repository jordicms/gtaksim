// E centro · trece casillas: X de -8 a -1 en Z 8, y X de -5 a -1 en Z 9.
// Mismas filas que limitesB4 y cortesB4. vallas.js dice cómo es cada cierre y
// lindes.js, por dónde pasa, a qué calle da y dónde abre.
import {fila} from '../../parcelasC/casco/cierres.js'
import {vallas} from './vallas.js'
import {lindes,calles,cortesLindes} from './lindes.js'

const lado=(v,calle='')=>Object.entries(v.lados??{}).find(([k])=>calle.toLowerCase().includes(k.toLowerCase()))?.[1]??v.st
// Gimeno Tomás sube sobre un muro de contención que ya cierra la finca 4400
// hasta Z 1552 (src/viario/e2/muros.js). Sus siete primeros frentes sobran.
const conMuro=(cp,j)=>cp===4400&&j<7
export const limitesECentro=[...lindes].filter(([cp])=>vallas.has(cp)).flatMap(([cp,[lines,gates,yards]])=>{
 const v=vallas.get(cp)
 return lines.flatMap((line,j)=>conMuro(cp,j)?[]:[fila(cp,{...v,st:{hoja:[],...lado(v,calles.get(cp)?.[j])}},line,j,gates,yards[j],'centro')])
})
// Hotel Orange, frente a Gimeno Tomás: murete crema con machones y reja baja, y
// seto pasada la salida. Deja abiertas las dos bocas del vial y el paso de peatones.
const orange={source:'F',st:{muro:[.813,.213,'#e9dcc2'],reja:[.313,'barras','#cfc6b2',1.213],pilar:[.387,1.213,'#eee3cc',undefined,undefined,4.6],hoja:[]}}
const frente=[[[-554.3,1678.4],[-585.1,1662.9]],[[-528.4,1686.6],[-551.1,1679.7]],[[-479.6,1699.4],[-517.4,1689.7]]]
for(const [i,line] of frente.entries())limitesECentro.push(fila(4631,i<2?orange:vallas.get(4631),line,i+10,[],undefined,'centro'))
export const cortesECentro=cortesLindes
