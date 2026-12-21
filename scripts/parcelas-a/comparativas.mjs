// node scripts/parcelas-a/comparativas.mjs
// Check the offline delivery. Only the documentation is read, the game
// never imports the images or the measurement data.
import {readFileSync as read,readdirSync as ls,statSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {join} from 'node:path'

const dir='docs/fidelidad/parcelas/ab3'
const photos=join(dir,'vistas')
const data=read(join(dir,'vistas.js'),'utf8').split('const pares=')[1]
const pairs=JSON.parse(data),ids=new Set(),files=new Set(),starts=new Set()

// Match each B3 link to its field notes, even for corners surveyed
// from the adjoining square. The same cadastral photo can be shared.
const sources=new Map()
for(const n of [31,32,33,34]){
 const notes=read(join(dir,'fuentes-'+n+'.md'),'utf8')
 for(const [,key,url,date]of notes.matchAll(/^\| \[(\w+)\]\((https:[^)]+)\) \| ([^|]+) \|/gm)){
   if(sources.has(key))assert.equal(url,sources.get(key).url,key)
   if(key.startsWith('3')){
     assert.ok(!sources.has(key),key)
     assert.match(date,/^\d{4}-\d{2}$/,key)
   }
   sources.set(key,{url,date})
 }
}

function image(file){
 const path=join(photos,file),b=read(path)
 assert.equal(b.toString('ascii',0,4),'RIFF',path)
 assert.equal(b.readUInt32LE(4)+8,b.length,path)
 assert.equal(b.toString('ascii',8,12),'WEBP',path)
 // Opaque, lossy WebP. This also distinguishes a missing image from
 // a full file that accidentally contains a small review thumbnail.
 assert.equal(b.toString('ascii',12,16),'VP8 ',path)
 assert.equal(b.readUInt16LE(26)&16383,1376,path)
 assert.equal(b.readUInt16LE(28)&16383,774,path)
 files.add(file)
}
for(const {id,sector,views,links,base,arrival}of pairs){
 assert.ok(!ids.has(id)&&sector,id)
 ids.add(id)
 assert.equal(base,'5d29e3a',id)
 assert.ok(arrival.point.length===2&&arrival.point.every(Number.isFinite),id)
 assert.ok(Math.abs(views.Alta.time-arrival.time)<.05,id)
 assert.ok(links.length,id)
 for(const [code,name,url] of links){
   assert.ok(code&&name&&new URL(url).protocol==='https:',id)
   if(!sector.startsWith('B3'))continue
   const ref=sources.get(code)
   assert.equal(ref?.url,url,id+' · '+code)
   if(code.startsWith('3'))assert.ok(name.endsWith(ref.date),id+' · '+code)
 }
 for(const quality of ['Alta','Eco']){
   for(const key of ['time','xz','angle','cam','orbit','lift','p','rot','fov','quality']){
     assert.deepEqual(views[quality][key],views.Alta[key],id+' · '+key)
   }
   const {high,dimensions,p,rot,xz,stats,fov}=views[quality]
   assert.equal(high,quality==='Alta',id)
   assert.deepEqual(dimensions,high?[1376,774]:[1169,657],id)
   assert.ok(p.length===3&&rot.length===4&&xz.length===2&&fov>0,id)
   assert.ok([...p,...rot,...xz].every(Number.isFinite),id)
   assert.equal(stats.length,2,id)
   assert.equal(stats[0][2],stats[1][2],id+' · sectores')
   for(const [i,s]of stats.entries()){
     assert.ok(s.length===3&&s.every(x=>Number.isInteger(x)&&x>0),id)
     image(id+(high?'':'-eco')+'-'+i+'.webp')
   }
 }
}
for(const file of ls(photos))if(file.endsWith('.webp'))assert.ok(files.has(file),file)
for(const file of ls(dir).filter(n=>n.endsWith('.md'))){
 for(const [,url]of read(join(dir,file),'utf8').matchAll(/\]\(([^)]+)\)/g)){
   if(url.startsWith('https:'))continue
   const [page,anchor]=url.split('#')
   const dest=join(dir,page.split('?')[0]||file)
   if(page.includes('Brisa.html?'))starts.add(page.split('?')[1])
   assert.ok(statSync(dest).isFile(),file+' '+url)
   if(!anchor)continue
   if(page==='comparar.html'){
     if(anchor==='prueba')continue
     const [id,mode='todas']=anchor.split('/')
     assert.ok(ids.has(id.replace(/-eco$/,'')),url)
     assert.ok(['todas','breve','coche','pie','control'].includes(mode),url)
   }else if(dest.endsWith('.md')){
     const headings=[...read(dest,'utf8').matchAll(/^#+ (.+)$/gm)]
     assert.ok(headings.some(([,s])=>s.toLowerCase().replace(/ /g,'-')===anchor),url)
   }
 }
}
const b3=pairs.filter(p=>p.sector.startsWith('B3'))
console.log(pairs.length,'puntos',files.size,'imágenes',b3.flatMap(p=>p.links).length,'referencias de B3')
function median(a){
 const ordered=a.sort((a,b)=>a-b),mid=ordered.length/2
 return (ordered[Math.floor(mid)]+ordered[Math.ceil(mid)-1])/2
}
for(const name of ['A','B3.1','B3.2','B3.3','B3.4','B3']){
 const group=pairs.filter(p=>p.sector.startsWith(name))
 if(!group.length)continue
 for(const q of ['Alta','Eco']){
   const stats=group.map(p=>p.views[q].stats)
   const diff=i=>stats.map(([a,b])=>b[i]-a[i])
   const calls=diff(1)
   const change=median(stats.map(([a,b])=>100*(b[0]-a[0])/a[0]))
   console.log(name,q,'n',stats.length,'Δ llamadas',median(calls),'máx.',Math.max(...calls),
     'Δ triángulos',median(diff(0)),change.toFixed(2)+' %')
 }
}

// Optional check for the "Conducir desde aquí" links. Use the same
// projection and carriageway offsets as the map, including at junctions.
if(process.argv.includes('--jugar')){
 const {mapLink,jump,tripIndex,trips}=await import('../../src/trips.js')
 const {survey}=await import('../../src/survey.js')
 const {linkAirport}=await import('../../src/airfield.js')
 const {simulation}=await import('../../src/sim.js')
 const {overlap}=await import('../../src/contact.js')
 // A and B3 sometimes use the same cadastral photo. Look up the
 // actual rows exported by the B3 modules, not just their photo code.
 const {limitesB3,cortesB3}=await import('../../src/parcelasB3/cierres.js')
 const {surveyedFaces}=await import('../../src/parcelasA/alzados.js')
 const all=new Set(surveyedFaces),faces=new Set(),used=new Set()
 for(const file of ls('src/parcelasB3')){
   if(!file.endsWith('.js'))continue
   const data=await import('../../src/parcelasB3/'+file)
   for(const rows of Object.values(data))if(Array.isArray(rows)){
     for(const row of rows)if(all.has(row))faces.add(row)
   }
 }
 assert.ok(faces.size&&limitesB3.length&&cortesB3.length)
 function check(key){
   assert.ok(sources.has(key),'Falta la fuente '+key)
   used.add(key)
 }
 for(const face of faces)check(face[3])
 for(const row of limitesB3)check(row.source)
 for(const cut of cortesB3)check(cut.at(-1))
 console.log(faces.size,'alzados',limitesB3.length,'tramos',cortesB3.length,'sustituciones',used.size,'claves contrastadas')

 const map=JSON.parse(read('data/benicassim.json'))
 linkAirport(map)
 map.street=survey(map)
 const s=simulation(map),initialTime=s.time
 // A driving photo starts at an unrounded point before the lane
 // projection. It can differ slightly from the public two-decimal pin.
 let maxDistance=0,maxAngle=0
 for(const {id,arrival,views:{Alta}}of pairs){
   jump(s,{...arrival,walk:Alta.cam?Alta.xz:undefined,look:Alta.angle})
   s.t=0;s.tick(.01)
   // Node and Chrome can differ in the last bit of atan2.
   const [x,z]=s.player()
   const distance=Math.hypot(x-Alta.xz[0],z-Alta.xz[1]),angle=Math.abs(s.angle-Alta.angle)
   assert.ok(distance<1e-10&&angle<1e-10,id+' · llegada y giro')
   maxDistance=Math.max(maxDistance,distance)
   maxAngle=Math.max(maxAngle,angle)
   assert.equal(s.time,Alta.time,id+' · hora')
 }
 console.log(pairs.length,'llegadas verificadas. Diferencias máximas',maxDistance,'m',maxAngle,'rad')
 let visits=0
 for(const query of starts){
   const params=new URLSearchParams(query)
   if(params.has('punto')){
     assert.ok(pairs.some(e=>e.pin?.join(',')===params.get('punto')),query)
   }else if(params.has('vista')){
     const t=trips[tripIndex(query)]
     assert.ok(t?.walk,query)
     jump(s,t)
     assert.deepEqual(s.foot,t.walk,query)
     assert.ok(s.walkable(s.foot)&&s.safe(s.foot,.3),query)
     visits++
   }
 }
 console.log(visits,'vistas a pie del índice y las fichas')
 let n=0,max=0
 for(const {id,pin,views:{Alta}}of pairs){
   assert.equal(Boolean(pin),Alta.cam===0,id)
   if(!pin)continue
   const goal=mapLink(new URLSearchParams({punto:pin.join(',')}),s)
   assert.ok(goal?.p,id)
   s.free()
   s.time=initialTime
   s.resetTrafficClock()
   s.travel(goal)
   const d=Math.hypot(s.car[0]-Alta.xz[0],s.car[1]-Alta.xz[1])
   assert.ok(Math.abs(s.angle-Alta.angle)<.00001&&d<.01,id)
   assert.ok(s.safe(s.car,1.35),id)
   // Even a valid lane position can overlap a parked vehicle.
   // Hold the starting pose for three seconds as traffic enters the scene.
   const collides=v=>overlap(s.car,s.angle,v,s.vehicle.size)
   assert.ok(!s.parked.some(collides),id+' · estacionamiento')
   const [x,z]=s.car
   for(let frame=0;frame<90;frame++){
     s.tick(1/30)
     assert.ok(!s.crash&&!s.damage&&!s.traffic.some(collides),id+' · tráfico')
     assert.ok(Math.hypot(s.car[0]-x,s.car[1]-z)<.01,id+' · desplazamiento')
   }
   max=Math.max(max,d)
   n++
 }
 console.log(n,'salidas de coche con la misma orientación, distancia máxima',max.toFixed(5),'m, 3 s sin contacto por salida')
}
