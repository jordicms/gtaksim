import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {capas,pixelesCapa,texturasSuelo,cambiarCapa} from '../src/acabado/suelo/texturas.js'
import {tipoDe,tipos,paso,junta,orientar,rellenos} from '../src/acabado/suelo/plano.js'
import {reordenadas,almacen,cajaDe} from '../src/acabado/suelo/mobiliario.js'
import {farola,banco,alcorque,bolardo,hito,poste,mata,canto} from '../src/acabado/suelo/piezas.js'

import santTomas from '../src/acabado/calles/sant-tomas/calle.js'

const color=h=>new T.Color(h).toArray()
// Una calle recta de norte a sur, con la acera de 3 m a cada lado.
const calle=(x=-977,w=8)=>({id:1,dueno:santTomas,p:[[x,-200],[x,-160]],w,largo:40,suma:0,
 proyectar(px,z){const s=Math.max(0,Math.min(40,z+200));return {s,d:Math.hypot(px-x,z+200-s),offset:x-px}},
 en:(s,d)=>[x-d,-200+s],borde:()=>w/2,fuera:()=>w/2+3,abierto:()=>false})
const lista=(...e)=>Object.assign(e,{cerca:()=>e})

test('las capas del suelo son repetibles, sin costura y admiten una foto',()=>{
 for(const n in capas){
   const lado=64,a=pixelesCapa(n,lado)
   assert.deepEqual(a,pixelesCapa(n,lado))
   let borde=0,dentro=0
   for(let y=0;y<lado;y++){borde+=Math.abs(a[4*(y*lado+lado-1)+2]-a[4*y*lado+2]);dentro+=Math.abs(a[4*(y*lado+31)+2]-a[4*(y*lado+32)+2])}
   assert.ok(borde<dentro*1.8+lado*4,n+': la costura se nota')
 }
 const t=texturasSuelo(true),u={sueloMetros:{value:new T.Vector3()},sueloTinte:{value:[0,1,2].map(()=>new T.Color())}}
 const foto=new Uint8Array(256*256*4).fill(77)
 cambiarCapa(t,u,'acera',foto,{metros:2.5,tinte:'#ffffff'})
 assert.equal(t.image.data[256*256*4],77);assert.notEqual(t.image.data.at(-2),77);assert.equal(u.sueloMetros.value.y,2.5)
 assert.throws(()=>cambiarCapa(t,u,'acera',new Uint8Array(4)))
})
test('cada color del juego se reconoce como su pieza',()=>{
 const q={'#ac6b5c':'banda','#be7a64':'banda','#bb7c70':'banda','#c78172':'banda','#c27b68':'disco','#f4e3cb':'disco','#f3f0de':'bordillo','#dedcd0':'bordillo','#8f918c':'cara','#f4e3cd':'losa','#ede2ca':'losa'}
 for(const c in q)assert.equal(tipoDe(color(c)),tipos[q[c]],c)
})
test('la acera se mide desde su bordillo y no se mueve ningún vértice',()=>{
 const g=new T.BufferGeometry(),p=[-973,0,-190,-970,0,-190,-970,0,-180,-973,0,-190,-970,0,-180,-973,0,-180]
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('color',new T.Float32BufferAttribute(Array(6).fill(color('#f4e3cd')).flat(),3))
 orientar(g,lista(calle()))
 assert.deepEqual([...g.attributes.position.array],p)
 const {calle:c,borde:b}=g.attributes
 for(let i=0;i<6;i++){assert.ok(Math.abs(b.getX(i)/paso-(p[i*3]+973))<.002);assert.equal(Math.floor(b.getW(i)/junta/16),tipos.losa)}
 assert.ok(Math.abs(Math.abs(c.getX(2)-c.getX(1))-10)<1e-4)
})
test('sin ninguna calle cerca, el suelo no sale estirado',()=>{
 // En Z=-1451 lo ancho se quedaba en su tope: la acera salía a tablones y el asfalto, entero de rigola.
 const suelo=(c,calzada)=>{
   const g=new T.BufferGeometry(),z=-1451,x=-977,p=[x,0,z,x+3,0,z,x+3,0,z+8,x,0,z,x+3,0,z+8,x,0,z+8]
   g.setAttribute('position',new T.Float32BufferAttribute(p,3))
   g.setAttribute('color',new T.Float32BufferAttribute(Array(6).fill(color(c)).flat(),3))
   orientar(g,Object.assign([],{cerca:()=>[]}),calzada);return g.attributes
 }
 const a=suelo('#f4e3cd').calle,b=suelo('#f4e3cd').borde
 assert.ok(Math.abs(a.getX(1)-a.getX(0)-3)<.01);assert.ok(Math.abs((b.getX(2)-b.getX(1))/paso-8)<.01)
 const {borde:e}=suelo('#ffffff',true)
 for(let i=0;i<6;i++){const d=e.getY(i)/paso;assert.ok(d>50);assert.ok(d-e.getZ(i)/paso<-1.5,'rigola en medio de la calzada')}
})
test('el firme nuevo llega a las casas sin pisar la calzada ni subir',()=>{
 const casa=(x,z,m=0)=>x>-967-m||x<-987+m,g=rellenos(lista(calle()),santTomas,casa,()=>12),p=g.attributes.position
 assert.ok(p.count>100)
 for(let i=0;i<p.count;i++){
   const d=Math.abs(p.getX(i)+977)
   assert.ok(d>6.8&&d<10.6,'fuera de sitio '+d);assert.ok(p.getY(i)<=12)
 }
})
test('el mobiliario cabe en el sitio del antiguo y no pesa de más',()=>{
 const mide=g=>{g.computeBoundingBox();return g.boundingBox},caras=g=>g.index.count/3
 for(const [g,ancho,alto,tope] of [[farola(),.24,4.8,2500],[farola(true),.24,4.8,500],[bolardo(),.09,.8,600],[hito(),.13,.95,600],[banco(),.92,.95,1900],[banco(true),.92,.95,500],[alcorque(),.51,.09,500],[alcorque(true),.51,.09,80],[poste('disco',.8),.41,2.85,800],[mata(1),.6,.5,80],[canto(1),1.3,1.3,90]]){
   const {min,max}=mide(g),n=g.attributes.normal
   assert.ok(Math.max(-min.x,-min.z,max.x,max.z)<=ancho,g.name+' ancho '+Math.max(-min.x,-min.z,max.x,max.z));assert.ok(max.y<=alto&&min.y>-1.3,g.name+' alto '+max.y)
   assert.ok(caras(g)<=tope,g.name+' caras '+caras(g))
   for(let i=0;i<n.count;i++)assert.ok(Math.abs(Math.hypot(n.getX(i),n.getY(i),n.getZ(i))-1)<.02,g.name)
   assert.equal(g.attributes.color.itemSize,4)
 }
})
test('el cruce sur es una zona pequeña al final de la calle',()=>{
 for(const [x,z] of santTomas.suelo.cruces[0]){assert.ok(x>-900&&x<-875);assert.ok(z>-522&&z<-508)}
})
test('las bombillas viejas siguen escondidas cuando el juego las reordena, y vuelven',()=>{
 const m=new T.InstancedMesh(new T.BufferGeometry(),new T.MeshBasicMaterial(),3),pon=l=>{l.forEach((x,i)=>m.setMatrixAt(i,new T.Matrix4().setPosition(x,4,0)));m.count=l.length;m.instanceMatrix.needsUpdate=true}
 const r=reordenadas(m,x=>x===5),xs=()=>[0,1,2].slice(0,m.count).map(i=>m.instanceMatrix.array[i*16+12]),e=i=>m.instanceMatrix.array[i*16]
 pon([1,5,9]);r.poner(false);assert.deepEqual([e(0),e(1),e(2)],[1,0,1])
 pon([5,7]);r.repasar();assert.deepEqual([e(0),e(1)],[0,1])
 r.poner(true);assert.deepEqual(xs(),[5,7]);assert.deepEqual([e(0),e(1)],[1,1])
})
test('las piezas de un lote se buscan por su caja, y la caja sigue al lote',()=>{
 const s=new T.Scene(),m=new T.Matrix4(),lote=x=>{const o=new T.InstancedMesh(new T.BufferGeometry(),new T.MeshBasicMaterial(),4);for(let i=0;i<4;i++)o.setMatrixAt(i,m.makeTranslation(x+i,0,5));s.add(o);return o}
 const cerca=lote(10),lejos=lote(500),caja={x0:9,x1:12,z0:0,z1:9},dentro=(x,z)=>x>9&&x<12&&z>0&&z<9
 const cuenta=()=>{const a=almacen();for(const _ of a.apartar(s,dentro,()=>true,caja));return a.piezas}
 assert.equal(cuenta(),2)
 lejos.setMatrixAt(0,m.makeTranslation(10.5,0,5));lejos.instanceMatrix.needsUpdate=true
 assert.equal(cuenta(),3);assert.equal(cajaDe(cerca).x1,13)
})
