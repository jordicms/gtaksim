import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {profileIds,profile,applyShadows} from '../src/graphics/quality/profiles.js'
import {ranges,airborne} from '../src/stream.js'
import {atmosphere,sunlight,updateSky} from '../src/sky.js'
import {daylight} from '../src/graphics/lighting/daylight.js'
import {optics} from '../src/optics.js'
import {filmControls} from '../src/graphics/postprocessing/film.js'

const touch={width:844,height:390,mobile:true,dpr:3}
test('Eco y Alto conservan radios y nitidez del juego, los perfiles no comparten estado',()=>{
 assert.deepEqual(profileIds,['eco','medio','alto','ultra'])
 const eco=profile('eco',touch),alto=profile('alto',touch)
 assert.deepEqual(eco.ground,ranges.eco);assert.deepEqual(alto.air,airborne.high)
 assert.equal(eco.resolution,1.2);assert.equal(alto.resolution,1.35)
 assert.equal(eco.post.enabled,false);assert.equal(alto.shadowSize,2048)
 const custom=profile('alto',touch,{models:.1,post:{ao:false},ground:{draw:435},texture:256})
 assert.equal(custom.ground.draw,435)
 assert.equal(custom.post.ao,false);assert.equal(custom.post.bloom,true)
 assert.equal(custom.vegetation,1)
 assert.equal(profile('alto',touch).post.ao,true)
 assert.throws(()=>profile('ultra',touch,{air:{load:10}}))
 assert.throws(()=>profile('otro',touch))
})

test('Un cambio de sombra libera el objetivo anterior y respeta el límite de la GPU',()=>{
 const sun=new T.DirectionalLight(),renderer={shadowMap:{},capabilities:{maxTextureSize:2048}}
 let disposed=0
 sun.shadow.map={dispose:()=>disposed++}
 applyShadows(sun,renderer,3072)
 assert.equal(sun.castShadow,true)
 assert.equal(sun.shadow.mapSize.x,2048)
 assert.equal(disposed,1);assert.equal(sun.shadow.map,null)
 sun.shadow.map={dispose:()=>disposed++}
 applyShadows(sun,renderer,0)
 assert.equal(disposed,2);assert.equal(sun.shadow.map,null)
 assert.equal(sun.castShadow,false)
 assert.equal(renderer.shadowMap.enabled,false)
 applyShadows(sun,renderer,2048)
 assert.equal(renderer.shadowMap.enabled,true)
 assert.equal(sun.castShadow,true)
})

test('El rebote no modifica el sol ni acumula exposición entre comparaciones',()=>{
 const sky=atmosphere(),sun=new T.DirectionalLight(),fill=new T.HemisphereLight()
 const scene={fog:new T.FogExp2()},renderer={},dome={material:{uniforms:sky},position:new T.Vector3()}
 updateSky(sky,18,1,77)
 sunlight(sky,sun,fill,0,0,0)
 const p=sun.position.clone(),base=fill.groundColor.clone()
 daylight({world:{dome},fill,renderer,scene},{light:1},{bounce:true,exposure:1.2,haze:true})
 assert.ok(!base.equals(fill.groundColor));assert.ok(sun.position.equals(p))
 sunlight(sky,sun,fill,0,0,0)
 daylight({world:{dome},fill,renderer,scene},{light:1},{})
 assert.ok(base.equals(fill.groundColor));assert.equal(renderer.toneMappingExposure,1.065)
})

test('La ruta HDR permite omitir bloom y AO y conserva la salida directa sin flotantes',()=>{
 const controls=filmControls(),camera=new T.PerspectiveCamera()
 let float=true,calls=0
 const renderer={extensions:{has:()=>float},capabilities:{maxSamples:2},
   getDrawingBufferSize:s=>s.set(32,32),info:{reset(){}},setRenderTarget(){},render(){calls++}}
 const post=optics(renderer,camera,controls)
 post.resize(true);post.render(new T.Scene())
 assert.equal(calls,3)
 controls.set({bloom:false,ao:false})
 post.render(new T.Scene());assert.equal(calls,5)
 float=false;post.resize(true);post.render(new T.Scene());assert.equal(calls,6)
})
