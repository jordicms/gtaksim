import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dist,move,segment,yaw} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {runningLane} from '../src/viario/traffic.js'
import {sueloN340} from '../src/viario/n340/terreno.js'
import {paso,puenteHospital as puente,rampasHospital,bajoHospital as bajo,calleHospital,calle,obra,enVano} from '../src/viario/n340/hospital.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const {viario:{n340},height}=map.street=survey(map)
const juego=simulation(map),run=id=>n340.runs.get(id),arista=id=>juego.net.edges.find(e=>e.r.id===id)

test('Hospital · la N-340 pasa por encima de Santa Àgueda y cada nivel conserva su altura',()=>{
 let n=0
 for(let t=0;t<=run(bajo).length;t+=.3){
   const p=run(bajo).at(t);if(Math.abs(paso.d(...p))>paso.semi)continue
   const u={e:arista(puente),p},v={e:arista(bajo),p}
   assert.ok(juego.bridge.different(u,v)&&juego.bridge.different(v,u))
   assert.ok(juego.bridge.allows(p,1.18,v)&&juego.bridge.under(v)&&!juego.bridge.under(u))
   // 3,8 m libres bajo 75 cm de tablero.
   assert.ok(juego.bridge.heightFor(u)(...p)-juego.bridge.heightFor(v)(...p)>4.55);n++
 }
 assert.ok(n>30)
 for(const id of [puente,bajo]){
   juego.free();juego.car=run(bajo).at(run(bajo).project(...paso.at(0,0)).s);juego.foot=null
   juego.bridge.travel(arista(id).r)
   assert.equal(juego.net.snap(juego.car).e.r.id,id);assert.equal(juego.bridge.high(juego),id===puente)
 }
})

test('Hospital · la calle y la nacional se recorren en los dos sentidos sin saltos ni tropiezos',()=>{
 for(const id of [...calleHospital,...rampasHospital,puente])for(const e of juego.net.edges.filter(e=>e.r.id===id))for(const from of [e.from,e.to]){
   const a=yaw(from.p,(from===e.from?e.to:e.from).p),d=runningLane(e,from,.75),y=[]
   for(let i=0;i<=e.l;i+=.5){
     const p=move(from.p,a,i,d);assert.ok(juego.safe(p,1.02)||id===puente,id+' en '+p)
     if(id===puente)assert.ok(juego.bridge.allows(p,1.18,{e,p}))
     y.push(juego.bridge.heightFor({e,p})(...p))
   }
   for(let i=1;i<y.length;i++)assert.ok(Math.abs(y[i]-y[i-1])<.075,`${id} sube ${y[i]-y[i-1]} en ${move(from.p,a,i/2,d)}`)
 }
 const m=paso.l/2
 for(const k of [-1,1])for(const d of [-1.8,1.8])for(let t=m-5;t<m+5;t+=.1){
   const H=t<m?juego.bridge.heightFor({e:arista(puente),p:paso.at(k*t,d)}):height,G=t+.1<m?H:height
   assert.ok(Math.abs(H(...paso.at(k*t,d))-G(...paso.at(k*(t+.1),d)))<.03,'Escalón en '+k*t)
 }
})

test('Hospital · el GPS cruza por debajo y el terreno cierra sin huecos',()=>{
 const a=calle.at(3),b=calle.at(calle.length-5),ruta=juego.net.gps(juego.net.snap(b,true))(a)
 const c=run(bajo).at(run(bajo).length/2)
 assert.ok(ruta.some((p,i)=>i&&segment(...c,ruta[i-1],p).d<.6))
 assert.ok(ruta.slice(1).reduce((t,p,i)=>t+dist(p,ruta[i]),0)<calle.length+8)
 const caras=[],capa={tri:(...q)=>caras.push(q.slice(0,3)),quad(){}}
 for(let x=-1188;x<-1056;x+=6)for(let z=-906;z<-714;z+=6)if(!sueloN340(capa,x,z,'#fff',height)){
   const p=(u,v)=>[u,height.lecho(u,v)-.23,v]
   caras.push([p(x,z),p(x,z+6),p(x+6,z+6)],[p(x,z),p(x+6,z+6),p(x+6,z)])
 }
 const celdas=new Map()
 for(const t of caras){
   const [x,z]=[0,2].map(k=>(t[0][k]+t[1][k]+t[2][k])/3)
   for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const k=Math.floor(x/6)+i+','+(Math.floor(z/6)+j);if(!celdas.has(k))celdas.set(k,[]);celdas.get(k).push(t)}
 }
 const dentro=([a,b,c],x,z)=>{const s=(p,q)=>(q[0]-p[0])*(z-p[2])-(q[2]-p[2])*(x-p[0]),[u,v,w]=[s(a,b),s(b,c),s(c,a)];return u>=-1e-6&&v>=-1e-6&&w>=-1e-6||u<=1e-6&&v<=1e-6&&w<=1e-6}
 for(let x=-1170.3;x<-1070;x+=1.7)for(let z=-890.4;z<-730;z+=1.7){
   if(obra.dentro(x,z)||enVano(x,z)||obra.cerca(x,z)?.some(h=>h.e<.1))continue
   assert.ok(celdas.get(Math.floor(x/6)+','+Math.floor(z/6))?.some(t=>dentro(t,x,z)),'Hueco en '+x.toFixed(1)+','+z.toFixed(1))
 }
 // Fuera de la obra el terreno es el de siempre.
 for(let x=-1185;x<=-1055;x+=4)for(const z of [-914.9,-705.1])assert.ok(Math.abs(height(x,z)-height.natural(x,z))<.05,x+','+z)
 for(let z=-915;z<=-705;z+=4)for(const x of [-1184.9,-1055.1])assert.ok(Math.abs(height(x,z)-height.natural(x,z))<.05,x+','+z)
})
