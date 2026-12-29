import test from 'node:test'
import assert from 'node:assert/strict'
import {BufferAttribute,BufferGeometry,Mesh,MeshBasicMaterial,PerspectiveCamera,Scene} from 'three'
import {graficaNueva,perdidas} from '../src/graficaNueva.js'
import {llamadas} from '../src/llamadas.js'

test('avisa una sola vez por cada gráfica nueva, y a cada uno por su cuenta',()=>{
 const renderer={properties:{}},uno=graficaNueva(renderer),dos=graficaNueva(renderer)
 assert.equal(uno(),false)
 renderer.properties={}
 assert.equal(uno(),true);assert.equal(uno(),false)
 assert.equal(dos(),true);assert.equal(dos(),false)
 renderer.properties={}
 assert.equal(uno(),true)
})

test('al perder la gráfica una vez se conserva la calidad; a la segunda seguida, no',()=>{
 const minuto=60000,seguida=perdidas()
 assert.equal(seguida(minuto),false)
 assert.equal(seguida(6*minuto),true)
 assert.equal(seguida(30*minuto),false,'Con mucho tiempo entre una y otra se vuelve igual')
 // En segundo plano el teléfono se la quita a cualquiera.
 assert.equal(seguida(31*minuto,true),false)
 assert.equal(seguida(41*minuto),false)
 assert.equal(seguida(42*minuto),true)
})

test('los montes se siguen dibujando con la gráfica nueva',()=>{
 // Una malla de kilómetros: se manda por losas, varias en una orden de la gráfica.
 const lado=180,p=new Float32Array(lado*lado*9),geometry=new BufferGeometry()
 for(let i=0;i<lado*lado;i++)for(let k=0;k<3;k++)p.set([(i%lado-lado/2)*50+(k===1)*9,0,(Math.floor(i/lado)-lado/2)*50+(k===2)*9],i*9+k*3)
 geometry.setAttribute('position',new BufferAttribute(p,3))
 const scene=new Scene(),camera=new PerspectiveCamera(50,1,.1,9000),usadas=[]
 scene.add(new Mesh(geometry,new MeshBasicMaterial()))
 camera.position.y=20;camera.updateMatrixWorld()
 let graficas=0
 const gl={drawArrays(){usadas.push('suelta')},getExtension(){const cual=++graficas;return {multiDrawArraysWEBGL(){usadas.push(cual)}}}}
 const renderer={properties:{get:()=>({})},getContext:()=>gl,setOpaqueSort(){},compile(){},
   renderBufferDirect(c,s,g){gl.drawArrays(4,g.drawRange.start,g.drawRange.count)},
   render(s,c){for(const o of s.children)this.renderBufferDirect(c,s,o.geometry,o.material,o)}}
 llamadas(renderer,scene)
 renderer.render(scene,camera)
 renderer.properties={get:()=>({})}
 renderer.render(scene,camera);renderer.render(scene,camera)
 assert.deepEqual(usadas,[1,2,2])
})
