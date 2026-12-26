import {vias} from '../scripts/acabado/vias.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {firma,vale} from '../src/acabado/vista/firma.js'
import {abre,escribe} from '../src/acabado/vista/lista.js'
import {recorte,TAPADA} from '../src/acabado/vista/oculto.js'
import {dosCaras} from '../src/art.js'
import {marca} from '../src/acabado/vista/sombras.js'
import tomas from '../src/acabado/calles/sant-tomas/calle.js'
import {calles} from '../src/acabado/calles/indice.js'

const caja=(x,z=0)=>{const m=new T.Mesh(new T.BoxGeometry(2,2,2));m.position.set(x,0,z);m.updateMatrixWorld();return m}

test('el nombre de una pieza aguanta recargas y cambia si la pieza cambia',()=>{
 assert.equal(firma(caja(5)),firma(caja(5)))
 assert.notEqual(firma(caja(5)),firma(caja(6)))
 const lote=x=>{const m=new T.InstancedMesh(new T.BoxGeometry(),undefined,2);m.setMatrixAt(1,new T.Matrix4().makeTranslation(x,0,0));m.updateMatrixWorld();return m}
 assert.equal(firma(lote(4)),firma(lote(4)))
 assert.notEqual(firma(lote(4)),firma(lote(5)))
})

test('un rótulo de dos caras conserva el nombre que tenía con una',()=>{
 const a=new T.Mesh(new T.PlaneGeometry(2,.5)),b=new T.Mesh(dosCaras(2,.5));for(const m of [a,b]){m.position.set(5,3,2);m.updateMatrixWorld()}
 assert.equal(firma(a),firma(b))
})
test('la lista responde por casilla y calla donde no se ha mirado',()=>{
 const l=abre({lado:8,alto:5,nombres:'a b c',casillas:{'0,0':escribe([0b101])}})
 assert.deepEqual(['a','b','c','d'].map(n=>l.en(3,3).tapa(n)),[true,false,true,false])
 assert.equal(l.en(9,3),null)
})

test('cada calle con recorte lleva su lista entera y cubre su calzada',()=>{
 const con=calles.filter(c=>c.vista)
 assert.ok(con.length>=68)
 for(const c of con){
   const {id,vista}=c,{tramos,dentro}=vias(c)
   const l=abre(vista),n=vista.nombres.split(' ')
   assert.equal(new Set(n).size,n.length,id)
   for(const c of Object.values(vista.casillas))assert.equal(atob(c).length,Math.ceil(n.length/8),id)
   let mirados=0
   // Cada dos metros: en una calle recta y corta no cae dentro ninguna esquina.
   for(const [a,b] of tramos)for(let d=0,L=Math.hypot(b[0]-a[0],b[1]-a[1]);d<=L;d+=2){
     const x=a[0]+(b[0]-a[0])*d/(L||1),z=a[1]+(b[1]-a[1])*d/(L||1)
     if(dentro(x,z)){mirados++;assert.ok(l.en(x,z),`${id}: falta la casilla de ${x},${z}`)}
   }
   assert.ok(mirados,id)
 }
})

test('lo tapado deja de verse pero sigue dando sombra, y vuelve al salir',()=>{
 const scene=new T.Scene(),z=-190,x=[-985,-977,-969].find(x=>abre(tomas.vista).en(x,z)),una=caja(x),capas=[]
 scene.add(una)
 // Se le presta a la pieza un nombre de la lista cambiando la lista, no la pieza.
 const {nombres,casillas}=tomas.vista
 tomas.vista.nombres=firma(una);tomas.vista.casillas={[Math.floor(x/8)+','+Math.floor(z/8)]:escribe([1])}
 try{
   const renderer={shadowMap:{render:(l,e,c)=>capas.push(c.layers.isEnabled(TAPADA))}},r=recorte(scene,()=>0,renderer),camera=new T.PerspectiveCamera()
   camera.position.set(x,2,z);r.actualizar(camera,true)
   assert.equal(una.layers.test(camera.layers),false)
   renderer.shadowMap.render([],scene,camera)
   assert.deepEqual([capas,camera.layers.isEnabled(TAPADA)],[[true],false])
   camera.position.y=20;r.actualizar(camera,true)
   assert.equal(una.layers.test(camera.layers),true)
   camera.position.y=2;r.actualizar(camera,true);r.actualizar(camera,false)
   assert.equal(una.layers.test(camera.layers),true)
 }finally{Object.assign(tomas.vista,{nombres,casillas})}
})

test('una pieza que se mueve, gira o cambia de forma deja de contar como fija',()=>{
 const m=caja(3),a=marca(m)
 assert.equal(marca(m),a)
 m.position.x+=.01;m.updateMatrixWorld();const b=marca(m);assert.notEqual(b,a)
 m.rotation.x=.1;m.updateMatrixWorld();assert.notEqual(marca(m),b)
 assert.equal(vale(new T.SkinnedMesh(new T.BoxGeometry())),false)
})
