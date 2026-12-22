import {alzadosNorte} from './norte/alzados.js'
import {alzadosSur} from './sur/alzados.js'

// B5 · casillas -1,-2, 0,-2, 0,-1, -1,1 y 0,1.
// Mismas filas que alzadosB4: [BU, cara, posición, fuente, tratamiento].
export const alzadosB5=[...alzadosNorte,...alzadosSur].map(([id,i,key,source,spec])=>{
 // A continuation is already closed by the adjoining BU.
 const f={lightJoinery:true,...spec}
 if(f.cantilever)f.roofSoffit=true
 // String courses a few centimetres deep read the same as a flat band.
 const thin=(f.ledges||[]).filter(l=>l[4]<.05&&!l[6])
 if(thin.length){
   f.patches=[...(f.patches||[]),...thin.map(([t,w,y,h,,c=f.trim])=>[t,w,y,h,c])]
   f.ledges=f.ledges.filter(l=>!thin.includes(l))
 }
 if(f.continuation)f.ground=[]
 if(f.rest?.continuation)f.rest={domestic:!!f.domestic,...f.rest,ground:[]}
 return [id,i,key,source,f]
})
// The signed specification of a house may sit on any edge. Edge zero must
// not bring the inferred domestic front back.
const homes=new Set(alzadosB5.filter(r=>r[4].whole&&r[4].domestic).map(r=>r[0]))
for(const [id,i,,,f]of alzadosB5)if(i===0&&homes.has(id))f.domestic=true
