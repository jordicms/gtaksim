// La ciudad entera ya trazada, de la que salen todos los recortes. Lo que se toma de
// dentro de Brisa está aquí y en los otros archivos de esta carpeta: si algo cambia de
// sitio, se arregla aquí y los juegos no se enteran.
import {readFile} from 'node:fs/promises'
import {cityBlocks} from '../../src/cityBlocks.js'
import {recipe} from '../../src/blocks.js'
import {indexBlocks} from '../../src/stream.js'
import {lineX} from '../../src/geo.js'
import {survey} from '../../src/survey.js'
import {catalog} from '../../src/shops.js'
import {artwork,catalogueStyles} from '../../src/shopStyle.js'
import {LADO,limites,toca} from './zona.mjs'

const raiz=new URL('../../',import.meta.url)
let hecha
export const ciudad=()=>hecha??=(async()=>{
 const map=JSON.parse(await readFile(new URL('data/benicassim.json',raiz),'utf8'))
 // Las casas, antes que las calles: a las dos les vale el plano tal como llega.
 const {buildings,fronts,labels}=cityBlocks(map),{cells}=indexBlocks(buildings)
 map.street=survey(map)
 return {map,buildings,fronts,labels,cells,plan:map.street,altura:map.street.height,estilos:catalogueStyles(catalog),catalog,artwork}
})()

// Las casas de una baldosa, con las mismas medidas y colores que en Brisa. El color sale
// de un sorteo por orden: a la que queda fuera del recorte se le guarda su turno, vacía.
export function casas({map,cells,fronts,altura},i,j,zona,llano){
 const todas=cells.get(i+','+j)
 if(!todas)return
 const receta=recipe(todas,i*LADO,j*LADO,llano?()=>0:altura,z=>lineX(map.shore,z),fronts)
 const cabe=b=>toca(limites(b.p),zona)
 const group=receta.group.map(b=>cabe(b)?b:{p:[b.p[0]],h:0,base:0,levels:0,holes:[],shelter:true,civic:'#ffffff',fuera:true})
 return group.every(b=>b.fuera)?undefined:{seed:receta.seed,group}
}
