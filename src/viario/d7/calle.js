import {norte,nacional,frares,xiva,tossalet,pista,anillo,gasolinera} from './secciones.js'

export function configura(plan){
 const r=id=>plan.runs.get(id)
 const carril=(id,d)=>{r(id).lane=r(id).guide=()=>d}
 carril(norte,1.8);carril(nacional,1.8)
 carril(frares,1.1)
 // Caminos de un solo carril para los dos sentidos.
 for(const id of [xiva,tossalet])carril(id,0)
 carril(pista,1.28)
 for(const id of [tossalet,...anillo])r(id).ground='#c9b99d'
 plan.singleLane=[[xiva],[tossalet]]
}
