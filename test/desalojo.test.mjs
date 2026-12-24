import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,BufferGeometry,InstancedMesh,Mesh} from 'three'
import {desalojo} from '../src/desalojo.js'

test('Sale de la gráfica lo que lleva un rato sin verse, y vuelve a entrar si se ve',()=>{
 let t=0,sueltas=[]
 const d=desalojo({ahora:()=>t,descanso:1000}),una=new Mesh(new BoxGeometry()),otra=new Mesh(new BoxGeometry())
 for(const m of [una,otra])m.geometry.addEventListener('dispose',()=>sueltas.push(m))
 d.cuadro();d.visto(una,una.geometry);d.visto(otra,otra.geometry)
 for(t=100;t<=2000;t+=100){d.cuadro();d.visto(otra,otra.geometry)}
 assert.deepEqual(sueltas,[una]);assert.equal(d.dentro.size,1)
 assert.ok(una.geometry.attributes.position.array.length)
 d.visto(una,una.geometry);assert.equal(d.dentro.size,2)
})

test('No suelta los lotes ni una forma cuyos datos usa otra',()=>{
 let t=0,n=0
 const d=desalojo({ahora:()=>t,descanso:1000}),a=new BoxGeometry(),b=new BufferGeometry()
 b.setAttribute('position',a.attributes.position)
 for(const g of [a,b])g.addEventListener('dispose',()=>n++)
 const lote=new InstancedMesh(new BoxGeometry(),undefined,2)
 d.cuadro();d.visto(new Mesh(a),a);d.visto(new Mesh(b),b);d.visto(lote,lote.geometry)
 assert.equal(d.dentro.size,2)
 for(t=0;t<9000;t+=100)d.cuadro()
 assert.equal(n,0)
})
