// A full mission replay through the public simulation controls. Never set
// the player's coordinates, orientation, progress, records or velocity.
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {keepRight} from './carril.mjs'
import {simulation,yaw,diff,jobs} from '../src/sim.js'
import {survey,inlandPlan} from '../src/survey.js'
import {move,segment,dist,clamp} from '../src/geo.js'
import {steeringGain} from '../src/vehicles.js'
import {overlap} from '../src/contact.js'

const data=JSON.parse(await readFile('data/benicassim.json'))
const dt=1/60

// Al salir de un sentido único a una calle de doble sentido, colocarse ya a
// la derecha en la boca. Por el centro se corta el paso a quien gira en ella.
function mouths(s,path){
 const middle=(a,b)=>s.net.snap(a.map((n,j)=>(n+b[j])/2)).e.r
 for(let i=1;i<path.length-1;i++){
   const {e,d}=s.net.snap(path[i])
   if(d>.05||Math.min(dist(path[i-1],path[i]),dist(path[i],path[i+1]))<3)continue
   const before=middle(path[i-1],path[i]),after=middle(path[i],path[i+1])
   if(!before.one||after.one||after.w<5.4)continue
   const q=move(path[i],yaw(path[i-1],path[i]),0,Math.min(1.66,e.r.w*.24))
   if(s.safe(q,s.vehicle.size[1]+.28))path[i]=q
 }
}

// Dos coches parados de cara pueden cederse el paso para siempre. Como al
// volante, se sigue despacio si la carrocería entera, con 12 cm de margen a
// cada lado, libra al otro a lo largo de los próximos 9 m de la ruta.
function roomToPass(s,other,path,i,from){
 const [length,width]=s.vehicle.size,size=[length,width+.12]
 let p=from
 for(let k=i+1,left=9;k<path.length&&left>0;k++){
   const a=yaw(p,path[k]),d=Math.min(left,dist(p,path[k]))
   for(let j=0;j<=d;j+=.3)if(overlap(move(p,a,j),a,other,size))return false
   left-=d;p=path[k]
 }
 return true
}
function play(map,car,traffic=false){
 const records={},s=simulation(map,()=>{},records,{id:car}),stamps=s.culture.pass
 if(!traffic)s.net.nearby=()=>[]
 let onFoot=0,driven=0
 function tick(keys={}){
   s.tick(dt,keys)
   if(s.foot)onFoot+=Math.abs(s.speed)*dt
   else driven+=Math.abs(s.speed)*dt
 }
 function approach(p,r=.22){
   const pos=()=>s.room?.p||s.foot
   const limit=dt*60*(dist(pos(),p)*1.1+12)
   for(let time=0;time<limit;time+=dt){
     const gap=dist(pos(),p)
     if(gap<=r)return
     const error=diff(yaw(pos(),p),s.angle)
     const steer=error-s.steer*.16
     tick({up:Math.abs(error)<Math.min(.48,gap*.56),left:steer<-.025,right:steer>.025})
   }
   assert.fail('Sin acceso desde '+pos()+' hasta '+p)
 }
 function interact(id,...answers){
   assert.equal(s.culture.nearby()?.[0],id,'Objetivo '+id+' en '+(s.room?.p||s.foot))
   assert.ok(s.culture.act())
   for(const i of answers){
     assert.ok(s.dialog)
     s.choose(i)
   }
   assert.ok(!s.dialog)
 }
 function walkIn(place,until){
   interact('enter')
   assert.equal(s.room.place.id,place)
   approach(s.room.place.host,until)
 }
 function drive(){
   const path=s.route.filter((v,j,arr)=>!j||dist(v,arr[j-1])>.05)
   if(traffic){keepRight(s,path);mouths(s,path)}
   const start=s.step,end=path.at(-1),v=s.vehicle
   let i=0
   assert.ok(!s.foot&&path.length>2)
   for(let j=0;j<18000&&s.step===start;j++){
     while(i<path.length-2&&segment(...s.car,path[i],path[i+1]).d>=segment(...s.car,path[i+1],path[i+2]).d)i++
     const q=segment(...s.car,path[i],path[i+1])
     let target=Math.min(11,Math.sqrt(Math.max(0,14*(dist(s.car,end)-2))))
     let length=dist([q.x,q.z],path[i+1])
     for(let k=i+1;k<path.length-1&&length<19;k++){
       const angle=diff(yaw(path[k],path[k+1]),yaw(path[k-1],path[k]))
       if(Math.abs(angle)>.44)target=Math.min(target,Math.sqrt(12+10*Math.max(0,length-6)))
       length+=dist(path[k],path[k+1])
     }
     let aim=[q.x,q.z],ahead=clamp(s.speed*.39,3.2,5)
     for(let k=i+1;k<path.length;k++){
       const d=dist(aim,path[k])
       if(ahead<d){aim=aim.map((x,n)=>x+(path[k][n]-x)*ahead/d);break}
       ahead-=d;aim=path[k]
     }
     if(Math.abs(s.steer)>.35||Math.abs(diff(yaw(s.car,aim),s.angle))>.34)target=Math.min(target,3.8)
     if(traffic)for(const other of s.traffic){
       const gap=dist(s.car,other.p)
       if(gap>24)continue
       const a=diff(yaw(s.car,other.p),s.angle)
       const along=gap*Math.cos(a),across=gap*Math.sin(a)
       if(along<=1||Math.abs(across)>2.04)continue
       if(s.speed<1.6&&other.v<.1&&Math.cos(other.a-s.angle)<-.85&&roomToPass(s,other,path,i,[q.x,q.z])){
         target=Math.min(target,1.25);continue
       }
       const pace=Math.max(0,other.v*Math.cos(other.a-s.angle))
       const wanted=pace+(along-6.65)*1.21
       target=Math.min(target,Math.max(0,wanted))
     }
     const curvature=2*Math.sin(diff(yaw(s.car,aim),s.angle))/Math.max(.7,dist(s.car,aim))
     const turn=curvature*Math.max(1/steeringGain(v,s.speed),s.speed/v.yaw)-s.steer
     tick({up:s.speed<target,brake:s.speed>target+.36,right:turn>.05,left:turn<-.05})
     assert.ok(!s.damage,'Daño en '+i+' · '+s.car)
   }
   assert.notEqual(s.step,start,'Fin de conducción en '+s.car+' · '+i)
 }
 s.start(5)
 walkIn('estacion',2)
 interact('talk',0)
 approach([4.52,-1.34])
 interact('locker',1)
 assert.equal(s.step,3)
 s.toggle();assert.ok(!s.room&&s.foot)
 approach(s.car,3.8);s.toggle()
 drive()
 s.toggle();assert.ok(s.foot)
 for(const q of s.route.slice(1))approach(q,.16)
 walkIn('teatre',1.85)
 interact('delivery',0)
 assert.equal(s.job,-1)
 s.start(6)
 walkIn('teatre',1.86)
 interact('talk',0)
 approach([-1.89,5.06]);interact('lights',2,0,1,0)
 assert.equal(s.job,-1)
 for(let i=0;i<120;i++)tick()
 assert.equal(s.room.opened,1)
 s.start(7)
 walkIn('moll',1.97)
 interact('talk',0)
 for(const p of [[1.94,3.54],[2.13,-4.73],[0,-6.25]])approach(p)
 interact('cima')
 approach([-4.59,-.84]);interact('poble')
 for(const p of [[-2.27,1.04],[2.13,1.12],[4.63,-.52]])approach(p)
 interact('mar');assert.equal(s.job,-1)
 assert.equal(stamps.size,3)
 assert.deepEqual(Object.keys(records),['5','6','7'])
 return {coche:car,entorno:map.street?'Residencial':'Terrazas',tráfico:traffic,aPie:+onFoot.toFixed(2),alVolante:+driven.toFixed(2),
  sellos:stamps.size,...Object.fromEntries(Object.entries(records).map(([k,v])=>[jobs[k].title,v]))}
}
data.street=survey(data)
const cars=['gt','cala','serra','pinar']
const trafficOnly=process.argv.includes('--trafico')
const results=cars.map(v=>play(data,v,trafficOnly))
const other={...data,street:null,inland:inlandPlan(data)}
if(!trafficOnly)results.push(play(other,'gt'))
console.table(results)
