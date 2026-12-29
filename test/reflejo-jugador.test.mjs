import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {sinVivos,sinSombraLejana} from '../src/reflejoCerca.js'
import {fundido} from '../src/fundido.js'

const malla=(nombre,capa)=>{const m=new T.Mesh(new T.BoxGeometry(),new T.MeshBasicMaterial());m.name=nombre;if(capa)m.layers.enable(capa);return m}
test('en el reflejo no salen el jugador ni lo que se mueve, y luego todo vuelve igual',()=>{
 const scene=new T.Scene(),sol=new T.DirectionalLight(),jugador=new T.Group(),foco=new T.SpotLight(0xffffff,38),bici=malla('Bici'),guardada=malla('Coche')
 sol.layers.enable(2);guardada.visible=false;jugador.userData.jugador=true;jugador.add(foco,bici,guardada)
 const casa=malla('Casa'),gente=malla('Gente',2),mancha=malla('Contacto de la gente')
 scene.add(sol,jugador,casa,gente,mancha)
 const vuelven=sinVivos(scene)
 assert.deepEqual([bici,gente,mancha,casa,sol,jugador,foco].map(o=>o.visible),[false,false,false,true,true,true,true])
 // Con otra cuenta de luces se prepararían de nuevo todos los materiales.
 assert.equal(foco.intensity,0);assert.equal(sol.intensity,1)
 vuelven()
 assert.deepEqual([bici,gente,mancha,guardada].map(o=>o.visible),[true,true,true,false]);assert.equal(foco.intensity,38)
})
test('el jugador da sombra en el mapa de cerca y no en el de lejos',()=>{
 const raiz=new T.Group(),bici=malla('Bici');raiz.add(bici);sinSombraLejana(raiz)
 bici.onBeforeShadow(null,bici,null,{right:36});assert.notEqual(bici.modelViewMatrix.determinant(),0)
 bici.onBeforeShadow(null,bici,null,{right:150});assert.equal(bici.modelViewMatrix.determinant(),0)
})
test('la vista nueva de la calle se funde sobre la que leen los cristales, sin borrarla',()=>{
 const pasos=[],r={coordinateSystem:T.WebGLCoordinateSystem,autoClear:true,xr:{enabled:false},getRenderTarget:()=>'pantalla',getActiveCubeFace:()=>0,getActiveMipmapLevel:()=>0,
  setRenderTarget(...a){this.en=a},render(escena){const {parte,nueva}=escena.children[0].material.uniforms;pasos.push([...this.en,this.autoClear,parte.value,nueva.value])}}
 fundido(r)({texture:'nueva'},'puesta',.25)
 assert.deepEqual(pasos,[0,1,2,3,4,5].map(i=>['puesta',i,false,.25,'nueva']))
 assert.equal(r.autoClear,true);assert.equal(r.en[0],'pantalla')
})
