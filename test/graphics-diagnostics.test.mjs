import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {countPasses,distribution,geometryBytes,mipBytes,summarize} from '../src/graphics/diagnostics/metrics.js'
import {observeStorage} from '../src/graphics/diagnostics/gpu.js'
import {gotoScene} from '../src/graphics/diagnostics/scenes.js'
import {trips} from '../src/trips.js'
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {readFileSync} from 'node:fs'

test('La comparativa conserva punto de vista, altura y orientación de los viajes del juego',()=>{
 const map=JSON.parse(readFileSync('data/benicassim.json'))
 map.street=survey(map)
 const s=simulation(map)
 const views=[['botavara',0],['la-verja-de-ribalta',3],['vitrinas-bayer',3],
   ...trips.filter(t=>t.overlook&&!t.shop&&!t.first).map(t=>[t.id,1])]
 for(const [id,mode] of views){
   const trip=trips.find(t=>t.id===id)
   assert.deepEqual(gotoScene(s,id),{mode,lift:mode===3?trip.lift??0:0},id)
   assert.deepEqual(s.foot,trip.walk,id)
   assert.ok(Math.abs(s.angle-trip.look)<1e-5,id)
 }
})

test('Los percentiles incluyen tirones y los FPS se ponderan por el tiempo total',()=>{
 const values=Array.from({length:100},(_,i)=>100-i)
 assert.deepEqual(distribution(values),{median:50,p95:95,p99:99,max:100})
 assert.equal(values[0],100)
 assert.equal(summarize([10,30].map(ms=>({ms,calls:9,triangles:2}))).fps,50)
 assert.throws(()=>distribution([]))
 assert.throws(()=>distribution([NaN]))
})

test('El contador conserva sombras, cubo y pantalla incluso con resets de Three',()=>{
 const render={calls:37,triangles:46}
 const reset=()=>{render.calls=render.triangles=0},info={reset,render}
 const counter=countPasses(info)
 render.calls+=5;render.triangles+=60;info.reset()
 render.calls=2;render.triangles=4;info.reset()
 render.calls=1;render.triangles=2
 assert.deepEqual(counter.take(),{calls:8,triangles:66})
 assert.deepEqual(counter.take(),{calls:0,triangles:0})
 counter.dispose()
 assert.equal(info.reset,reset)
})

test('Búferes de instancias y texturas con niveles, capas y bloques BC1',()=>{
 const scene=new T.Scene(),g=new T.BufferGeometry(),data=new Float32Array(9)
 g.setAttribute('position',new T.BufferAttribute(data,3))
 g.setAttribute('normal',new T.BufferAttribute(data.subarray(0),3))
 scene.add(new T.InstancedMesh(g,undefined,2),new T.Mesh(g))
 assert.equal(geometryBytes(scene),36+2*64)
 assert.equal(mipBytes(512,512,1,10,.5),174776)
 assert.equal(mipBytes(2,2,6,2,4),120)
})

test('La estimación respeta reasignaciones y liberación de WebGL',()=>{
 const gl=new Proxy({RGBA8:1,TEXTURE0:100},{get:(obj,key)=>obj[key]??(()=>{})})
 const read=observeStorage(gl),a={},b={}
 gl.bindBuffer(4,a);gl.bufferData(4,120)
 gl.bufferData(4,new Float32Array(5))
 gl.bindTexture(5,b);gl.texStorage2D(5,2,1,2,2)
 assert.equal(read().total,40)
 gl.deleteBuffer(a);gl.deleteTexture(b)
 assert.equal(read().total,0)
})
