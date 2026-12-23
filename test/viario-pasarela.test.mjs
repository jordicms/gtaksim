import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {dist,yaw,move} from '../src/geo.js'
import {enE5} from '../src/viario/e5/secciones.js'
import {planta,cotaPasarela,pilas} from '../src/viario/e5/pasarela.js'

const c=comun.ciudad('e5',enE5),{height,game:s,viario}=c

test('Pasarela · deja 5,5 m sobre la N-340 y no pisa la calzada',()=>{
 for(let t=0;t<=1;t+=.05){
   const p=planta[1].map((x,i)=>x+(planta[2][i]-x)*t)
   assert.ok(cotaPasarela-.78-height(...p)>5.2)
   if(Math.abs(p[0]+1157)<7)assert.ok(cotaPasarela-.78-height(...p)>5.4)
 }
 for(const p of [...pilas.flat(),planta[0],planta[3]])assert.ok(!(viario.pavement(p)>0&&Math.abs(p[0]+1157)<8),p+'')
})
test('Pasarela · se sube, se cruza y se baja a pie en los dos sentidos',()=>{
 s.traffic=[];s.net.nearby=()=>[];s.car=[-1100,1400]
 const [a,b,d,e]=planta,fuera=[move(a,yaw(b,a),2),move(e,yaw(d,e),2)]
 for(const ruta of [[fuera[0],a,b,d,e,fuera[1]],[fuera[1],e,d,b,a,fuera[0]]]){
   s.foot=ruta[0].slice();s.bridge.update()
   let alto=0
   for(const q of ruta.slice(1))for(let i=0;dist(s.foot,q)>.12;i++){
     assert.ok(i<500,'Parado en '+s.foot)
     const y=s.bridge.heightFor(s.foot)(...s.foot)
     s.angle=yaw(s.foot,q);s.tick(.05,{up:true,pace:Math.min(1.5,dist(s.foot,q)/.05)})
     const h=s.bridge.heightFor(s.foot)(...s.foot)
     assert.ok(Math.abs(h-y)<.2,'Salto en '+s.foot);alto=Math.max(alto,h)
   }
   assert.ok(Math.abs(alto-cotaPasarela)<.01&&!s.bridge.high(s.foot))
 }
})
test('Pasarela · el tráfico pasa por debajo y nadie cae por la baranda',()=>{
 const medio=planta[1].map((x,i)=>(x+planta[2][i])/2)
 const coche={p:medio.slice(),a:0,e:s.net.edges[0]}
 s.foot=planta[0].slice();s.bridge.update();s.foot=planta[1].slice();s.bridge.update();s.foot=medio.slice();s.bridge.update()
 assert.ok(s.bridge.high(s.foot)&&s.bridge.different(coche,s.foot)&&s.bridge.allows(medio,1.1,coche))
 for(const k of [-1,1])assert.ok(!s.walkable(move(medio,yaw(planta[1],planta[2]),0,k),.32))
 // Desde la calzada se sigue a nivel, por debajo.
 s.bridge.exit();s.foot=medio.slice();s.bridge.update()
 assert.ok(!s.bridge.high(s.foot)&&!s.bridge.different(coche,s.foot))
 for(const m of pilas)assert.ok(!s.bridge.allows([(m[0][0]+m[2][0])/2,(m[0][1]+m[2][1])/2],.32,s.foot))
})
