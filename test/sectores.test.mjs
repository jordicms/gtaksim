import assert from 'node:assert/strict'
import test from 'node:test'
import {BufferAttribute,Quaternion,Matrix4,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {ciudad} from '../scripts/recorte/ciudad.mjs'
import {Glb,junta,parte,suelda} from '../scripts/recorte/glb.mjs'
import {sectorDe,sectores,reparto} from '../scripts/recorte/sectores.mjs'
import {baldosas,entradas} from '../scripts/sectores.mjs'
import {baldosaDe} from '../scripts/recorte/zona.mjs'
import {abreSector} from '../scripts/recorte/leerSector.js'
import {visits} from '../src/visits.js'

const c=await ciudad(),todas=baldosas(c),de=reparto(c.cells,todas)
test('cada casa cae en un solo sector y ninguno se queda vacío',()=>{
 assert.equal(new Set(todas).size,todas.length)
 for(const k of c.cells.keys())assert.ok(de.get(k),k)
 const cuenta=Object.fromEntries(sectores.map(s=>[s.id,0]))
 for(const [k,l] of c.cells)cuenta[de.get(k)]+=l.length
 for(const s of sectores)assert.ok(cuenta[s.id]>30,s.id+' '+cuenta[s.id])
 // Entre barrios quedan campos, no barrios.
 assert.ok(cuenta.enlaces<900,cuenta.enlaces)
})
test('cada sitio conocido está en su sector',()=>{
 const sitio=n=>(visits.find(v=>v[0]===n)??c.map.sites.find(v=>v[0]===n))[1]
 for(const [n,s] of [['Sant Tomàs de Villanueva','casco'],['Estació','casco'],['Hotel Voramar','voramar'],['Villa Elisa','voramar'],['Villa Ana','voramar'],['Villa El Barco','voramar'],['Els Terrers','torre'],['L’Almadrava','voramar'],
  ['Torre de Sant Vicent','torre'],['Rotonda del Torreón','torre'],['Aquarama','aquarama'],['Heliòpolis','heliopolis'],['El Palmerar','heliopolis'],
  ['Montornés','montornes'],['La Parreta','montornes'],['Les Palmes','montornes'],['Montemolino','montemolino'],['el Refugi','refugi'],['Desert de les Palmes','desert'],['el Bartolo','desert']]){
   assert.equal(de.get(baldosaDe(sitio(n))+''),s,n)
 }
 assert.equal(sectorDe(-2500,1000),'enlaces')
})
test('se pasa de un sector a otro por calles de verdad',()=>{
 const pasos=entradas(c,de),pares=new Set(pasos.map(p=>[p.de,p.a].sort()+''))
 for(const s of sectores)assert.ok(pasos.some(p=>p.de===s.id||p.a===s.id),s.id)
 for(const par of ['casco,torre','torre,voramar','aquarama,torre','aquarama,heliopolis','heliopolis,serradal'])assert.ok(pares.has(par),par)
})

const cuadro=()=>({pos:new Float32Array([0,0,0,10,0,0,10,5,0,0,0,0,10,5,0,0,5,0]),nor:new Float32Array(Array(6).fill([0,0,1]).flat()),col:new Float32Array(18).fill(.5),uv:null,ind:null})
test('suelda los puntos repetidos y junta mallas',()=>{
 const m=suelda(cuadro());assert.equal(m.pos.length,12);assert.equal(m.ind.length,6)
 const j=junta([m,cuadro()]);assert.equal(j.pos.length,30);assert.deepEqual([...j.ind.slice(6)],[4,5,6,7,8,9])
})
for(const ligero of [false,true])test('un GLB '+(ligero?'ligero':'básico')+' se lee con three.js y las medidas vuelven',async()=>{
 const g=new Glb({ligero,creditos:'prueba'}),raiz=g.nodo({name:'raíz',translation:[180,0,360]}),mat=g.material('color')
 g.nodo({name:'Casa',...g.malla('casa',[{malla:suelda(cuadro()),material:mat}])},raiz)
 const posturas=[[3,1,2],[9,0,4]].map(p=>new Matrix4().compose(new Vector3(...p),new Quaternion().setFromAxisAngle(new Vector3(0,1,0),.7),new Vector3(2,1,2)))
 if(ligero){const {mesh}=g.malla('banco',[{malla:suelda(cuadro()),material:mat}]);g.nodo({name:'Banco',...g.copias(mesh,posturas.map(m=>parte(m.elements)))},raiz)}
 const b=g.bytes()
 assert.equal(b.length,b.readUInt32LE(8));assert.equal(b.length%4,0)
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 const casa=scene.getObjectByName('Casa'),p=casa.geometry.attributes.position;assert.ok(p instanceof BufferAttribute||p.isInterleavedBufferAttribute)
 const puntos=Array.from({length:p.count},(_,i)=>new Vector3().fromBufferAttribute(p,i).applyMatrix4(casa.matrixWorld))
 assert.ok(puntos.some(q=>q.distanceTo(new Vector3(190,5,360))<.002))
 if(ligero){
   const banco=scene.getObjectByProperty('isInstancedMesh',true),m=new Matrix4();assert.equal(banco.count,2)
   banco.getMatrixAt(1,m);for(const [i,v] of m.elements.entries())assert.ok(Math.abs(v-posturas[1].elements[i])<1e-3)
 }else assert.equal(JSON.parse(b.subarray(20,20+b.readUInt32LE(12))).extensionsRequired,undefined)
})
test('el lector dice qué hay cerca, por dónde se anda y a qué altura',async()=>{
 const bits=Buffer.alloc(4050);bits[(7*180+5)>>3]|=1<<((7*180+5)&7)
 const archivos={'./casco/casco.json':{formato:1,lado:180,puntos:[{id:'iglesia',p:[1,2]}],baldosas:[{i:-1,j:0,caja:[-180,0,0,180],datos:'datos/-1_0.json'},{i:3,j:0,caja:[540,0,720,180],datos:'x'}]},
  './casco/datos/-1_0.json':{suelo:{paso:90,lado:3,cotas:[0,100,200,0,100,200,0,100,200]},andable:{bits:bits.toString('base64')}}}
 const s=await abreSector('./casco/',{lee:async n=>archivos[n]})
 assert.equal(s.punto('iglesia').p[1],2);assert.equal(s.cerca(-50,50,100).length,1)
 assert.equal(s.anda(-174.5,7.5),undefined)
 await s.lee(s.cerca(-50,50,100))
 assert.equal(s.anda(-174.5,7.5),true);assert.equal(s.anda(-173.5,7.5),false)
 assert.ok(Math.abs(s.altura(-45,20)-1.5)<1e-9)
})
test('las medidas se escriben bien aunque lleguen en listas corrientes',()=>{
 const g=new Glb(),q=cuadro(),m=Object.fromEntries(Object.entries(suelda(q)).map(([k,v])=>[k,v&&[...v]]))
 g.nodo(g.malla('casa',[{malla:m,material:g.material('color')}]))
 const b=g.bytes(),n=b.readUInt32LE(12),{accessors:[a],bufferViews}=JSON.parse(b.subarray(20,20+n)),v=bufferViews[a.bufferView]
 assert.equal(v.byteLength,a.count*12);assert.equal(b.readFloatLE(28+n+v.byteOffset+12),10)
})
