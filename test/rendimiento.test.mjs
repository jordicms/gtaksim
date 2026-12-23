import test from 'node:test'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {parkedAt,parkedGrid} from '../src/contact.js'
import {buildingIndex,collides,random,rect} from '../src/geo.js'
import {compartir} from '../src/parcelasA/compartir.js'

test('El índice de aparcados encuentra lo mismo que recorrer la lista, también al moverse, irse o llegar uno',()=>{
 const r=random(41),at=()=>[r()*300-150,r()*300-150]
 const cars=Array.from({length:260},()=>({p:at(),a:r()*7,seed:r(),parked:true}))
 const grid=parkedGrid()
 function same(){
   grid.sync(cars)
   let hits=0
   for(let i=0;i<4000;i++){
     const [x,z]=at(),q=[.23,.84,1.35,2][i%4],near=grid.near(x,z)
     const all=cars.filter(v=>parkedAt(v,x,z,q))
     assert.deepEqual(new Set(near.filter(v=>parkedAt(v,x,z,q))),new Set(all));hits+=all.length
   }
   assert.ok(hits>100)
 }
 same()
 cars[7].p=at();cars[8].p[0]+=9;cars[9].p[1]-=.4;same()
 cars.splice(30,1);cars.push({p:at(),a:1,seed:.3,parked:true,left:true});same()
})

test('El índice de obstáculos no descarta ninguno que toque',()=>{
 const r=random(9),shapes=Array.from({length:220},()=>({p:rect(r()*400-200,r()*400-200,1+r()*30,.2+r()*30)}))
 shapes.push({p:rect(0,0,60,60),holes:[rect(0,0,40,40)]})
 const hit=buildingIndex(shapes)
 for(let i=0;i<6000;i++){
   const x=r()*420-210,z=r()*420-210,q=[0,.25,1.2,2][i%4]
   const plain=shapes.slice(0,-1).some(b=>collides(b.p,x,z,q))
   if(plain)assert.ok(hit(x,z,q),x+','+z)
   else if(Math.max(Math.abs(x),Math.abs(z))>33)assert.ok(!hit(x,z,q),x+','+z)
 }
 // El patio queda libre y su muro no.
 assert.equal(buildingIndex([shapes.at(-1)])(0,0,1.2),false)
 assert.equal(buildingIndex([shapes.at(-1)])(25,0,1.2),true)
})

test('Compartir los alzados iguales conserva cada valor y no junta los distintos',()=>{
 const share=compartir()
 const row=()=>({tone:'#fff',ground:[[.5,1.2,'media',.92,2.3,'#eee',undefined]],plain:true,rails:[]})
 const a=share(row()),b=share(row())
 assert.equal(a,b);assert.deepStrictEqual(a,row())
 for(const other of [[1],['1'],[null],[undefined],[-0],[0],[true],['true'],[[1]],[]]){
   const copy=share(other)
   assert.deepStrictEqual(copy,other);assert.equal(copy,share(structuredClone(other)))
 }
 assert.equal(new Set([[1],['1'],[null],[undefined],[-0],[0],[true],['true'],[[1]],[]].map(share)).size,10)
 assert.throws(()=>share(new Map()))
})

test('El trabajador recibe la receta hecha y no carga las tablas de fachadas',async()=>{
 const {metafile}=await build({entryPoints:['src/worker.js'],bundle:true,minify:true,write:false,metafile:true,target:'es2022',logLevel:'silent'})
 const [out]=Object.values(metafile.outputs)
 assert.ok(!out.inputs['src/parcelasA/alzados.js'],'alzados.js vuelve al trabajador')
 assert.ok(out.bytes<1.4*1024**2,'El trabajador pesa '+out.bytes)
})
