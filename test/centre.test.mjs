import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {buildingIndex,dist,project,elevation,segment} from '../src/geo.js'
import {survey,inlandPlan} from '../src/survey.js'
import {cross} from '../src/visits.js'
import {polestar} from '../src/vehicles.js'
import {inCorte} from '../src/corte.js'
import {inTerrers} from '../src/terrers.js'
import {frontages} from '../src/fronts.js'
import {recipe,shell} from '../src/blocks.js'
import {centreFinish} from '../src/centreFinish.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {station,schoolGate,plaza,localPoint} from '../src/town.js'
import {trips,jump} from '../src/trips.js'
import {clockHands} from '../src/landmarks.js'
import {Vector3,Matrix4} from 'three'
import {simulation} from '../src/sim.js'

const map=JSON.parse(read('data/benicassim.json'))
map.street=survey(map)

test('El acabado de una finca depende de su huella y no de la antigua caja del centro',()=>{
 const {buildings}=cityBlocks(map)
 // Include returns and stairwells which do not have a shop of their own.
 for(const i of [16858,20837,20856,20858,20861,20868,20870,21231,21232,21233,21235,21236,21237,21238,
   21312,21315,21321,21698,21702]){
   const b=buildings[i],finish=centreFinish(b)
   assert.ok(finish?.body,i)
   assert.equal(centreFinish({p:[b.p[0],[0,0],...b.p.slice(2)]}),undefined)
   const {group}=recipe([b],0,0,map.street.height,()=>40)
   assert.equal(group[0].hotel,finish,i)
 }
})
const h=elevation(map),fronts=frontages(map),solid=buildingIndex(map.buildings)
const {fixtures,streets}=map.street.town
test('Las cuatro esferas de Sant Tomàs siguen los minutos, incluso al cambiar de día',()=>{
 const yaw=-Math.PI/2-.25,{hands,setMinute}=clockHands(-941,26,-247,yaw)
 const m=new Matrix4()
 for(const time of [0,15,37,9*60,1035,1439,1440,9067,10080]){
   setMinute(time)
   const version=hands.instanceMatrix.version
   setMinute(time+.98)
   assert.equal(hands.instanceMatrix.version,version)
   for(let j=0;j<4;j++)for(let k=0;k<2;k++){
     hands.getMatrixAt(j*2+k,m)
     const a=yaw+j*Math.PI/2,expected=2*Math.PI*time/(k?60:720)
     const axis=new Vector3().setFromMatrixColumn(m,1).normalize()
     assert.ok(Math.abs(axis.y-Math.cos(expected))<1e-6)
     assert.ok(Math.abs(axis.x*Math.cos(a)-axis.z*Math.sin(a)-Math.sin(expected))<1e-6)
   }
 }
})
test('La planta de la estación concuerda con OSM y deja libre el cruce ante el vestíbulo',()=>{
 const way=JSON.parse(read('data/atlas.json')).city.elements.find(e=>e.id===800511864)
 assert.equal(way.tags.building,'train_station')
 assert.equal(station.length,way.geometry.length-1)
 station.forEach((p,i)=>assert.ok(dist(p,project(way.geometry[i]))<.008))
 const s=simulation(map)
 assert.ok(s.blocked(-1560,-25,.26))
 for(const z of [-32.9,-26,-21.5,-17.26])assert.ok(s.safe([-1550,z],1.3))
 s.travel(6);assert.ok(s.safe(s.car,1.35))
})
test('La plaza deja un pasillo a pie hasta la fuente y el vallado del colegio detiene el paso',()=>{
 const s=simulation(map)
 for(const [x,z] of [...plaza.palms,...plaza.benches,...plaza.lamps,plaza.fountain,schoolGate])
   assert.ok(s.blocked(x,z,.1))
 jump(s,trips.find(t=>t.id==='plaza'))
 const [x,z]=plaza.fountain
 s.angle=Math.atan2(x-s.foot[0],s.foot[1]-z)
 for(let i=0;i<220;i++)s.tick(1/60,{up:true})
 assert.ok(dist(s.foot,plaza.fountain)>.83&&dist(s.foot,plaza.fountain)<1)
 assert.ok(s.safe(s.foot,.32))
 const wall=localPoint(streets.find(s=>s.r.id===23970425&&s.l>100))
 for(let i=10;i<106;i+=5){
   assert.ok(s.blocked(...wall(i,-7.95),.11))
   assert.ok(s.safe(wall(i,0),1.35))
 }
})
test('En la Comba hay sitio entre los grupos y paso junto a la doble fila',()=>{
 const s=simulation(map)
 jump(s,trips.find(t=>t.id==='colegio'));s.tick(.01)
 const {a,b,r}=streets.find(s=>s.r.id===23970425&&s.l>100)
 const group=s.extras.filter(w=>w.type==='school')
 assert.ok(group.length>=12&&group.some(w=>dist(w.p,schoolGate)<3))
 for(const w of group){
   const offset=segment(...w.p,a,b).d-r.w*.5
   assert.ok(offset>1.9&&offset<3.36&&s.safe(w.p,.32))
   assert.ok(group.every(v=>v===w||dist(v.p,w.p)>=.84))
 }
})
test('La variante con terrazas conserva la estación, la cruz, los aparcamientos y las barreras',()=>{
 const inland=inlandPlan(map)
 const s=simulation({...map,street:undefined,inland})
 assert.ok(s.blocked(-1560,-25,.26)&&s.blocked(...cross,.26))
 assert.deepEqual(inland.town.fixtures,fixtures)
 const bays=map.street.hotels.props.filter(t=>t.kind==='parking')
 const supermarket=v=>bays.some(t=>dist(t.q,v.p)<.02)
 const common=map.street.parked.filter(v=>v.p[0]<-800||inTerrers(...v.p)||inCorte(...v.p)||supermarket(v)||v.camping||v.avenida||v.elies||v.ocio||v.patio||v.viario||v.lote||v.consum||v.club||v.model===polestar)
 // Los coches de los lotes de viario (B1, B2, B3, B5) siguen en la variante.
 assert.deepEqual([...new Set(common.filter(v=>v.lote).map(v=>v.lote))].sort(),['b1','b2','b3','b4','b5','c1','c2','c3','c4','c5','c6','c7','c8','c9','d1','d2','d3','d4','d5','d6','e1','e2','e3','e4','f1','f2','f3','g1','h1','h2','h3','h5'])
 assert.equal(common.filter(v=>v.model===polestar).length,1)
 assert.equal(common.filter(supermarket).length,9)
 // Las trece plazas ocupadas del aparcamiento de Consum, medidas en el lote A.
 assert.equal(common.filter(v=>v.consum).length,13)
 assert.equal(common.filter(v=>v.camping).length,10)
 assert.equal(common.filter(v=>v.avenida).length,14)
 assert.equal(common.filter(v=>v.elies).length,5)
 assert.equal(common.filter(v=>v.ocio).length,7)
 // La fila del Club de Tenis Torremar.
 assert.equal(common.filter(v=>v.club).length,10)
 assert.equal(common.filter(v=>v.patio==='delibes').length,4)
 assert.equal(common.filter(v=>v.patio==='sarasate').length,6)
 // Els Terrers cuenta los suyos; la fila de Eivissa que asoma allí es de E1.
 // De los 70, uno se quitó de delante de un portón junto a la cebra de Astoria
 // y otro caía sobre el zigzag amarillo del 120.
 assert.equal(common.filter(v=>!v.lote&&inTerrers(...v.p)).length,68)
 assert.equal(common.filter(v=>inCorte(...v.p)).length,41)
 assert.deepEqual(s.parked.map(v=>v.p),common.map(v=>v.p))
 assert.ok(inland.obstacles.filter(o=>o.p[0][0]<-2400).length>100)
 s.travel(21)
 for(let i=0;i<60;i++)s.tick(.016)
 assert.ok(s.safe(s.car)&&s.traffic.length<=2)
})
test('Los frentes respetan los pisos, miran a la calle y no atraviesan la manzana',()=>{
 const totals={}
 const spec=recipe([...fronts.keys()],-1080,-360,h,()=>40,fronts)
 const packet=shell(spec).town
 assert.ok(packet.position.every(Number.isFinite))
 assert.ok(packet.uv.every(n=>n>0&&n<1))
 for(const b of spec.group){
   for(const [i,face] of Object.entries(b.fronts)){
     const {kind,side,reach,style,levels}=face
     const a=b.p[i],end=b.p[(+i+1)%b.p.length],len=dist(a,end)
     const nx=-side*(end[1]-a[1])/len,nz=side*(end[0]-a[0])/len
     const x=(a[0]+end[0])/2,z=(a[1]+end[1])/2
     assert.ok(!solid(x+.32*nx,z+.32*nz,.09))
     assert.equal(levels,b.levels)
     assert.equal(levels,Math.round(b.h/(b.hotel?.floorHeight??3.1)))
     assert.ok(reach>=0&&reach<=1.37)
     assert.ok(['portal','garage','school','hall'].includes(style))
     totals[kind]=(totals[kind]||0)+1
   }
 }
 // Two edges formerly counted on Bayer now form the custom theatre.
 // El solar de Santa Àgueda es patio abierto: sus cinco lados a la Comba ya
 // no son fachada de colegio.
 assert.deepEqual(totals,{tomas:126,bayer:79,agueda:48,comba:22,lane:821,oliveres:20,camins:31,sanguesa:26,cubells:63,desert:31,tarrega:42,sequiota:32,bodolz:65,avenue:141,albeniz:33,colon:36,segarra:24,promenade:66,cross:66})
 assert.equal(spec.group.flatMap(b=>Object.values(b.fronts)).filter(f=>f.style==='school').length,3)
})
test('Faroles, árboles y estacionamiento respetan los ejes, las esquinas y los pasos',()=>{
 const hit=buildingIndex(map.street.obstacles)
 for(const {a,b,l,kind} of streets)for(let t=0;t<l;t++){
   const p=a.map((x,j)=>x+(b[j]-x)*t/l)
   assert.ok(!hit(...p,1.35),kind+' '+p)
 }
 const cars=map.street.parked.filter(v=>v.p[0]<-800)
 assert.ok(cars.length>40)
 assert.ok(fixtures.some(f=>f.kind==='bayer'&&f.type==='post'))
 for(const {p} of [...cars,...fixtures]){
   assert.ok(!solid(...p,.1)&&hit(...p,.05))
   assert.ok(map.crossings.every(c=>dist(c,p)>4.35))
 }
})
