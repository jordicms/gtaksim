import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {aprieta,aprietaPosturas,lugares,repasaPosturas} from '../src/posturas.js'
import {almacen,cajaDe} from '../src/acabado/suelo/mobiliario.js'

const iguales=(a,b)=>assert.equal(Buffer.compare(Buffer.from(a.buffer,a.byteOffset,a.byteLength),Buffer.from(b.buffer,b.byteOffset,b.byteLength)),0)
function lote(n=200){
 const o=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),n),p=new T.Object3D(),c=new T.Color()
 for(let i=0;i<n;i++){
   p.position.set(i*1.37-90,i%7*.1,i*i%311-150);p.rotation.set(0,i*.713,0);p.scale.setScalar(1+i%5*.21);p.updateMatrix()
   o.setMatrixAt(i,p.matrix);o.setColorAt(i,c.setHSL(i%9/9,.5,.4))
 }
 return o
}
const espera=n=>{for(let i=0;i<n;i++)repasaPosturas()}
const abierta=a=>{const d=lugares(a);return d.x.toString().includes('i*16')}
aprietaPosturas()
test('las posturas y los colores vuelven bit a bit',()=>{
 for(const pon of [()=>{},o=>{const m=new T.Matrix4().makeRotationX(.3);o.setMatrixAt(5,m)},o=>{o.instanceMatrix.array[3*16+4]=-0;o.instanceMatrix.array[9*16]=NaN}]){
   const o=lote();pon(o)
   const m=o.instanceMatrix.array.slice(),c=o.instanceColor.array.slice()
   assert.ok(aprieta(o.instanceMatrix));assert.ok(aprieta(o.instanceColor))
   const {x,z}=lugares(o.instanceMatrix)
   for(let i=0;i<o.count;i++){assert.equal(x(i),m[i*16+12]);assert.equal(z(i),m[i*16+14])}
   assert.equal(abierta(o.instanceMatrix),false)
   iguales(o.instanceMatrix.array,m);iguales(o.instanceColor.array,c)
   assert.equal(o.instanceMatrix.count,200)
 }
})
test('las que solo se han leído se sueltan todas a la vez',()=>{
 const l=Array.from({length:50},()=>lote());for(const o of l){aprieta(o.instanceMatrix);o.computeBoundingSphere()}
 assert.ok(l.every(o=>abierta(o.instanceMatrix)));espera(31);assert.ok(l.every(o=>!abierta(o.instanceMatrix)))
})
test('lo que se mueve se conserva al volver a apretar',()=>{
 const o=lote(),a=o.instanceMatrix;aprieta(a)
 const m=new T.Matrix4().makeTranslation(7,8,9);o.setMatrixAt(3,m);a.needsUpdate=true
 const vale=a.array.slice();espera(1000)
 assert.equal(abierta(a),false);iguales(a.array,vale)
 // Una tabla que ya no se repite se queda entera.
 for(let i=0;i<a.array.length;i++)a.array[i]=Math.sin(i);a.needsUpdate=true
 const otra=a.array;espera(1000);assert.equal(a.array,otra)
})
test('esconder el mobiliario da lo mismo con la tabla apretada',()=>{
 const sale=[false,true].map(si=>{
   const o=lote(),s=new T.Scene();s.add(o);if(si)assert.ok(aprieta(o.instanceMatrix))
   const caja=cajaDe(o),k=almacen(),en={x0:-40,x1:60,z0:-100,z1:80}
   for(const _ of k.apartar(s,(x,z)=>x>-30,(o,x,y)=>y>.15,en));
   k.poner(false);const sin=o.instanceMatrix.array.slice();if(si)espera(1000);k.poner(true)
   return [caja.x0,caja.x1,caja.z0,caja.z1,k.piezas,sin,o.instanceMatrix.array.slice()]
 })
 assert.ok(sale[0][4]>10);assert.deepEqual(sale[1],sale[0])
})
