import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dist,move,segment,buildingIndex,yaw} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {initialize} from '../src/rapier.js'
import {body,contacts,overlap} from '../src/contact.js'
import {following,sweptClear,priorities} from '../src/traffic.js'
import {simulation} from '../src/sim.js'
import {nacional,ferrocarril,cotaN,cotaCV} from '../src/viario/d1/rasante.js'
import {edge,outer,opening,rise} from '../src/viario/curbs.js'
import {escala,vuelos,semiancho} from '../src/viario/d1/escalera.js'
import {puentes} from '../src/viario/d1/puentes.js'
import {liberaCalzada} from '../src/viario/d1/bodega.js'
import {committedExit,runningLane,signalDistance} from '../src/viario/traffic.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const {viario:{d1},height}=map.street=survey(map)
const run=id=>d1.runs.get(id)
const ejes=[[170245644,nacional,cotaN],[23926801,ferrocarril,cotaCV]]
const game=simulation(map)
const cerca=(u,v,e=.001)=>assert.ok(Math.abs(u-v)<e,u+' y '+v+' difieren más de '+e)

test('D1 · rasantes independientes, apoyos enrasados y continuidad de las rampas',()=>{
 for(const [id,p,cota] of ejes){
   const o=run(id)
   assert.ok(o.deck)
   for(const k of [-1,1])for(const d of [-3,0,3]){
     const t=k*p.l/2
     cerca(dist(p.at(t,d),o.at(t+p.l/2,d)),0)
     cerca(cota(t),height(...p.at(t,d)),.025)
   }
   assert.ok(cota(0)-height(...p.at(0,0))>(p===nacional?5.4:7.3))
 }
 // Un talud de enlace no puede convertirse en una rampa transversal
 // bajo un carril. Se comprueba cada medio metro del eje ejecutado.
 for(const r of d1.runs.values())if(!r.deck){
   for(let i=0;i<r.length-.5;i+=.5){
     const u=r.at(i),v=r.at(i+.5)
     const g=2*Math.abs(height(...u)-height(...v))
     assert.ok(g<.105,r.id+' en '+u+' pendiente '+g)
   }
 }
})

test('D1 · La Comba conserva asfalto bajo el STOP y avisa de ambas curvas a 20',()=>{
 const ramal=run(586081318),cv=run(24030353)
 for(const p of [[-1494.2,491.72],[-1490.9,493.49],[-1490.83,493.72],[-1490.1,480.61]]){
   assert.ok(map.street.pavement(p)>0&&map.street.pavement(p)<.01,'Firme en '+p)
   assert.ok(game.walkable(p,.32))
 }
 for(const p of [[-1498,495.4],[-1490,476.5]])assert.equal(map.street.pavement(p),0,'Sin asfaltar '+p)
 const poste=d1.sites.find(t=>t.detail==='stop'&&dist(t.p,ramal.stop)<6)
 assert.ok(poste&&Math.cos(poste.a-ramal.angle(4.65))<-.97)
 assert.ok(cv.project(...poste.p).offset<-cv.w/2)
 for(const [detalle,r,k] of [['bend20R',ramal,1],['bend20L',run(1553629398),-1]]){
   const f=d1.sites.filter(t=>t.detail===detalle)
   assert.equal(f.length,1,detalle)
   const {p,a}=f[0],u=r.project(...p)
   assert.ok(k*u.offset>r.w/2&&k*Math.cos(a-r.angle(u.s))>.98)
 }
 for(const d of ['chevronR','chevronL'])assert.ok(d1.sites.some(t=>t.kind==='panel'&&t.detail===d))
 const defensa=d1.defensas.filter(t=>t.baranda).at(-1)
 assert.ok(dist(defensa.q,poste.p)>2&&dist(defensa.q,poste.p)<4)
})

test('D1 · salida de La Comba, parada obligatoria y dos destinos de la CV sin bloquear la entrada',()=>{
 const s=simulation(map),r=run(586081318),cv=run(24030353)
 const e=s.net.edges.find(t=>t.r.id===r.id&&dist(t.to.p,r.p[3])<.01)
 const from=e.to,to=e.from,a=yaw(from.p,to.p),offset=runningLane(e,from,.39)
 const entrada=s.net.edges.find(t=>t.r.id===r.id&&dist(t.from.p,r.p[0])<.01)
 assert.equal(signalDistance([],{e:entrada,from:entrada.from,to:entrada.to,p:entrada.from.p,v:1},0),Infinity)
 s.net.nearby=()=>[]
 for(const puente of [true,false]){
   s.garage.id='pinar'
   s.free()
   s.travel(s.net.snap([-1543.4,479.14],true))
   const v={p:move(from.p,a,.4,offset),e,a,from,to,offset,v:6,pace:9,seed:.39}
   s.traffic=[v]
   // Elegir sólo el destino. El avance, la espera y la incorporación
   // los resuelve el mismo tráfico que se encuentra en la partida.
   s.diversions.choice=(v,ls,rng,choose)=>ls.find(l=>l.e.r.id===cv.id&&(l.next.p[1]>r.p[0][1])===puente)||choose(ls,rng)
   let parada=0,espera
   for(let i=0;i<600;i++){
     s.tick(1/60,{})
     if(v.atStop?.since&&v.v<.15){
       parada++
       espera??=v.p.slice()
       assert.equal(v.v,0)
       cerca(dist(v.p,espera),0)
       assert.ok(cv.project(...v.p).offset<-cv.w/2-2.44)
     }
     if(puente){
       const [l,w]=s.vehicle.size
       for(const u of [-l,l])for(const d of [-w,w])
         assert.ok(cv.project(...move(v.p,v.a,u,d)).offset<0,'Invade el contrario en '+v.p)
     }
     if(v.e.r.id===cv.id&&dist(v.p,r.p[0])>9)break
   }
   assert.ok(parada>=42,'Detención de '+parada+' pasos')
   assert.equal(v.e.r.id,cv.id)
   assert.ok(dist(v.p,r.p[0])>9&&v.v>1)
   assert.equal(v.p[1]>r.p[0][1],puente)
 }
})

test('D1 · los tres caminos rodean las naves completas y se recorren a pie en ambos sentidos',()=>{
 const s=simulation(map),huella=buildingIndex(map.buildings)
 const ids=[586081320,586081321,1224562142]
 assert.ok(huella(-1506,393.72,.32),'Falta la nave de la cantera')
 assert.ok(d1.footpaths.get(ids[1]).includes(d1.footpaths.get(ids[0])[0]))
 s.free()
 s.goldRun=true;s.traffic=[];s.net.nearby=()=>[]
 s.car=[-270,938]
 for(const id of ids){
   const ruta=d1.footpaths.get(id),bandas=d1.tierra.filter(b=>b.id===id)
   assert.equal(bandas.length,ruta.length-1)
   assert.ok(!s.net.edges.some(e=>e.r.id===id))
   for(const {l,banda:[a,b,c,d]} of bandas){
     const n=Math.ceil(l/.1)
     for(let j=0;j<=n;j++){
       const lado=(p,q)=>p.map((x,k)=>x+(q[k]-x)*j/n)
       const u=lado(a,b),v=lado(d,c),w=dist(u,v),dir=yaw(u,v)
       assert.ok(w>=1.35&&w<=3.55)
       for(const radio of [.01,.32,w/2,w-.32,w-.01]){
         const t=move(u,dir,radio)
         assert.ok(!huella(...t,.01),'Roce con un volumen en '+t)
         assert.ok(d1.pavement(...t)>=.018,'Firme ausente en '+t)
         if(radio>=.32&&radio<=w-.32)assert.ok(s.walkable(t,.32),'Borde interrumpido en '+t)
       }
     }
   }
   s.foot=ruta[0].slice()
   for(const q of [...ruta.slice(1),...ruta.slice(0,-1).reverse()]){
     const n=Math.ceil(dist(s.foot,q)/.2)
     for(let j=0;j<n+2&&dist(s.foot,q)>.005;j++){
       s.angle=yaw(s.foot,q)
       s.tick(.05,{up:true,pace:Math.min(4,dist(s.foot,q)/.05)})
       assert.ok(s.walkable(s.foot),'Choque en '+s.foot)
     }
     assert.ok(dist(s.foot,q)<=.005,'No se llega a '+q+' desde '+s.foot)
   }
 }
 // El trozo norte continúa en la misma recta de la casilla contigua.
 const final=d1.footpaths.get(ids[1]).at(-1)
 cerca(final[1],360)
 assert.deepEqual(final,d1.overrides.get(ids[1])[3][0])
 const caseta=d1.footpaths.get(ids[2])
 assert.deepEqual(caseta.at(-1),map.roads.find(r=>r.id===ids[2]).p[3])
 assert.equal(d1.overrides.get(ids[2])[4],undefined)
 for(const [id,camino,inicio] of [[1553629398,ids[0],false],[23926802,ids[1],true],[23972584,ids[2],true]]){
   const caminoD1=d1.tierra.filter(t=>t.id===camino)
   const {banda}=inicio?caminoD1[0]:caminoD1.at(-1)
   const calle=run(id)
   for(const i of inicio?[0,3]:[1,2]){
     const p=banda[i]
     const s=calle.project(...p).s
     cerca(dist(p,calle.at(s)),calle.w/2,.01)
   }
 }
})

test('D1 · la llegada de Xiva termina en la cancela, sin abrir la parcela al GPS',()=>{
 const id=1030950892,[a,b]=map.roads.find(r=>r.id===id).p,dir=yaw(a,b)
 const acceso=d1.footpaths.get(id)
 cerca(dist(acceso[0],a),1.62,.02)
 cerca(dist(acceso[1],b),.16)
 for(let i=0;i<32;i++)assert.ok(game.walkable(move(a,dir,i/10),.32))
 for(const k of [-1,1]){
   assert.ok(game.walkable(move(b,dir,k*.56),.32))
   assert.ok(!game.walkable(move(b,dir,k*.18),.32))
 }
 assert.ok(!game.walkable(b,.32))
 assert.equal(d1.overrides.get(id)[1],null)
 assert.equal(d1.overrides.get(id)[2],undefined)
 assert.ok(!game.net.edges.some(e=>e.r.id===id))
})

test('D1 · llegada a los dos lados de Estadi y encuadres de Gual y del recinto',()=>{
 const locales=JSON.parse(readFileSync('data/locales.json'))
 for(const id of ['templat','mara-brasa','auto-reparaciones-morales-sl','b-travel']){
   const {walk,point,p,bends,entry}=locales.find(t=>t.id===id)
   assert.ok(game.walkable(walk,.4)&&game.safe(point,2),id)
   assert.ok(game.net.snap(point,true,true).d<.015,id)
   const cerca=game.net.snap(walk,true),inicio=game.net.snap(walk,true,true)
   // El morro de un coche aparcado no debe forzar la llegada al
   // cruce siguiente. Comprobar la aproximación sin el coche propio.
   assert.ok(dist(cerca.p,inicio.p)<.015,id)
   if(bends){
     const tramo=[game.net.snap(entry??walk,true,true).p,...bends,walk]
     for(let i=1;i<tramo.length;i++){
       const a=tramo[i-1],b=tramo[i],n=Math.ceil(dist(a,b)/.08)
       for(let j=0;j<=n;j++)
         assert.ok(game.walkable(a.map((x,k)=>x+(b[k]-x)*(j/n)),.32),id+' junto a '+a)
     }
   }else{
     // Cámaras de llegada fijadas en el hueco del cordón. El
     // encuadre del rótulo y el primer paso siguen libres de vehículos.
     const r=run(cerca.e.r.id),h=r.project(...walk)
     assert.ok(Math.abs(h.offset)>r.w/2&&Math.abs(h.offset)<outer(r,h.s,Math.sign(h.offset)))
     assert.ok(game.walkable(move(walk,yaw(walk,p),.45),.32))
   }
 }
})

test('D1 · al bajar por Bodolz norte se aparca a la derecha y se deja el paso ciclista a la izquierda',()=>{
 const r=run(24020082),plazas=d1.slots.filter(t=>t.id===r.id)
 assert.ok(plazas.length>0&&plazas.every(t=>t.k===1&&r.project(...t.p).offset>1))
 assert.equal(plazas.length,3)
 for(const t of plazas){
   assert.ok(!t.occupied&&game.safe(t.p,.94))
   assert.ok(game.safe(r.at(t.s),1.35))
 }
 const e=game.net.edges.find(e=>e.r.via===r)
 const d=runningLane(e,e.from,.4)
 cerca(d,-1.14)
 cerca(r.guide(true,[],0,18),d)
 for(let i=0;i<r.length;i+=.1){
   for(const carril of [-4.12,-3.12]){
     const p=r.at(i,carril)
     assert.ok(game.walkable(p,.36)&&d1.pavement(...p)<.047,'Bicicleta en '+p)
   }
   assert.ok(game.safe(r.at(i,d),1.02))
 }
})

test('D1 · Bodolz sur deja sitio a la banda ciclista de dos sentidos y al cruce rebajado de Farja',()=>{
 const r=run(34379223),b=run(24020090)
 const pegs=d1.sites.filter(t=>t.kind==='peg'&&dist(t.p,[-1098,431])<3)
 assert.equal(pegs.length,2)
 assert.ok(pegs.every(t=>!game.walkable(t.p)))
 assert.ok(d1.sites.some(t=>t.detail==='right'&&dist(t.p,[-1096,429])<1))
 for(const e of game.net.edges.filter(e=>e.r.id===r.id)){
   const d=runningLane(e,e.from,.4)
   cerca(d,1.24)
   cerca(r.project(...r.stop).offset,d)
   cerca(r.guide(true,[],0,9),d)
 }
 for(let i=0;i<r.length;i+=.1){
   for(const d of [-1.74,-.74,1.24]){
     const p=r.at(i,d)
     assert.ok(d1.pavement(...p)<.047,'Resalto en '+p)
     assert.ok(d>0?game.safe(p,1.02):game.walkable(p,.36),'Paso ocupado en '+p)
   }
 }
 // Desde la bicicleta al andén sur, incluidos tanto el bordillo como la
 // embocadura de la banda sobre el paseo. Fuera del rebaje vuelve a subir.
 for(let z=449;z<458.7;z+=.1){
   const p=[-1098.39-(z-449)*.074,z]
   assert.ok(d1.pavement(...p)<.033&&game.walkable(p,.36),'Cruce de Farja en '+p)
 }
 assert.ok(rise(b,5,-1)>.105&&rise(b,0,-1)>.105)
 assert.ok(d1.repainted.has('-1099.7,453.5'))
 assert.ok(!d1.marks.some(m=>dist(m.p,[-1099.7,453.5])<2))
})

test('D1 · los tres carriles inferiores mantienen gálibo, GPS y contacto de su nivel',()=>{
 const s=game
 const sup=s.net.edges.find(e=>e.r.id===170245644)
 for(const id of [373006095,373006099,373015195]){
   const r=run(id)
   for(let j=.1;j<r.length;j+=.3){
     const p=r.at(j)
     if(Math.abs(nacional.d(...p))>7.23)continue
     const e=s.net.edges.find(e=>e.r.id===id&&segment(...p,e.from.p,e.to.p).d<.01)
     assert.ok(e)
     const u={e:sup,p},v={e,p}
     assert.ok(s.bridge.different(u,v)&&s.bridge.different(v,u))
     assert.ok(s.bridge.allows(p,1.18,v))
     assert.ok(s.bridge.heightFor(u)(...p)-s.bridge.heightFor(v)(...p)>5.45)
     assert.ok(s.bridge.under(v)&&!s.bridge.under(u))
     assert.equal(s.bridge.passage(p),'Enlace de la N-340')
   }
   const q=r.at(r.project(...nacional.at(0,0)).s)
   s.car=q;s.foot=null;s.bridge.travel(s.net.edges.find(e=>e.r.id===id).r)
   assert.equal(s.net.snap(s.car).e.r.id,id)
   assert.ok(!s.bridge.high(s)&&s.bridge.under(s))
   s.bridge.travel(sup.r)
   assert.ok(s.bridge.high(s)&&!s.bridge.under(s))
   assert.equal(s.net.snap(s.car).e.r.id,170245644)
 }
})

test('D1 · sin cambio de piso al salir del vehículo ni paso lateral a través del pretil',()=>{
 const s=game
 for(const [id,p,cota] of ejes){
   const r=s.net.edges.find(e=>e.r.id===id).r
   s.free()
   s.travel(s.net.snap(p.at(-p.l/2+3,0),true,true))
   s.car=p.at(.3,1.45);s.angle=p.angle;s.bridge.travel(r)
   s.toggle()
   assert.ok(s.foot&&s.bridge.high(s.foot))
   cerca(s.bridge.heightFor(s.foot)(...s.foot),cota(p.s(...s.foot)))
   assert.ok(!s.walkable(p.at(0,p.semi-.17)))
   s.toggle()
   assert.ok(!s.foot&&s.bridge.high(s))
   const rampa=s.net.edges.find(e=>e.r.id===(p===nacional?170245647:24030353))
   const q=p.at(p.l/2-.23,1.69),v={e:rampa,p:q}
   assert.ok(s.bridge.high(v)&&s.bridge.allows(q,1.06,v))
   assert.ok(!s.bridge.allows(p.at(0,p.semi-.12),.34,v))
 }
})

test('D1 · el coche y el tráfico siguen colisionando en la misma rampa antes y después de cada tablero',()=>{
 const s=game
 for(const [,p] of ejes)for(const k of [-1,1]){
   const id=p===nacional?(k>0?170245647:214434078):(k>0?24030353:24277651)
   const e=s.net.edges.find(e=>e.r.id===id)
   for(const u of [2.67,3.04,5.51,8.6]){
     s.car=p.at(k*(p.l/2+u),1.35);s.foot=null;s.bridge.travel(e.r)
     const v={p:p.at(k*(p.l/2+u-.65),1.35),e}
     assert.ok(!s.bridge.different(s,v)&&!s.bridge.different(v,s),'rampa '+id+' a '+u+' m')
   }
 }
})

test('D1 · desde el Desert se llega al acceso del barranco sin efectuar el giro prohibido',()=>{
 const s=game
 const at=(id,n)=>run(id).at(run(id).chain(n))
 const node=[-1468.5,475],e=s.net.edges.find(e=>e.r.id===24030353&&dist(e.to.p,node)<.01)
 const on=committedExit({e,to:e.to},e.to.links)
 assert.deepEqual(on.map(l=>l.e.r.id),[23926802])
 for(const z of [501,484]){
   const p=s.net.gps(s.net.snap(at(133524490,487),true))(at(24030353,z))
   const j=p.findIndex(t=>dist(t,node)<.01)
   assert.ok(j>=0&&p[j+1][1]<475&&p.at(-1)[1]>483)
 }
 const otra=s.net.gps(s.net.snap(at(133524490,487),true))(at(23926802,449))
 const j=otra.findIndex(p=>dist(p,node)<.01)
 assert.ok(j>=0&&otra[j+1][1]>475)
 const sale=s.net.edges.find(e=>e.r.id===170245644&&e.to.p[1]===633.4)
 for(const [seed,id] of [[.12,170245651],[.8,170245647]]){
   const turn=committedExit({e:sale,to:sale.to,seed},sale.to.links)
   assert.equal(turn.length,1)
   assert.equal(turn[0].e.r.id,id)
   assert.equal(runningLane(sale,sale.from,seed)>3,seed<.31)
 }
})

test('D1 · los accesos industriales, la bodega y las dos filas del paseo siguen abiertos',()=>{
 const s=game,vol=liberaCalzada(map.buildings)
 const antiguo=map.buildings[16858]
 if(vol!==map.buildings){
   assert.ok(buildingIndex([antiguo])(-1108,452.48,.13))
   assert.equal(vol[16858].h,antiguo.h)
   const actualizado=map.buildings.slice()
   actualizado[16858]={...antiguo,levels:3}
   assert.equal(liberaCalzada(actualizado),actualizado)
   assert.equal(map.buildings.filter((b,i)=>vol[i]!==b).length,1)
 }
 for(const x of [-1103,-1107,-1110,-1114]){
   const p=run(24020090).at(run(24020090).chain(x))
   assert.ok(s.safe(p,1.34)&&!buildingIndex([vol[16858]])(...p,.77))
 }
 assert.ok(map.street.town.gual.items.filter(t=>t.type==='palm').length===22)
 assert.equal(d1.slots.filter(t=>[24020118,24020175].includes(t.id)).length,0)
 assert.ok(s.safe(run(24883036).p[0],1.33))
 for(const m of d1.marks){
   assert.ok(s.safe(move(m.p,m.a,0,-m.from),.29),m.id)
   assert.ok(s.safe(move(m.p,m.a,0,m.far),.29),m.id)
 }
})

test('D1 · el giro de Antonio Puerto solo tiene la cebra de Carles Salvador',()=>{
 const s=simulation(map)
 const a=run(24020090),b=run(24020089)
 for(const k of [-1,1]){
   const borde=(r,u)=>r.at(u,k*edge(r,u,k))
   cerca(dist(borde(a,a.length),borde(b,0)),0)
   for(let i=-9;i<=8;i+=.1){
     const r=i<0?a:b,u=i<0?a.length+i:i
     assert.ok(!opening(r,u,k))
     const p=r.at(u,k*(edge(r,u,k)+1.62))
     assert.ok(d1.pavement(...p)>.01&&s.walkable(p,.32),'Curva en '+p)
   }
 }
 const enGiro=m=>dist(m.p,[-1172,435])<12
 assert.deepEqual(d1.marks.filter(enGiro).map(m=>m.id),[24020090])
 assert.deepEqual(s.crossers.filter(w=>enGiro(w.mark)).map(w=>w.mark.id),[24020090])
})

test('D1 · el borde de actividad no congela a un peatón dentro del paso de Carles Salvador',()=>{
 const s=simulation(map)
 s.free();s.goldRun=true
 const w=s.crossers.find(t=>t.mark.id===24020090&&t.mark.p[0]<-1150)
 const m=w.mark
 s.car=[-272,938];s.foot=move(m.p,m.a,0,107)
 w.p=m.p.slice();w.dir=1;w.until=0
 s.tick(.05,{})
 assert.ok(w.v>0)
 s.foot=move(m.p,m.a,0,152)
 for(let i=0;i<60;i++)s.tick(.05,{})
 assert.ok(dist(w.p,m.p)>m.leave&&w.dir===-1)
 const p=w.p
 assert.ok(dist(p,s.foot)>145)
 w.until=0
 s.tick(.05,{})
 assert.equal(w.p,p)
})

test('D1 · los dos andenes de Gual y los salientes de Bodolz quedan fuera de las huellas',()=>{
 const solido=buildingIndex(d1.volumes(map.buildings))
 const secciones=[24020082,24020118,24020175,24020090,34379223,23920893,23972494,586081322,24883036]
 for(const id of secciones){
   const r=run(id)
   for(let i=0;i<r.length;i+=.1)for(const k of [-1,1]){
     if(opening(r,i,k))continue
     const fin=outer(r,i,k),ancho=fin-edge(r,i,k)
     if(!fin)continue
     const p=r.at(i,k*fin)
     assert.ok(!solido(...p,.005),'Trasdós de '+id+' en '+p)
     if(id===24020175&&k<0||id===24020118&&k>0)assert.ok(ancho>=1.54)
     if(id===24020090&&k>0)assert.ok(ancho>=1.23)
   }
 }
 const lista=map.buildings.slice(),b=lista[16858]
 lista[16858]={...b,p:b.p.map(([x,z])=>[x,z-.1])}
 assert.equal(liberaCalzada(lista),lista,'No recortar una huella revisada por arquitectura')
})

test('D1 · los dos bordillos de Camp enlazan la acera de Castelló y la cebra sin cerrar el radio del giro',()=>{
 const solido=buildingIndex(d1.volumes(map.buildings))
 const esquinas=d1.corners.filter(c=>dist(c.inside,[-1020.7,409.5])<.01)
 assert.equal(esquinas.length,2)
 // Único bolardo público que caía dentro del arco de asfalto.
 const tramo=esquinas.find(c=>c.anden)
 assert.ok(tramo)
 const postes=map.street.town.gual.items.filter(t=>t.type==='bollard'&&t.p[0]>-1019&&t.p[0]<-1008.3&&t.p[1]>410&&t.p[1]<420)
 assert.equal(postes.length,3)
 for(const {p} of postes){
   const margen=Math.min(...tramo.curb.slice(1).map((b,j)=>segment(p[0],p[1],tramo.curb[j],b).d))
   assert.ok(margen>.45&&d1.pavement(p[0],p[1])>.015,'Bolardo dentro de la calzada en '+p)
 }
 for(const p of [[-1012.3,415.14],[-1014.3,417.48],[-1010.02,416.95]]){
   cerca(d1.pavement(...p),.022)
   assert.ok(game.walkable(p))
 }
 const camp=run(23920893)
 for(const [i,{curb,back}] of esquinas.entries()){
   const avenida=run(i?23911006:705754432),lado=i?1:-1
   const a=avenida.chain(i?419.68:398.47),b=camp.chain(-1008.46)
   cerca(dist(avenida.at(a,-avenida.w/2),curb[0]),0)
   cerca(dist(camp.at(b,lado*camp.w/2),curb.at(-1)),0)
   assert.ok(!opening(avenida,a+(i?.1:-.1),-1)&&!opening(camp,b+.1,lado))
   for(let j=0;j<curb.length;j++){
     const p=curb[j],q=back[j],medio=p.map((x,k)=>(q[k]+x)/2)
     assert.ok(!solido(...q,.01)&&dist(p,q)>2.1&&game.walkable(medio))
     cerca(map.street.pavement(medio),.022)
     const giro=p.map((x,k)=>x+(x-q[k])*.19)
     assert.equal(d1.pavement(...giro),0)
     assert.ok(game.safe(giro,.2))
   }
 }
})

test('D1 · el andén de Farja continúa por la T de Bodolz y la boca queda abierta al giro',()=>{
 const a=run(24020083),b=run(24020090)
 cerca(dist(a.p.at(-1),b.p[0]),0)
 for(const r of [a,b])for(let i=0;i<=6;i+=.12){
   const t=r===a?r.length-i:i
   assert.equal(opening(r,t,-1),false)
   const p=r.at(t,-3.3)
   assert.ok(d1.pavement(...p)>.016&&game.walkable(p),'Andén de Farja en '+p)
 }
 const u=run(34379223)
 for(let i=0;i<10;i+=.11)for(const d of [-1.21,0,1.21]){
   const p=u.at(i,d)
   assert.ok(d1.pavement(...p)<.047,'Bordillo invadiendo la boca en '+p)
 }
})

test('D1 · los cinco vados de las naves se pueden atravesar y las dos cancelas conservan el cierre privado',()=>{
 const cortes=[...d1.runs.values()].flatMap(r=>r.cuts.filter(c=>c.paint).map(c=>({r,...c})))
 assert.deepEqual(cortes.map(c=>c.r.id).sort(),[23972494,23972494,23972494,24883036,586081323])
 for(const {r,s,k,width} of cortes){
   assert.ok(width>=4&&!opening(r,s,k))
   const fin=outer(r,s,k),borde=edge(r,s,k)
   for(let d=-width/2+.01;d<width/2;d+=.15)assert.ok(rise(r,s+d,k)<.03)
   for(let y=0;y<fin-.36;y+=.12){
     const p=r.at(s,k*y)
     if(y<=Math.min(fin-1,borde+1))assert.ok(game.safe(p,.88),'Entrada rodada en '+p)
     for(const j of [-1,0,1])assert.ok(game.walkable(r.at(s+j,k*y)),'Entrada a pie en '+p)
   }
   assert.ok(!d1.slots.some(t=>t.id===r.id&&t.k===k&&Math.abs(t.s-s)<width/2+2.55))
 }
 const puertas=d1.gates.filter(g=>g.id===202962513)
 assert.deepEqual(puertas.map(t=>t.plot).sort(),[16854,16856])
 for(const {door,p,width,drop} of puertas){
   // La geometría original es una cancela cerrada en el plano del lindero.
   // Terminar el recorrido a un radio de peatón de la cara exterior.
   assert.ok(width<2.4&&!drop)
   const l=dist(p,door)
   for(let i=0;i<=l-.5;i+=.08){
     const q=p.map((x,j)=>x+(door[j]-x)*i/l)
     assert.ok(game.walkable(q),'Acceso público en '+q)
   }
 }
})

test('D1 · los dos portones de Morales y la entrada del recinto conservan el paso a nivel',()=>{
 const r=run(586083763)
 const bocas=r.openings.filter(o=>o.k)
 assert.deepEqual(bocas.map(o=>o.k).sort(),[-1,-1,1])
 for(const {k,lo,hi} of bocas){
   const t=(lo+hi)/2
   assert.ok(hi-lo>=3.3)
   for(let d=.1;d<6.27;d+=.1){
     const p=r.at(t,k*d)
     assert.ok(game.safe(p,.98)&&game.walkable(p,.32),'Boca en '+p)
     assert.ok(d1.pavement(...p)<.03,'Escalón en '+p)
   }
   assert.ok(!d1.slots.some(c=>c.id===r.id&&c.k===k&&c.s>lo-2.55&&c.s<hi+2.55))
 }
 const balizas=d1.sites.filter(o=>o.kind==='peg'&&o.detail==='verde'&&r.project(...o.p).d<6)
 assert.equal(balizas.length,4)
 for(const o of balizas){
   const {s,offset}=r.project(...o.p)
   assert.ok(offset>3.74&&offset<edge(r,s,1)&&!opening(r,s,1))
   assert.ok(!game.walkable(o.p,.32))
 }
 for(let s=0;s<r.length;s+=.07){
   for(const k of [-1,1])assert.ok(outer(r,s,k)>edge(r,s,k)+.65)
 }
})

test('D1 · reserva de autobuses libre, acera del instituto y carril de Querol separados',()=>{
 const r=run(40850411),b=r.bays.find(t=>t.type==='bus')
 assert.ok(b.k===1&&b.width>=1.95&&b.hi-b.lo>30)
 assert.ok(r.at(b.hi+.78)[0]<-900)
 assert.ok(!d1.slots.some(c=>c.id===r.id&&c.k===b.k&&c.s>b.lo&&c.s<b.hi))
 for(let t=b.lo;t<b.hi;t+=.1){
   assert.ok(game.safe(r.at(t),1.2)&&game.safe(r.at(t,2.77),.84))
   assert.ok(game.walkable(r.at(t,4.89),.32))
   assert.ok(d1.pavement(...r.at(t,2.77))<.035&&d1.pavement(...r.at(t,4.89))>.1)
 }
})

test('D1 · reserva accesible junto al ambulatorio y llegada de Esport Salut sin coche encima',()=>{
 const plaza=d1.slots.find(t=>t.id===23920893&&t.blue)
 assert.ok(plaza&&!plaza.occupied&&game.safe(plaza.p,.88))
 const paso=d1.marks.find(t=>t.id===23920893&&Math.abs(t.p[0]+962.7)<1)
 assert.ok(dist(paso.p,plaza.p)<10)
 const local=JSON.parse(readFileSync('data/locales.json')).find(t=>t.id==='sport-salut')
 assert.ok(game.walkable(local.walk,.6))
 assert.ok(!d1.slots.some(t=>dist(t.p,local.walk)<3))
})

test('D1 · Castelló mantiene la cebra al norte, el cruce ciclista al sur y el STOP en Carles Salvador',()=>{
 const avenida=run(23911006),rio=run(173660883),ramal=run(40850412)
 assert.deepEqual(avenida.marks.filter(m=>m.z>440).map(m=>m.z),[448.7])
 assert.ok(d1.repainted.has('-1025.7,465.5'))
 assert.ok(!game.crossers.some(w=>dist(w.mark.p,[-1025.7,465.5])<6))
 for(let i=-5.4;i<5.4;i+=.1)for(const d of [-.65,.65]){
   const p=avenida.at(avenida.chain(465.39)+d,i)
   assert.ok(game.walkable(p,.32)&&d1.pavement(...p)<.047,'Rebaje ciclista en '+p)
 }
 for(const k of [-1,1])for(let s=.05;s<rio.length;s+=.1){
   const p=rio.at(s,k*(edge(rio,s,k)+.65))
   assert.ok(!opening(rio,s,k)&&game.walkable(p,.32),'Paso por el tablero en '+p)
 }
 const e=game.net.edges.find(e=>e.r.id===ramal.id&&e.to.p[0]===-1025.2)
 const v={e,from:e.from,to:e.to,a:yaw(e.from.p,e.to.p),v:0}
 v.p=move(ramal.stop,v.a,-2.95)
 assert.ok(dist(v.p,ramal.marks.find(m=>m.p[0]<-1000).p)>3.96)
 assert.ok(signalDistance([],v,10)<.01)
 assert.ok(signalDistance([],v,10.6)<.01)
 assert.equal(signalDistance([],v,10.8),Infinity)
 assert.ok(d1.sites.some(t=>t.detail==='stop'&&dist(t.p,ramal.stop)<2.5))
 assert.ok(d1.sites.some(t=>t.detail==='noRight'&&dist(t.p,[-1020,470])<1))
})

test('D1 · ambas ruedas y los dos ejes conservan apoyo al entrar y al salir de cada tablero',()=>{
 const s=game
 for(const [id,p,cota] of ejes){
   const superior=s.net.edges.find(e=>e.r.id===id)
   for(const k of [-1,1]){
     const ramal=p===nacional?(k>0?170245647:214434078):(k>0?24030353:24277651)
     const acceso=s.net.edges.find(e=>e.r.id===ramal)
     for(const d of p===nacional?[-2.25,1.22,4.7]:[-1.58,1.58]){
       // Entrar por la rampa y salir marcha atrás, sin recolocar el nivel.
       const m=p.l/2
       s.car=p.at(k*(m+4),d);s.foot=null;s.bridge.travel(acceso.r)
       for(let n=-84;n<=84;n++){
         const t=k*(m+Math.abs(n)*.1-4.4)
         const e=Math.abs(t)>m?acceso:superior
         s.car=p.at(t,d);s.bridge.update()
         const otro={p:s.car,e}
         assert.ok(!s.bridge.different(s,otro))
         for(const H of [s.bridge.heightFor(s),s.bridge.heightFor(otro)]){
           for(const eje of [-1.5,1.5])for(const rueda of [-.79,.79]){
             const u=t+eje,q=p.at(u,d+rueda)
             cerca(H(...q),Math.abs(u)<m?cota(u):height(...q),.003)
           }
           const y=u=>H(...p.at(t+u,d))
           assert.ok(Math.abs(y(1.5)-y(-1.5))<.299,'Cabeceo '+id+' en '+t)
           assert.ok(Math.abs(y(.9)+y(-.9)-2*y(0))<.055,'Salto '+id+' en '+t)
         }
       }
     }
   }
 }
})

test('D1 · los taludes no invaden las bandas de rodadura, el ramal ni el camino de festivales',()=>{
 for(const id of [23912721,170245651,24030353,24277651,24811688,263078645,24277288,1150499669]){
   const r=run(id),d=r.w/2-.23
   for(let i=0;i<r.length-.25;i+=.25)for(const k of [-1,1]){
     const p=r.at(i,k*d),q=r.at(i+.25,k*d)
     const y=height(...p),l=dist(p,q)
     assert.ok(Math.abs(height(...q)-y)/l<.106,'Rasante '+id+' en '+p)
     // El tramo norte de 24277288 queda sobre el relieve heredado.
     if(id===24277288&&(p[1]<514||p[1]>566))continue
     assert.ok(Math.abs(height(...r.at(i))-y)/d<.102,'Arcén '+id+' en '+p)
   }
 }
})

test('D1 · el esviaje de las vías y los dos estribos de la nacional coinciden en imagen y colisión',()=>{
 const s=game
 for(const [id,p,cota] of ejes){
   for(const [i,m] of p.estribos.entries()){
     for(const punto of m.slice(0,2))cerca(p.portal(...punto),i?p.hasta:p.desde)
     for(let j=0;j<=20;j++){
       const q=m[0].map((x,k)=>x+(m[1][k]-x)*j/20),t=p.s(...q)
       assert.ok(t>-p.l/2&&t<p.l/2)
       assert.ok(!s.bridge.allows(q,.32,{p:q,onBridge:false}))
       assert.ok(cota(t)-height(...q)>(p===nacional?5.25:6.95),'Estribo sin gálibo en '+q)
       if(Math.abs(p.d(...q))<p.semi-1.6){
         const v={p:q,e:s.net.edges.find(e=>e.r.id===id)}
         assert.ok(s.bridge.allows(q,1.08,v),'El muro no corta el tablero')
       }
     }
   }
   for(const k of [-1,1]){
     const u=p.at(0,k*(p.ancho+1.5))
     assert.ok(s.bridge.allows(u,.32,{p:u,onBridge:false}))
   }
 }
})

test('D1 · Rapier y el contacto clásico separan los tres carriles de la N‑340 y mantienen los alcances en las rampas',async()=>{
 const api=await initialize()
 const s=simulation(map)
 const e=id=>s.net.edges.find(q=>q.r.id===id)
 function caso(p,propia,otra,a,b,choca){
   s.free()
   s.car=p;s.foot=null;s.angle=a;s.speed=12;s.damage=0;s.crash=0
   s.bridge.travel(propia.r)
   const v={p:choca?move(p,a,2*s.vehicle.size[0]+.06):p.slice(),a:b,seed:.01,v:choca?0:11,e:otra,model:s.vehicle}
   s.traffic=[v];s.parked=[]
   assert.equal(s.bridge.different(s,v),!choca)
   if(!choca){
     const u={p:s.car,a,seed:.16,v:12,e:propia}
     assert.ok(sweptClear(v,b,p,[u,v],s.bridge))
     assert.equal(following(v,b,s,14),14)
     contacts(s,()=>true)
     cerca(s.speed,12)
   }
   const motor=api.street(s,map.street.pass.roadHeight)
   try{
     motor.begin()
     s.car=move(s.car,a,.2);v.p=move(v.p,b,v.v/60)
     s.bridge.update()
     motor.step(1/60,q=>s.safe(q,.12))
     contacts(s,()=>true,motor.handles)
     assert.equal(motor.stats.steps,1)
     assert.equal(motor.stats.hits,choca?1:0,'Contacto en '+p)
     if(choca)assert.ok(s.speed<11&&s.damage>0)
     else{cerca(s.speed,12,.003);assert.equal(s.damage,0)}
   }finally{motor.dispose()}
 }
 const p=nacional
 for(const id of [373006095,373006099,373015195]){
   const r=run(id),t=r.project(...p.at(0,0)).s
   const o=r.at(t),a=r.angle(t)
   caso(o,e(id),e(170245644),a,p.angle,false)
   caso(o,e(170245644),e(id),p.angle,a,false)
 }
 for(const [id,puente] of ejes)for(const k of [-1,1]){
   const ramal=puente===nacional?(k>0?170245647:214434078):(k>0?24030353:24277651)
   for(const dir of [-1,1]){
     const a=puente.angle+(dir<0?Math.PI:0)
     const q=puente.at(k*puente.l/2-2.3*dir,dir*1.46)
     caso(q,e(dir===k?id:ramal),e(dir===k?ramal:id),a,a,true)
   }
 }
})

test('D1 · los dos tableros generan una sola capa cada uno y las piezas de las aletas quedan dentro del enlace',()=>{
 const firmes=[]
 let piezas=0
 const batch={add(_,color,x,y,z,w,h,d){
   assert.ok(++piezas<1100&&[x,y,z,w,h,d].every(Number.isFinite))
   const p=x< -1400?ferrocarril:nacional
   assert.ok(Math.abs(p.s(x,z))<=p.l/2+.03&&Math.abs(p.d(x,z))<=p.ancho+.01)
   assert.ok(h>0&&w>0&&d>0)
 }}
 puentes({height,batch,asphalt:{quad:(...q)=>firmes.push(q)},paint:{quad(...q){
   for(const p of q.slice(0,4))assert.ok(p.every(Number.isFinite))
 }}})
 assert.equal(firmes.length,2)
 for(const [i,[,p,cota]] of ejes.entries()){
   for(const [x,y,z] of firmes[i].slice(0,4)){
     cerca(Math.abs(p.d(x,z)),p.semi)
     cerca(Math.abs(p.s(x,z)),p.l/2)
     cerca(y,cota(p.s(x,z))+.021)
   }
 }
})

test('D1 · en la incorporación bajo la variante cede el carril central y se libera cuando no hay tráfico',()=>{
 const coche=(id,d)=>{
   const e=game.net.edges.find(e=>e.r.id===id&&dist(e.to.p,[-1129.3,617])<.01)
   const a=yaw(e.from.p,e.to.p)
   return {e,a,from:e.from,to:e.to,p:move(e.to.p,a,-d),v:6}
 }
 const centro=coche(373006099,7),derecha=coche(373015195,11)
 priorities([centro,derecha],2)
 assert.equal(centro.stopAt,0)
 assert.ok(derecha.claim.granted&&!centro.claim.granted)
 priorities([centro],3)
 assert.ok(centro.claim.granted)
 assert.equal(centro.stopAt,Infinity)
})

test('D1 · dos coches en sentidos opuestos se cruzan sin atasco entre las cuñas del enlace',()=>{
 const s=simulation(map)
 s.free();s.goldRun=true;s.foot=[-1083,578];s.car=[-865,388];s.net.nearby=()=>[]
 const este=[-1093.8,600.7],oeste=[-1106.3,605.6]
 function coche(id,inverso,metros,vel,seed){
   const punto=id===24020195?este:oeste
   const e=s.net.edges.find(e=>e.r.id===id&&dist(e.to.p,punto)<.01)
   const [from,to]=inverso?[e.to,e.from]:[e.from,e.to]
   const a=yaw(from.p,to.p),offset=runningLane(e,from,seed)
   return {e,a,from,to,offset,seed,p:move(to.p,a,-metros,offset),v:vel,pace:vel}
 }
 for(const [a,b] of [[24020195,24020194],[24020194,373015195]]){
   for(const k of [-1,1]){
     const v=coche(a,false,5,9+2*k,.4),w=coche(b,b===24020194,6,9-2*k,.87)
     s.traffic=[v,w]
     for(let i=0;i<60;i++){
       s.tick(.05,{})
       assert.ok(dist(v.p,w.p)>3,'Separación insuficiente en '+v.p)
       assert.ok(v.v>.4&&w.v>.4,'Retención en '+v.p)
     }
     assert.ok(v.p[0]<este[0]-7&&w.p[0]>oeste[0]+7)
   }
 }
})

test('D1 · al acabar Bodolz ambos sentidos giran a Gual, el enlace entre ellos queda para bicis y peatones',()=>{
 const salidas=p=>game.net.edges.find(e=>dist(e.to.p,p)<.01).to.links.map(l=>l.e.r.id)
 assert.deepEqual(salidas([-1101.1,401.2]),[24020175])
 assert.deepEqual(salidas([-1097.9,432.5]),[24020118])
 assert.ok(d1.footpaths.has(192284281))
 // V47. Carles Salvador al este de Castelló solo llega a la avenida.
 assert.ok(!salidas([-1025.2,460]).includes(40850412))
 assert.ok(salidas([-1025.2,460]).includes(24020083))
})

test('D1 · los dos bordes y el centro de la loseta apoyan al girar y junto a cada rebaje',()=>{
 let muestras=0
 for(const r of d1.runs.values())for(const k of [-1,1]){
   const n=Math.ceil(r.length/.1)
   for(let j=0;j<=n;j++){
     const t=r.length*(j/n),e=edge(r,t,k),b=outer(r,t,k)
     if(b-e<.65||opening(r,t,k))continue
     for(const d of [e+.32,(e+b)/2,b-.32]){
       const p=r.at(t,k*d)
       // En el solape con otra acera prevalece la superficie más alta.
       assert.ok(d1.pavement(...p)>=rise(r,t,k)-.001,'Desnivel en '+r.id+' '+p)
       muestras++
     }
   }
 }
 assert.ok(muestras>97000)
})

test('D1 · los perfiles de acera llegan al juego también al sur de la división de la playa',()=>{
 let muestras=0
 for(const r of d1.runs.values())for(const k of [-1,1])for(let i=0;i<r.length;i+=.25){
   const d=edge(r,i,k),ancho=outer(r,i,k)-d
   if(ancho<.7||opening(r,i,k))continue
   const p=r.at(i,k*(d+ancho/2)),y=d1.pavement(...p)
   if(y<=.01)continue
   cerca(map.street.pavement(p),y)
   muestras++
 }
 assert.ok(muestras>12000)
})

test('D1 · el GPS atraviesa las 24 salidas en los 40 sentidos permitidos',()=>{
 let salidas=0,sentidos=0
 for(const r of d1.runs.values())for(const s of [0,r.length]){
   const q=r.at(s),[x,z]=q
   if(Math.min(Math.abs(x+1620),Math.abs(x+900),Math.abs(z-360),Math.abs(z-720))>.001)continue
   salidas++
   const via=map.roads.find(t=>t.id===r.id)
   // En Puerto hay solo 1,54 m hasta el giro obligado. No extrapolar
   // el eje más allá del nudo y enganchar el sentido contrario.
   const d=Math.min(2.1,r.length*.49,dist(q,via.p[0])*.77,dist(q,via.p.at(-1))*.77)
   for(const k of via.one?[1]:[-1,1]){
     const a=r.at(s-k*d),b=r.at(s+k*d),destino=game.net.snap(b,true)
     assert.equal(game.net.snap(a,true).e.r.id,r.id)
     assert.equal(destino.e.r.id,r.id)
     const ruta=game.net.gps(destino)(a)
     const l=ruta.slice(1).reduce((t,p,i)=>t+dist(p,ruta[i]),0)
     assert.ok(ruta.length>=2&&l>=d&&l<=2*d+.75,'Desvío '+r.id+' en '+q)
     sentidos++
   }
 }
 assert.equal(salidas,24)
 assert.equal(sentidos,40)
})

test('D1 · los límites de la vía de salida miran al conductor que abandona la N‑340',()=>{
 for(const [detalle,id] of [['exit80',214434078],['exit60',170245647],['exit40',1536899606]]){
   const f=d1.sites.filter(t=>t.kind==='sign'&&t.detail===detalle)
   assert.equal(f.length,1,detalle)
   const {p,a}=f[0],r=run(id),u=r.project(...p)
   assert.ok(u.offset>r.w/2&&Math.cos(a-r.angle(u.s))>.93,detalle+' en '+p)
 }
 const r=run(170245647)
 for(let s=0;s<r.length;s+=.5){
   const e=game.net.edges.find(e=>e.r.id===r.id&&segment(...r.at(s),e.from.p,e.to.p).d<.01)
   for(const ida of [true,false]){
     const d=runningLane(e,ida?e.from:e.to,.15)
     const g=r.guide(ida,[],0,s)
     assert.ok(Math.abs(g-d)<.07&&g>1.1&&g<2.4)
   }
 }
})

test('D1 · los dos sentidos de Montemolino ceden en la curva y mantienen fuera del carril la espera del andén',()=>{
 const curva=run(1150499669),norte=run(33181252),m=norte.marks[0]
 assert.equal(m.strokes.length,8)
 assert.ok(dist(curva.p.at(-1),norte.p[0])<1e-6)
 const oeste=move(m.p,m.a,0,-m.from),este=move(m.p,m.a,0,m.far)
 // Resguardo junto al puesto de observación original, sin moverlo.
 const llegada=game.net.edges.find(e=>e.r.via===norte&&e.from.p[1]===596.7)
 const lane=runningLane(llegada,llegada.to,.75)
 cerca(norte.guide(false,[],0,norte.chain(595.2)),lane)
 assert.ok(2.83-lane>1.46)
 assert.ok(!d1.walks.some(l=>l.some(p=>dist(p,[-1610.95,593.33])<1.6)))
 assert.ok(curva.walkProjection(...este).offset>curva.w/2+.32)
 assert.ok(norte.walkProjection(...oeste).offset<-norte.w/2-.32)
 for(const [a,b,w] of m.strokes){
   const t=yaw(a,b)
   for(const p of [a,b])for(const k of [-1,1]){
     const q=move(p,t,0,k*w/2)
     assert.ok(Math.min(curva.project(...q).d,norte.project(...q).d)<2.88,'Franja sobre el andén '+q)
   }
 }
 for(const r of [curva,norte]){
   const ida=r===curva
   const e=game.net.edges.find(t=>t.r.via===r&&(ida?t.to.p[1]<613&&t.from.p[1]>612:t.to.p[1]===596.7))
   assert.ok(e&&!e.narrow)
   const from=ida?e.from:e.to
   const to=ida?e.to:e.from
   const a=yaw(from.p,to.p),offset=runningLane(e,from,.3),p=move(from.p,a,.55,offset)
   const v={p,a,e,from,to,offset,v:9}
   assert.equal(map.street.yieldDistance(v,[oeste,este]),Infinity)
   assert.ok(Number.isFinite(map.street.yieldDistance(v,[m.p])))
   for(const d of [m.kerb[0]+.1,m.kerb[1]-.1])
     assert.ok(Number.isFinite(map.street.yieldDistance(v,[move(m.p,m.a,0,d)])))
   if(ida){
     assert.ok(m.misses(v,este,1.55))
     assert.ok(!m.misses(v,m.p,1.55))
     assert.ok(!m.misses({...v,recover:1},este,1.55))
   }
 }
})

test('D1 · los dos sentidos liberan la Y de Montemolino y la espera queda antes de la cebra',()=>{
 const s=simulation(map),sur=run(1150499669),norte=run(33181252),cebra=norte.marks[0]
 s.free();s.goldRun=true;s.foot=[-1523.84,544.87];s.car=[-272,938];s.net.nearby=()=>[]
 s.crossers=[]
 // Estado 79,05 s después de situarse en el segundo puesto del guion.
 // La furgoneta se quedaba a 78 cm de su giro, frente al compacto.
 function coche(r,inverso,p,a,v,pace,seed){
   const e=s.net.edges.find(t=>t.r.id===r.id&&t.from.p[0]===-1620)
   const [from,to]=inverso?[e.to,e.from]:[e.from,e.to]
   return {e,from,to,offset:runningLane(e,from,seed)??e.r.w*.235,p,a,v,pace,seed}
 }
 let esperan=0
 for(const dt of [.05,1/60])for(const primero of [true,false])for(const pronto of [false,true]){
   s.resetTrafficClock();s.people=[]
   const x=coche(sur,false,[-1616.998,618.028],1.18347,11.042,11.043,.09433)
   const y=coche(norte,true,[-1623.807,581.608],2.3758,2.964,11.567,.95484)
   if(pronto){x.v=x.pace=8.04;y.v=11.2;y.pace=13}
   s.traffic=primero?[x,y]:[y,x]
   const nudo=[-1612.1,596.7]
   const libres=()=>x.p[1]<590&&dist(x.p,nudo)>11&&dist(y.p,nudo)>11&&(y.p[0]>-1608||y.p[1]>606)
   let espera=false
   for(let i=0;i<10/dt;i++){
     s.tick(dt,{})
     assert.ok(!overlap(x.p,x.a,y,body(x)))
     assert.ok((x.held||0)<4&&(y.held||0)<4,'Bloqueo en '+x.p+' y '+y.p)
     if(x.held>.12&&x.from===x.e.from&&(x.e.r.via===sur||x.e.r.via===norte)){
       assert.equal(x.e.r.id,sur.id,'Cola dentro de la bifurcación')
       assert.ok(sur.length-sur.project(...x.p).s+cebra.s>7.1,'Cebra ocupada '+x.p)
       espera=true
     }
     if(libres())break
   }
   if(espera)esperan++
   assert.ok(libres())
 }
 assert.ok(esperan>=4,'Falta la espera antes de la cebra')
})

test('D1 · el coche que cede en la escalera deja disponible el cruce hasta que sale el peatón',()=>{
 const r=run(1150499669),m=run(33181252).marks[0]
 const e=game.net.edges.find(t=>t.r.via===r&&t.to.p[1]===609.23)
 const coche={e,from:e.from,to:e.to,p:[-1609.4768,611.4727],a:.052,v:0}
 const w={mark:m,p:m.p,crossing:true}
 const estado={foot:[-1615.79,595.71],crossers:[w]}
 priorities([coche],0,estado)
 assert.ok(coche.stopAt<.001&&!coche.claim)
 // Una cesión larga no consume el turno de la Y ni genera la
 // penalización por bloquearla durante siete segundos.
 priorities([coche],7.4,estado)
 assert.ok(coche.stopAt<.001&&!coche.claim)
 w.p=move(m.p,m.a,0,m.far);w.crossing=false
 priorities([coche],7.45,estado)
 assert.ok(coche.claim?.granted&&coche.stopAt===Infinity)
})

test('D1 · subir y bajar la escalera desde la cebra hasta el tablero con el mismo peatón',()=>{
 const s=simulation(map),m=run(33181252).marks[0],p=ferrocarril
 const punto=(x,d)=>p.at(x-p.l/2,d)
 const camino=[move(m.p,m.a,0,-m.from),move(m.p,m.a,0,m.far),...escala,punto(-1.5,-4.18),punto(13,-4.18)]
 const altura=()=>s.bridge.heightFor(s.foot)(...s.foot)+map.street.pavement(s.foot)
 s.free()
 s.goldRun=true;s.traffic=[];s.net.nearby=()=>[]
 s.foot=camino[0].slice();s.car=[-270,938]
 let avance=0
 for(const sentido of [1,-1]){
   const ruta=sentido>0?camino:camino.slice().reverse()
   for(const q of ruta.slice(1)){
     for(let i=0;dist(s.foot,q)>.005;i++){
       assert.ok(i<240,'Interrumpido en '+s.foot)
       const h=altura(),prev=s.foot.slice()
       s.angle=yaw(s.foot,q)
       s.tick(.05,{up:true,pace:Math.min(1.5,dist(prev,q)/.05)})
       assert.ok(s.walkable(s.foot)&&Math.abs(altura()-h)<.18,'Resalto o colisión en '+s.foot)
       avance+=dist(prev,s.foot)
     }
   }
   assert.equal(s.bridge.high(s.foot),sentido>0)
 }
 assert.ok(avance>82&&avance<84)
 for(const t of vuelos){
   for(const k of [-1,1])assert.ok(!s.safe(t.pie(t.l/2,k*semiancho),.17),'Falta un pasamanos')
   for(let j=0;j<t.n;j++){
     const q=t.pie(t.desde+(j+.5)*t.huella)
     cerca(height(...q)+map.street.pavement(q),t.cota(j+1))
   }
 }
})
