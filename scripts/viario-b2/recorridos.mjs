// Desde la raíz: node scripts/viario-b2/recorridos.mjs (conducción con
// física), con --trafico (tráfico y peatones observados), con --pie
// (aceras y pasos a pie) o con --comercios (rutas a los locales de B2).
// --conocidos reproduce un fallo anterior a B2 y --sin-b2 compara.
// Los trayectos cruzan los límites entre B1, B2 y A donde es legal.
// Sin descargas ni compilación del juego. Son recorridos simulados, no
// partidas jugadas con los mandos.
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
import {enB2} from '../../src/viario/b2/secciones.js'

// --sin-b2 vacía las tablas del lote para comparar el mismo trayecto
// con el estado anterior. --solo=Nombre limita los trayectos en coche.
const sinB2=process.argv.includes('--sin-b2'),solo=process.argv.find(a=>a.startsWith('--solo='))?.slice(7)
if(sinB2){
 const datos=await import('../../src/viario/b2/secciones.js')
 datos.perfiles.clear();datos.acceso.clear()
}
const map=JSON.parse(readFileSync('data/benicassim.json'))
const locales=JSON.parse(readFileSync('data/locales.json'))
linkAirport(map)
const {viario,parked}=map.street=survey(map)
const lotes={a:viario,b1:viario.b1,b2:viario.b2},b2=viario.b2
const eje=id=>map.roads.find(r=>r.id===id)
const s=simulation(map)
// Punto del eje almacenado en la coordenada dada (X en las vías
// transversales, Z en las longitudinales), con desvío lateral opcional.
function at(lote,id,n,d=0){
 const r=lotes[lote]?.runs.get(id)
 if(r)return r.at(r.chain(n),d)
 const p=eje(id).p,k=Math.abs(p[0][0]-p.at(-1)[0])>Math.abs(p[0][1]-p.at(-1)[1])?0:1
 for(let i=1;i<p.length;i++){
   const t=(n-p[i-1][k])/(p[i][k]-p[i-1][k])
   if(t>=0&&t<=1)return move(p[i-1].map((x,j)=>x+(p[i][j]-x)*t),yaw(p[i-1],p[i]),0,d)
 }
}
const f=n=>n.toFixed(2)
const fp=p=>p.map(f).join(',')

// Solo trayectos legales. La Granja, como destino.
const tests=[
 // Entre B1 y B2
 ['CombaB1B2',at('b1',23970425,-1300),at('b2',23970425,-1170)],
 ['MuntanerB1B2',at('b1',25924252,-1300),at('b2',25924252,-1200)],['MuntanerB2B1',at('b2',25924252,-1200),at('b1',25924252,-1300)],
 ['TarregaB2B1',at('b2',25924247,-1210),at('b1',25924247,-1300)],
 ['AbrilB1B2',at('b1',25924254,-140),at('b2',25924254,-215)],
 ['GranjaDestino',at('b1',170245641,-1330),at('b2',170245641,-1235),4.2],
 // Dentro de B2
 ['AusiasBateria',at('b2',455253325,-30),at('b2',25924251,-200)],
 ['AusiasEsteSur',at('b2',455253324,-40),at('b2',455253324,-200)],['AusiasEsteNorte',at('b2',455253324,-200),at('b2',455253324,-40)],
 ['AusiasNorteIda',at('b2',23970656,20),at('b2',23970656,180)],['AusiasNorteVuelta',at('b2',23970656,180),at('b2',23970656,20)],
 // Entre B2 y A
 ['BadSalzdetfurthB2A',at('b2',23970225,-1110),at('a',23970225,-1000)],
 ['OliverB2A',at('b2',23977033,-1095),at('a',23977033,-1020)],
 ['TomasB2A',at('b2',23911143,8),at('a',23911143,-100)],['TomasAB2',at('a',23911143,-100),at('b2',23911143,8)],
 ['SegarraAB2',at('a',23958106,-1010),at('b2',23958106,-1088)],
 // Dolors es solo destino en A y el GPS no lo usa de paso. Se cruza el
 // límite siguiendo el eje a mano, sin ruta calculada.
 ['DolorsEje',at('a',23976870,-60),at('b2',23976870,120),4.2,[-60,-40,-20,0,20,40,60,80,100,120].map(z=>at(z<0?'a':'b2',23976870,z))],
 // De la Mediterrània al casco, por los tres lotes
 ['EstacioOliver',at('b1',24883037,-50),at('a',23977033,-1020)],
 ['CombaCasco',at('b1',23970425,-1420),at('a',23977033,-1020)],
 ['TarregaSegarra',at('b1',25924247,-1300),at('a',23958106,-1010)]
]

// Fallo anterior a B2, igual con --sin-b2: de Dolors en A a Dolors en B2
// el GPS rodea por les Oliveres y Mestre Cubells, y el giro final roza la
// esquina en (−1109,8, 155,5). Se reproduce con --conocidos.
// Segundo fallo anterior a B2: de la estación a Sant Tomàs el GPS entra
// de les Oliveres a Bad Salzdetfurth y el coche «pinar» roza la esquina
// en (−1118,5, −122,3). Los otros tres modelos pasan.
const conocidos=[['DolorsCubells',at('a',23976870,-100),at('b2',23976870,150),4.2],
 ['EstacioCasco',at('b1',24883037,-50),at('a',23911143,-100)]]

function drive([name,start,finish,target=6.9,manual],id){
 const snap=s.net.snap(start,true),end=s.net.snap(finish,true)
 s.garage.id=id
 s.free()
 s.time=943
 s.travel(snap)
 const raw=s.net.gps(end)(start)
 const towards=raw.find(p=>dist(p,start)>.25)
 assert.ok(towards&&raw.length<=160,name+' · desvío inesperado')
 const along=Math.cos(yaw(start,towards)-snap.yaw)>0
 s.angle=snap.yaw+(along?0:Math.PI)
 const d=snap.e.r.one&&snap.e.r.w<=4.6?0:Math.min(2.2,snap.e.r.w*.235)
 s.car=move(snap.p,s.angle,0,d)
 s.near=s.net.snap(s.car)
 s.free(end)
 const path=manual??s.route
 const total=path.reduce((l,p,j)=>j?l+dist(p,path[j-1]):0,0)
 let i=0,steps=0,peak=0,metres=0
 const label=name+' '+id,lots=new Set()
 while(steps<60*(total/target*2+10)&&dist(s.car,path.at(-1))>.46){
   const gap=j=>segment(...s.car,path[j],path[j+1])
   while(i<path.length-2&&gap(i).d>=gap(i+1).d)i++
   const q=gap(i)
   assert.ok(s.safe(s.car,.85),label+' · sin espacio en '+fp(s.car))
   peak=Math.max(peak,q.d)
   s.tick(1/60,steer(s,path,i,q,target))
   steps++
   metres+=Math.abs(s.speed)/60
   for(const [n,l] of Object.entries(lotes))if(l?.inside(...s.car))lots.add(n)
   assert.ok(!s.crash&&!s.damage,label+' · contacto en '+fp(s.car))
 }
 assert.ok(dist(s.car,path.at(-1))<=.46,label+' · sin llegada en '+fp(s.car))
 console.log(label,f(metres),'m',f(peak),'m de desvío máximo · lotes',[...lots].sort().join('+'))
}

function observe(){
 const visits=[at('b2',25924252,-1240,-7.4),at('b2',23970425,-1200,6),at('b2',455253324,-150,7),at('b2',25924251,-150,-8.9),
   at('b2',23970656,100,6.5),at('b2',25924247,-1225,6.6),at('b2',23976870,60,2.6),at('b2',23911143,6,-5)].filter(p=>s.safe(p,.34)||!sinB2)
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
       if(!b2?.marks.includes(w.mark)||dist(w.p,pos)>144)continue
       if(w.dir!==w.initialDir)complete.add(w.mark)
     }
     for(const v of s.traffic){
       if(!v.e||!enB2(...v.p))continue
       const {r,to}=v.e
       ids.add(r.id)
       assert.ok(!r.local&&(!r.one||v.to===to),'Tráfico no autorizado en '+r.id)
       if(i%10)continue
       if(v.v>.4)cars.add(v)
       if((v.held||0)>wait){wait=v.held;slow=fp(v.p)+' en '+r.name}
       assert.ok(!parked.some(t=>t.lote==='b2'&&dist(v.p,t.p)<5&&overlap(v.p,v.a,t)),
         'Solapamiento con un aparcado en '+fp(v.p))
     }
     if(i%9===0)for(const w of s.people)if(w.travelled>1.8)walkers.add(w)
   }
   console.log(fp(pos),cars.size,'coches',walkers.size,'peatones',f(wait),'s de espera máxima',slow)
 }
 console.log(ids.size,'vías con tráfico',complete.size,'de',b2?.marks.length??0,'pasos cruzados por peatones')
}

// A pie: cada acera es transitable de punta a punta, cada paso une las
// dos orillas y la acera sigue al otro lado de cada límite.
function walk(){
 let metres=0,gaps=0
 for(const r of b2.runs.values())for(const k of [-1,1]){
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
 for(const m of b2.marks)for(let d=m.enter-.6;d<=m.leave+.6;d+=.3){
   const p=move(m.p,m.a,0,d)
   assert.ok(s.safe(p,.3),'Paso obstruido en '+fp(p))
 }
 // Empalmes a pie: de −6 m a +6 m del límite por cada acera compartida.
 let empalmes=0
 for(const r of b2.runs.values())for(const otro of [viario,viario.b1]){
   const v=otro.runs.get(r.id)
   if(!v)continue
   for(const e of [0,r.length])for(const t of [0,v.length]){
     if(dist(r.at(e),v.at(t))>1e-6)continue
     for(const k of [-1,1]){
       if(!outer(r,e,k)||!outer(v,t,k))continue
       // En cada estación queda paso por algún punto del ancho de la acera.
       for(let u=.25;u<=6;u+=.25)for(const [x,n] of [[r,e?e-u:u],[v,t?t-u:u]]){
         if(n<0||n>x.length||opening(x,n,k))continue
         const lo=edge(x,n,k)+.35,hi=outer(x,n,k)-.35
         let libre=hi<lo
         for(let d=lo;d<=hi&&!libre;d+=.25)libre=s.walkable(x.at(n,k*d))
         assert.ok(libre,'Acera cortada en el empalme de '+r.id+' en '+fp(x.at(n,k*lo)))
       }
       empalmes++
     }
   }
 }
 console.log(f(metres),'m de acera transitable',gaps,'puntos ocupados por mobiliario o coches',b2.marks.length,'pasos libres',empalmes,'aceras continuas en los límites')
 assert.ok(gaps<metres*.08)
}

// Cada local de B2 conserva su llegada a pie y una ruta en coche desde
// la estación, sin saltos.
function shops(){
 const origen=at('b1',24883037,-50)
 let n=0,largo=0
 for(const l of locales){
   if(!enB2(...l.p))continue
   n++
   if(l.walk)assert.ok(s.safe(l.walk,.3),'Llegada a pie ocupada en '+l.id+' '+fp(l.walk))
   const fin=s.net.snap(l.point??l.p,true),path=s.net.gps(fin)(origen)
   assert.ok(path.length>2,'Sin ruta a '+l.id)
   for(let i=1;i<path.length;i++)assert.ok(dist(path[i-1],path[i])<60,'Salto en la ruta a '+l.id)
   assert.ok(dist(path.at(-1),l.point??l.p)<40,'La ruta no llega a '+l.id)
   largo=Math.max(largo,path.reduce((t,p,j)=>j?t+dist(p,path[j-1]):0,0))
 }
 console.log(n,'locales de B2 con llegada a pie libre y ruta desde la estación. Ruta más larga',f(largo),'m')
 assert.ok(n>20)
}

if(process.argv.includes('--trafico'))observe()
else if(process.argv.includes('--pie'))walk()
else if(process.argv.includes('--comercios'))shops()
else{
 const api=await initialize()
 await s.physics.select(async()=>api)
 try{
   s.net.nearby=()=>[]
   const lista=process.argv.includes('--conocidos')?conocidos:tests
   for(const test of lista)if(!solo||test[0]===solo)for(const car of ['gt','pinar','cala','serra'])drive(test,car)
 }finally{await s.physics.select(null)}
}
