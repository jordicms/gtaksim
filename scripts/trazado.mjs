// Las respuestas del trazado, para que el juego no las busque al abrir. Lo llama
// scripts/build.mjs en cada compilación, con el código y los datos de ese momento:
// no queda ningún archivo guardado que se pueda quedar viejo.
import {linkAirport} from '../src/airfield.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {graba} from '../src/trazado/cinta.js'
import {junta} from '../src/trazado/abre.js'

export function trazado(data){
 const map=structuredClone(data)
 linkAirport(map)
 const calles=graba(()=>map.street=survey(map)),juego=graba(()=>simulation(map))
 return {map,s:juego.valor,preguntas:calles.preguntas+juego.preguntas,bytes:junta([calles.cinta,juego.cinta])}
}
