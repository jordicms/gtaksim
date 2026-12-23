import test from 'node:test'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {Mesh,PlaneGeometry} from 'three'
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

test('Una lámina grande suelta su lienzo al subir y se repinta igual si hace falta',async()=>{
 const before=globalThis.document,made=[]
 // Lienzo de mentira que apunta cada orden de dibujo.
 globalThis.document={createElement(){
   const log=[],grad=()=>({addColorStop:(...a)=>log.push(a)}),bits=(w,h)=>({data:new Uint8ClampedArray(4*w*h)})
   const own={measureText:()=>({width:30}),createLinearGradient:grad,createRadialGradient:grad,
     createImageData:bits,getImageData:(x,y,w,h)=>bits(w,h),putImageData:i=>{let n=7;for(let j=0;j<i.data.length;j+=997)n=(n*31+i.data[j])%1e9;log.push(['put',n])}}
   const ctx=new Proxy(own,{get:(t,k)=>t[k]??((...a)=>{log.push([k,...a.map(v=>typeof v==='object'?'o':v)])}),
     set(t,k,v){log.push([k,typeof v==='object'?'o':v]);return true}})
   const c={log,getContext:()=>ctx};made.push(c);return c
 }}
 try{
   const {texture,grain,lentPixels}=await import('../src/art.js'),{slabs,tarmac}=await import('../src/materials.js')
   const {townMap}=await import('../src/townMap.js'),{residentialAtlas}=await import('../src/residentialAtlas.js')
   const {treeAtlas}=await import('../src/forest.js'),{deckTexture}=await import('../src/boardwalks.js')
   const {storefrontAtlas}=await import('../src/windowArt.js'),{catalog}=await import('../src/shops.js')
   const small=texture(()=>{},256,128),keep=small.image
   small.onUpdate?.(small);assert.equal(small.image,keep);assert.equal(keep.width,256)
   for(const [name,make] of Object.entries({grain:()=>grain('#abcdef',40),slabs,tarmac:()=>{const m=new Mesh(new PlaneGeometry());tarmac({value:0})(m);return m.material.map},townMap,
     treeAtlas,deckTexture,residentialAtlas,storefrontAtlas:()=>storefrontAtlas(catalog,true)})){
     const map=make(),sheet=map.image,{width,height,log}=sheet
     assert.ok(width*height>=lentPixels,name)
     const orders=JSON.stringify(log),n=made.length
     map.onUpdate(map);assert.equal(sheet.width*sheet.height,1,name)
     assert.equal(made.length,n,'No se repinta hasta que alguien lo pide')
     const again=map.image
     assert.notEqual(again,sheet);assert.deepEqual([again.width,again.height],[width,height],name)
     assert.ok(JSON.stringify(again.log)===orders,name+' no se repinta igual')
     assert.equal(map.image,again);assert.equal(made.length,n+1)
   }
 }finally{globalThis.document=before}
})
