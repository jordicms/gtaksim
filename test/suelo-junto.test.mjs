import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Batch,Surface,cone} from '../src/art.js'
import {Losas} from '../src/sueloJunto.js'

test('el suelo guardado compacto da la misma geometría, número a número',()=>{
 let n=7;const azar=()=>(n=n*16807%2147483647)/2147483647,punto=()=>[azar()*9000-4500,azar()*40,azar()*9000-4500]
 const tonos=['#e5e1d7','rgb(12,40,200)',0x88aa11,'white'],a=new Surface(),b=new Losas()
 assert.ok(b.vacia)
 for(let i=0;i<700;i++){
   const p=[punto(),punto(),punto(),punto()],c=tonos[i%4],otros=[[],[azar()*8],[azar()*8,azar()],[azar(),azar(),azar()*3]][i%5%4]
   for(const s of [a,b]){
     if(i%7===3)s.tri(p[0],p[1],p[2],c)
     else if(i%7===5)s.tri(p[0],p[1],p[2],c,[[.1,.2],[.3,.7],[.9,1.3]])
     else s.quad(...p,c,...otros)
   }
 }
 const x=a.geometry(),y=b.geometry()
 assert.deepEqual(Object.keys(x.attributes),Object.keys(y.attributes))
 for(const k in x.attributes)assert.deepEqual(y.attributes[k].array,x.attributes[k].array,k)
 assert.ok(b.vacia)
})
test('las piezas de un lote salen con la misma postura y el mismo color',()=>{
 const scene=new T.Scene(),lote=new Batch(scene,1e5),o=new T.Object3D(),esperado=[]
 for(let i=0;i<37;i++){
   const v=[i*3.1,1+i/7,500-i*2.3],s=[1+i/9,.3,.2+i/5],g=[i*.1,i*.7,i*.03],c=i%3?'#8a5a35':0x335577
   lote.add(cone,c,...v,...s,g[1],g[0],g[2])
   o.position.set(...v);o.scale.set(...s);o.rotation.set(...g,'YXZ');o.updateMatrix();esperado.push([o.matrix.clone(),new T.Color(c)])
 }
 const [{items}]=lote.list.values()
 assert.equal(items.length,37);assert.deepEqual([...items].map(([m])=>m.elements),esperado.map(([m])=>m.elements))
 lote.flush()
 const [m]=scene.children,a=new T.InstancedMesh(cone,m.material,37)
 esperado.forEach(([p,c],i)=>{a.setMatrixAt(i,p);a.setColorAt(i,c)})
 assert.deepEqual(m.instanceMatrix.array,a.instanceMatrix.array);assert.deepEqual(m.instanceColor.array,a.instanceColor.array)
})
