import * as s from './secciones.js'
import {puente,norteTronco,surTronco,parretaO} from './trazas.js'
import {cotaPuente,paso} from './nivel.js'
import * as hospital from './hospital.js'

export function configura(plan){
 const r=id=>plan.runs.get(id),carril=(id,d)=>{r(id).lane=()=>d;r(id).guide=()=>d}
 for(const id of s.guiadas)r(id).lit=true
 // En las calzadas de dos sentidos, el centro del carril derecho de cada uno.
 for(const id of s.tronco)carril(id,1.8)
 for(const id of s.parreta)carril(id,1.75)
 // Camino de la montaña: una tapia se acerca a la calzada en X −1864.
 carril(parretaO,1.4)
 carril(s.servicio,.5)
 for(const id of [...s.ramalesH,...s.ramalesMenores,...s.anilloH,...s.anilloP,...s.brazosH,...s.brazosP])carril(id,0)
 // Las dos calzadas de Castelló tienen dos carriles: se circula por el derecho.
 for(const id of [s.haciaPaella,s.desdePaella,s.finPaella,s.saleCastello,s.llegaCastello])carril(id,0)
 // El puente y sus dos tramos vecinos se dibujan aparte: el vano va en esviaje y
 // pisa los tres. `deck` los quita del dibujo general, que iría por abajo.
 for(const id of [norteTronco,puente,surTronco])r(id).deck=(x,z)=>cotaPuente(paso.s(x,z))
 for(const id of hospital.calleHospital)carril(id,1.5)
 r(hospital.puenteHospital).deck=(x,z)=>hospital.cotaPuente(hospital.paso.s(x,z))
 // Quien entra a una rotonda cede a quien ya gira.
 for(const [id,anillo] of [[s.llegaParreta,991415870],[s.llegaFerrocarril,991415871],[s.llegaMohino,991415869],[s.llegaSur,911735411],
   [s.finPaella,23944918],[s.llegaCostera,664892708],[s.llegaCastello,664892707]])Object.assign(r(id),{yieldTo:anillo,hold:7})
}
