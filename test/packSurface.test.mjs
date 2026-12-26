import test from 'node:test'
import assert from 'node:assert/strict'
import {BufferAttribute,Float32BufferAttribute,Group,Mesh,MeshBasicMaterial,MeshLambertMaterial,PlaneGeometry,Texture} from 'three'
import {Surface} from '../src/art.js'
import {aprietaMallas,compacta,descompacta,packSurface} from '../src/packSurface.js'

function sample(n=1){
 const s=new Surface()
 for(let i=0;i<n;i++)s.quad([i,0,0],[i+1,0,0],[i+1,0,1],[i,0,1],'#937c58')
 return s.geometry()
}

const bytes=g=>[...Object.values(g.attributes),g.index].reduce((n,a)=>n+(a?.array.byteLength||0),0)
function check(input,g){
 const count=input.attributes.position.count
 assert.equal(g.index?.count||g.attributes.position.count,count)
 for(const [key,original] of Object.entries(input.attributes)){
   const attr=g.attributes[key],epsilon=key==='color'?1/131070:key==='normal'?1/65534:0
   assert.equal(original.itemSize,attr.itemSize)
   let error=0
   for(let i=0;i<count;i++){
     const j=g.index?g.index.getX(i):i
     for(let k=0;k<attr.itemSize;k++)error=Math.max(error,Math.abs(original.getComponent(i,k)-attr.getComponent(j,k)))
   }
   assert.ok(error<=epsilon+1e-10,key+' · '+error)
 }
}

test('El suelo conserva los vértices, las texturas y el orden de los triángulos con menos memoria',()=>{
 const g=sample(40),original=g.clone()
 packSurface(g)
 assert.equal(g.attributes.position.count,160)
 assert.ok(g.attributes.color.array instanceof Uint16Array&&g.attributes.color.normalized)
 assert.ok(g.attributes.normal.array instanceof Int16Array&&g.attributes.normal.normalized)
 assert.ok(g.index.array instanceof Uint16Array)
 assert.ok(bytes(g)<bytes(original)*.59)
 check(original,g)
 const index=g.index,normal=g.attributes.normal
 packSurface(g)
 assert.equal(g.index,index)
 assert.equal(g.attributes.normal,normal)
})

test('Un pliegue, los datos de carril y las juntas de color y UV conservan sus propios vértices',()=>{
 const s=new Surface()
 for(let j=0;j<20;j++){
   const h=.125*j
   s.quad([j,h,1],[j+1,h+.125,1],[j+1,h+.125,0],[j,h+(j===0?.81:0),0],'#c1d9a1')
 }
 const g=s.geometry()
 const across=new Float32Array(g.attributes.position.count)
 across[9]=.4
 g.setAttribute('across',new Float32BufferAttribute(across,1))
 g.attributes.uv.setY(15,9.3)
 g.attributes.color.setX(21,.64)
 const original=g.clone()
 packSurface(g)
 check(original,g)
 for(const i of [3,4,9,15,21])assert.notEqual(g.index.getX(i),g.index.getX(i===4?2:i-3))
})

test('Los sectores grandes usan índices de 32 bits sin truncar los extremos',()=>{
 const g=sample(16400)
 packSurface(g)
 assert.ok(g.index.array instanceof Uint32Array)
 assert.equal(g.attributes.position.count,65600)
 assert.equal(g.index.getX(g.index.count-1),65599)
 assert.equal(g.attributes.position.getX(65598),16400)
})

test('Se conservan los colores fuera del intervalo y los atributos ya normalizados',()=>{
 const g=sample(12)
 const extra=new BufferAttribute(new Uint8Array(g.attributes.position.count*2).fill(127),2,true)
 g.setAttribute('flags',extra)
 g.attributes.color.setX(0,1.29)
 const original=g.clone()
 packSurface(g)
 assert.ok(g.attributes.color.array instanceof Float32Array)
 assert.equal(g.attributes.flags.normalized,true)
 check(original,g)
})

test('Lo que empaqueta el trabajador llega igual que empaquetado aquí',()=>{
 const g=sample(30),suelta=Object.fromEntries(Object.entries(g.attributes).map(([k,a])=>[k,a.array.slice()])),otra=descompacta(structuredClone(compacta(suelta)))
 packSurface(g);g.computeBoundingSphere()
 assert.deepEqual([...otra.index.array],[...g.index.array]);assert.deepEqual(otra.boundingSphere,g.boundingSphere)
 for(const [k,a] of Object.entries(g.attributes)){assert.deepEqual(otra.attributes[k].array,a.array);assert.equal(otra.attributes[k].normalized,a.normalized)}
})

test('Lo que no pasa por los sectores suelta solo lo que nadie lee',()=>{
 const scene=new Group(),forma=()=>{const g=new PlaneGeometry(2,3).toNonIndexed();g.setAttribute('color',new Float32BufferAttribute(new Array(18).fill(.4),3));return g}
 const lisa=new Mesh(forma(),new MeshLambertMaterial({vertexColors:true}))
 const conLamina=new Mesh(forma(),new MeshLambertMaterial({vertexColors:true,map:new Texture()}))
 const rotulo=new Mesh(forma(),new MeshBasicMaterial())
 const propia=new Mesh(forma(),Object.assign(new MeshLambertMaterial({vertexColors:true}),{onBeforeCompile(){}}))
 const compartida=forma(),a=new Mesh(compartida,lisa.material),b=new Mesh(compartida,lisa.material)
 scene.add(lisa,conLamina,rotulo,propia,a,b)
 const antes=lisa.geometry.attributes.position.array.slice()
 assert.ok(aprietaMallas(scene)>0)
 assert.equal(lisa.geometry.attributes.uv,undefined)
 for(const m of [conLamina,rotulo,propia,a])assert.ok(m.geometry.attributes.uv)
 assert.ok(a.geometry.attributes.color.array instanceof Float32Array)
 const {position,color,normal}=lisa.geometry.attributes,i=lisa.geometry.index
 for(let k=0;k<6;k++){
   const v=i?i.getX(k):k
   assert.deepEqual([position.getX(v),position.getY(v),position.getZ(v)],[...antes.slice(k*3,k*3+3)])
   assert.ok(Math.abs(color.getX(v)-.4)<1e-5&&Math.abs(normal.getZ(v)-1)<1e-4)
 }
})
