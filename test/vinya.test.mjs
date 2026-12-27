import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dist,yaw} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {stations} from '../src/clot.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const {height}=map.street=survey(map)
const via=id=>map.roads.find(r=>r.id===id).p,cruce=[-1046,-555.6]
const vinya=via(23977315),agueda=via(46581987),cerca=p=>dist(p,cruce)<45
// Un punto por metro del eje, a menos de 45 m del cruce.
const traza=p=>p.slice(1).flatMap((b,i)=>{const a=p[i],l=dist(a,b);return Array.from({length:Math.ceil(l)},(_,k)=>[a[0]+(b[0]-a[0])*k/l,a[1]+(b[1]-a[1])*k/l])}).filter(cerca)

test('La Vinya y Santa Àgueda se cruzan sin escalón',()=>{
 for(const p of [vinya,agueda]){
   const t=traza(p);assert.ok(t.length>35)
   for(let i=1;i<t.length;i++){
     const a=t[i-1],b=t[i],l=dist(a,b),[u,w]=[(b[0]-a[0])/l,(b[1]-a[1])/l]
     assert.ok(Math.abs(height(...b)-height(...a))<.13*l,'a lo largo '+b)
     // De bordillo a bordillo. Antes del arreglo pasaba del 50 %.
     assert.ok(Math.abs(height(b[0]-w*2.2,b[1]+u*2.2)-height(b[0]+w*2.2,b[1]-u*2.2))<.18*4.4,'a través '+b)
   }
 }
})
test('Las gasolineras siguen en llano y las casas del talud apoyan mejor que antes',()=>{
 for(const {p:[x,z]} of stations.filter(s=>s.id.startsWith('montecasim')))for(const d of [-12,0,12])
   assert.ok(Math.abs(height(x-4,z+d)-height(x+4,z+d))<.12,x+' '+d)
 // Desnivel bajo la planta: con el talud encima de la calle eran 1,7 y 3,4 m.
 for(const [c,tope] of [[[-1055,-565],1.6],[[-1056,-549],2.9]]){
   const b=map.buildings.find(b=>dist(b.p.reduce((s,p)=>[s[0]+p[0]/b.p.length,s[1]+p[1]/b.p.length],[0,0]),c)<1),h=b.p.map(p=>height(...p))
   assert.ok(Math.max(...h)-Math.min(...h)<tope,c+'')
 }
})
test('El cruce se pasa a pie, en bici y en coche',()=>{
 const recorre=(s,a,b,modo)=>{
   const pie=modo==='pie'
   s.free();s.people=[];s.traffic=[];s.net.nearby=()=>[]
   if(pie)s.foot=a.slice();else{s.travel(s.net.snap(a,true,true));s.car=a.slice()}
   if(!pie)assert.equal(s.vehicle.id,modo)
   s.angle=yaw(a,b);const l=dist(a,b),yo=()=>s.foot||s.car;let y=height(...a)
   for(let i=0;i<900&&dist(a,yo())<l;i++){
     const antes=yo().slice();s.tick(1/60,{up:pie||s.speed<6,run:pie})
     assert.ok(Math.abs(height(...yo())-y)<.2*dist(antes,yo())+.002,'escalón en '+yo());y=height(...yo())
   }
   assert.ok(dist(a,yo())>=l-.1,'llega de '+a+' a '+b+': '+yo())
 }
 const tramos=[[[-1012,-532.3],[-1041,-552.2]],[[-1041.6,-530],[-1045.6,-553]],[[-1046.6,-561],[-1050.4,-597]]]
 for(const modo of ['pie','bici','gt']){
   const s=simulation(map)
   s.free();if(modo!=='pie'){s.equip(modo);assert.equal(s.vehicle.id,modo)}
   for(const [a,b] of tramos){recorre(s,a,b,modo);recorre(s,b,a,modo)}
 }
})
