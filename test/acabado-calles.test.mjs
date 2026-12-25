import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {calles} from '../src/acabado/calles/indice.js'
import {Ventana} from '../src/acabado/piloto/ventana.js'
import {obras} from '../src/acabado/piloto/obra.js'
import {peso} from '../src/acabado/piloto/zona.js'
import {terreno,prepararTerreno} from '../src/acabado/piloto/terreno.js'
import {Tramos,MallaViva,Hojas,Lamina,compactar} from '../src/acabado/fachada/malla.js'

test('cada calle registrada tiene su ficha completa y manda en su marco',()=>{
 assert.equal(new Set(calles.map(c=>c.id)).size,calles.length)
 for(const c of calles){
   const {x0,x1,z0,z1}=c.marco
   assert.ok(x0<x1&&z0<z1,c.id);assert.equal(peso((x0+x1)/2,(z0+z1)/2),1,c.id)
   if(c.fachadas)assert.ok(Object.keys(c.fachadas.caras).length,c.id+': pasa scripts/acabado/fachadas.mjs '+c.id)
 }
})
test('la ventana solo rehace lo que entra y conserva lo demás',()=>{
 const hechas=[],v=new Ventana({paso:1,puntos:4,losas:5,llenar(d,x,z){hechas.push([x,z]);for(let j=0;j<4;j++)for(let i=0;i<4;i++)d[(j*4+i)*4]=(x+i+7*(z+j)+4e3)%251}})
 const lee=(x,z)=>v.datos[(((z%20)+20)%20*20+((x%20)+20)%20)*4],bien=(a,b)=>{for(let z=b-8;z<b+8;z++)for(let x=a-8;x<a+8;x++)assert.equal(lee(x,z),(x+7*z+4e3)%251,x+','+z)}
 v.seguir(1,1,1e3);assert.equal(hechas.length,25);bien(1,1)
 v.seguir(5,1,1e3);assert.equal(hechas.length,30);bien(5,1)
 v.seguir(-90,-61,1e3);bien(-90,-61)
 const n=hechas.length;v.rehacer({x0:-90.5,x1:-90,z0:-61.5,z1:-61});v.seguir(-90,-61,1e3);assert.equal(hechas.length,n+1)
})
test('la cota de cada punto de la calle llega a la luz y a los materiales',()=>{
 terreno.altura=(x,z)=>20+x*.01-z*.02
 const v=prepararTerreno(),x=-978,z=-202;v.seguir(x,z,1e4)
 const n=v.puntos*v.losas,m=(a,b)=>((a%b)+b)%b,i=m(Math.floor(x/v.paso),n),j=m(Math.floor(z/v.paso),n),k=(j*n+i)*2
 assert.ok(Math.abs(T.DataUtils.fromHalfFloat(v.datos[k])-terreno.altura(x,z))<.1)
 assert.equal(T.DataUtils.fromHalfFloat(v.datos[k+1]),1)
})
test('lo que se suelta deja sitio y no mueve a lo que se queda',()=>{
 const t=new Tramos(100),a=t.pedir(40),b=t.pedir(40);assert.equal(t.pedir(30),-1)
 t.soltar(a,40);assert.equal(t.pedir(30),0);t.soltar(0,30);t.soltar(b,40);assert.deepEqual(t.libres,[[0,100]])
 const caja=n=>{const g=new T.BoxGeometry(1,1,1,n);return g},m=new MallaViva(3,130,260,new T.MeshBasicMaterial()),I=new T.Matrix4()
 const p=m.poner(caja(1),I),q=m.poner(caja(2),I),r=m.poner(caja(1),I)
 assert.ok(p>=0&&q>=0&&r>=0);assert.equal(m.poner(caja(1),I),-1)
 const [,v,nv]=m.fichas.get(q),antes=[...m.geometry.attributes.position.array.slice(v*3,(v+nv)*3)]
 m.quitar(p);const s=m.poner(caja(1),I);assert.ok(s>=0)
 assert.deepEqual([...m.geometry.attributes.position.array.slice(v*3,(v+nv)*3)],antes)
 for(let i=0;i<200;i++){m.quitar(m.fichas.keys().next().value);assert.ok(m.poner(caja(1+i%2),I)>=0,'vuelta '+i)}
})
test('las hojas de un material se abren al llenarse y se cierran al vaciarse',()=>{
 const cuenta={tope:3*130*20+3*260*2+10,usado:0},mat=new T.MeshBasicMaterial(),raiz=new T.Group(),I=new T.Matrix4(),caja=n=>new T.BoxGeometry(1,1,1,n)
 const h=new Hojas(4,[130,260],cuenta,(...a)=>{const m=new MallaViva(...a,mat);raiz.add(m);return m}),ids=[]
 let en;while(en=h.poner(caja(1),I))ids.push(en)
 // Cuatro piezas por hoja, y tres hojas en el tope.
 assert.equal(ids.length,12);assert.equal(h.hojas.length,3);assert.equal(cuenta.usado,3*h.peso)
 assert.ok(ids[0][0].geometry.index.array instanceof Uint16Array&&ids.every(([m])=>m.lote===h))
 for(const [m,id] of ids.slice(4))m.quitar(id)
 assert.equal(h.repasar(10),false);assert.equal(h.repasar(300),false);assert.equal(h.repasar(700),true)
 assert.equal(h.hojas.length,1);assert.equal(raiz.children.length,1);assert.equal(cuenta.usado,h.peso)
 assert.equal(h.poner(caja(60),I),null,'lo que no cabe en una hoja no abre otra')
 assert.equal(h.hojas.length,1);assert.equal(h.hojas[0].fichas.size,4)
})
test('una pieza guardada en 20 bytes vuelve a su sitio con menos de un milímetro de error',()=>{
 const g=new T.BufferGeometry(),n=8,p=[-977.31,22.4,-200.2,-965.2,22.4,-199.1,-965.2,31.7,-199.1,-977.31,31.7,-200.2,-970,24,-200,-969.95,24,-200,-969.95,24.05,-200,-970,24.05,-200]
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(n*4).fill(9),4,true))
 g.setAttribute('uv',new T.Float32BufferAttribute(Array(n*2).fill(.5),2));g.setAttribute('tono',new T.BufferAttribute(new Uint8Array(n*4),4,true))
 g.setAttribute('oficio',new T.BufferAttribute(new Uint8Array(n*2).fill(200),2,true));g.setIndex([0,1,2,0,2,3,4,5,6,4,6,7])
 const {geometria:q,matriz}=compactar('revoco',g),v=new T.Vector3()
 for(let i=0;i<n;i++){v.fromBufferAttribute(q.attributes.position,i).applyMatrix4(matriz);for(let e=0;e<3;e++)assert.ok(Math.abs(v.getComponent(e)-p[i*3+e])<.001)}
 const w=q.attributes.position.getW(0)+32768;assert.deepEqual([w%256,Math.floor(w/256)],[200,200])
 assert.equal(q.attributes.sitio,q.attributes.position)
 // De lejos se quita la pieza de cinco centímetros y se queda el muro.
 assert.equal(compactar('revoco',g,.18).geometria.index.count,6)
})
test('las huellas no se pisan y las obras se reparten',()=>{
 const l=new Lamina([2,2]),h=Array.from({length:300},(_,i)=>l.pedir(3+i%9,i%3?9:3,i%4===0)).filter(Boolean),celdas=new Set()
 for(const {x,w,tira} of h)for(let i=x;i<x+w;i+=4){const k=tira.y+'/'+i;assert.ok(!celdas.has(k));celdas.add(k)}
 for(const q of h)l.soltar(q);assert.ok(l.tiras.every(t=>!t.sitio.ocupado))
 const o=obras();let n=0;o.poner(function*(){while(n<5){n++;yield}}());o.trabajar(0);assert.equal(n,0);o.acabar();assert.equal(n,5);assert.equal(o.pendientes,0)
})
