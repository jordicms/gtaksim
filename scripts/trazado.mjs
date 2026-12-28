// Las respuestas del trazado, para que el juego no las busque al abrir. Lo llama
// scripts/build.mjs en cada compilación, con el código y los datos de ese momento:
// no queda ningún archivo guardado que se pueda quedar viejo.
import {execFile} from 'node:child_process'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {promisify} from 'node:util'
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

// En un proceso aparte: otros pasos de la compilación retocan en memoria datos que el
// trazado también lee, y la cinta tiene que salir de un arranque limpio, como el del juego.
const aqui=fileURLToPath(import.meta.url)
export async function trazadoAparte(){
 const {stdout}=await promisify(execFile)(process.execPath,[aqui],{encoding:'buffer',maxBuffer:64<<20})
 return stdout
}
if(process.argv[1]===aqui)process.stdout.write(trazado(JSON.parse(await readFile('data/benicassim.json','utf8'))).bytes)
