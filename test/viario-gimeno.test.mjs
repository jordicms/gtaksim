import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {dist,yaw} from '../src/geo.js'
import {enE2,gimenoPuente,gimenoCurva,gimenoRecta,gimenoPinos,senda} from '../src/viario/e2/secciones.js'
import {paso,en,cota,largo,calzada,izquierda,derecha} from '../src/viario/e2/rasante.js'
import {solidos} from '../src/viario/e2/muros.js'

const c=comun.ciudad('e2',enE2),{map,height,run,game:s}=c
const cerca=(u,v,e,t='')=>assert.ok(Math.abs(u-v)<e,t+' '+u+' y '+v)
const arista=id=>s.net.edges.find(e=>e.r.id===id)

test('Gimeno Tomás · sube seguida y la senda conserva su cota por debajo',()=>{
 for(let t=1;t<=largo;t++)assert.ok(Math.abs(cota(t)-cota(t-1))<.06,'Pendiente en '+t)
 for(const [t,h] of [[34,1],[55,2],[176,3]])assert.ok(cota(t)-height.lecho(...en(t))>h,'Muro bajo en '+t)
 for(let t=2;t<largo;t+=3)for(const d of [-2.9,0,4])if(Math.abs(paso.s(...en(t,d)))>6.5&&t>9&&t<largo-9)
   cerca(height(...en(t,d)),cota(t),.1,'Calzada en '+t)
 const p=map.roads.find(r=>r.id===senda).p.filter(q=>q[1]>1410&&q[1]<1530)
 for(let i=1;i<p.length;i++)for(let j=0;j<=10;j++){
   const q=[0,1].map(k=>p[i-1][k]+(p[i][k]-p[i-1][k])*j/10)
   assert.equal(height(...q),height.lecho(...q),'Senda tapada en '+q)
   if(Math.abs(paso.d(...q))<paso.semi)assert.ok(calzada(...q)-.62-height(...q)>3.9,'Gálibo en '+q)
 }
})
test('Gimeno Tomás · se pasa por arriba en coche, en bici y a pie, y por la senda por debajo',()=>{
 s.traffic=[];s.net.nearby=()=>[]
 const garaje=s.car.slice()
 const arriba=(n,a=76,b=116)=>{const l=[];for(let t=a;t<=b;t+=4)l.push(en(t,n));return l}
 const bajo=[[-740,1429],[-745.5,1435.7],[-749.8,1441.4],[-752.1,1447.3],[-758,1475]]
 const casos=[['serra',false,arriba(0,20,200),true],['bici',false,arriba(1.2),true],['serra',true,arriba(3.3),true],
   ['bici',false,bajo,false],['serra',true,bajo,false],['bici',false,bajo.slice().reverse(),false]]
 for(const [v,pie,linea,alto] of casos){
   const nombre=(pie?'A pie':v)+(alto?' por arriba':' por la senda')
   // El vehículo se cambia en el punto de salida, no en mitad de la calle.
   s.foot=null;s.car=garaje.slice();s.speed=0;s.equip(v)
   assert.equal(!!s.vehicle.bike,v==='bici',nombre)
   s.angle=yaw(linea[0],linea[1])
   s.foot=null;s.car=linea[0].slice();s.bridge.travel(alto?arista(gimenoPuente).r:{id:0})
   if(pie){s.car=[-700,1380];s.foot=linea[0].slice()}
   s.bridge.update()
   const p=()=>s.foot||s.car
   let i=0,vio=false
   for(const b of linea.slice(1)){
     let n=0
     while(dist(p(),b)>(pie?.7:3)){
       assert.ok(n++<900,nombre+' parado en '+p())
       s.angle=yaw(p(),b)
       s.tick(.05,{up:pie||s.speed<7,run:pie})
       if(Math.abs(paso.s(...p()))<2.3&&Math.abs(paso.d(...p()))<3){
         vio=true
         assert.equal(!!s.bridge.high(s.foot||s),alto,nombre+' en '+p())
         cerca(s.bridge.heightFor(s.foot||s)(...p()),alto?calzada(...p()):height(...p()),.02,nombre)
       }
     }
     i++
   }
   assert.ok(vio,nombre+' no pasa por el vano')
 }
 s.foot=null
})
test('Gimeno Tomás · los muros paran a los dos lados y el tráfico y los peatones van por arriba',()=>{
 for(const t of [30,60,140,200])for(const [k,d] of [[-1,izquierda],[1,derecha]])assert.ok(!s.walkable(en(t,k*(d(t)+.17)),.3),'Se cruza el muro en '+t)
 for(const q of [paso.at(paso.desde+.1,0),paso.at(paso.hasta-.1,0)])assert.ok(!s.bridge.allows(q,.3,{p:q,onBridge:false}))
 // La bionda separa la calzada de la acera también sobre el vano, sin cortar la senda.
 const mitad=paso.at((paso.desde+paso.hasta)/2,1.63)
 assert.ok(!s.bridge.allows(mitad,.3,{p:mitad,onBridge:true}))
 assert.ok(s.bridge.allows(mitad,.3,{p:mitad,onBridge:false}))
 assert.ok(solidos().length>90)
 const p=run(gimenoCurva).at(6,3),v={p,line:[p,p]}
 cerca(s.bridge.heightFor(v)(...p),calzada(...p),.02)
 const g=comun.ciudad('e2',enE2).game
 let n=0
 comun.junto(g,[-735,1400])
 for(let i=0;i<2400&&!n;i++){
   g.tick(.05,{})
   for(const v of g.traffic)if([gimenoPuente,gimenoCurva,gimenoRecta].includes(v.e?.r.id)&&Math.abs(paso.s(...v.p))<2){n++;cerca(g.bridge.heightFor(v)(...v.p),calzada(...v.p),.02)}
 }
 assert.ok(n,'No pasa ningún coche')
})
test('Gimeno Tomás · llega entera al cruce de Severo Ochoa',()=>{
 // Un resto de 20 cm sin sección echaba el coche a un lado y cerraba el cruce.
 const l=s.net.edges.filter(e=>e.r.id===gimenoPinos)
 assert.ok(l.length&&l.every(e=>e.r.via&&e.l>1))
})
