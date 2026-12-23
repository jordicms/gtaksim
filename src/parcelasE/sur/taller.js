// Fachadas de E sur con el lenguaje del casco y el plano medido de la zona.
import plano from './plano.js'
import {exentos} from '../../parcelasD/exentos.js'
export {vanos,casa,tinta} from '../../parcelasD/exentos.js'
export const {lotes,filas,finca,marquesina,casita,pilares}=exentos(plano)
export const F='Catastro, foto de fachada de mayo de 2017, y ortofoto PNOA'
export const cada=(l,s)=>Object.fromEntries(l.map(b=>[b,s]))
// Los cuatro lados iguales, y un cuerpo bajo con una sola puerta a un lado.
export const lados=s=>({n:s,e:s,s,o:s})
export const cuarto=(lado,hueco,s={})=>({teja:undefined,franja:undefined,zocalo:undefined,remate:undefined,obra:undefined,...s,lados:{n:{b:''},e:{b:''},s:{b:''},o:{b:''},[lado]:{b:hueco}}})
// Un paño largo: algo en cada punta y ventanas iguales en medio.
export const entre=(r,punta,medio,paso)=>[punta,...Array(Math.max(1,Math.round((r.length-6)/paso))).fill(medio),punta].join(' ')
