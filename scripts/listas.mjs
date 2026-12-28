// Las listas de lo visible (vista.js de cada calle) fuera del programa. Las fichas
// siguen importándolas, y así las leen las pruebas y los guiones; al compilar para
// el navegador, `sinListas` cambia ese import por nada y `listas` las da todas
// juntas y comprimidas. El juego las pide en src/acabado/vista/oculto.js.
import {gzipSync} from 'node:zlib'
import {junta} from '../src/acabado/vista/junta.js'

export const sinListas={name:'sin-listas',setup(b){
 b.onLoad({filter:/acabado[\\/]calles[\\/][^\\/]+[\\/]vista\.js$/},()=>({contents:'export default null',loader:'js'}))
 // La tabla de caras llega hecha (caras.mjs): el código que la fabrica se queda fuera.
 b.onLoad({filter:/parcelasA[\\/]alzados\.js$/},()=>({contents:"export const surveyedFaces=[]\nexport * from './caras.js'",loader:'js'}))
}}
export async function listas(){
 const {calles}=await import('../src/acabado/calles/indice.js')
 return gzipSync(junta(calles.filter(c=>c.vista).map(c=>c.vista)),{level:9})
}
