// Desde la raíz: node scripts/viario-b1/recorridos.mjs (conducción con
// física), con --trafico (tráfico y peatones observados) o con --pie
// (aceras y pasos a pie). Sin descargas ni compilación del juego.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../../src/survey.js'
import {linkAirport} from '../../src/airfield.js'
import {simulation} from '../../src/sim.js'
import {initialize} from '../../src/rapier.js'
import {dist,move,yaw,segment} from '../../src/geo.js'
import {jump} from '../../src/trips.js'
import {steer} from '../../src/pursuit.js'
import {overlap} from '../../src/contact.js'
import {edge,outer,opening} from '../../src/viario/curbs.js'
import {enB1} from '../../src/viario/b1/secciones.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
linkAirport(map)
const {viario,parked}=map.street=survey(map)
const b1=viario.b1
const s=simulation(map)
const run=id=>b1.runs.get(id)
const at=(id,n,d=0)=>run(id).at(run(id).chain(n),d)
const f=n=>n.toFixed(2)
const fp=p=>p.map(f).join(',')

// Solo trayectos legales: sentido único respetado y Cuarter como destino.
const tests=[
 ['MediterraniaSN',at(24883037,-190),at(24883037,150)],['MediterraniaNS',at(24883037,150),at(24883037,-190)],
 ['MediterraniaNorte',at(1553629398,330),at(24883037,60)],
 ['EstacioComba',at(24883037,-50),at(23970425,-1300)],
 ['EstacioFerran',at(24883037,-150),at(215621391,-1420)],
 ['TarregaMediterrania',at(25924247,-1300),at(24883037,0)],
 ['TarregaVallejoComba',at(25924247,-1450),at(23970425,-1420)],
 ['MuntanerOeste',at(25924252,-1290),at(25924252,-1480)],['MuntanerEste',at(25924252,-1480),at(25924252,-1290)],
 ['ColomComba',at(25924252,-1300),at(23970425,-1285)],
 ['CuarterSur',at(25924247,-1385),at(26047381,-120)],
 ['CuarterNorte',at(215621391,-1385),at(23970425,-1310)],
 ['FerranEste',at(215621391,-1450),at(32787059,-1290)],
 ['CuarterDestino',at(23970425,-1420),at(75746296,-200),4.2]
]

function drive([name,start,finish,target=6.9],id){
 const snap=s.net.snap(start,true),end=s.net.snap(finish,true)
 s.garage.id=id
 s.free()
 s.time=943
 s.travel(snap)
 const raw=s.net.gps(end)(start)
 const towards=raw.find(p=>dist(p,start)>.25)
 assert.ok(towards&&raw.length<=110,name+' · desvío inesperado')
 const along=Math.cos(yaw(start,towards)-snap.yaw)>0
 s.angle=snap.yaw+(along?0:Math.PI)
 const d=snap.e.r.one&&snap.e.r.w<=4.6?0:Math.min(2.2,snap.e.r.w*.235)
 s.car=move(snap.p,s.angle,0,d)
 s.near=s.net.snap(s.car)
 s.free(end)
 const path=s.route
 const total=path.reduce((l,p,j)=>j?l+dist(p,path[j-1]):0,0)
 let i=0,steps=0,peak=0,metres=0
 const label=name+' '+id
 while(steps<60*(total/target*2+10)&&dist(s.car,path.at(-1))>.46){
   const gap=j=>segment(...s.car,path[j],path[j+1])
   while(i<path.length-2&&gap(i).d>=gap(i+1).d)i++
   const q=gap(i)
   assert.ok(s.safe(s.car,.85),label+' · sin espacio en '+fp(s.car))
   peak=Math.max(peak,q.d)
   s.tick(1/60,steer(s,path,i,q,target))
   steps++
   metres+=Math.abs(s.speed)/60
   assert.ok(!s.crash&&!s.damage,label+' · contacto en '+fp(s.car))
 }
 assert.ok(dist(s.car,path.at(-1))<=.46,label+' · sin llegada en '+fp(s.car))
 console.log(label,f(metres),'m',f(peak),'m de desvío máximo')
}

function observe(){
 const visits=[at(24883037,-40,-4.1),at(23970425,-1440,-6),at(23970425,-1310,5.4),at(25924252,-1330,-7.2),
   at(25924247,-1340,6.8),at(25924248,-200,3.6),at(215621391,-1400,3),at(25924253,-180,-3.4)]
 const complete=new Set(),ids=new Set()
 for(const pos of visits){
   assert.ok(s.safe(pos,.34),'Observador sin espacio en '+fp(pos))
   s.resetTrafficClock()
   jump(s,{point:[-272,938],walk:pos,look:1,time:943})
   assert.ok(dist(pos,s.car)>240)
   const walkers=new Set(),cars=new Set()
   let wait=0,slow=''
   for(let i=0;i<1900;i++){
     s.tick(.05,{})
     if(i%3===0)for(const w of s.crossers){
       if(!b1.marks.includes(w.mark)||dist(w.p,pos)>144)continue
       if(w.dir!==w.initialDir)complete.add(w.mark)
     }
     for(const v of s.traffic){
       if(!v.e||!enB1(...v.p))continue
       const {r,to}=v.e
       ids.add(r.id)
       assert.ok(!r.local&&(!r.one||v.to===to),'Tráfico no autorizado en '+r.id)
       if(i%10)continue
       if(v.v>.4)cars.add(v)
       if((v.held||0)>wait){wait=v.held;slow=fp(v.p)+' en '+r.name}
       assert.ok(!parked.some(t=>t.lote==='b1'&&dist(v.p,t.p)<5&&overlap(v.p,v.a,t)),
         'Solapamiento con un aparcado en '+fp(v.p))
     }
     if(i%9===0)for(const w of s.people)if(w.travelled>1.8)walkers.add(w)
   }
   console.log(fp(pos),cars.size,'coches',walkers.size,'peatones',f(wait),'s de espera máxima',slow)
 }
 console.log(ids.size,'vías con tráfico',complete.size,'de',b1.marks.length,'pasos cruzados por peatones')
}

// A pie: cada acera es transitable de punta a punta y cada paso une
// las dos orillas sin obstáculo fijo.
function walk(){
 let metres=0,gaps=0
 for(const r of b1.runs.values())for(const k of [-1,1]){
   const back=k<0?r.left:r.right
   if(!back)continue
   for(let t=1;t<r.length-1;t+=.5){
     const d=edge(r,t,k),out=outer(r,t,k)
     if(opening(r,t,k)||out-d<1.2)continue
     const p=r.at(t,k*(d+Math.min(1,(out-d)/2)))
     if(s.walkable(p))metres+=.5
     else gaps++
   }
 }
 for(const m of b1.marks)for(let d=m.enter-.6;d<=m.leave+.6;d+=.3){
   const p=move(m.p,m.a,0,d)
   assert.ok(s.safe(p,.3),'Paso obstruido en '+fp(p))
 }
 console.log(f(metres),'m de acera transitable',gaps,'puntos ocupados por mobiliario o coches',b1.marks.length,'pasos libres')
 assert.ok(gaps<metres*.08)
}

if(process.argv.includes('--trafico'))observe()
else if(process.argv.includes('--pie'))walk()
else{
 const api=await initialize()
 await s.physics.select(async()=>api)
 try{
   s.net.nearby=()=>[]
   for(const test of tests)for(const car of ['gt','pinar','cala','serra'])drive(test,car)
 }finally{await s.physics.select(null)}
}
