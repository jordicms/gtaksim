// node scripts/parcelas-a/coches-b3.mjs [filtro]
// Trayectorias manuales en los ramales. El GPS no entra al patio.
// Se coloca cada vehículo parado en el origen y se conserva la física
// en todo el recorrido. Salida de Las Vegas en el sentido de circulación.
import assert from 'node:assert/strict'
import data from '../../data/benicassim.json' with {type:'json'}
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {initialize} from '../../src/rapier.js'
import {steer} from '../../src/pursuit.js'
import {yaw,segment,dist} from '../../src/geo.js'

// Ensayo de gálibo a baja velocidad, un solo coche centrado en el
// pasaje norte de Escoin. No acredita uso público ni permite girar al
// fondo. Se prueba la salida por separado con el coche ya orientado.
const north=[[-317.174,-240.683],[-316.482,-252.159],[-315.738,-264.252],[-314.795,-279.539]]
const paths=[
 ["Àfrica al patio",[[-350.95,-247.3],[-351.68,-242.3],[-351.91,-239],[-352.62,-231.68],[-353.32,-225.19]]],
 ["Àfrica al garaje",[[-351.14,-247.24],[-351.55,-243.56],[-351.81,-239.6],[-352.18,-236.3],[-352.92,-231.27],[-354.14,-228.05],[-355.41,-226.93]]],
 ["Las Vegas al patio",[[-363.94,-243.15],[-356.52,-242.66],[-354.41,-242.16],[-352.77,-241],[-351.84,-238.8],[-352.22,-234.51],[-353.32,-225.19]]],
 ["Patio a Las Vegas",[[-353.32,-225.19],[-352.22,-234.51],[-351.85,-238.8],[-351.28,-241.07],[-349.92,-242.29],[-347.51,-242.54],[-336.68,-241.81]]],
 ["Ramal de Europa",[[-210.93,-298.89],[-211.05,-293.32],[-211.39,-284.41],[-211.55,-282.751]]],
 ["Mossén Escoin desde Las Vegas",[[-310.42,-214.171],[-311.086,-209.924],[-310.63,-208.21],[-308.873,-206.927],[-305.73,-207.518],[-300.27,-208.6],[-297.894,-208.705],[-296.137,-207.859],[-294.73,-206.411],[-292.971,-203.594]]],
 ["Mossén Escoin desde A",[[-313.19,-192.318],[-312.082,-201.681],[-311.218,-203.434],[-310.038,-204.613],[-306.298,-205.984],[-301.328,-208.287],[-297.894,-208.705],[-296.137,-207.859],[-294.73,-206.411],[-292.971,-203.594]]],
 ["Mossén Escoin norte al fondo",north],
 ["Mossén Escoin norte a la boca",north.slice().reverse()]
]
const map={...data,street:survey(data)},s=simulation(map)
function drive(path,id,goal=3.65){
 s.garage.id=id
 s.free()
 s.time=943
 s.travel(s.net.snap(path[0],true))
 s.car=[...path[0]]
 s.angle=yaw(path[0],path[1])
 s.speed=s.steer=s.skid=s.yawKick=0
 s.near=s.net.snap(s.car)
 const finish=path.at(-1)
 s.free(s.net.snap(finish,true))
 let k=0,steps=0,metres=0,peak=0
 while(dist(s.car,finish)>.433&&steps<1400){
   const gap=j=>segment(...s.car,path[j],path[j+1])
   while(k<path.length-2&&gap(k).d>=gap(k+1).d)k++
   const q=gap(k)
   const prev=s.car.slice()
   s.tick(1/60,steer(s,path,k,q,goal))
   steps++
   metres+=dist(s.car,prev)
   peak=Math.max(peak,q.d)
   const label=id+' en '+s.car.map(v=>v.toFixed(3))
   assert.ok(s.safe(s.car,1.126),'margen de maniobra '+label)
   assert.ok(!s.crash&&!s.damage,'contacto '+label)
 }
 assert.ok(dist(s.car,finish)<=.433,'sin llegada '+id+' en '+s.car)
 return {steps,metres,peak}
}

const api=await initialize()
await s.physics.select(async()=>api)
try{
 s.net.nearby=()=>[]
 let count=0,length=0,ticks=0
 for(const [name,path]of paths){
   if(process.argv[2]&&!name.includes(process.argv[2]))continue
   for(const id of ['gt','cala','pinar','serra']){
     const {steps,metres,peak}=drive(path,id,name.startsWith('Mossén')?3.257:3.65)
     count++
     length+=metres
     ticks+=steps
     console.log(name,id,metres.toFixed(2)+' m',peak.toFixed(3)+' m de desvío máximo')
   }
 }
 assert.ok(count,'Filtro sin trayectos')
 console.log(count,'trayectos',length.toFixed(2)+' m',ticks,'pasos de simulación')
}finally{
 await s.physics.select(null)
}
