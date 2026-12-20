import test from 'node:test'
import assert from 'node:assert/strict'
import {Surface} from '../src/art.js'
import {indexPanels} from '../src/parcelasA/paneles.js'
import {gardenTree} from '../src/parcelasB3/copa.js'

function verify(surface,Index){
 const g=surface.geometry(),old={...g.attributes}
 indexPanels(g)
 assert.ok(g.index.array instanceof Index)
 assert.equal(g.index.count,old.position.count)
 // Compare every scalar, including the two different normals of the
 // sloping panel. Only the sign of a zero component may differ.
 const expanded=g.toNonIndexed()
 for(const [key,a] of Object.entries(old)){
   const rebuilt=expanded.attributes[key].array
   assert.equal(rebuilt.length,a.array.length)
   assert.ok(rebuilt.every((v,i)=>v===a.array[i]),key)
   const buf=g.attributes[key].array
   assert.equal(buf.byteLength,buf.buffer.byteLength)
   assert.ok(buf.length<a.array.length)
 }
 return g
}

test('Cerramientos · misma fábrica, normales, color y recorte de textura',()=>{
 const q=new Surface(),a=[1,0,0],b=[1,1,0],c=[2,1,0],d=[2,0,0]
 for(let j=0;j<4;j++)q.quad(a,b,c,d,'#bbbcbc')
 q.quad(a,b,c,[2,0,.023],'#889698')
 q.tri(a,b,c,'#000000')
 q.tri(a,c,d,'#ffffff')
 q.tri(a,b,c,'#ffffff')
 q.tri(a,c,d,'#ffffff',[[0,0],[.73,.41],[1,1]])
 const g=verify(q,Uint16Array)
 assert.equal(g.attributes.position.count,4*4+3*6)
 assert.deepEqual([...g.index.array.slice(0,6)],[0,1,2,0,2,3])
})

test('Cerramientos · índices completos en una tanda de más de 65.535 vértices',()=>{
 const q=new Surface()
 for(let j=0;j<16385;j++)q.quad([j,0,0],[j+1,0,0],[j+1,1,0],[j,1,0],'#999999')
 const g=verify(q,Uint32Array)
 assert.equal(g.index.array.at(-1),65539)
})

test('Cerramientos · bandas normalizadas con posición y UV exactas también en el extremo de la pendiente',()=>{
 const s=new Surface()
 for(let j=0;j<7;j++){
   const h=j/7
   s.quad([j,0,0],[j,2,h],[j+1,2,-h],[j+1,0,0],'#3175a1',.437,.749,.171)
   s.quad([j,0,0],[j+1,0,0],[j+1,2,.1],[j,2,.1],'#f4fcff',.493,.789,.051)
 }
 const g=s.geometry(),old={...g.attributes}
 indexPanels(g,true)
 const {color,normal,position,uv}=g.attributes
 assert.ok(normal.normalized&&normal.array instanceof Int16Array)
 assert.ok(color.normalized&&color.array instanceof Uint16Array)
 assert.ok(!position.normalized&&!uv.normalized)
 for(const [key,a] of Object.entries(g.attributes)){
   const margin=key==='color'?.50001/65535:key==='normal'?.50001/32767:0
   for(let j=0;j<g.index.count;j++)for(let k=0;k<a.itemSize;k++){
     const delta=Math.abs(a.getComponent(g.index.getX(j),k)-old[key].getComponent(j,k))
     assert.ok(delta<=margin,key+' '+delta)
   }
 }
 const hdr=s.geometry()
 hdr.attributes.color.setX(0,1.25)
 indexPanels(hdr,true)
 assert.equal(hdr.attributes.color.getX(0),1.25)
 assert.equal(hdr.attributes.color.normalized,false)
})

test('Cerramientos · conservan las caras alabeadas cuando un índice ocuparía más',()=>{
 const s=new Surface()
 for(let j=0;j<13;j++)s.quad([j,0,0],[j,2,.8],[j+1,2,-.8],[j+1,0,0],'#895536')
 for(const odd of [false,true]){
   if(odd)s.tri([1,0,0],[1,1,1],[0,0,0],'#dccebe')
   const g=s.geometry(),old={...g.attributes}
   indexPanels(g,true)
   assert.equal(g.index,null)
   assert.equal(g.attributes.position,old.position)
   assert.equal(g.attributes.uv,old.uv)
   for(const [key,scale]of [['normal',32767],['color',65535]]){
     const result=g.attributes[key],original=old[key]
     assert.ok(result.normalized)
     assert.equal(result.count,original.count)
     assert.equal(result.array.byteLength*2,original.array.byteLength)
     for(let i=0;i<original.array.length;i++)
       assert.equal(result.array[i],Math.round(original.array[i]*scale)||0)
   }
 }
})

test('Jardines · las palmeras comparten una copa sin textura y las ramas cortas reutilizan los bloques',()=>{
 const crowns=[],stems=[],branches=[],garden=new Surface()
 const b={add(g){(g.name==='Fincas · palmera baja'?crowns:stems).push(g)},block(...p){branches.push(p)}}
 const kit={b,height:()=>2,garden}
 for(const x of [3,20])gardenTree(kit,x,5,4,1,true)
 assert.equal(crowns.length,2)
 assert.equal(crowns[0],crowns[1])
 assert.equal(crowns[0].attributes.uv,undefined)
 assert.equal(crowns[0].attributes.position.count/3,798)
 assert.ok(crowns[0].attributes.position.array.every(Number.isFinite))
 assert.equal(garden.p.length,0)
 gardenTree(kit,2,7,3,1,false)
 assert.equal(stems.length,5)
 assert.equal(branches.length,8)
 assert.ok(garden.p.length&&garden.p.every(Number.isFinite))
})
