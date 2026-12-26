import test from 'node:test'
import assert from 'node:assert/strict'
import {BufferAttribute,Mesh,PlaneGeometry,MeshBasicMaterial} from 'three'
import {guardado,guarda,saca} from '../src/guardado.js'

const malla=x=>{const g=new PlaneGeometry(90,90,40,40).rotateX(-Math.PI/2).translate(x,0,0);g.computeBoundingSphere();return new Mesh(g,new MeshBasicMaterial())}
test('Lo lejano se guarda comprimido y vuelve idéntico antes de verse',async()=>{
 const mallas=[malla(0),malla(2000)],copia=mallas.map(o=>[...Object.values(o.geometry.attributes),o.geometry.index].map(a=>a.array.slice()))
 let falla=false
 const pide=(op,r,listo)=>falla?listo(null):({guarda,saca})[op](structuredClone(r)).then(listo)
 const g=guardado(mallas,pide,{empieza:0}),hasta=async(x,vale)=>{for(let i=0;i<400&&!vale();i++){for(let k=0;k<16;k++)g.paso(x,0,260);await new Promise(f=>setTimeout(f,5))}assert.ok(vale())}
 await hasta(0,()=>g.falta[1]===1)
 assert.equal(g.falta[0],0);assert.equal(mallas[1].visible,false);assert.ok(g.estado.ahorro>20000)
 assert.equal(mallas[1].geometry.attributes.position.array.length,0);assert.equal(mallas[1].geometry.index.count,copia[1].at(-1).length)
 // A 340 m de verse ya está otra vez, aunque el trabajador falle.
 falla=true;await hasta(1400,()=>!g.falta[1])
 for(const [k,a] of [...Object.values(mallas[1].geometry.attributes),mallas[1].geometry.index].entries()){
   assert.equal(a.array.constructor,copia[1][k].constructor);assert.equal(a.array.length,copia[1][k].length)
   assert.ok(a.array.every((v,i)=>v===copia[1][k][i]))
 }
 // De un salto: dice que falta hasta que llega.
 falla=false;await hasta(0,()=>g.falta[1]===1)
 assert.equal(g.cerca(2000,0,260),false);await hasta(2000,()=>g.cerca(2000,0,260))
})
test('Lo que se quita o se pone mientras está guardado no mezcla las tablas',async()=>{
 const o=malla(2000),g=o.geometry,n=g.attributes.position.count,copia=new Map([...Object.entries(g.attributes),['index',g.index]].map(([k,a])=>[k,a.array.slice()]))
 // Como el suelo con acabado: mide la calzada al acercarse y lo suelta al alejarse.
 g.setAttribute('calle',new BufferAttribute(new Float32Array(n).fill(7),1))
 const f=guardado([o],(op,r,listo)=>({guarda,saca})[op](structuredClone(r)).then(listo),{empieza:0})
 const hasta=async(x,vale)=>{for(let i=0;i<400&&!vale();i++){for(let k=0;k<16;k++)f.paso(x,0,260);await new Promise(l=>setTimeout(l,5))}assert.ok(vale())}
 await hasta(0,()=>f.falta[0]===1)
 g.deleteAttribute('calle')
 g.setAttribute('borde',new BufferAttribute(new Int16Array(n).fill(3),1))
 await hasta(2000,()=>!f.falta[0])
 for(const [k,a] of copia){const b=k==='index'?g.index:g.attributes[k];assert.equal(b.array.constructor,a.constructor,k);assert.deepEqual(b.array,a,k)}
 assert.ok(g.attributes.borde.array.length===n&&g.attributes.borde.array.every(v=>v===3))
})
