import {paso,cotaPaso} from './rasante.js'
import {nacional,aquarama,tossalet,seixa,puente,poniente,caserio,borde,bordeSur,ramalBorde,parque,parqueOeste} from './secciones.js'

export function configura(plan){
 const r=id=>plan.runs.get(id)
 r(puente).deck=(x,z)=>cotaPaso(paso.s(x,z))
 const carril=(id,d)=>{r(id).lane=r(id).guide=()=>d}
 carril(nacional,1.8);carril(aquarama,1.32)
 for(const id of [seixa,puente,poniente])carril(id,1.2)
 carril(tossalet,1.1);carril(caserio,1.1)
 // En la Pastora no caben dos coches de frente. Del Tossalet a Seixa sí, salvo
 // en la esquina, que se pasa por turno.
 plan.singleLane=[[caserio]]
 // El encuentro con Seixa son dos nudos seguidos y cuenta como un solo codo:
 // quien sale necesita sitio para enderezarse y se le espera más atrás.
 plan.elbows=[[[-1438.4,1100.7]],[[-1373.4,1107]],[[-1456.2,1222.8],[-1451.1,1215.5]]]
 for(const id of [parque,parqueOeste])carril(id,1.3)
 for(const id of [tossalet,borde,bordeSur,ramalBorde])r(id).ground='#c9b99d'
}
