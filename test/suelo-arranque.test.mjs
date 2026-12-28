import test from 'node:test'
import assert from 'node:assert/strict'
import {Ventana} from '../src/acabado/piloto/ventana.js'
import {turnos} from '../src/acabado/piloto/obra.js'

test('sin tiempo sobrante el primer suelo queda entero alrededor del destino y el resto se completa después',t=>{
 let ahora=0
 t.mock.method(performance,'now',()=>ahora)
 for(const [losas,lado,anillos] of [[17,20,3],[11,40,2],[13,96,3],[13,96,5]]){
   const x=-977.334,z=-169.876,visitas=new Set()
   const v=new Ventana({paso:lado/2,puntos:2,losas,*llenar(datos,i,j){
     ahora++
     yield
     datos.fill(1);visitas.add([i/lado,j/lado].join())
   }})
   turnos.cuadro()
   turnos.trabaja('ocupado',20,()=>{ahora+=20},true)
   assert.equal(v.seguir(x,z,1,'suelo',anillos),false)
   assert.equal(visitas.size,(2*anillos+1)**2)
   const i=Math.floor(x/lado),j=Math.floor(z/lado)
   for(let a=-anillos;a<=anillos;a++)for(let b=-anillos;b<=anillos;b++)
     assert.ok(visitas.has([i+a,j+b].join()))
   assert.equal(v.medio,null)
   assert.equal(v.seguir(x,z,Infinity),true)
   assert.equal(visitas.size,losas**2)
   assert.ok(v.datos.every(n=>n===1))
 }
})
