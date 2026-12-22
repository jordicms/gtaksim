import {nacional,nacionalSalida,nacionalTres,nacionalCierre,nacionalSur,salida,enlace,gimeno,aquarama,parque,entrada,caserio,bordeSur,
 perimetro,cruceNorte} from './secciones.js'

export function configura(plan){
 const r=id=>plan.runs.get(id)
 const carril=(id,d)=>{r(id).lane=r(id).guide=()=>d}
 for(const id of [nacional,nacionalSalida,nacionalTres,nacionalCierre,nacionalSur])carril(id,1.8)
 carril(salida,.3);carril(enlace,0);carril(entrada,0);carril(aquarama,1.32);carril(gimeno,2.1);carril(parque,1.3);carril(caserio,1.1)
 r(gimeno).lit=true;r(gimeno).tiles={color:'#cbc6ba'}
 r(bordeSur).ground='#c9b99d'
 // Quien baja por Aquarama espera antes del quiebro: dentro no caben dos coches.
 r(aquarama).hold=13;r(salida).hold=8
 r(aquarama).lane=(al,seed,e)=>e&&Math.max(e.from.p[1],e.to.p[1])>1345?1.75:1.32
 // El codo del camino perimetral no deja sitio para dos coches de frente.
 plan.singleLane=[[perimetro,cruceNorte]]
}
