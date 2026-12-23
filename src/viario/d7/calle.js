import {norte,nacional,frares,xiva,tossalet,pista,anillo,gasolinera} from './secciones.js'

export function configura(plan){
 const r=id=>plan.runs.get(id)
 const carril=(id,d)=>{r(id).lane=r(id).guide=()=>d}
 carril(norte,1.8);carril(nacional,1.8)
 carril(frares,1.15)
 // Xiva es de un solo carril. En el Tossalet se cruzan dos coches despacio,
 // salvo en los codos: se pasa por turno desde Frares hasta el segundo.
 carril(xiva,0);carril(tossalet,1.1)
 // En la curva de Frares tampoco caben dos coches girados.
 plan.elbows=[[[-1363.6,844.8],[-1374.9,847.8],[-1380.8,856]],[[-1217.4,839]]]
 carril(pista,1.28)
 for(const id of [tossalet,...anillo])r(id).ground='#c9b99d'
 plan.singleLane=[[xiva]]
}
