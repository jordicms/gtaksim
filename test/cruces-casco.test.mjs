import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {buildingIndex,dist,segment} from '../src/geo.js'
import {calzadas,fuera} from '../src/cruces.js'
import {arbolado} from '../src/arboladoCasco.js'

const map=JSON.parse(readFileSync('data/benicassim.json')),{town}=survey(map)

test('El adoquín de una calle lateral para en el borde de la principal',()=>{
 const principal={id:1,p:[[0,-50],[0,50]],w:6,walk:false,name:'',kind:'residential'}
 const lateral={id:2,p:[[0,0],[40,0]],w:3,walk:false,name:'',kind:'residential'}
 const cruzan=calzadas([principal,lateral])(lateral,...lateral.p)
 assert.deepEqual(cruzan.map(c=>c.r.id),[1])
 assert.deepEqual(fuera([0,0],[40,0],0,cruzan),[[3,40]])
 // Una calle que pasa de largo queda en dos trozos; su propia recta no se corta.
 assert.deepEqual(fuera([-20,0],[20,0],1.5,cruzan),[[0,17],[23,40]])
 assert.equal(calzadas([principal,{...principal,id:3,p:[[0,50],[0,90]]}])(principal,...principal.p).length,0)
})

test('Los árboles medidos del casco están en su acera, fuera de casas y calzadas',()=>{
 const casa=buildingIndex(map.buildings),suyos=town.fixtures.filter(f=>f.copa!==undefined)
 const leidos=arbolado.flatMap(q=>q.p.map(p=>({p,vias:q.vias})))
 assert.ok(suyos.length>=100&&suyos.length<=leidos.length)
 for(const f of suyos){
   assert.ok(leidos.some(q=>dist(q.p,f.p)<4),String(f.p))
   assert.ok(!casa(...f.p,.3),String(f.p))
   assert.ok(!town.streets.some(t=>segment(...f.p,t.a,t.b).d<t.r.w/2),String(f.p))
 }
})
