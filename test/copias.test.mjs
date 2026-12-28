import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,BufferAttribute,Mesh} from 'three'
import {suelta,leida,escrita,soltado,FACHADAS,LOCALES} from '../src/copias.js'
import {desalojo} from '../src/desalojo.js'
import {guardarTapado} from '../src/acabado/piloto/sectores.js'

const largo=o=>[...Object.values(o.geometry.attributes),o.geometry.index].filter(Boolean).map(a=>a.array.length)
const lista=o=>{leida(o,FACHADAS);leida(o,LOCALES);return o}

test('Una malla suelta su copia solo cuando la han mirado las fachadas y los locales',()=>{
 const o=new Mesh(new BoxGeometry()),{count}=o.geometry.attributes.position,indices=o.geometry.index.count,antes=soltado()
 assert.equal(suelta(o),false)
 leida(o,FACHADAS);assert.equal(suelta(o),false);assert.ok(largo(o).every(n=>n>0))
 leida(o,LOCALES);assert.equal(suelta(o),true)
 assert.ok(largo(o).every(n=>n===0));assert.ok(soltado()>antes)
 // Lo que hace falta para dibujarla y para saber si se ve sigue ahí.
 assert.equal(o.geometry.attributes.position.count,count);assert.equal(o.geometry.index.count,indices);assert.ok(o.geometry.boundingSphere.radius>0)
})
test('La lista en la que se esconden trozos se queda entera',()=>{
 const o=new Mesh(new BoxGeometry()),indices=[...o.geometry.index.array]
 guardarTapado(new Map(),o,{});suelta(lista(o))
 assert.deepEqual([...o.geometry.index.array],indices);assert.equal(o.geometry.attributes.position.array.length,0)
 const sin=new Mesh(new BoxGeometry().toNonIndexed()),puntos=[...sin.geometry.attributes.position.array]
 escrita(sin);suelta(lista(sin))
 assert.deepEqual([...sin.geometry.attributes.position.array],puntos);assert.equal(sin.geometry.attributes.normal.array.length,0)
})
test('Un trozo de una memoria compartida no se lleva por delante a los demás',()=>{
 const junto=new Float32Array(144),o=new Mesh(new BoxGeometry())
 o.geometry.setAttribute('normal',new BufferAttribute(junto.subarray(0,72),3));suelta(lista(o))
 assert.equal(o.geometry.attributes.normal.array.length,0);assert.equal(junto.length,144)
})
test('En la gráfica, la que ha soltado su copia ya no sale; las que comparten datos no la sueltan',()=>{
 let t=0,fuera=0
 const d=desalojo({ahora:()=>t,descanso:1000,suelta}),o=lista(new Mesh(new BoxGeometry()))
 o.geometry.addEventListener('dispose',()=>fuera++)
 d.visto(o,o.geometry);d.cuadro();assert.equal(o.geometry.attributes.position.array.length,0)
 for(t=100;t<5000;t+=100)d.cuadro()
 assert.equal(fuera,0);o.geometry.dispose();assert.equal(d.dentro.size,0)
 const a=lista(new Mesh(new BoxGeometry())),b=new Mesh(new BoxGeometry());b.geometry.setAttribute('position',a.geometry.attributes.position)
 d.visto(a,a.geometry);d.visto(b,b.geometry);for(let i=0;i<4;i++)d.cuadro()
 assert.ok(a.geometry.attributes.position.array.length)
})
