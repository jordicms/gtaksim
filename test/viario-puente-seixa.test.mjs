import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {dist,yaw} from '../src/geo.js'
import {enD8,puente,seixa,poniente} from '../src/viario/d8/secciones.js'
import {paso,cotaPaso,cotaVia,ejeVia} from '../src/viario/d8/rasante.js'
import {pilares} from '../src/viario/d8/puente.js'

const c=comun.ciudad('d8',enD8),{map,height,run,game}=c
const m=paso.l/2,cerca=(u,v,e,t='')=>assert.ok(Math.abs(u-v)<e,t+' '+u+' y '+v)

test('Seixa · el tablero enrasa con las dos rampas y deja 6 m libres sobre la vía',()=>{
 for(const t of [-m,m])for(const d of [-3,0,3]){
   cerca(cotaPaso(t),height(...paso.at(t,d)),.025)
   cerca(dist(paso.at(t,d),run(puente).at(t+m,d)),0,.001)
 }
 for(let t=-10;t<=10;t++)for(const d of [-4.6,0,4.6])assert.ok(cotaPaso(t)-1-height(...paso.at(t,d))>5.9)
 let y=height(...paso.at(-m-60,0))
 for(let t=-m-59;t<m+59;t++){
   const h=Math.abs(t)<m?cotaPaso(t):height(...paso.at(t,0))
   assert.ok(Math.abs(h-y)<.09,'Pendiente en '+t);y=h
 }
})
test('Seixa · los raíles van llanos por la zanja y ninguna otra vía cae en ella',()=>{
 const rail=map.tracks.filter(t=>t[0]==='rail').map(t=>t[1])
 let n=0
 for(const p of rail)for(let i=1;i<p.length;i++){
   const [a,b]=[p[i-1],p[i]],k=Math.ceil(dist(a,b)/3)
   for(let j=0;j<=k;j++){
     const x=a[0]+(b[0]-a[0])*j/k,z=a[1]+(b[1]-a[1])*j/k
     if(x> -1500||z<680||z>1555)continue
     n++
     assert.ok(Math.abs(x-ejeVia(z))<3,'Vía fuera del eje en '+[x,z])
     for(const d of [-1.9,1.9])cerca(height(x+d,z),cotaVia(z),.03,[x,z]+'')
   }
 }
 assert.ok(n>500)
 for(const r of map.roads)if(r.id!==puente)for(let i=1;i<r.p.length;i++){
   const [a,b]=[r.p[i-1],r.p[i]]
   for(let j=0;j<=20;j++){
     const x=a[0]+(b[0]-a[0])*j/20,z=a[1]+(b[1]-a[1])*j/20
     if(z>690&&z<1540)assert.ok(Math.abs(x-ejeVia(z))>10.5||z>1500,r.id+' en la zanja en '+[x,z])
   }
 }
})
test('Seixa · se cruza en bici, a pie y en coche, y por debajo se pasa sin tocar el tablero',()=>{
 const s=game,arista=id=>s.net.edges.find(e=>e.r.id===id)
 for(const pie of [false,true])for(const k of [-1,1])for(const d of [-1.2,1.2]){
   s.foot=null;s.car=paso.at(k*(m+8),d);s.bridge.travel(arista(k<0?seixa:poniente).r)
   if(pie){s.foot=s.car;s.bridge.update();s.car=[-1480,1223]}
   for(let t=m+8;t>-m-8;t-=.25){
     const q=paso.at(k*t,d)
     if(pie)s.foot=q;else s.car=q
     s.bridge.update()
     const H=s.bridge.heightFor(pie?s.foot:s)
     cerca(H(...q),Math.abs(t)<m?cotaPaso(k*t):height(...q),.003)
     assert.ok(pie?s.walkable(q,.32):s.bridge.allows(q,1.08),'No pasa por '+q)
   }
 }
 // Una persona baja por la vía y sale por el otro lado.
 for(const d of [-2.2,0,2.2]){
   s.foot=[ejeVia(1180)+d,1180];s.bridge.update()
   for(let z=1180;z<1268;z+=.25){
     s.foot=[ejeVia(z)+d,z];s.bridge.update()
     assert.ok(!s.bridge.high(s.foot)&&s.bridge.allows(s.foot,.4,s.foot))
     cerca(s.bridge.heightFor(s.foot)(...s.foot),cotaVia(z),.03)
   }
   assert.ok(s.bridge.different({p:[ejeVia(1224)+d,1224],onBridge:false},{p:[ejeVia(1224)+d,1224],e:arista(puente)}))
 }
 // Los pretiles, los pilares y los estribos sí paran.
 assert.ok(!s.bridge.allows(paso.at(0,4.4),.32,{p:paso.at(0,4.4),onBridge:true}))
 for(const p of [...pilares.map(t=>t.centro),...paso.estribos.map(e=>e[0].map((x,i)=>(x+e[2][i])/2))])
   assert.ok(!s.bridge.allows(p,.32,{p,onBridge:false}))
 s.foot=null
})
test('Seixa · a pie y en bici con las teclas, por el tablero y por la vía',()=>{
 const s=comun.ciudad('d8',enD8).game
 s.traffic=[];s.net.nearby=()=>[]
 const alto=[-m-7,m+7].map(t=>paso.at(t,1.2)),bajo=[1200,1248].map(z=>[ejeVia(z),z])
 for(const bici of [false,true])for(const [n,linea] of [alto,bajo].entries()){
   const [a,b]=bici?linea.slice().reverse():linea
   s.equip(bici?'bici':'serra');s.speed=0
   s.angle=yaw(a,b)
   if(bici){s.foot=null;s.car=a.slice()}else{s.car=[-1480,1200];s.foot=a.slice()}
   s.bridge.update()
   const p=()=>s.foot||s.car
   let arriba=false
   for(let i=0;dist(p(),b)>2;i++){
     assert.ok(i<1600,(bici?'Bici':'A pie')+' parada en '+p())
     s.angle=yaw(p(),b)
     s.tick(.05,{up:true,run:true})
     arriba||=s.bridge.high(s.foot||s)
   }
   assert.equal(arriba,n===0)
 }
})
test('Seixa · el tráfico cruza el puente en los dos sentidos',()=>{
 const sentidos=new Set()
 game.foot=null
 comun.junto(game,[-1590,1231])
 for(let i=0;i<3600&&sentidos.size<2;i++){
   game.tick(.05,{})
   for(const v of game.traffic)if(v.e?.r.id===puente&&Math.abs(paso.s(...v.p))<6)sentidos.add(Math.sign(Math.sin(v.a)))
 }
 assert.equal(sentidos.size,2)
})
