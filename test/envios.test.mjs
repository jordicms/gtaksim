import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {partir,losas} from '../src/losas.js'
import {subeSiCambia} from '../src/relevo.js'
import {listasQuietas} from '../src/llamadas.js'

test('Losas · los mismos triángulos en otro orden, y a la vista solo lo que cae delante',()=>{
 const g=new T.PlaneGeometry(9000,9000,140,140).rotateX(-Math.PI/2).toNonIndexed(),n=g.attributes.position.count
 const caras=()=>{const p=g.attributes.position.array,u=g.attributes.uv.array,l=[];for(let i=0;i<n/3;i++)l.push([...p.slice(i*9,i*9+9),...u.slice(i*6,i*6+6)].join());return l.sort()}
 const antes=caras(),scene=new T.Scene(),o=new T.Mesh(g,new T.MeshBasicMaterial());scene.add(o)
 const vista=losas(scene),c=new T.PerspectiveCamera(60,.5,.1,20000);c.position.set(0,3,0);c.updateMatrixWorld()
 assert.deepEqual(caras(),antes)
 const l=vista(o,c),suma=l.reduce((t,[,m])=>t+m,0)
 assert.ok(suma>0&&suma<n*.45,suma+' de '+n)
 // Todo lo que la cámara alcanza está en algún trozo.
 const p=g.attributes.position,f=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),v=new T.Vector3()
 for(let i=0;i<n;i++)if(f.containsPoint(v.fromBufferAttribute(p,i)))assert.ok(l.some(([d,m])=>i>=d&&i<d+m))
 assert.equal(vista(new T.Mesh(new T.BoxGeometry(),o.material),c),null)
 assert.ok(partir(new T.PlaneGeometry(10,10,4,4).toNonIndexed()).length>1)
})

test('Envíos · lo que no cambia no vuelve a subir, y lo pendiente no se pierde',()=>{
 const a=new T.InstancedBufferAttribute(new Float32Array(40),4),dibuja=()=>{a.clearUpdateRanges();return a.version}
 subeSiCambia(a,3);const v=dibuja()
 subeSiCambia(a,3);assert.equal(a.version,v)
 a.array[30]=1;subeSiCambia(a,3);assert.equal(a.version,v)
 subeSiCambia(a,8);assert.equal(a.version,v+1)
 // Sin haberse dibujado, cambia algo más corto: sigue pendiente hasta el octavo.
 a.array[0]=2;subeSiCambia(a,2)
 assert.deepEqual(a.updateRanges,[{start:0,count:32}])
})

test('Envíos · la lista de un lote solo se manda si es otra',()=>{
 const quita=listasQuietas(),caja=new T.BoxGeometry(),m=new T.BatchedMesh(3,200,200,new T.MeshBasicMaterial()),f=m.addGeometry(caja)
 for(let i=0;i<3;i++)m.setMatrixAt(m.addInstance(f),new T.Matrix4().makeTranslation(i*2,0,-9))
 const c=new T.PerspectiveCamera();c.updateMatrixWorld()
 const pasa=()=>{m.onBeforeRender(null,null,c,m.geometry,m.material);return m._indirectTexture.version}
 const v=pasa();assert.equal(pasa(),v)
 m.setVisibleAt(0,false);const w=pasa();assert.equal(w,v+1);assert.equal(m._multiDrawCount,2);assert.equal(pasa(),w)
 m.setVisibleAt(0,true);assert.equal(pasa(),w+1)
 m.setVisibleAt(2,false);assert.equal(pasa(),w+1);assert.equal(m._multiDrawCount,2)
 quita()
})
