import test from 'node:test'
import assert from 'node:assert/strict'
import {qualityController} from '../src/mobileQuality.js'
import {displayProfile} from '../src/resolution.js'

const monitor={width:1920,height:1080,dpr:2,mobile:false,high:true}
function lienzo(options){
 const {steps,start}=displayProfile({...monitor,...options})
 return [Math.floor(monitor.width*steps[start]),Math.floor(monitor.height*steps[start])]
}
const fluido=[1000/60],lento=[1000/60,1000/60,1000/30]
function sesion(dpr=2){
 const c=qualityController(false),cambios=[]
 let t=1000
 function avance(seconds,intervals=lento,js=7){
   const end=t+seconds*1000
   let [w,h]=lienzo({dpr,stage:c.stage,maxPixels:c.maxPixels,high:c.stage<3})
   for(let i=0;t<end;i++){
     t+=intervals[i%intervals.length]
     if(c.sample(t,true,js,w*h)){
       c.suspend() // setPolicy
       ;[w,h]=lienzo({dpr,stage:c.stage,maxPixels:c.maxPixels,high:c.stage<3})
       cambios.push([c.stage,w,h])
     }
   }
 }
 return {c,avance,cambios}
}

test('Auto de ordenador protege Alta a 60, a 30 constantes y tras una pausa',()=>{
 const {avance,cambios,c}=sesion()
 avance(35,fluido);avance(60,[1000/30]);avance(5)
 c.suspend()
 avance(5);avance(40,fluido)
 assert.deepEqual(cambios,[])
})
test('Una cadencia de 45 ensaya menos puntos, conserva efectos y recupera la nitidez',()=>{
 const {avance,cambios,c}=sesion()
 avance(9)
 assert.equal(c.maxPixels,2400000)
 assert.deepEqual(cambios,[[0,2065,1161]])
 assert.deepEqual(lienzo({stage:0}),[2592,1458]) // Alta manual
 avance(15,fluido);assert.equal(cambios.length,1)
 avance(10,fluido);assert.deepEqual(cambios[1],[0,2592,1458])
 // Al devolver los puntos vuelven los 45. En cuanto los quita volvemos a 60.
 avance(13)
 assert.deepEqual(cambios[2],[0,2065,1161])
 avance(40,fluido)
 assert.deepEqual(cambios.slice(2),[[0,2065,1161]]) // una subida fallida da más margen
 avance(55,fluido)
 assert.deepEqual(cambios[3],[0,2592,1458])
})
test('Si los puntos no cambian la cadencia, Auto los devuelve y prueba sin efectos',()=>{
 const {avance,cambios}=sesion()
 avance(27)
 assert.deepEqual(cambios,[[0,2065,1161],[0,2592,1458],[1,2592,1458]])
 avance(63)
 assert.deepEqual(cambios.slice(3),[[2,2112,1188]])
})
test('Con mucho trabajo de CPU o un lienzo pequeño omite la prueba de puntos',()=>{
 const cpu=sesion(),pequeno=sesion(1)
 cpu.avance(12,lento,19);pequeno.avance(12)
 assert.deepEqual(cpu.cambios,[[1,2592,1458]])
 assert.deepEqual(pequeno.cambios,[[1,1920,1080]])
 pequeno.avance(65,[40])
 assert.equal(pequeno.c.stage,3)
})
test('Medio respeta la densidad nativa, el límite de área y el tope de 1,1',()=>{
 assert.deepEqual(lienzo({stage:2,dpr:1}),[1920,1080])
 assert.deepEqual(lienzo({stage:2,maxPixels:2400000}),[2065,1161])
 assert.deepEqual(lienzo({stage:2}),[2112,1188])
})
