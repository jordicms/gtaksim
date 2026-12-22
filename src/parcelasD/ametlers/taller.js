// Fachadas de D · Ametlers y Cervantes con el mismo lenguaje del casco
// (parcelasC/casco/fachada.js) y el plano medido de esta zona.
import plano from './plano.js'
import {taller,lienzos,tinta} from '../../parcelasC/casco/fachada.js'
export {tinta}
const obra=taller(plano)
export const {lotes,filas}=obra
const rumbo=m=>m<45||m>=315?'n':m<135?'e':m<225?'s':'o'

// En un bloque exento cada lado es distinto. `lados` dice qué se ve mirando
// al norte, este, sur y oeste: letras para todas las plantas altas, un objeto
// {a,b,…} o una función del paño. `vol` puede traer los suyos por volumen.
export function finca(cp,fuente,s){
 const caras={...s.caras}
 for(const v of lotes.get(cp)??[]){
   const lados=s.vol?.[v.bu]?.lados??s.lados
   if(!lados||v.hecho)continue
   for(const r of lienzos(v)){
     let l=lados[rumbo(r.mira)]
     if(typeof l==='function')l=l(r,v)
     if(typeof l==='string'||Array.isArray(l))l={a:l}
     const k=v.bu+'/'+r.edges[0]
     if(l)caras[k]={...l,...caras[k]}
   }
 }
 return obra.finca(cp,fuente,{cubierta:true,...s,caras})
}
