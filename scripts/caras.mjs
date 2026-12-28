// La tabla de caras de los edificios (src/parcelasA/alzados.js), ya fabricada. En el
// navegador `sinListas` deja fuera el código que la fabrica y el juego lee este
// archivo antes de trazar. Lo llama scripts/build.mjs en cada compilación.
import {execFile} from 'node:child_process'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {promisify} from 'node:util'
// Primero el trazado: el orden de las filas depende de qué módulo se carga antes, y la
// cinta apunta las respuestas en ese orden.
import './trazado.mjs'
import {surveyedFaces,edgeId} from '../src/parcelasA/alzados.js'
import {escribe} from '../src/parcelasA/tabla.js'

export const caras=({buildings})=>escribe(surveyedFaces.map(([id,i,marca,...resto])=>{
 if(typeof marca!=='string')throw Error('Una cara sin marca: '+id+'/'+i)
 return [id,i,buildings[id]&&edgeId(buildings[id],i)===marca?null:marca,...resto]
}))
// En un proceso aparte, como el trazado: otros pasos retocan estos datos en memoria.
const aqui=fileURLToPath(import.meta.url)
export async function carasAparte(){
 const {stdout}=await promisify(execFile)(process.execPath,[aqui],{encoding:'buffer',maxBuffer:128<<20})
 return stdout
}
if(process.argv[1]===aqui)process.stdout.write(caras(JSON.parse(await readFile('data/benicassim.json','utf8'))))
