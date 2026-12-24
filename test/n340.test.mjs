import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dist,move,segment,yaw} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {runningLane} from '../src/viario/traffic.js'
import {trazado} from '../src/viario/carretera/trazado.js'
import {encadena,calzadas,libres} from '../src/viario/carretera/tronco.js'
import {bionda,barrera,barandilla,solidoLineal} from '../src/viario/carretera/barreras.js'
import {vista as alta} from '../src/viario/carretera/vista.js'
import {paso,cotaPuente,cercaParreta,obra,enVano,muretes} from '../src/viario/n340/nivel.js'
import {sueloN340,matorral} from '../src/viario/n340/terreno.js'
import {puente,bajoPuente,norteTronco,surTronco,ramales} from '../src/viario/n340/trazas.js'
import {ramalesH,ramalesMenores,anilloH,anilloP,brazosH,brazosP} from '../src/viario/n340/secciones.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const {viario:{n340},height}=map.street=survey(map)
const juego=simulation(map),run=id=>n340.runs.get(id),arista=id=>juego.net.edges.find(e=>e.r.id===id)

test('Piezas de carretera: el eje conserva la distancia y las defensas siguen la curva',()=>{
 const e=trazado([[0,0],[30,0],[50,20],[50,60]])
 for(let s=0;s<=e.length;s+=.5){
   const q=e.project(...e.at(s,2.5));assert.ok(Math.abs(q.d-2.5)<.75,s+': '+q.d)
   if(s)assert.ok(dist(e.at(s,3),e.at(s-.5,3))<1.3)
 }
 const caras=[],v=alta({height:()=>2,batch:{add:(f,c,...n)=>assert.ok(n.every(Number.isFinite))},plants:{},props:{}},undefined,{quad:(...q)=>caras.push(q),tri:(...q)=>caras.push(q)})
 for(const f of [bionda,barrera,barandilla])f(v,e,{d:3})
 assert.ok(caras.length>100&&caras.every(q=>q.slice(0,3).flat().every(Number.isFinite)))
 assert.ok(solidoLineal(e,{d:3}).every(p=>p.length===4))
 // Las vías se unen aunque alguna venga dibujada al revés, y un cruce abre el borde.
 const u=encadena([{p:[[0,10],[0,0]]},{p:[[0,10],[0,30]]},{p:[[0,60],[0,30]]}])
 assert.deepEqual(u.p,[[0,0],[0,10],[0,30],[0,60]])
 assert.equal(libres(u,5,calzadas([{p:[[-20,40],[20,40]],w:6}])).length,2)
})

test('N-340 · el puente libra la Parreta y cada nivel conserva su altura',()=>{
 const r=run(bajoPuente);let n=0
 for(let t=0;t<=r.length;t+=.3){
   const p=r.at(t);if(Math.abs(paso.d(...p))>paso.semi)continue
   const u={e:arista(puente),p},v={e:arista(bajoPuente),p}
   assert.ok(juego.bridge.different(u,v)&&juego.bridge.different(v,u))
   assert.ok(juego.bridge.allows(p,1.18,v)&&juego.bridge.under(v)&&!juego.bridge.under(u))
   assert.ok(juego.bridge.heightFor(u)(...p)-juego.bridge.heightFor(v)(...p)>5.4);n++
 }
 assert.ok(n>30)
 for(const id of [puente,bajoPuente]){
   juego.free();juego.car=run(bajoPuente).at(run(bajoPuente).project(...paso.at(0,0)).s);juego.foot=null
   juego.bridge.travel(arista(id).r)
   assert.equal(juego.net.snap(juego.car).e.r.id,id);assert.equal(juego.bridge.high(juego),id===puente)
 }
})

test('N-340 · al entrar y salir del puente las cuatro ruedas apoyan sin escalón',()=>{
 for(const k of [-1,1]){
   const rampa=arista(k<0?norteTronco:surTronco),m=paso.l/2
   const e=[rampa,arista(puente)].map(e=>({e}))
   for(const d of [-4.4,-1.8,1.8,4.4]){
     juego.car=paso.at(k*(m+6),d);juego.foot=null;juego.bridge.travel(rampa.r)
     for(let n=-120;n<=120;n++){
       const t=k*(m+Math.abs(n)*.1-6);juego.car=paso.at(t,d);juego.bridge.update()
       const otro={p:juego.car,e:e[Math.abs(t)<m?1:0].e}
       assert.ok(!juego.bridge.different(juego,otro))
       const H=juego.bridge.heightFor(juego),y=u=>H(...paso.at(t+u,d))
       assert.ok(Math.abs(y(.9)+y(-.9)-2*y(0))<.055,'Salto en '+t+','+d)
     }
   }
 }
})

test('N-340 · ramales y rotondas se recorren en sus sentidos sin saltos ni tropiezos',()=>{
 let n=0
 for(const id of [norteTronco,surTronco,...ramalesH,...ramalesMenores,...anilloH,...anilloP,...brazosH,...brazosP]){
   // Los ramales menores van sobre el relieve general, más empinado en la gasolinera.
   const u=run(id),tope=ramalesMenores.includes(id)?.11:.075
   for(const e of juego.net.edges.filter(e=>e.r.id===id))for(const from of e.r.one?[e.from]:[e.from,e.to]){
     const a=yaw(from.p,(from===e.from?e.to:e.from).p),d=runningLane(e,from,.75),y=[]
     for(let i=0;i<=e.l;i+=.5){
       const p=move(from.p,a,i,d);assert.ok(juego.safe(p,1.02),id+' en '+p)
       const H=juego.bridge.heightFor({e,p});y.push(H(...p))
     }
     for(let i=1;i<y.length;i++)assert.ok(Math.abs(y[i]-y[i-1])<tope,`${id} sube ${y[i]-y[i-1]} en ${move(from.p,a,i/2,d)}`)
     n++
   }
   assert.ok(u.length>0)
 }
 assert.ok(n>80)
})

test('N-340 · el GPS toma cada ramal del enlace y pasa por debajo o por encima según el destino',()=>{
 for(const id of ramalesH){
   const r=run(id),via=map.roads.find(t=>t.id===id),m=r.length/2,f=Math.min(3,m*.8)
   for(const k of via.one?[1]:[1,-1]){
     const a=r.at(m-k*f),b=r.at(m+k*f),ruta=juego.net.gps(juego.net.snap(b,true))(a)
     const l=ruta.slice(1).reduce((t,p,i)=>t+dist(p,ruta[i]),0)
     assert.ok(l<=2*f+1,'Rodeo en '+id)
   }
 }
 const pisa=(ruta,id)=>{const r=run(id),c=r.at(r.length/2);return ruta.some((p,i)=>i&&segment(...c,ruta[i-1],p).d<.6)}
 const desde=(a,b)=>juego.net.gps(juego.net.snap(b,true))(a)
 const recto=desde([-1334.9,2920],[-1366.5,3270])
 assert.ok(pisa(recto,puente))
 const bajo=desde([-1240,3036],[-1480,3145])
 assert.ok(pisa(bajo,bajoPuente))
})

test('N-340 · la malla fina del terreno cierra con las celdas de seis metros',()=>{
 // Cada arista del borde de una celda aparece en la vecina: no quedan rendijas.
 const caras=[],capa={tri:(...q)=>caras.push(q.slice(0,3)),quad(){}}
 let finas=0
 for(let x=-1440;x<-1260;x+=6)for(let z=2994;z<3180;z+=6){
   const antes=caras.length
   if(!sueloN340(capa,x,z,'#fff',height)){
     const p=(u,v)=>[u,height.lecho(u,v)-.23,v]
     caras.push([p(x,z),p(x,z+6),p(x+6,z+6)],[p(x,z),p(x+6,z+6),p(x+6,z)])
   }else finas+=caras.length>antes
 }
 assert.ok(finas>200)
 assert.ok(caras.every(([a,b,c])=>(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0])<=0),'Triángulo del revés')
 // Sin huecos: fuera de las plataformas, todo punto tiene suelo encima o debajo.
 const celdas=new Map()
 for(const t of caras){
   const [x,z]=[0,2].map(k=>(t[0][k]+t[1][k]+t[2][k])/3)
   for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const k=Math.floor(x/6)+i+','+(Math.floor(z/6)+j);if(!celdas.has(k))celdas.set(k,[]);celdas.get(k).push(t)}
 }
 const dentro=([a,b,c],x,z)=>{const s=(p,q)=>(q[0]-p[0])*(z-p[2])-(q[2]-p[2])*(x-p[0]),[u,v,w]=[s(a,b),s(b,c),s(c,a)];return u>=-1e-6&&v>=-1e-6&&w>=-1e-6||u<=1e-6&&v<=1e-6&&w<=1e-6}
 for(let x=-1430.3;x<-1270;x+=1.7)for(let z=3003.4;z<3170;z+=1.7){
   if(obra.dentro(x,z)||enVano(x,z)||obra.cerca(x,z)?.some(h=>h.e<.1))continue
   assert.ok(celdas.get(Math.floor(x/6)+','+Math.floor(z/6))?.some(t=>dentro(t,x,z)),'Hueco en '+x.toFixed(1)+','+z.toFixed(1))
 }
})

test('N-340 · el terreno ajustado queda dentro del enlace y se une al natural sin escalón',()=>{
 for(let x=-1700;x<=-1150;x+=5)for(let z=2860;z<3440;z+=5){
   if(cercaParreta(x,z)&&cercaParreta(x-5,z)&&cercaParreta(x+5,z)&&cercaParreta(x,z-5)&&cercaParreta(x,z+5))continue
   if(!cercaParreta(x,z))continue
   assert.ok(Math.abs(height(x,z)-height.natural(x,z))<.25,x+','+z+': '+(height(x,z)-height.natural(x,z)))
 }
 // Donde no hay muro, la tierra arranca a ras de la carretera.
 const e=obra.lista.find(c=>c.nombre==='Parreta').eje
 for(let t=30;t<330;t+=2)for(const k of [-1,1]){
   const [x]=e.at(t);if(muretes.some(([l,a,b])=>l===k&&x<a+1.5&&x>b-1.5)||x<-1341&&x>-1361)continue
   const [p,q]=[4.8,5.05].map(d=>height(...e.at(t,k*d)))
   assert.ok(Math.abs(p-q)<.2,'Resalte sin muro en '+e.at(t,k*5)+': '+(q-p))
 }
 for(const {eje,z} of ramales)assert.ok(Math.abs(height(...eje.at(eje.length/2))-z(eje.at(eje.length/2)[1]))<.6)
 assert.ok(cotaPuente(0)>25)
})

test('N-340 · los taludes comparten la luz entre celdas y las matas dejan libre la calzada',()=>{
 const capa={p:[],luces:[],tri(...q){for(const v of q.slice(0,3))this.p.push(...v)},quad(){}},vistas=new Map()
 for(let x=-1344;x<-1308;x+=6)for(let z=3060;z<3120;z+=6)sueloN340(capa,x,z,'#fff',height)
 for(const [i,...n] of capa.luces)n.forEach((v,k)=>{
   assert.ok(Math.abs(Math.hypot(...v)-1)<1e-6&&v[1]>.4)
   const c=capa.p.slice(3*(i+k),3*(i+k)+3).map(q=>q.toFixed(3)).join()
   if(vistas.has(c))assert.deepEqual(v,vistas.get(c),'Costura en '+c);else vistas.set(c,v)
 })
 assert.ok(vistas.size>300)
 let n=0,semilla=1;const azar=()=>(semilla=semilla*16807%2147483647)/2147483647
 for(let x=-1410;x<-1290;x+=6)for(let z=3000;z<3180;z+=6)matorral(x,z,height,azar,(u,y,v,h)=>{
   n++;assert.ok(!obra.dentro(u,v)&&Math.abs(y+.3-height(u,v))<.01&&h<1.4)
 })
 assert.ok(n>20)
})
