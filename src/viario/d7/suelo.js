import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera,margenes} from '../trazos.js'
import {norte,nacional,frares,enlace,xiva,tossalet} from './secciones.js'

export function dibuja(view){
 if(!view.viario.runs.get(frares))return
 marcasLote(view)
 firmeSinAcera(view)
 const {marca,rumbo,cebreado}=trazos(view)
 // Eje continuo, carril central de giro y línea gruesa del carril de salida.
 marca(norte,0,{w:.14});marca(norte,3.35,{w:.2,a:721,b:773})
 marca(norte,-3.95,{w:.14,a:721,b:772});marca(norte,4,{w:.14,a:775,b:801})
 marca(norte,-3.6,{w:.3,trazo:1,paso:2,a:786,b:801})
 marca(nacional,0,{w:.14});marca(nacional,3.65,{w:.14,a:801,b:861})
 marca(nacional,-3.9,{w:.3,trazo:1,paso:2,a:801,b:861})
 marca(nacional,7.1,{w:.14,a:802,b:858});marca(nacional,-7.7,{w:.14,a:802,b:858})
 for(const d of [1.85,5.4])rumbo(nacional,816,d)
 for(const d of [-1.9,-5.8])rumbo(nacional,814,d,0,true)
 // Enlace: bordes blancos y cuña rayada antes de entrar en la Nacional.
 for(const d of [-2.1,2.1])marca(enlace,d,{w:.13,a:727,b:772})
 cebreado(enlace,772,784,-2.1,-3.2,{paso:1.7,sesgo:1})
 // Cuneta de grava de Frares y márgenes de tierra de los caminos.
 margenes(view,[[frares,-1,-1120,-1356,1.2],[xiva,-1,842,722,1.6],[xiva,1,842,722,1.2],
   [tossalet,-1,850,1079,.9],[tossalet,1,850,1079,.9]])
}
