// Recorre en bici, sin navegador, los carriles y paseos del mapa y dice
// dónde se para. Solo usa los mandos: pedal, freno y manillar.
//   node scripts/bici.mjs [texto del nombre]
import {readFile} from 'node:fs/promises'
import {simulation,yaw} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {dist,diff,segment} from '../src/geo.js'
import {ahead} from '../src/pursuit.js'
import {curvature} from '../src/bici.js'

const map=JSON.parse(await readFile('data/benicassim.json','utf8'))
map.street=survey(map)
const s=simulation(map),only=process.argv[2]
s.net.nearby=()=>[]
export function pilot(s,path,i,q,speed){
 const aim=ahead(path,i,q,1.6+s.speed*.55),turn=diff(yaw(s.car,aim),s.angle)
 const need=2*Math.sin(turn)/Math.max(.6,dist(s.car,aim))/curvature(s.speed)
 const target=Math.min(speed,Math.max(1.4,speed*(1-Math.min(.85,Math.abs(turn)*1.1))))
 return {up:s.speed<target?1:0,down:s.speed>target+.7?1:0,right:Math.max(0,Math.min(1,need)),left:Math.max(0,Math.min(1,-need))}
}
function ride(path){
 s.free();s.own(true);s.travel(20);s.time=605;s.people=[];s.traffic=[];s.extras=[];s.crossers.length=0;s.parked.length=0
 s.car=path[0].slice();s.angle=yaw(path[0],path[1]);s.speed=0
 let i=0,still=0,metres=0,t=0
 while(dist(s.car,path.at(-1))>1.6&&t<length(path)/1.2+20){
   while(i<path.length-2&&segment(...s.car,path[i],path[i+1]).d>=segment(...s.car,path[i+1],path[i+2]).d)i++
   const before=s.car
   s.tick(1/30,pilot(s,path,i,segment(...s.car,path[i],path[i+1]),6))
   t+=1/30;metres+=dist(before,s.car)
   still=dist(before,s.car)<.004?still+1:0
   if(still>45)return {fin:false,metres,at:s.car}
 }
 return {fin:t<length(path)/1.2+20,metres,media:metres/t*3.6}
}
// Unir los tramos que comparten extremo y nombre antes de recorrerlos.
const near=(a,b)=>dist(a,b)<.3
function chains(list){
 const rest=list.map(r=>r.p.slice()),out=[]
 while(rest.length){
   let p=rest.pop(),again=true
   while(again){
     again=false
     for(const [i,q] of rest.entries()){
       if(near(p.at(-1),q[0]))p=[...p,...q.slice(1)]
       else if(near(p.at(-1),q.at(-1)))p=[...p,...q.slice(0,-1).reverse()]
       else if(near(p[0],q.at(-1)))p=[...q,...p.slice(1)]
       else if(near(p[0],q[0]))p=[...q.slice(1).reverse(),...p]
       else continue
       rest.splice(i,1);again=true;break
     }
   }
   out.push(p)
 }
 return out.sort((a,b)=>length(b)-length(a))
}
const length=p=>p.slice(1).reduce((n,q,i)=>n+dist(p[i],q),0)
const inTown=r=>r.p.every(p=>p[0]>-1700&&p[1]>-2300&&p[1]<4400)
const groups={
 'Carril bici':map.roads.filter(r=>r.kind==='cycleway'),
 'Vía Verde':map.roads.filter(r=>/V[ií]a Verd/i.test(r.name)),
 'Paseo':map.roads.filter(r=>r.walk&&/Passeig|Paseo/i.test(r.name)&&r.kind!=='steps'),
 'Peatonal':map.roads.filter(r=>r.kind==='pedestrian')
}
for(const [name,list] of Object.entries(groups)){
 if(only&&!name.toLowerCase().includes(only.toLowerCase()))continue
 const lines=chains(list.filter(inTown)).filter(p=>length(p)>15)
 let total=0,done=0
 const stops=[]
 // Ida y vuelta en los tramos largos; los cortos, solo de ida.
 for(const p of lines)for(const path of length(p)>120?[p,[...p].reverse()]:[p]){
   total+=length(path)
   const r=ride(path)
   done+=r.fin?length(path):Math.min(r.metres,length(path))
   if(!r.fin)stops.push((r.at||s.car).map(n=>n.toFixed(1)).join(',')+' ('+Math.round(r.metres)+' de '+Math.round(length(path))+' m)')
 }
 console.log(name+': '+lines.length+' trazas, '+Math.round(total)+' m, '+Math.round(100*done/total)+' % recorrido')
 for(const t of stops)console.log('   se para en '+t)
}
