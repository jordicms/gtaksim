import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {tapias} from '../src/viario/tapias.js'
import {aceraMinima,edge,opening,outer,trasdos} from '../src/viario/curbs.js'

const map=JSON.parse(readFileSync('data/benicassim.json','utf8')),street=survey(map),{viario}=street

test('Las aceras de Voramar y las villas se paran en la tapia sin bajar del paso mínimo',()=>{
 let recortes=0
 for(const [lote,filas] of Object.entries(tapias))for(const [id,k,...q] of filas){
   const r=viario[lote].runs.get(id)
   assert.ok(r,lote+' '+id)
   for(let i=0;i<q.length;i+=2){
     const s=Math.min(q[i],r.length),d=edge(r,s,k),w=outer(r,s,k),antes=trasdos(r,s,k)
     if(opening(r,s,k))continue
     assert.ok(w<=antes+1e-9,lote+' '+id+' en '+s)
     assert.ok(w-d>=Math.min(aceraMinima,antes-d)-1e-9,lote+' '+id+' en '+s)
     // Donde la calle da para el mínimo, la acera acaba en la tapia.
     if(q[i+1]-d>=aceraMinima)assert.ok(w<=q[i+1]+.03,lote+' '+id+' en '+s)
     if(antes-w>.15)recortes++
   }
 }
 assert.ok(recortes>200,recortes+'')
})

test('En C1, C2, C3 y B5 una persona cabe en cada acera dibujada',()=>{
 map.street=street
 const game=simulation(map)
 for(const lote of ['b5','c1','c2','c3'])for(const r of viario[lote].runs.values())for(const k of [-1,1])for(let s=1;s<r.length-.2;s+=.5){
   const d=edge(r,s,k),w=outer(r,s,k)-d,n=Math.ceil((w-.64)/.08)
   if(opening(r,s,k)||w<.65)continue
   let pasa=false
   for(let i=0;i<=n&&!pasa;i++)pasa=game.walkable(r.at(s,k*(d+.32+i*(w-.64)/n)))
   assert.ok(pasa,lote+' '+r.id+' lado '+k+' sin paso en '+r.at(s))
 }
})
