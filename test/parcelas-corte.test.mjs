import test from 'node:test'
import assert from 'node:assert/strict'
import data from '../data/benicassim.json' with {type:'json'}
import {dist,yaw} from '../src/geo.js'
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {keepLine,lotPlan,lineFrame} from '../src/parcelasA/parcelas.js'
import {xy as p,origin,deck,piers} from '../src/parcelasA/plataforma.js'
import {parkingPlan} from '../src/parcelasA/chapa.js'
import {surveyedFaces,validCorte,elevations} from '../src/parcelasA/alzados.js'
import {jump,trips} from '../src/trips.js'
import {shopPin} from '../src/shopRoutes.js'
import {poolIndex} from '../src/pools.js'
import {Surface} from '../src/art.js'
import {privateGround} from '../src/parcelasA/porches.js'
import {boundary} from '../src/parcelasA/tapias.js'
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

test('Capri · GPS hasta la farmacia por el paso abierto de Torre Sant Vicent y vuelta por la misma puerta',()=>{
 const t=trips.find(t=>t.id==='local-farmacia-saura'),pin=shopPin(s,t)
 assert.deepEqual(t.shop.wall.slice(0,2),[110,4])
 assert.ok(pin.metres<26&&pin.p[1]>-63&&Math.abs(pin.p[0]+196)<1)
 round('farmacia',[...pin.trail,[-189.946,-77.429],[-191.335,-76.213]],.338)
 const pool=poolIndex(map),route=[t.walk,[-185.241,-77.241],[-185.288,-75.218],[-184.905,-74.271],[-185.198,-71.878],[-185.189,-68.322]]
 for(let j=1;j<route.length;j++){
   const a=route[j-1],b=route[j]
   for(let i=0;i<=40;i++)assert.ok(!pool(...a.map((x,k)=>x+(b[k]-x)*i/40),.318))
 }
 round('borde de la piscina pequeña',route,.334)
 const fore=lots.rows.find(t=>t.id==='capri-torre'),end=lots.rows.find(t=>t.id==='capri-corte')
 for(const wall of [fore,end])for(const {u,w,leaf,recess=0} of wall.entries){
   round('umbral '+u,[wall.point(u,-2.116),wall.point(u,-.511),wall.point(u,leaf?recess-.413:2.266)])
   assert.equal(s.walkable(wall.point(u,recess)),!leaf)
   if(!leaf)assert.ok(s.walkable(wall.point(u,0),w*.452))
 }
 round('juegos',[fore.point(6.013,1.832),fore.point(6.013,6.237),fore.point(6.035,8.489),[-278.141,-85.769],[-277.187,-91.727],[-277.181,-94.203]])
 round('las galerías',[[-276.085,-77.047],[-253.183,-75.981],[-226.946,-74.643],[-214.545,-73.989],[-198.191,-73.669]])
 round('portillo del 60',[end.point(16.391,.584),[-187.913,-81.455],[-190.848,-82.221]])
 round('entre filas del aparcamiento',[[-202.533,-91.827],[-224.592,-92.665],[-254.412,-94.271],[-266.418,-94.667]],1.11)
 for(let i=467;i<=472;i++)assert.deepEqual(keepLine(lots.cut,data.borders[i][1],0),[])
})

test('cierres de Capri · lamas y rombos sin coordenadas degeneradas',()=>{
 const check=(...args)=>{for(const n of args)if(typeof n==='number')assert.ok(Number.isFinite(n))}
 const batch={add:check,block:check}
 for(const row of lots.rows.filter(t=>t.plot===1095)){
   const tiles=new Surface(),stone=new Surface(),garden=new Surface()
   boundary(row,{b:batch,trim:batch,forest:batch,foliage:batch,props:batch,height:h,tiles,stone,garden})
   for(const g of [stone,tiles,garden]){
     assert.ok(g.p.every(Number.isFinite)&&g.uv.every(Number.isFinite),row.id)
   }
 }
})

test('Villa Magna · planta baja libre entre los dos cuerpos y dos descensos cerrados',()=>{
 const doors=lots.rows.filter(t=>t.plot===1088)
 assert.equal(doors.length,2)
 for(const wall of doors){
   for(const {u,w,recess,basement} of wall.entries){
     round(wall.id,[wall.point(u,-2.36),wall.point(u,-.511),wall.point(u,recess-.417)])
     assert.ok(!s.walkable(wall.point(u,recess)))
     if(basement){
       assert.ok(w>3.7)
       assert.equal(lots.ramps.filter(t=>t.lot===wall.id).length,1)
       assert.ok(!s.walkable(wall.point(u,4)))
     }
   }
 }
 const [a,b]=doors
 round('paso bajo ambos edificios',[a.point(30,3.147),[-337.041,-54.316],[-338.103,-40.483],
   [-337.563,-34.235],[-319.714,-32.793],[-319.433,-5.514],[-329.372,-3.664],
   [-333.197,4.676],[-334.356,18.364],b.point(27.251,3.357),b.point(27.251,.712)])
 for(const [id,,,,f]of surveyedFaces.filter(t=>t[4].magna)){
   for(const [a,,b]of f.magna.ground)assert.ok(!s.walkable([(a[0]+b[0])/2,(a[1]+b[1])/2]))
   const buildings=data.buildings.slice(),p=buildings[id].p.slice()
   p[f.whole[1]]=[0,0]
   buildings[id]={...buildings[id],p}
   assert.ok(!elevations(buildings).has(buildings[id]))
   assert.equal(privateGround({buildings})[id],buildings[id])
 }
 for(const i of [0,1,2,3,8])assert.deepEqual(keepLine(lots.cut,data.walls[203][1],i),[])
})

test('Torre y Remolins · cinco hojas verdes y tres blancas. Pasillos entre las marquesinas',()=>{
 const rows=lots.rows.filter(t=>[1084,1087].includes(t.plot))
 const doors=rows.flatMap(row=>(row.entries||[]).map(g=>[row,g]))
 assert.equal(doors.length,8)
 for(const [row,{u,recess}] of doors){
   round(row.id,[row.point(u,-1.617),row.point(u,-.511),row.point(u,recess-.417)])
   assert.equal(s.walkable(row.point(u,recess)),false)
 }
 for(const [w,steps]of [[199,[10,11,12,13,14]],[201,[1,2,3,4,5,6,7,8,9]],[203,[4,5,6,7]]])
   for(const i of steps)assert.deepEqual(keepLine(lots.cut,data.walls[w][1],i),[])
 for(const [id,,,,f]of surveyedFaces.filter(t=>t[4].shelter&&t[0]<=90)){
   const {piers}=parkingPlan(data.buildings[id].p,f.shelter)
   for(const [a,,b] of piers)
     assert.equal(s.walkable([(a[0]+b[0])/2,(a[1]+b[1])/2]),false,'pilar '+id)
 }
 const lanes=[
  [[-297.269,-57.937],[-299.429,-32.157],[-298.126,-21.547],[-285.337,-21.438],[-283.06,-56.151]],
  [[-298.622,29.52],[-296.157,-10.07],[-221.142,-10.071],[-219.15,-7.204]],
  [[-194.881,9.201],[-194.047,2.079],[-192.077,-8.178],[-191.22,-14.169],[-193.09,-18.502],[-218.88,-19.896]]
 ]
 for(const path of lanes)round('pasillo '+path[0],path,1.14)
})

test('La Corte · cinco cierres enrasados y giro a pie del 62 al 62 B',()=>{
 const turns=[[-216.613,-56.983],[-186.354,-55.497],[-184.352,-54.214],[-183.842,-53.108],
   [-185.155,-31.82],[-186.031,-25.698]]
 for(let i=1;i<turns.length;i++)assert.ok(lineSafe(s,turns[i-1],turns[i]))
 let count=0
 for(const [id,i,,,f]of surveyedFaces.filter(t=>[79,80,82].includes(t[0]))){
   const ring=data.buildings[id].p
   const {point,length}=lineFrame({a:ring[(i+1)%ring.length],b:ring[i]})
   const openings=f.screenWall?.door?[f.screenWall.door]:
     f.loggias?.filter(t=>t.from===0&&t.wall<.275).map(t=>[t.t*length,t.w])??
     // A closure reaches the floor; the patio windows have a sill.
     f.ground?.filter(([,,,sill])=>sill<.1).map(([t,w])=>[t*length,w])??[]
   for(const [u]of openings){
     round(id+'.'+i,[point(u,-1.757),point(u,-.366)])
     assert.equal(s.walkable(point(u,.032)),false)
     count++
   }
 }
 assert.equal(count,5)
})

test('Remolins · la vista de la piscina queda del lado de la calle y permite volver al coche',()=>{
 const stop=trips.find(t=>t.id==='la-piscina-de-remolins')
 const hedge=lots.rows.find(t=>t.id==='franjas-seto')
 jump(s,stop)
 assert.ok(stop.overlook)
 assert.ok(s.walkable(s.foot,.402))
 const {a,b,length}=hedge
 const along=((b[0]-a[0])*(s.foot[0]-a[0])+(b[1]-a[1])*(s.foot[1]-a[1]))/length
 assert.ok(along>0&&along<length)
 assert.ok(dist(hedge.point(along,-.793),s.foot)<.15)
 assert.ok(!s.walkable(hedge.point(along,.051)))
 const p=hedge.point(30.681,-.973)
 walk(s,[stop.walk,p])
 assert.ok(s.rides().some(v=>v.target===s))
})
