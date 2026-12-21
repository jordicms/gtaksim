// Desde la raíz de la copia en revisión. El segundo árbol es de sólo lectura.
// node scripts/viario-d1/continuidad-abc.mjs /ruta/al/juego-de-partida
// Cada versión calcula sus propias secciones con sus datos y dependencias.
// Sólo se comparan los lotes previos. Los coches y portales de D1 son nuevos.
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'

const base=process.argv[2]
assert.ok(base&&resolve(base)!==process.cwd(),'Indica la copia de partida')
const lotes=['A','B1','B2','B3','B4','B5','C1','C2','C3','C4','C5','C6','C7','C8','C9']
async function medir(dir){
 const leer=f=>import(pathToFileURL(resolve(dir,'src',f)))
 const {survey}=await leer('survey.js')
 const {edge,outer,rise}=await leer('viario/curbs.js')
 const mapa=JSON.parse(readFileSync(resolve(dir,'data/benicassim.json')))
 const {viario}=survey(mapa)
 const firma=datos=>createHash('sha256').update(JSON.stringify(datos)).digest('hex')
 const fila=nombre=>{
   const tramo=nombre==='A'?viario:viario[nombre.toLowerCase()]
   const vias=[...tramo.runs.values()]
   assert.ok(vias.length,nombre)
   const filas=vias.map(r=>{
     const {id,p,w,left,right,kind,axis,cuts,openings,bays}=r
     return [id,p,w,left,right,kind,axis,cuts,openings,bays]
   })
   const perfil=createHash('sha256')
   let puntos=0
   for(const r of vias){
     const n=Math.max(1,Math.ceil(r.length/.25))
     for(let i=0;i<=n;i++){
       const s=i*r.length/n
       for(const k of [-1,1]){
         const medidas=[edge(r,s,k),outer(r,s,k),rise(r,s,k)]
         assert.ok(medidas.every(Number.isFinite),nombre+' · '+r.id)
         perfil.update(JSON.stringify(medidas))
         puntos++
       }
     }
   }
   const pasos=tramo.marks.map(m=>[m.id,m.p,m.s,m.a,m.z,m.width,m.from,m.far,m.enter,m.leave])
   const vados=tramo.gates.map(g=>[g.id,g.plot,g.door,g.p,g.k,g.s,g.width,g.drop])
   const plazas=tramo.slots.map(v=>[v.id,v.p,v.a,v.s,v.k,v.axis,v.angle,v.width,v.step,v.blue,v.occupied])
   const sendas=[...tramo.footpaths]
   return {lote:nombre,vias:vias.length,puntos,pasos:pasos.length,vados:vados.length,
     plazas:plazas.length,sendas:sendas.length,trazado:firma(filas),secciones:perfil.digest('hex'),
     cruces:firma(pasos),accesos:firma(vados),reservas:firma(plazas),caminos:firma(sendas)}
 }
 return lotes.map(fila)
}
const origen=await medir(base)
const actual=await medir('.')
assert.deepEqual(actual,origen)
console.log(Object.keys(actual[0]).join(','))
for(const fila of actual)console.log(Object.values(fila).join(','))
