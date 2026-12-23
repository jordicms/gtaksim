// Desde la raíz: node scripts/fidelidad/recorridos.mjs <lote> (conducción
// con física), con --trafico (tráfico y peatones observados), con --pie
// (aceras y pasos), con --paseo (caminar con mandos simulados) o con
// --comercios (rutas a los locales del lote).
// --extra recorre solo el anexo cuando el guion lo incluye.
// --ceder=ID hace una pasada adicional cediendo el paso en la vía ID.
// --sin-lote vacía las tablas del lote para comparar, --solo=Nombre
// limita los trayectos, --conocidos reproduce los fallos anteriores y
// --huecos lista con --pie los puntos de acera ocupados. Los datos de cada lote están en
// scripts/viario-<lote>/recorridos.json: rutas [nombre, [lote, vía, n],
// [lote, vía, n], velocidad, eje a mano], visitas [vía, n, desvío], origen
// y mínimo de locales. Común a B3 y siguientes; B1 y B2 tienen el suyo.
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
import {pinarDoors} from '../../src/pinarlandia.js'
import {nordDoors} from '../../src/nord.js'
import {steer} from '../../src/pursuit.js'
import {overlap} from '../../src/contact.js'
import {edge,outer,opening} from '../../src/viario/curbs.js'

// --sin-lote vacía las tablas del lote para comparar el mismo trayecto
// con el estado anterior. --solo=Nombre limita los trayectos en coche.
const nombre=process.argv[2]
const sinLote=process.argv.includes('--sin-lote'),solo=process.argv.find(a=>a.startsWith('--solo='))?.slice(7)
const ceder=Number(process.argv.find(a=>a.startsWith('--ceder='))?.slice(8))
const datos=await import(`../../src/viario/${nombre}/secciones.js`)
const dentro=Object.entries(datos).find(([k])=>/^en[A-Z]/.test(k))[1]
const guion=JSON.parse(readFileSync(`scripts/viario-${nombre}/recorridos.json`))
if(sinLote){datos.perfiles.clear();datos.acceso.clear()}
const map=JSON.parse(readFileSync('data/benicassim.json'))
const locales=JSON.parse(readFileSync('data/locales.json'))
linkAirport(map)
const {viario,parked}=map.street=survey(map)
const lotes={a:viario,...Object.fromEntries(Object.entries(viario).filter(([,p])=>viario.lots.includes(p)))},lote=viario[nombre]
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

const punto=([lote,id,n,d])=>at(lote,id,n,d)
const ruta=([n,a,b,v,eje])=>[n,punto(a),punto(b),v??undefined,eje?.map(punto)]
// `conocidos` son fallos anteriores al lote, iguales con --sin-lote. Se
// reproducen con --conocidos y se explican en la ficha del lote.
const extra=process.argv.includes('--extra')
if(extra)assert.ok(guion.extra?.length,'Falta el anexo del lote')
const tests=(extra?guion.extra:process.argv.includes('--conocidos')?guion.conocidos??[]:guion.rutas).map(ruta)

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
 // Como travel(): donde el carril no cabe, el coche sale por el centro.
 if(!s.safe(s.car,1.35))s.car=snap.p.slice()
 // Cada trayecto sale parado: no hereda la velocidad del anterior.
 s.speed=s.steer=s.skid=s.yawKick=0
 s.near=s.net.snap(s.car)
 s.free(end)
 const path=manual??s.route
 const total=path.reduce((l,p,j)=>j?l+dist(p,path[j-1]):0,0)
 let i=0,steps=0,peak=0,metres=0,roces=0
 const label=name+' '+id,lots=new Set()
 const pasos=ceder?s.crossers.filter(w=>w.mark.id===ceder):[]
 if(ceder)assert.ok(pasos.length,'Falta el paso solicitado')
 let espera=0
 while(steps<60*(total/target*2+10)&&dist(s.car,path.at(-1))>.46){
   const gap=j=>segment(...s.car,path[j],path[j+1])
   while(i<path.length-2&&gap(i).d>=gap(i+1).d)i++
   const q=gap(i)
   assert.ok(s.safe(s.car,.85),label+' · sin espacio en '+fp(s.car))
   peak=Math.max(peak,q.d)
   // Segunda lectura opcional con los mismos vehículos, rutas,
   // límites de tiempo, tolerancias y comprobaciones de contacto.
   // Frenar antes de la cebra si alguien entra o está cruzando.
   // En una cebra oblicua la prolongación recta del morro puede
   // ver al peatón solo cuando el coche se ha metido ya en el paso.
   // Anticipar la cesión al entrar en la curva, antes de invadirlo.
   const cede=pasos.some(w=>w.mark.kerb?
     dist(s.car,w.mark.p)<10.3&&w.until-s.t<5.4&&Math.cos(yaw(s.car,w.mark.p)-s.angle)>0:
     dist(s.car,w.mark.p)<10.3&&w.until-s.t<2.8&&
     segment(...w.p,s.car,move(s.car,s.angle,12)).d<5.7&&
     Math.cos(yaw(s.car,w.p)-s.angle)>0)
   if(cede)espera++
   const mando=steer(s,path,i,q,target)
   s.tick(1/60,cede?{...mando,up:false,brake:true}:mando)
   steps++
   metres+=Math.abs(s.speed)/60
   for(const [n,l] of Object.entries(lotes))if(l?.inside(...s.car))lots.add(n)
   // Un roce con un peatón ambiental no es un fallo del viario: se cuenta
   // y se informa. Cualquier otro contacto detiene el recorrido.
   if(s.crash&&!s.damage&&s.crash<=.16&&[...s.people,...s.crossers].some(w=>dist(w.p,s.car)<2.5)){roces++;s.crash=0}
   assert.ok(!s.crash&&!s.damage,label+' · contacto en '+fp(s.car))
 }
 assert.ok(dist(s.car,path.at(-1))<=.46,label+' · sin llegada en '+fp(s.car))
 if(extra)assert.equal(roces,0,label+' · contacto peatonal en la aproximación')
 if(ceder)console.log('Cesión',label,ceder,f(espera/60),'s de freno')
 console.log(label,f(metres),'m',f(peak),'m de desvío máximo · lotes',[...lots].sort().join('+'),roces?'· '+roces+' roces con peatones':'')
}

function observe(){
 const visits=guion.visitas.map(([id,n,d])=>at(nombre,id,n,d)).filter(p=>s.safe(p,.34)||!sinLote)
 const complete=new Set(),ids=new Set()
 for(const pos of visits){
   assert.ok(s.safe(pos,.34),'Observador sin espacio en '+fp(pos))
   s.resetTrafficClock()
   jump(s,{point:guion.coche??[-272,938],walk:pos,look:1,time:943})
   assert.ok(dist(pos,s.car)>240)
   const walkers=new Set(),cars=new Set()
   let wait=0,slow=''
   for(let i=0;i<1900;i++){
     s.tick(.05,{})
     if(i%3===0)for(const w of s.crossers){
       if(!lote?.marks.includes(w.mark)||dist(w.p,pos)>144)continue
       if(w.dir!==w.initialDir)complete.add(w.mark)
     }
     for(const v of s.traffic){
       if(!v.e||!dentro(...v.p))continue
       const {r,to}=v.e
       ids.add(r.id)
       assert.ok(!r.local&&(!r.one||v.to===to),'Tráfico no autorizado en '+r.id)
       if(i%10)continue
       if(v.v>.4)cars.add(v)
       if((v.held||0)>wait){wait=v.held;slow=fp(v.p)+' en '+r.name}
       assert.ok(!parked.some(t=>t.lote===nombre&&dist(v.p,t.p)<5&&overlap(v.p,v.a,t)),
         'Solapamiento con un aparcado en '+fp(v.p))
     }
     if(i%9===0)for(const w of s.people)if(w.travelled>1.8)walkers.add(w)
   }
   console.log(fp(pos),cars.size,'coches',walkers.size,'peatones',f(wait),'s de espera máxima',slow)
 }
 console.log(ids.size,'vías con tráfico',complete.size,'de',lote?.marks.length??0,'pasos cruzados por peatones')
}

// A pie: cada acera es transitable de punta a punta, cada paso une las
// dos orillas y la acera sigue al otro lado de cada límite.
function walk(){
 let metres=0,gaps=0
 for(const r of lote.runs.values())for(const k of [-1,1]){
   const back=k<0?r.left:r.right
   if(!back)continue
   for(let t=1;t<r.length-1;t+=.5){
     const d=edge(r,t,k),out=outer(r,t,k)
     if(opening(r,t,k)||out-d<1.2)continue
     const p=r.at(t,k*(d+Math.min(1,(out-d)/2)))
     if(s.walkable(p))metres+=.5
     else{gaps++;if(process.argv.includes('--huecos'))console.log('hueco',r.id,k,t.toFixed(1),fp(p))}
   }
 }
 // El desembarco se comprueba hasta 0,6 m tras el bordillo, o hasta donde
 // llega la acera declarada si es más estrecha (Querol junto a Tárrega
 // tiene 0,8 m entre bordillo y fachada, como en la ortofoto).
 const fondo=(m,k)=>{
   const r=lote.runs.get(m.id),out=r&&outer(r,m.s,k)
   return out?Math.min(.6,Math.max(0,out-edge(r,m.s,k)-.3)):.6
 }
 for(const m of lote.marks)for(let d=m.enter-fondo(m,-1);d<=m.leave+fondo(m,1)+1e-9;d+=.3){
   const p=move(m.p,m.a,0,d)
   assert.ok(s.safe(p,.3),'Paso obstruido en '+fp(p))
 }
 // Empalmes a pie: de −6 m a +6 m del límite por cada acera compartida.
 let empalmes=0
 const vecinos=[]
 for(const r of lote.runs.values())for(const otro of Object.values(lotes)){
   const v=otro&&otro!==lote&&otro.runs.get(r.id)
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
         // Del lado propio, un corte es un fallo. Del lado del vecino se
         // anota: es su ámbito y no depende de este lote.
         if(x===r)assert.ok(libre,'Acera cortada en el empalme de '+r.id+' en '+fp(x.at(n,k*lo)))
         else if(!libre)vecinos.push(r.id+' en '+fp(x.at(n,k*lo)))
       }
       empalmes++
     }
   }
 }
 console.log(f(metres),'m de acera transitable',gaps,'puntos ocupados por mobiliario o coches',lote.marks.length,'pasos libres',empalmes,'aceras continuas en los límites')
 if(vecinos.length)console.log('Acera ocupada del lado del lote vecino, a menos de 6 m del límite:',vecinos.join(' · '))
 assert.ok(gaps<metres*.08)
}

// Cada local del lote conserva su llegada a pie y una ruta en coche desde
// el origen indicado en el guion, sin saltos. En los portales con
// aproximación prescrita se reserva el mismo radio que en el viaje rápido.
function shops(){
 const origen=at(...guion.origen)
 let n=0,largo=0
 for(const l of locales){
   if(!dentro(...l.p))continue
   n++
   if(l.walk){
     const radio=pinarDoors[l.id]||nordDoors[l.id] ? .6:.3
     assert.ok(s.safe(l.walk,.3)&&s.walkable(l.walk,radio),'Llegada a pie ocupada en '+l.id+' '+fp(l.walk))
   }
   const fin=s.net.snap(l.point??l.p,true),path=s.net.gps(fin)(origen)
   assert.ok(path.length>2,'Sin ruta a '+l.id)
   for(let i=1;i<path.length;i++)assert.ok(dist(path[i-1],path[i])<60,'Salto en la ruta a '+l.id)
   assert.ok(dist(path.at(-1),l.point??l.p)<40,'La ruta no llega a '+l.id)
   largo=Math.max(largo,path.reduce((t,p,j)=>j?t+dist(p,path[j-1]):0,0))
 }
 console.log(n,'locales del lote con llegada a pie libre y ruta desde el origen del guion. Ruta más larga',f(largo),'m')
 assert.ok(n>=guion.locales,n)
}

// Caminata real en la simulación, con la misma velocidad y la misma
// prueba de colisión que el mando. El guion proporciona puntos, no
// teletransportes entre tramos. El tráfico comparte la calle.
function paseo(){
 assert.ok(guion.paseos?.length,'Falta el itinerario de paseo de '+nombre)
 for(const [name,...path] of guion.paseos){
   s.resetTrafficClock()
   jump(s,{point:[-272,938],walk:path[0],look:yaw(path[0],path[1]),time:943})
   assert.ok(s.foot&&dist(s.foot,path[0])<.05&&s.walkable(s.foot),name+' · inicio en '+fp(path[0]))
   let travelled=0,steps=0
   for(let j=1;j<path.length;j++){
     let stalled=0
     const dest=path[j]
     while(dist(s.foot,dest)>.058){
       const p=s.foot.slice(),d=dist(p,dest)
       s.angle=yaw(p,dest)
       s.tick(.05,{up:true,pace:Math.min(4,d/.05)})
       assert.ok(s.foot&&s.walkable(s.foot),name+' · contacto en '+fp(p))
       const dl=dist(p,s.foot)
       stalled=dist(s.foot,dest)>=d-.005?stalled+1:0
       assert.ok(dl<=.201&&stalled<8&&++steps<30000,name+' · sin paso en '+fp(p))
       travelled+=dl
     }
   }
   console.log(name,f(travelled),'m a pie hasta',fp(s.foot))
 }
}

if(process.argv.includes('--paseo'))paseo()
else if(process.argv.includes('--trafico'))observe()
else if(process.argv.includes('--pie'))walk()
else if(process.argv.includes('--comercios'))shops()
else{
 const api=await initialize()
 await s.physics.select(async()=>api)
 try{
   s.net.nearby=()=>[]
   const lista=tests
   for(const test of lista)if(!solo||test[0]===solo)for(const car of ['gt','pinar','cala','serra'])drive(test,car)
 }finally{await s.physics.select(null)}
}
