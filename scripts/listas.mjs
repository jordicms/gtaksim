// Las listas de lo visible (vista.js de cada calle) fuera del programa. Las fichas
// siguen importándolas, y así las leen las pruebas y los guiones; al compilar para
// el navegador, `sinListas` cambia ese import por nada y `listas` las da todas
// juntas y comprimidas. El juego las pide en src/acabado/vista/oculto.js.
import {readFile} from 'node:fs/promises'
import {gzipSync} from 'node:zlib'
import {bucles,posiciones} from './programa.mjs'
import {junta} from '../src/acabado/vista/junta.js'

// De paso, los bucles sueltos van cada uno en su función (programa.mjs).
export const sinListas={name:'sin-listas',setup(b){
 b.onLoad({filter:/acabado[\\/]calles[\\/][^\\/]+[\\/]vista\.js$/},()=>({contents:'export default null',loader:'js'}))
 // La tabla de caras llega hecha (caras.mjs): el código que la fabrica se queda fuera.
 b.onLoad({filter:/parcelasA[\\/]alzados\.js$/},()=>({contents:"export {surveyedFaces} from './registro.js'\nexport * from './caras.js'",loader:'js'}))
 // Sin bucles sueltos no se contesta, y así otro enganche puede retocar ese archivo.
 // main.js se deja: el suyo da tres vueltas y las herramientas lo retocan.
 b.onLoad({filter:/[\\/]src[\\/].*\.js$/},async({path})=>{
  if(/node_modules|[\\/]src[\\/]main\.js$/.test(path))return null
  const texto=await readFile(path,'utf8'),contents=posiciones(bucles(texto))
  return contents===texto?null:{contents,loader:'js'}
 })
}}
export async function listas(){
 const {calles}=await import('../src/acabado/calles/indice.js')
 return gzipSync(junta(calles.filter(c=>c.vista).map(c=>c.vista)),{level:9})
}
