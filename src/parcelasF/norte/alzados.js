import './g1.js'
import './g2.js'
import './g3.js'
import './g4.js'
import {filas} from './taller.js'
export {pilares as pilaresFNorte} from './taller.js'

// Caras a las que el juego deducía una balconada entera: ya tienen las suyas.
const propias=new Set(['13475/1','13481/2','13486/1','13499/2','13504/3','13589/0','13694/1','13702/2','13917/1','13924/1','13986/1','15045/1','15048/4','15104/1','15102/1','15108/0','15110/3'])
// La lámina de teja ya es anaranjada: el tono visto en la ortofoto se mezcla
// con gris para que la cubierta no salga más viva que la real.
const SITIO={ridge:4,hip:7,lean:3}
const apaga=c=>'#'+[1,3,5].map((k,i)=>Math.round(parseInt(c.slice(k,k+2),16)*.45+[168,174,178][i]*.55).toString(16).padStart(2,'0')).join('')
function teja(row){
 const spec={...row[4]}
 for(const [k,i]of Object.entries(SITIO))if(spec[k]?.[i]?.startsWith?.('#'))spec[k]=spec[k].map((c,j)=>j===i?apaga(c):c)
 return [...row.slice(0,4),spec]
}
export const alzadosFNorte=filas().map(teja).map(row=>propias.has(row[0]+'/'+row[1])?[...row.slice(0,4),{...row[4],ownTerraces:true}]:row)
