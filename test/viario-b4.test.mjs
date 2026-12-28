import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {collides,dist,move,segment,yaw} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {overlap} from '../src/contact.js'
import {fleet,trafficModel} from '../src/vehicles.js'
import {inA,profileA} from '../src/viario/sections.js'
import {edge,outer,opening} from '../src/viario/curbs.js'
import {runningLane} from '../src/viario/traffic.js'
import {lotsOf,lotAt,lotPath,lotRemainder,lotMarks,lotPavement} from '../src/viario/lots.js'
import {enB1} from '../src/viario/b1/secciones.js'
import {enB2} from '../src/viario/b2/secciones.js'
import {enB3} from '../src/viario/b3/secciones.js'
import {enB5} from '../src/viario/b5/secciones.js'
import {bocas as medidas,estrechas,maniobra} from '../scripts/viario-b4/portones.mjs'
import {portones,despejadas} from '../src/viario/b4/plan.js'
import {cierre} from '../src/viario/b4/pasaje.js'
import {enB4,perfiles,acceso,aparcamiento,pasos,limites,deA} from '../src/viario/b4/secciones.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {viario:a,parked,obstacles}=map.street
const b=a.b4
const game=simulation(map)
const run=id=>b.runs.get(id)
const way=id=>map.roads.find(t=>t.id===id)
const middle=(p,q)=>p.map((x,j)=>(x+q[j])/2)
const edges=game.net.edges.filter(e=>enB4(...middle(e.from.p,e.to.p)))
const route=(start,finish)=>game.net.gps(game.net.snap(finish,true))(start)
const lots=lotsOf(a)
// Ejes de A que siguen en B3: los cinco de `deA` y la Gran Avinguda.
const compartidas=map.roads.filter(r=>b.runs.has(r.id)&&lots.filter(l=>l.runs.has(r.id)).length>1)

test('B4 ocupa sus cuatro casillas y no pisa los lotes anteriores',()=>{
 const keys=['-5,0','-5,1','-4,0','-4,1','-3,0','-3,1','-2,0','-2,1']
 for(let i=-11;i<2;i++)for(let j=-4;j<4;j++)for(const d of [0,.001,179.999]){
   const x=i*180+d,z=j*180+d
   assert.equal(enB4(x,z),keys.includes(i+','+j))
   assert.ok([enB4(x,z),inA(x,z),enB1(x,z),enB2(x,z),enB3(x,z),enB5(x,z)].filter(Boolean).length<=1)
   assert.equal(enB4(x,z),limites.some(([x0,x1,z0,z1])=>x>=x0&&x<x1&&z>=z0&&z<z1))
 }
 assert.ok(lots.includes(b))
 assert.equal(lotAt(a,-600,100),b)
 assert.equal(lotAt(a,-600,-100),a)
 assert.equal(lotAt(a,-150,270),a.b5)
 assert.equal(lotAt(a,-600,400),a.d3)
 assert.equal(lotAt(a,-600,600),a.d4)
})

test('Cada eje de A conserva sus medidas al cruzar Z = 0',()=>{
 // Los que siguen hacia el sur se comprueban en viario-d3.test.mjs.
 const alNorte=compartidas.filter(r=>lots.some(l=>l!==b&&l!==a.d3&&l.runs.has(r.id)))
 assert.deepEqual(alNorte.map(r=>r.id).sort((x,y)=>x-y),[...deA].sort((x,y)=>x-y))
 assert.equal(deA.length,8)
 for(const r of compartidas.filter(r=>a.runs.has(r.id))){
   const [w,left,right]=profileA(r.id),u=run(r.id),o=a.runs.get(r.id)
   assert.deepEqual([u.w,u.left,u.right],[w,left,right],r.id)
   assert.deepEqual([o.w,o.left,o.right],[w,left,right],r.id)
   // Los tipos de A llevan reglas de su propio tramo y no pasan a B4.
   assert.ok(['b1','b1-eje'].includes(u.kind),r.id)
 }
})

test('El tramo se elige por posición: cada lado se dibuja una sola vez',()=>{
 let cruces=0
 for(const r of compartidas)for(let i=1;i<r.p.length;i++){
   const p=r.p[i-1],q=r.p[i],l=dist(p,q),resto=lotRemainder(a,r,i)
   const en=resto&&[dist(p,resto[0])/l,dist(p,resto[1])/l]
   let previo
   for(let t=.01;t<1;t+=Math.min(.02,.5/l)){
     const m=p.map((x,j)=>x+(q[j]-x)*t)
     const duenos=lots.filter(o=>o.inside(...m)&&o.runs.get(r.id)?.project(...m).d<.01)
     const generico=resto===undefined||!!en&&t>en[0]+1e-9&&t<en[1]-1e-9
     assert.equal(duenos.length+(generico?1:0),1,r.id+' en '+m)
     const dueno=duenos[0]??null
     if(previo!==undefined&&previo!==dueno)cruces++
     previo=dueno
     if(dueno)assert.notEqual(dueno.road(r,m,m),r)
   }
 }
 assert.ok(cruces>=6,cruces)
})

test('Los nodos de navegación conservan el corte de Z = 0 y el GPS lo cruza',()=>{
 for(const r of compartidas){
   // Tramuntana tiene un vértice almacenado en el propio límite: nadie la corta.
   const path=lotPath(a,r)??r.p,partes=lots.map(o=>o.paths.get(r.id)).filter(Boolean)
   assert.ok(partes.length>=1||r.p.some(v=>Math.abs(v[1])<2),r.id)
   // Los ejes rectificados en A pierden allí algún vértice almacenado.
   let j=-1
   for(const v of r.p){
     const k=path.indexOf(v)
     if(k<0){assert.ok(!enB4(...v),r.id+' pierde '+v);continue}
     assert.ok(k>j,r.id)
     j=k
   }
   for(let i=1;i<path.length;i++)assert.ok(dist(path[i-1],path[i])>.049,r.id+' nodo doble en '+path[i])
   for(const parte of partes)for(const v of parte){
     if(Math.abs(v[1])<1e-6)assert.ok(path.some(q=>dist(q,v)<1e-6),r.id+' pierde el corte '+v)
   }
 }
 // De la Corte en A hacia el interior, por la Corte y Jaume I de B4.
 const ca=a.runs.get(169409381),ja=run(467794271)
 const ruta=route(ca.at(ca.chain(-120)),ja.at(ja.chain(300)))
 assert.ok(ruta.some(p=>enB4(...p)))
 assert.ok(ruta.length>3)
 for(let i=1;i<ruta.length;i++)assert.ok(dist(ruta[i-1],ruta[i])<60)
})

test('Cota y colisión coinciden a ambos lados de Z = 0',()=>{
 const {northPavement}=map.street
 let pares=0
 const conA=compartidas.filter(r=>a.runs.has(r.id))
 for(const r of conA){
   const u=a.runs.get(r.id),v=run(r.id)
   for(const s of [0,u.length])for(const t of [0,v.length]){
     if(dist(u.at(s),v.at(t))>1e-6)continue
     pares++
     const su=s?u.length-.1:.1,tv=t?v.length-.1:.1
     for(const k of [-1,1])assert.ok(Math.abs(edge(u,s,k)-edge(v,t,k))<.01,r.id+' bordillo '+edge(u,s,k)+' y '+edge(v,t,k))
     for(const [lot,x,n] of [[a,u,su],[b,v,tv]]){
       assert.ok(lot.pavement(...x.at(n))<=.022,r.id)
       assert.equal(northPavement(...x.at(n)),lot.pavement(...x.at(n)),r.id)
       assert.ok(game.walkable(x.at(n)),r.id)
     }
     for(const k of [-1,1]){
       const du=edge(u,su,k),dv=edge(v,tv,k),bu=outer(u,su,k),bv=outer(v,tv,k)
       if(!bu||!bv||opening(u,su,k)||opening(v,tv,k))continue
       const d=Math.max(du,dv)+.4
       if(d>Math.min(bu,bv)-.1)continue
       const yu=a.pavement(...u.at(su,k*d)),yv=b.pavement(...v.at(tv,k*d))
       assert.ok(Math.abs(yu-yv)<.03,r.id+' acera a '+yu+' y '+yv)
       assert.equal(lotPavement(a,...u.at(su,k*d)),yu)
     }
   }
 }
 assert.equal(pares,conA.length)
})

test('No se duplican plazas, pasos, vados ni coches con otros lotes',()=>{
 for(const o of lots)if(o!==b)for(const s of o.slots)for(const t of b.slots)assert.ok(dist(s.p,t.p)>1.9,'plaza doble en '+s.p)
 const marcas=lotMarks(a)
 for(const m of b.marks)for(const n of marcas)if(m!==n)assert.ok(dist(m.p,n.p)>1,'paso doble en '+m.p)
 // Una parcela a caballo del límite puede tener una entrada en cada lote.
 for(const g of b.gates)for(const o of lots)if(o!==b)assert.ok(!o.gates.some(h=>h.plot===g.plot&&dist(h.door,g.door)<.5),g.plot)
 const coches=parked.filter(t=>t.lote==='b4')
 for(const car of coches)assert.ok(!parked.some(other=>other!==car&&overlap(car.p,car.a,other,trafficModel(car.seed).size)),'coche sobre coche en '+car.p)
})

test('Cada sección deja la acera fuera de la calzada y de los edificios',()=>{
 const local=map.buildings.filter(o=>o.p.some(q=>enB4(...q)))
 for(const r of b.runs.values()){
   assert.ok(r.w>=3&&r.w<=9.9,r.id)
   for(let s=.5;s<r.length;s+=1.5)for(const k of [-1,1]){
     const d=edge(r,s,k),back=outer(r,s,k)
     assert.ok(d>=r.w/2-1e-9)
     if(!back)continue
     if(!opening(r,s,k))assert.ok(back-d>=.59,r.id+' acera de '+(back-d).toFixed(2)+' en '+s)
     const p=r.at(s,k*(back-.05))
     assert.ok(!local.some(o=>collides(o.p,...p,0)),r.id+' pisa un edificio en '+p)
   }
 }
})

test('Sentidos y carriles de la red coinciden con los perfiles',()=>{
 assert.ok(edges.length>=150,edges.length)
 const unico=new Set(map.roads.filter(r=>r.one).map(r=>r.id))
 let con=0
 for(const e of edges){
   const profile=run(e.r.id)
   assert.equal(!!e.r.one,unico.has(e.r.id),e.r.name)
   if(!profile)continue
   con++
   const guiada=false
   assert.equal(e.r.via,guiada?profile:undefined)
   assert.equal(e.r.w,guiada?profile.w:way(e.r.id).w)
   assert.ok(profile.project(...middle(e.from.p,e.to.p)).d<.01,e.r.name)
   assert.equal(!!e.r.local,acceso.has(e.r.id),e.r.name)
   for(const from of e.r.one?[e.from]:[e.from,e.to]){
     const to=from===e.from?e.to:e.from,angle=yaw(from.p,to.p)
     assert.equal(runningLane(e,from,.75)===undefined,!guiada)
     const lane=guiada?runningLane(e,from,.75):e.r.one&&e.r.w<=4.6?0:Math.min(2.2,e.r.w*.235)
     if(!e.r.local)assert.ok(lane+.9<=profile.w/2+1e-9,e.r.name+' carril a '+lane+' en calzada de '+profile.w)
     for(let i=0;i<e.l;i+=.42){
       const p=move(from.p,angle,i,lane)
       assert.ok(game.safe(p,1.02),e.r.name+' en '+p)
     }
   }
 }
 assert.ok(con>=90,con)
 // Callejones vecinales de 3,3 m: Magnòlia, Gladiol y su ramal.
 assert.deepEqual([...acceso].sort(),[1553629400,24884002,24884003,24884004,563917379].sort())
 // El último es el patio entre Peris y Albéniz, cerrado con portón.
})

test('Cada paso mapeado sobre un tramo tiene cebra, rebaje y travesía de bordillo a bordillo',()=>{
 assert.equal(b.marks.length,pasos.length)
 const sobre=([x,z])=>[...b.runs.values()].some(r=>{const h=r.project(x,z);return h.d<.3&&h.s>.5&&h.s<r.length-.5})
 let n=0
 for(const c of map.crossings){
   if(!enB4(c[0],c[1])||!sobre(c))continue
   n++
   assert.ok(b.repainted.has(c[0]+','+c[1]),c)
 }
 assert.equal(n,pasos.length)
 for(const m of b.marks){
   const r=run(m.id)
   assert.ok(Math.abs(m.enter+edge(r,m.s,-1))<1e-9&&Math.abs(m.leave-edge(r,m.s,1))<1e-9)
   assert.ok(r.cuts.some(c=>c.s===m.s&&c.width>=3.2))
   for(const car of parked)assert.ok(dist(car.p,m.p)>4.4,'coche sobre el paso de '+m.p)
 }
})

test('Las plazas quedan dentro de su bahía, lejos de bocas, vados y pasos',()=>{
 const cars=parked.filter(t=>t.lote==='b4'),slots=b.slots.filter(q=>q.occupied)
 assert.equal(cars.length,slots.length)
 assert.ok(cars.length>=12,cars.length)
 assert.ok(!cars.some(c=>c.viario)&&!obstacles.some(o=>o.lote==='b4'&&o.viario))
 for(const car of cars){
   assert.ok(enB4(...car.p))
   assert.ok(!game.safe(car.p,.3))
   const slot=slots.find(t=>dist(t.p,car.p)<.01&&t.a===car.a)
   assert.ok(slot)
   const r=run(slot.id),bay=r.bays.find(q=>q.k===slot.k&&q.lo<=slot.s&&q.hi>=slot.s)
   assert.ok(bay)
   assert.ok(!opening(r,slot.s,slot.k))
   assert.ok(!r.cuts.some(c=>c.k===slot.k&&Math.abs(c.s-slot.s)<c.width/2+2.5))
   const [,ancho]=trafficModel(car.seed).size,eje=Math.abs(r.project(...car.p).offset)
   // En Querol la fila este se mete medio metro en la calzada del plano y deja 3 m libres.
   const dentro=r.w/2+(bay.inset||0)
   assert.ok(dentro+r.w/2>=3)
   assert.ok(eje-ancho>=dentro-.02&&eje+ancho<=dentro+bay.width+.02,slot.id+' coche fuera de su bahía en '+car.p)
 }
 for(const [id,k,,,width] of aparcamiento)assert.ok(run(id).bays.some(q=>q.k===k&&q.width===width),id)
})

test('Los vados solo rebajan el bordillo público y quedan registrados',()=>{
 for(const g of b.gates){
   const r=run(g.id)
   assert.ok(r&&enB4(...r.at(g.s)),g.plot)
   assert.ok(g.s>0&&g.s<r.length)
   // Distancia al eje, también junto a un quiebro del trazado.
   assert.ok(Math.abs(r.project(...g.p).d-edge(r,g.s,g.k))<.02,g.plot)
   if(g.drop)assert.ok(g.width>=2.4&&r.cuts.some(c=>c.gate===g.plot))
 }
 // Las parcelas del lote aún no tienen cierres medidos: un solo vado.
 assert.ok(b.gates.length>=1)
})

test('La acera eleva al peatón y la calzada queda a cota de rodadura',()=>{
 const {northPavement}=map.street
 let cunas=0,aceras=0
 for(const r of b.runs.values())for(let s=4;s<r.length-4;s+=7){
   assert.ok(b.pavement(...r.at(s))<=.022,r.id)
   for(const k of [-1,1]){
     const d=edge(r,s,k),back=outer(r,s,k)
     if(!back||opening(r,s,k)||back-d<.6)continue
     const p=r.at(s,k*(d+back)/2),hit=r.project(...p),y=b.pavement(...p)
     if(hit.d>Math.abs(hit.offset)+.03){cunas++;continue}
     if(opening(r,hit.s,k))continue
     assert.ok(y>=.018&&y<=.112,r.id+' '+y)
     assert.equal(northPavement(...p),y)
     aceras++
   }
 }
 assert.ok(cunas<=6,cunas)
 assert.ok(aceras>=200,aceras)
})

test('Las marcas del lote se pintan sin errores, con cordón y cebras',()=>{
 const lineas=[]
 const caras=[],piezas=[]
 const batch={add:(forma,color,...v)=>piezas.push(v)}
 const capa={quad:(...v)=>caras.push(v.slice(0,4)),tri:(...v)=>caras.push(v.slice(0,3))}
 b.draw({viario:b,map,batch,paint:capa,asphalt:capa,paving:capa,gravel:capa,height:()=>0,strip:(layer,p,q,w,o,y,c)=>{
   assert.ok([...p,...q,w,y].every(Number.isFinite))
   lineas.push([p,q,w,y])
 }})
 // Las glorietas dibujan calzada anular, gorjal e isleta con vértices válidos.
 assert.ok(caras.length>300&&caras.every(v=>v.every(q=>q.length===3&&q.every(Number.isFinite))))
 assert.ok(lineas.length>b.marks.length*3)
 // Las dos hojas del pasaje de Peris quedan dentro del cierre sólido. Las
 // demás piezas son de la plaza de la CP 5855 o de la pasarela del barranco.
 assert.ok(piezas.every(v=>v.every(Number.isFinite)))
 const plaza=([x,,z])=>x>-245&&x<-211&&z>105&&z<164,pasarela=([x,,z])=>x>-585&&x<-579&&z>128.9&&z<149.7
 const hojas=piezas.filter(v=>!plaza(v)&&!pasarela(v))
 assert.ok(hojas.length>20&&hojas.every(v=>collides(cierre,v[0],v[2],.06)))
 // Eje discontinuo solo en Elíes, Ferrocarril y los tramos de dos carriles de la Gran Avinguda.
 const conEje=[...b.runs.values()].filter(r=>r.kind==='b1-eje')
 assert.equal(conEje.length,9)
 const eje=lineas.filter(([p,q,w])=>w===.112)
 assert.ok(eje.length>=30&&eje.every(([p])=>conEje.some(r=>r.project(...p).d<.01)))
})

// Portones de B4.1 en docs/fidelidad/parcelas/b4/viario.md. El portillo
// de la villa se comprueba a pie. Los cuatro coches, en el script.
test('Elíes, Peris, Querol, Jaume I y Gregal · cada portón queda libre en toda su luz, sin quitar las plazas del resto',()=>{
 for(const p of portones){
   assert.ok(!b.slots.some(t=>[0,1.52,-1.52].some(d=>collides(p.p,...move(t.p,t.a,d),.9))),'plaza ante '+p.p[0])
   assert.ok(!parked.some(c=>collides(p.p,...c.p,.9)),'coche ante '+p.p[0])
 }
 for(const [n,[id,p,luz]] of Object.entries({...medidas,...estrechas})){
   const r=run(id),{s,offset}=r.project(...p),k=Math.sign(offset)
   // De la calzada a la hoja en toda la luz, con el radio de un peatón.
   for(let u=-luz/2+.35;u<=luz/2-.35;u+=.3)for(let d=r.w/2;d<Math.abs(offset)-.72;d+=.2)
     assert.ok(game.walkable(r.at(s+u,k*d)),n+' a '+d.toFixed(2))
   // En Gregal la tapia pisa la fila de coches y no hay acera entre medias.
   if(id===24019527)continue
   // La acera sigue de largo por delante de la boca.
   for(let u=-6;u<=6;u+=.25)assert.ok(game.walkable(r.at(s+u,k*(edge(r,s+u,k)+.72))),n+' acera')
 }
 // Tramos largos de Elíes y Peris siguen con sus coches.
 const plazas=id=>b.slots.filter(t=>t.id===id).length
 assert.ok(plazas(23957917)>=20&&plazas(246433480)>=14&&plazas(223025596)>=18)
 // Cada calle conserva el resto de su fila.
 // 24 y las doce que añade la segunda fila, vista en las fotos de 2024.
 // Tres menos: su sitio lo ocupa la terraza del Fuit, vallada sobre la fila oeste.
 assert.equal(plazas(24011190),33)
 assert.ok(plazas(169409386)===5&&plazas(24019527)===29)
 // Uso sin confirmar: Elíes 18 (obra) y el patio de Querol 24 no se reservan.
 for(const p of [[-756.001,68.612],[-868.311,49.007]])assert.ok(!portones.some(t=>dist(t.p[0],p)<9))
})
test('Colón y Tárrega · bocas y portales quedan sin coches delante',()=>{
 const via=way(23957571),i=via.p.findIndex(p=>p[0]===-873.8)
 for(const [x,z] of [[-851.79,155.679],[-846.602,155.938],[-842.942,156.12],[-839.271,156.304]]){
   const h=segment(x,z,via.p[i],via.p[i+1])
   assert.ok(h.t>0&&h.t<1&&h.d<6)
   for(let t=.18;t<=1;t+=.02)assert.ok(game.walkable([x+(h.x-x)*t,z+(h.z-z)*t]),x)
 }
 for(const p of despejadas){
   assert.ok(!parked.some(c=>dist(c.p,p)<3))
   assert.ok(game.safe(p,1.02))
 }
 // El resto de la fila de Colón, en ambas aceras, no se ha movido.
 assert.equal(parked.filter(c=>c.p[0]>-873&&c.p[0]<-812&&segment(...c.p,via.p[i],via.p[i+1]).d<4).length,4)
})
test('Portones de B4 · la furgoneta entra, se detiene ante la hoja y sale marcha atrás sin roces',()=>{
 const car=simulation(map),[pinar,cala]=['pinar','cala'].map(id=>fleet.find(c=>c.id===id))
 // La Cala barre más atrás en el hueco más estrecho de la batería.
 for(const [n,coche] of [...Object.keys(medidas).map(n=>[n,pinar]),['elies-azul',cala]]){
   const m=maniobra(map,car,n,coche),caso=n+' '+JSON.stringify(m)
   assert.equal(m.coche,coche.id)
   assert.equal(m.roces,0,caso)
   assert.equal(m.velocidad,0,caso)
   // Jaume I y Gregal no dejan enderezar del todo la furgoneta con la hoja
   // cerrada. En Gregal hay 3,2 m del eje a la tapia.
   const [llegada,giro]=n==='gregal-12'?[1.25,.6]:n.startsWith('jaume')?[.95,1.2]:[.85,1.3]
   assert.ok(m.llegada<llegada&&m.giro>giro,caso)
   assert.ok(m.salida<.05,caso)
   // Termina sobre la calzada, sin subir a la acera ni a la mediana.
   assert.ok(Math.abs(m.carril)+coche.size[1]<=run(medidas[n][0]).w/2+.2,caso)
 }
})
