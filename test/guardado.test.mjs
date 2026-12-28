import test from 'node:test'
import assert from 'node:assert/strict'
import {BufferAttribute,Mesh,PlaneGeometry,MeshBasicMaterial} from 'three'
import {guardado,guarda,saca,adelanta,aLeer,leida} from '../src/guardado.js'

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
test('Antes de empezar guarda seguido todo lo que queda fuera de la vista',async()=>{
 const mallas=[malla(0),malla(500),malla(2000),malla(3000)],pedidos=[]
 const g=guardado(mallas,(op,r,listo)=>{pedidos.push(op);({guarda,saca})[op](structuredClone(r)).then(listo)})
 await g.antesDeEmpezar(0,0,260)
 assert.deepEqual([...g.falta],[0,0,1,1]);assert.deepEqual(pedidos,['guarda','guarda'])
 // Y si el trabajador falla, no se queda esperando.
 const h=guardado([malla(0),malla(2000)],(op,r,listo)=>listo(null));await h.antesDeEmpezar(0,0,260);assert.equal(h.falta[1],0)
})
test('Lo que se guarda durante la carga vuelve idéntico, y nada más llegar si se empieza a su lado',async()=>{
 const todas=o=>[...Object.values(o.geometry.attributes),o.geometry.index].map(a=>a.array)
 const mallas=[malla(0),malla(3000),malla(6000)],copia=mallas.map(o=>todas(o).map(a=>a.slice()))
 await adelanta(mallas,0,0)
 assert.deepEqual(mallas.map(o=>todas(o)[0].length>0),[true,false,false])
 assert.equal(mallas[2].geometry.boundingBox.max.x,6045)
 const g=guardado(mallas,(op,r,listo)=>({guarda,saca})[op](structuredClone(r)).then(listo))
 assert.deepEqual([...g.falta],[0,1,1]);assert.ok(g.estado.ahorro>40000)
 await g.antesDeEmpezar(3000,0,260)
 assert.deepEqual([...g.falta],[1,0,1]);assert.deepEqual(todas(mallas[1]),copia[1])
 await g.antesDeEmpezar(6000,0,260);assert.deepEqual(todas(mallas[2]),copia[2])
 await g.antesDeEmpezar(0,0,260);assert.deepEqual(todas(mallas[0]),copia[0])
})
// Como Three: sube cada tabla una vez y avisa. Sin copia no hay nada que subir.
const sube=g=>{for(const a of [...Object.values(g.attributes),g.index]){assert.ok(a.array.length,'se sube una tabla vacía');a.onUploadCallback()}}
const cerca=()=>{
 const mallas=[malla(0)],g=mallas[0].geometry,copia=[...Object.values(g.attributes),g.index].map(a=>a.array.slice()),pedidos=[]
 const f=guardado(mallas,(op,r,listo)=>{pedidos.push(op);({guarda,saca})[op](structuredClone(r)).then(listo)},{empieza:0,asienta:0})
 const hasta=async(x,vale)=>{for(let i=0;i<400&&!vale();i++){for(let k=0;k<16;k++)f.paso(x,0,260);await new Promise(l=>setTimeout(l,5))}assert.ok(vale())}
 const vacia=()=>g.attributes.position.array.length===0,igual=()=>assert.deepEqual([...Object.values(g.attributes),g.index].map(a=>a.array),copia)
 return {g,f,hasta,vacia,igual,pedidos,malla:mallas[0]}
}
test('Lo cercano solo se aligera cuando ya está en la gráfica, y se sigue dibujando',async()=>{
 const {g,f,hasta,vacia,igual,pedidos}=cerca()
 for(let k=0;k<64;k++)f.paso(0,0,260)
 await new Promise(l=>setTimeout(l,30));assert.equal(pedidos.length,0)
 sube(g);await hasta(0,vacia)
 assert.equal(f.falta[0],0);assert.equal(f.estado.ligeras,1);assert.ok(f.estado.ahorro>20000)
 // Al alejarse ya está comprimida: no se vuelve a pedir. Y al volver, vuelve entera.
 await hasta(5000,()=>f.falta[0]===1);assert.deepEqual(pedidos,['guarda'])
 await hasta(0,()=>!f.falta[0]);igual()
 // Sin cambios vale el mismo paquete.
 sube(g);await hasta(0,vacia);assert.deepEqual(pedidos,['guarda','saca'])
})
test('Una malla aligerada vuelve si se pierde la gráfica, si la tiran o si la van a leer',async()=>{
 const {g,f,hasta,vacia,igual,malla:o}=cerca()
 sube(g);await hasta(0,vacia)
 f.perdida();assert.equal(f.falta[0],1);assert.equal(o.visible,false)
 await hasta(0,()=>!f.falta[0]);igual()
 sube(g);await hasta(0,vacia)
 g.dispose();assert.equal(f.falta[0],1);await hasta(0,()=>!f.falta[0]);igual()
 sube(g);await hasta(0,vacia)
 // Para leerla: mientras llega se dibuja, y no se aligera hasta que se suelta.
 assert.equal(aLeer(g),false);assert.equal(f.falta[0],0)
 await hasta(0,()=>aLeer(g));igual()
 for(let i=0;i<20;i++){f.paso(0,0,260);f.paso(5000,0,260)}
 await new Promise(l=>setTimeout(l,30));igual()
 leida(g);await hasta(0,vacia)
})
test('Si la tiran mientras vuelve, no se dibuja a medias',async()=>{
 const {g,f,hasta,vacia,igual}=cerca()
 sube(g);await hasta(0,vacia)
 aLeer(g);g.dispose();assert.equal(f.falta[0],1)
 await hasta(0,()=>!f.falta[0]);igual()
})
