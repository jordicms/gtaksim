import test from 'node:test'
import assert from 'node:assert/strict'
import data from '../data/benicassim.json' with {type:'json'}
import {dist,yaw} from '../src/geo.js'
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {keepLine,lotPlan} from '../src/parcelasA/parcelas.js'
import {xy as p,origin,deck,piers} from '../src/parcelasA/plataforma.js'
import {parkingPlan} from '../src/parcelasA/chapa.js'
import {surveyedFaces,validCorte} from '../src/parcelasA/alzados.js'
import {walk,lineSafe} from '../scripts/parcelas-a/pie.mjs'

const map={...data,street:survey(data)},s=simulation(map),lots=lotPlan(map)
const row=lots.rows.find(t=>t.deck52),h=map.street.height
const round=(id,points,r)=>{
 walk(s,[...points,...points.slice(0,-1).reverse()])
 if(r)for(let i=1;i<points.length;i++)assert.ok(lineSafe(s,points[i-1],points[i],r),id)
}

test('la planta libre del 52 se apoya en una sola plataforma y 22 pilares',()=>{
 assert.ok(validCorte(data.buildings))
 const moved=data.buildings.slice()
 moved[491]={...moved[491],levels:1}
 assert.equal(validCorte(moved),false)
 assert.equal(piers.length,22)
 for(const [a,b,x,y] of piers)assert.equal(s.walkable(p((a+b)/2,(x+y)/2)),false)
 for(const x of [p(7,12.985),p(21,12.985),p(-18.46,8.847)])
   assert.ok(Math.abs(h(...x)+map.street.pavement(x)-h(...origin)-deck)<.002)
 const inside=[row.point(12.5,2.035),p(31.55,15.993),p(27.29,15.923),p(25.71,12.974),p(13.91,12.986)]
 round('vestíbulo',inside.concat([p(10,12.985),p(10,12.419)]))
 round('lateral',inside.concat([p(13.466,8.225),p(13.211,8.225)]))
 round('travesía',inside.concat([p(4,13.269),p(3.887,8.794),p(-18.46,8.847),p(-21.713,11.132)]))
 round('jardín',inside.concat([p(8.189,13.3),p(7.11,15.691),p(6.593,23.172),p(3.874,23.148),p(1,21.697),p(-2.01,21.583),p(-2.016,19.36),p(-22.875,19.377),p(-23.264,27.467),p(-10.429,27.124),p(-2.047,25.511)]))
 round('perímetro',[p(-23.366,2.118),p(-22.741,15.974),p(2.59,15.963),p(4.799,13.916),p(4.692,2.361),p(27.999,2.37),p(27.989,15.701)])
 let s474=surveyedFaces.find(([id])=>id===474)[4].shelter, {at}=parkingPlan(map.buildings[474].p,s474)
 round('paso a cubierto',[at(.5,-.076),at(.5,.976)])
 for(let i=0;i<6;i++)round('plaza '+i,[at(1.37,(i+.5)/6),at(.31,(i+.5)/6)],1.11)
 const door=(id,idx,t=.5,d=.47)=>{
  const p=map.buildings[id].p,a=p[(idx+1)%p.length],b=p[idx],w=dist(a,b)
  return [a[0]*(1-t)+b[0]*t-(b[1]-a[1])*d/w,a[1]*(1-t)+b[1]*t+(b[0]-a[0])*d/w]
 }
 for(const [id,i,t]of [[469,9,.519],[469,16,.47],[469,20,.476],[472,10,.5],[463,4,.34]])round(id+'.'+i,[door(id,i,t,4.41),door(id,i,t,.419)])
 round('alas',[[-241.386,-173.938],[-226.526,-171.526],[-210.73,-169.32],[-195.361,-169.172],[-190.356,-172.401],[-188.83,-181.72]])
 round('paso esquina',[[-206.361,-175.529],[-202.029,-174.827],[-197.285,-174.436],[-191.801,-174.157],[-189.721,-182.469]])
})

test('portillo y armarios retranqueados, rampa libre y sin un segundo seto',()=>{
 assert.ok(s.safe([-279.4,-135.4],1.02),'Fondo de Frai Bartolo')
 assert.equal(s.walkable([-279.4,-136.73]),false,'El jardín conserva la tapia')
 for(let i=556;i<=563;i++)assert.deepEqual(keepLine(lots.cut,data.borders[i][1],0),[])
 for(let i=583;i<=589;i++)assert.deepEqual(keepLine(lots.cut,data.borders[i][1],0),[])
 for(const {u,recess=0,basement} of row.entries){
   const end=basement?row.point(u+basement[2],basement[0]-.568):row.point(u,recess-.5)
   round('calle '+u,[row.point(u,-2.36),row.point(u,-.53),end])
   assert.equal(s.walkable(basement?row.point(u+basement[2],basement[0]):row.point(u,recess)),false)
 }
})

test('el coche sigue la cota de la rampa al entrar y al salir marcha atrás',()=>{
 const {u,basement:[depth,,sweep]}=row.entries.find(t=>t.open==='corte')
 const at=d=>row.point(u+sweep*d/depth,d)
 s.car=at(-3);s.angle=yaw(at(0),at(depth));s.foot=null;s.speed=s.steer=0
 s.near=s.net.snap(s.car)
 const y=d=>s.bridge.heightFor(s)(...at(d))
 for(let i=1;i<31;i++)assert.ok(s.safe(at(depth*i/32),1.115))
 let d=-3
 for(const dir of [1,-1]){
   let n=0
   while(dir===1?d<20:d>-.4){
     assert.ok(++n<620,'El coche no puede salir del aparcamiento')
     s.tick(1/60,dir>0?{up:.14}:{down:.58})
     d=dist(s.car,at(-3))*depth/Math.hypot(sweep,depth)-3
     assert.ok(dist(s.car,at(d))<.025)
     if(d>.15)assert.ok(Math.abs(h(...s.car)+map.street.pavement(s.car)-y(d))<.035)
   }
   if(dir===1)assert.ok(y(0)-y(d)>1.65)
   s.speed=0
 }
})
