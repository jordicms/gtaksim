import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {quieto} from '../src/quieto.js'

// Una pieza de ciudad: sus puntos ya están en su sitio y ella, en el origen.
const casa=(x=300)=>{const g=new T.BoxGeometry(6,6,6).translate(x,3,80);g.computeBoundingSphere();return new T.Mesh(g)}
const pasa=(scene,n=60)=>{for(let i=0;i<n;i++)scene.updateMatrixWorld()}
const sitio=o=>o.getWorldPosition(new T.Vector3()).toArray()
function bien(scene){
 const hay=[],mundo=new Map([[scene,new T.Matrix4()]])
 scene.traverseVisible(o=>{
   if(o===scene)return
   const m=new T.Matrix4().compose(o.position,o.quaternion,o.scale).premultiply(mundo.get(o.parent))
   mundo.set(o,m)
   if(m.elements.some((v,i)=>Math.abs(v-o.matrixWorld.elements[i])>1e-9))hay.push(o.name||o.type)
 })
 assert.deepEqual(hay,[])
}

test('lo quieto deja de recalcularse y lo que se mueve sigue exacto',()=>{
 const scene=new T.Scene(),coche=new T.Group(),rueda=new T.Mesh(new T.BoxGeometry()),puerta=new T.Mesh(new T.BoxGeometry()),halo=new T.Sprite()
 coche.name='coche';coche.position.x=4;rueda.position.y=1;coche.add(rueda);puerta.position.set(50,0,0)
 const casas=Array.from({length:40},(_,i)=>casa(100+i*9))
 scene.add(...casas,coche,puerta,halo)
 const q=quieto(scene)
 pasa(scene)
 assert.deepEqual(q.estado,{quietas:40,sueltas:2,vivas:1,grupos:0})
 let veces=0
 for(const c of casas){const f=c.updateMatrix;c.updateMatrix=function(){veces++;f.call(this)}}
 for(let i=0;i<30;i++){coche.position.x+=1;rueda.rotation.x+=.1;puerta.rotation.y+=.1;halo.position.x+=2;scene.updateMatrixWorld();bien(scene)}
 assert.equal(veces,0)
 // Una que nunca se había movido echa a andar: se la pilla enseguida.
 casas[20].position.x=5;pasa(scene,21);bien(scene)
 casas[20].position.x=6;scene.updateMatrixWorld();bien(scene)
})
test('los sectores entran y salen, y lo escondido se pone al día al volver',()=>{
 const scene=new T.Scene(),q=quieto(scene),sector=new T.Group(),coche=new T.Group(),caja=new T.Mesh(new T.BoxGeometry())
 coche.position.x=1;coche.add(caja);scene.add(coche)
 sector.add(casa(),casa(400));scene.add(sector);pasa(scene)
 assert.equal(q.estado.quietas,2);assert.equal(q.estado.grupos,1)
 // El detalle de un sector llega más tarde, y puede venir colocado.
 const balcon=new T.Mesh(new T.BoxGeometry());balcon.position.set(9,8,7);sector.add(balcon)
 scene.updateMatrixWorld();bien(scene);pasa(scene);bien(scene)
 scene.remove(sector);pasa(scene,2)
 assert.deepEqual(q.estado,{quietas:0,sueltas:0,vivas:1,grupos:0})
 const suelta=casa();sector.add(suelta);assert.equal(q.estado.vivas,1,'un sector retirado ya no se escucha')
 coche.visible=false;coche.position.x=30;pasa(scene,3);coche.visible=true;scene.updateMatrixWorld()
 assert.deepEqual(sitio(caja),[30,0,0]);bien(scene)
 // Si se mueve el grupo entero, va con todo lo suyo.
 scene.add(sector);pasa(scene);sector.position.z=12;scene.updateMatrixWorld();bien(scene)
})
