import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {simulation,rhythm,hhmm,jobs} from '../src/sim.js'
import {dist,elevation,buildingIndex,rect} from '../src/geo.js'
const raw=readFileSync(new URL('../data/benicassim.json',import.meta.url),'utf8')
const m=JSON.parse(raw)
const tick=(s,seconds,keys={})=>{for(let i=0;i<60*seconds;i++)s.tick(1/60,keys)}
test('El HTML autónomo contiene los datos comprobados',()=>{
 const html=readFileSync(new URL('../Brisa.html',import.meta.url),'utf8')
 assert.equal(gunzipSync(Buffer.from(html.match(/window.pack="([^"]+)"/)[1],'base64')).toString(),raw)
 assert(!html.includes('<script src='))
})
test('Geometría, altimetría y contornos catastrales',()=>{
 assert(m.refs>3000&&m.buildings.length>17000&&m.pools.length>1800)
 assert(m.roads.filter(r=>!r.walk&&r.one).length>600)
 assert(m.shore.every((p,i)=>!i||m.shore[i-1][1]<p[1]))
 const h=elevation(m)
 assert.equal(h(200,0),0)
 assert(h(-1300,0)>10&&h(-1300,0)<55)
 const solid=buildingIndex([{p:rect(0,0,20,20),holes:[rect(0,0,8,8)]}])
 assert(!solid(0,0,1)&&solid(3.9,0,1)&&solid(7,7,0))
})
test('Horarios escolares, fin de semana, amanecer y paso del domingo al lunes',()=>{
 assert(rhythm(8*60).school&&!rhythm(1440*5+480).school)
 assert(!rhythm(9.5*60).school&&rhythm(5*1440+90).party)
 assert(rhythm(6*1440+179).party&&!rhythm(6*1440+240).party)
 assert.equal(rhythm(12*60).light,1);assert.equal(rhythm(0).light,0)
 const s=simulation(m);s.free();s.time=10079.9;tick(s,.2)
 assert.equal(s.rhythm.day,0);assert.equal(hhmm(s.time),'00:00')
})
test('Conducción y freno, salir y volver a subir, mar, torre y recolocación',()=>{
 const s=simulation(m),p=s.car
 tick(s,1.3,{up:true});assert(dist(p,s.car)>6&&s.speed>5)
 s.toggle();assert(!s.foot)
 tick(s,1,{brake:true});s.toggle();assert(s.foot)
 s.toggle();assert(!s.foot)
 assert(!s.safe([.2,8])&&!s.safe([300,0]))
 s.rescue();assert(s.safe(s.car))
})
test('Todos los puntos de viaje rápido tienen acceso y GPS',()=>{
 const s=simulation(m)
 for(let i=0;i<s.stops.length;i++){
  s.travel(i);assert(s.safe(s.car),m.sites[i][0])
  s.free((i+1)%s.stops.length);assert(s.route.length>=3&&s.route.length<2000)
 }
})
test('Los 13 controles originales son accesibles. Se otorga una marca por misión',()=>{
 const records={},s=simulation(m,()=>{},records)
 let count=0
 for(const [i,job] of jobs.slice(0,5).entries()){
  s.start(i)
  for(const [j,step] of job.steps.entries()){
   assert.equal(s.step,j)
   for(let k=1;k<s.route.length;k++){
    const a=s.route[k-1],b=s.route[k],l=dist(a,b)
    for(let d=0;d<l;d+=1){
     const q=a.map((v,n)=>v+(b[n]-v)*d/l)
     assert(s.safe(q,step[3]?.32:1.04),job.title+' '+q)
    }
   }
   // Test objective predicates separately from driving and steering.
   if(step[3])s.foot=s.goal.p
   else s.car=s.goal.p
   tick(s,.8);count++
  }
  assert.equal(s.job,-1);assert(records[i]>0)
 }
 assert.equal(count,13);assert.equal(Object.keys(records).length,5)
})
test('Tiempo agotado, frenado obligatorio y paseo libre sin cobros',()=>{
 const s=simulation(m);s.start(1);s.timer=.1;tick(s,.3);assert.equal(s.job,-1)
 s.start(0);s.car=s.goal.p;s.speed=8;tick(s,.17);assert.equal(s.hold,0)
 s.free();tick(s,.2);assert.deepEqual(s.records,{})
})
test('La hora punta crea doble fila, la noche reúne gente y las historias se descubren una vez',()=>{
 const s=simulation(m)
 for(const [id,time,kind] of [[4,515,'school'],[12,7175,'party'],[9,7935,'beach']]){
   s.free();s.time=time;s.travel(id);tick(s,.4)
   if(kind==='school')assert(s.traffic.filter(v=>v.waiting).length>=2)
   if(kind==='party')assert(s.event.includes('Els Dolors'))
   const speaker=s.extras.find(v=>v.type===kind)
   assert(speaker);s.foot=speaker.p;s.neighbours();s.talk();s.talk()
 }
 assert.equal(s.discovered(),3)
})

test('El tramo de Ferrandis Salvador mantiene una pendiente jugable',()=>{
 const h=elevation(m)
 const avenue=m.roads.find(r=>!r.walk&&r.name.includes('Ferrandis')&&r.p.some(([x,z])=>Math.abs(z-992)<2))
 let length=0
 for(let i=1;i<avenue.p.length;i++){
   const a=avenue.p[i-1],b=avenue.p[i]
   if(Math.min(a[1],b[1])<650||Math.max(a[1],b[1])>1040)continue
   const l=dist(a,b)
   length+=l
   let prev=h(...a)
   for(let j=1;j<=Math.ceil(l);j++){
     const t=j/Math.ceil(l),next=h(...a.map((v,k)=>v+(b[k]-v)*t))
     assert(Math.abs(next-prev)<.045,'cambio de cota excesivo')
     prev=next
   }
 }
 assert(length>=300)
})

test('La vegetación y las piezas de la avenida tienen geometría válida y colores',async()=>{
 const {avenue}=await import('../src/avenue.js')
 const {Scene}=await import('three')
 const {litoral}=await import('../src/litoral.js')
 const {props}=await litoral(new Uint8Array(readFileSync(new URL('../assets/Litoral.glb',import.meta.url))).buffer)
 const scene=new Scene(),street=avenue(scene,elevation(m),props)
 street.section([-131.6,992.2],[-132.3,954.3],6.6)
 street.facade([-145,990],[-145,978],12,1,9.65,()=>false)
 street.flush()
 assert(scene.children.some(m=>m.geometry.userData.sway))
 for(const shape of Object.values(props))assert(scene.children.some(m=>m.geometry===shape))
 for(const m of scene.children){
   assert(m.isInstancedMesh&&m.count>0)
   m.computeBoundingSphere()
   assert(Number.isFinite(m.boundingSphere.radius))
   if(m.geometry.hasAttribute('color'))assert(m.material.vertexColors)
 }
})
