import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {warmPrograms} from '../src/programs.js'
import {llamadas} from '../src/llamadas.js'
import {leida,FACHADAS,LOCALES} from '../src/copias.js'
import {turnos} from '../src/acabado/piloto/obra.js'

// Un dibujante de mentira: apunta qué se pide y qué se dibuja.
function taller(){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(),de=new Map(),dibujadas=[],pedidas=[]
 const renderer={info:{programs:[]},properties:{get:m=>de.get(m)??{}},
   renderBufferDirect:(c,s,g,m,o)=>dibujadas.push(o),
   compile(q){q.traverse(o=>{pedidas.push(o);de.set(o.material,{currentProgram:{listo:false,isReady(){return this.listo}}})})}}
 const a=warmPrograms(renderer,scene,camera)
 const pinta=o=>{const n=dibujadas.length;renderer.renderBufferDirect(camera,scene,o.geometry,o.material,o,null);return dibujadas.length>n}
 const pasa=n=>{for(let i=0;i<n;i++){turnos.cuadro();a.paso()}}
 const pieza=z=>{const o=new T.Mesh(new T.BoxGeometry(),new T.MeshBasicMaterial());o.geometry.computeBoundingSphere();o.position.z=z;o.updateMatrixWorld();scene.add(o);return o}
 return {pinta,pasa,pieza,pedidas,listo:o=>{de.get(o.material).currentProgram.listo=true}}
}
test('lo lejano espera a su sombreador y lo cercano se dibuja siempre',()=>{
 const {pinta,pasa,pieza,pedidas,listo}=taller(),primera=pieza(-200)
 pasa(1);assert.deepEqual(pedidas,[primera],'lo del primer cuadro se pide junto, antes de dibujar')
 assert.ok(pinta(primera),'al arrancar no se espera a nada')
 pasa(95)
 const lejos=pieza(-120),cerca=pieza(-10)
 assert.ok(pinta(cerca));assert.ok(!pinta(lejos))
 pasa(1);assert.deepEqual(pedidas,[primera,lejos]);assert.ok(!pinta(lejos))
 listo(lejos);assert.ok(pinta(lejos));assert.ok(pinta(lejos))
})
test('nada se queda sin dibujar aunque su sombreador no llegue',()=>{
 const {pinta,pasa,pieza}=taller()
 pasa(95);const o=pieza(-120);assert.ok(!pinta(o))
 pasa(45);assert.ok(pinta(o))
})
test('lo que está en la escena sin verse se va pidiendo solo',()=>{
 const {pasa,pieza,pedidas}=taller(),o=pieza(-300)
 o.visible=false;pasa(140)
 assert.deepEqual(pedidas,[o])
})
test('se retira una malla pendiente y su material sigue disponible para otro sector',()=>{
 const {pasa,pieza,pinta,pedidas}=taller()
 pasa(95)
 const antes=pieza(-180)
 assert.ok(!pinta(antes));antes.removeFromParent()
 pasa(1);assert.deepEqual(pedidas,[])
 const ahora=pieza(-115);ahora.material=antes.material
 assert.ok(!pinta(ahora));pasa(1)
 assert.deepEqual(pedidas,[ahora])
})
test('un barrido de fondo reparte incluso la lectura de la escena y termina en otro cuadro',t=>{
 t.mock.method(performance,'now',()=>0)
 const {pasa,pieza,pedidas}=taller(),modelo=pieza(-120)
 modelo.visible=false
 const grupo=new T.Group()
 modelo.parent.add(grupo)
 for(let i=0;i<700;i++)grupo.add(new T.Group())
 const final=pieza(-180);final.visible=false
 grupo.add(final)
 pasa(113)
 assert.deepEqual(pedidas,[modelo])
 pasa(5);assert.deepEqual(pedidas,[modelo,final])
})
test('lo que espera a su sombreador no suelta los índices, que aún no han subido',()=>{
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(),de=new Map(),subidos=[]
 const renderer={info:{programs:[]},properties:{get:m=>de.get(m)??{}},getContext:()=>null,setOpaqueSort(){},
   renderBufferDirect(c,s,g){subidos.push(g.index.array.length)},
   render(s,c){s.traverse(o=>{if(o.isMesh)this.renderBufferDirect(c,s,o.geometry,o.material,o,null)})},
   compile(q){q.traverse(o=>de.set(o.material,{currentProgram:{listo:false,isReady(){return this.listo}}}))}}
 const a=warmPrograms(renderer,scene,camera)
 llamadas(renderer,scene,{movil:true})
 const cuadro=()=>{turnos.cuadro();a.paso();renderer.render(scene,camera)}
 for(let i=0;i<95;i++)cuadro()
 const sector=new T.Group(),casa=new T.Mesh(new T.BoxGeometry(),new T.MeshBasicMaterial()),{index}=casa.geometry
 sector.name='Sector 1,2';sector.add(casa);casa.position.z=-120;scene.add(sector);scene.updateMatrixWorld()
 leida(casa,FACHADAS);leida(casa,LOCALES)
 for(let i=0;i<5;i++)cuadro()
 assert.deepEqual(subidos,[]);assert.equal(index.array.length,36)
 de.get(casa.material).currentProgram.listo=true
 for(let i=0;i<3;i++)cuadro()
 assert.equal(subidos[0],36,'La primera vez sube entera');assert.equal(index.array.length,0,'Y luego suelta su copia')
})
