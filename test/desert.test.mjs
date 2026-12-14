import {readFileSync as read} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {elevation,buildingIndex} from '../src/geo.js'
import {sidePoint,desertProfile,roadsideColliders} from '../src/desert.js'
import {passGeometry} from '../src/pass.js'
import {summitBlock,cross,towers} from '../src/visits.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {trips,jump} from '../src/trips.js'
import {levante,tyreContact} from '../src/levante.js'

const map=JSON.parse(read(new URL('../data/benicassim.json',import.meta.url)))
const h=elevation(map),raw=elevation({...map,roads:[]})
const {points,route}=h.desert
const {profiles}=h.corridor

test('El perfil enlaza los trece tramos del Desert sin alterar la costa ni los extremos',()=>{
 assert.equal(route.size,13)
 assert.ok(points.at(-1).s>12185&&points.at(-1).s<12187)
 for(const a of [points[0],points.at(-1)])assert.ok(Math.abs(a.y-raw(a.x,a.z))<1e-6)
 for(const [,p] of map.sites.slice(0,12))assert.equal(h(...p),raw(...p))
 for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i]
   assert.ok(Math.abs(a.y-b.y)<=.12*(b.s-a.s)+1e-6)
   // Test both triangle interiors as well as the shared cross sections.
   for(const [u,v] of [[.25,.75],[.75,.25],[0,0],[0,1],[0,.5]]){
     const x=sidePoint(a,-3.3),y=sidePoint(b,3.3)
     const z=u>v?sidePoint(b,-3.3):sidePoint(a,3.3)
     const [X,Y,Z]=x.map((k,j)=>k*(1-Math.max(u,v))+y[j]*Math.min(u,v)+z[j]*Math.abs(u-v))
     assert.ok(Math.abs(h(X,Z)-Y)<1e-5,'asfalto en '+i)
   }
 }
})

test('El suelo subdividido queda bajo el asfalto en los dos carriles y los márgenes',()=>{
 // The 6 m terrain cells adjacent to the asphalt are split around the centre.
 function terrain(x,z){
   const u=Math.floor(x/3)*3,v=Math.floor(z/3)*3,f=(x-u)/3,g=(z-v)/3
   const y=h(u,v),b=h(u+3,v),c=h(u+3,v+3),d=h(u,v+3)
   const flip=(u/3+v/3)%2!==0
   return -.23+(flip?(f+g<=1?y+(b-y)*f+(d-y)*g:c+(d-c)*(1-f)+(b-c)*(1-g)):f>g?y+(b-y)*f+(c-b)*g:y+(d-y)*g+(c-d)*f)
 }
 for(const p of profiles)for(const a of p.points)for(const f of [-1,-.61,0,.61,1]){
   const [x,,z]=sidePoint(a,p.half*f)
   assert.ok(h(x,z)-terrain(x,z)>(p===h.desert?.12:.08),p.kind+' · terreno en '+a.s)
 }
})

test('Los cuatro apoyos del Levante GT quedan a menos de 5 mm del firme en ambos sentidos',async()=>{
 const bytes=read(new URL('../assets/Levante-GT.glb',import.meta.url))
 const {root}=await levante(new Uint8Array(bytes).buffer),place=tyreContact(root)
 const hubs=['FL','FR','RL','RR'].map(s=>root.getObjectByName('Suspension_'+s))
 const radius=hubs[0].position.y,v=new Vector3()
 for(const p of profiles)for(const a of p.points.slice(1,-1))for(const dir of [-1,1]){
   const [x,,z]=sidePoint(a,.44*p.half*dir)
   place([x,z],Math.atan2(a.nz*dir,a.nx*dir),h)
   root.updateMatrixWorld()
   for(const hub of hubs){
     v.set(0,-radius,0)
     hub.localToWorld(v)
     assert.ok(Math.abs(v.y-h(v.x,v.z))<.005,'rueda en '+a.s)
   }
 }
})

test('Ocho ejes enlazados con peralte gradual, sin cruzar los bordes de las curvas',()=>{
 assert.deepEqual(profiles.map(p=>p.kind),['desert','bartolo','refugi','parreta','montornes','terrerola','ebre','tajo'])
 assert.equal(h.corridor.route.size,29)
 assert.equal(Math.round(profiles.reduce((total,p)=>total+p.points.at(-1).s,0)),17851)
 for(const p of profiles){
   const {kind,points,step,grade}=p
   if(p.rural)for(const k of [-1,1])assert.ok(points.some(a=>a.bank*k>.02),kind)
   for(let i=1;i<points.length;i++){
     const a=points[i-1],b=points[i],len=Math.hypot(a.x-b.x,a.z-b.z)
     assert.ok(Math.abs(a.y-b.y)<=grade*len+1e-6,kind+' · pendiente en '+b.s)
     assert.ok(Math.abs(a.bank-b.bank)<=step*.0036+1e-8,kind+' · peralte en '+b.s)
     assert.ok(Math.abs(b.bank)<=.055)
     if(b.junction<2)assert.equal(Math.abs(b.bank),0)
     for(const side of [-1,1]){
       const [x,,z]=sidePoint(a,p.span*side),[u,,v]=sidePoint(b,p.span*side)
       assert.ok(a.nz*(u-x)-a.nx*(v-z)>0,kind+' · arcén en '+b.s)
     }
   }
 }
 const climb=profiles[1].points
 assert.ok(climb.some(q=>q.concrete)&&climb.some(q=>!q.concrete))
 assert.ok(Math.abs(h(...map.sites[21][1])-730)<.6)
 assert.equal(map.buildings.filter(summitBlock).length,5)
 // Crossing the bisector between two arms used to cause a step of ~8 m.
 const sample=u=>h(-5185.85+Math.cos(2.94)*u,955.6+Math.sin(2.94)*u)
 for(let i=1;i<=200;i++)assert.ok(Math.abs(sample(.1*i)-sample(.1*i-.1))<.25)
})

test('Todos los triángulos miran arriba y la calzada conserva la altura de rodadura en los empalmes',()=>{
 for(const profile of profiles){
   const g=passGeometry(profile,h,0,profile.points.length-1)
   const {position:p,uv,roadData}=g.attributes
   for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
   const ii=g.index.array
   for(let i=0;i<ii.length;i+=3){
     const a=ii[i],b=ii[i+1],c=ii[i+2]
     const area=(p.getX(c)-p.getX(a))*(p.getZ(b)-p.getZ(a))-(p.getZ(c)-p.getZ(a))*(p.getX(b)-p.getX(a))
     assert.ok(area>0,profile.kind+' · cara '+i/3)
     if([a,b,c].some(j=>uv.getY(j)<0||uv.getY(j)>1))continue
     const mean=key=>(p[key](a)+p[key](b)+p[key](c))/3
     const gap=h(mean('getX'),mean('getZ'))-mean('getY')
     // A terminating strip sits 14 mm below the uninterrupted road.
     assert.ok(gap>=-.001&&gap<.022,profile.kind+' · junta '+roadData.getX(a))
   }
   g.dispose()
 }
})

test('Las barreras coinciden con la geometría y dejan libres ramales, caminos y ambos carriles',()=>{
 const walls=roadsideColliders(h.corridor)
 const blocked=buildingIndex([...walls,...map.buildings])
 assert.equal(walls.length,profiles.reduce((sum,p)=>sum+p.edges.length,0))
 for(const p of profiles){
   for(const {a,b,k} of p.edges){
     assert.ok(blocked((a[0]+b[0])/2,(a[2]+b[2])/2,.01))
     assert.ok(p.points[k].clearance>7&&p.points[k+1].clearance>7)
   }
   for(const a of p.points)for(const side of [-1,0,1]){
     const [x,,z]=sidePoint(a,side*p.half*.44)
     assert.ok(!blocked(x,z,side?.97:1.2),p.kind+' · obstáculo en '+a.s)
   }
 }
 const bend=h.desert.edges.filter(q=>Math.abs(h.desert.points[q.k].s-7783)<37)
 assert.ok(bend.length>10&&bend.every(e=>e.sign===1&&e.type==='rail'))
})

test('Un mapa parcial conserva sus caminos y descarta los tramos sin continuidad',()=>{
 const base=()=>4
 assert.equal(desertProfile([],base),base)
 assert.deepEqual(roadsideColliders(),[])
 const partial=desertProfile(map.roads.filter(r=>r.id!==320701193),raw)
 assert.equal(partial.desert.route.size,13)
 assert.ok(!partial.corridor.profiles.some(p=>p.kind==='bartolo'))
 assert.ok(![...partial.corridor.route].some(r=>r.id===25916343))
})

test('La cima y la explanada son accesibles y el tráfico respeta la escala de la pista',()=>{
 const s=simulation({...map,street:survey(map)})
 for(const [x,z] of [cross,...towers])assert.ok(s.blocked(x,z,.1))
 for(const id of ['cruce-bartolo','pista-bartolo','cima','cruz','bartolo']){
   jump(s,trips.find(t=>t.id===id))
   assert.ok(s.safe(s.player(),.28))
   for(let i=0;i<120;i++)s.tick(1/60)
   assert.ok(s.traffic.length<=(id==='cruce-bartolo'?5:2),id)
   assert.ok(s.people.length<=3,id)
   const route=s.net.gps(s.stops[20])(s.player())
   assert.ok(route.length>1&&route.flat().every(Number.isFinite),id)
 }
})
