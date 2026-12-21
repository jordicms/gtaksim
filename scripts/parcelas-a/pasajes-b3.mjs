// node scripts/parcelas-a/pasajes-b3.mjs [--trafico] [otra-copia-local]
// Compara las guías de tráfico con los obstáculos fijos. No modifica vías,
// decisiones de giro, posiciones de coches ni paredes, ni siquiera en memoria.
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'

const args=process.argv.slice(2)
const root=args.find(x=>!x.startsWith('--'))??fileURLToPath(new URL('../..',import.meta.url))
const file=name=>pathToFileURL(resolve(root,name))
const {simulation}=await import(file('src/sim.js'))
const {survey}=await import(file('src/survey.js'))
const {linkAirport}=await import(file('src/airfield.js'))
const {centreLane}=await import(file('src/streets.js'))
const {jump}=await import(file('src/trips.js'))
const {dist,move,yaw}=await import(file('src/geo.js'))
const {runningLane}=await import(file('src/viario/traffic.js'))
const map=JSON.parse(read(file('data/benicassim.json')))
linkAirport(map)
map.street=survey(map)
const s=simulation(map)
const round=n=>+n.toFixed(3),pt=p=>p.map(round).join('/')
const branches=[24883320,24883332,24883392]
const inside=([x,z])=>x>=-900&&x<=-180&&z>=-360&&z<=-180

// Mismas alternativas de lane() de sim.js en B3. Las vías sin perfil
// aplican la regla genérica. Se recorre cada sentido una sola vez.
function offsets(e,from){
 const {r}=e
 if(r.via)return new Set([.2,.6].map(seed=>runningLane(e,from,seed)))
 return [centreLane(r)||r.one&&r.w<=4.6?0:Math.min(2.2,r.w*.235)]
}
function lanes(){
 let samples=0,links=0
 const hits=new Map(),included=new Set(),measured=new Set()
 for(const e of s.net.edges){
   const {from,to,r,l}=e
   const [x,z]=from.p,[u,v]=to.p
   if(Math.min(x,u)>-175||Math.max(x,u)<-905||Math.min(z,v)>-175||Math.max(z,v)<-365)continue
   let count=0
   for(const start of r.one?[from]:[from,to]){
     const a=yaw(start.p,start===from?to.p:from.p)
     for(const d of offsets(e,start))for(let i=0;i<l;i+=.25){
       const p=move(start.p,a,i,d)
       if(!inside(p))continue
       count++
       if(s.safe(p,.84))continue
       const key=[r.id,start===from?'+':'−',round(d)].join(' ')
       if(!hits.has(key))hits.set(key,[])
       hits.get(key).push(p)
     }
   }
   if(!count)continue
   links++
   samples+=count
   included.add(r.id)
   if(map.street.viario.b3.runs.has(r.id))measured.add(r.id)
 }
 console.log(links,'aristas',included.size,'vías',measured.size,'con sección de B3',samples,'muestras')
 for(const [key,ps]of hits){
   const p=[...ps].sort((a,b)=>a[0]-b[0]||a[1]-b[1])
   console.log(key,ps.length,'sin radio de 0,84 m',pt(p[0]),'a',pt(p.at(-1)))
 }
 for(const key of hits.keys())assert.ok(branches.includes(Number(key.split(' ')[0])),key)
}

// Nunca se presupone que se pueda llevar el centro del vehículo hasta
// una puerta de fondo. En los dos fondos sin salida se dejan 2,6 m.
function centre(){
 for(const id of branches){
   const {p}=map.roads.find(r=>r.id===id)
   console.log(id,p.map(pt).join(' → '))
   let min=10,where=p[0],steps=0
   for(let j=1;j<p.length;j++){
     const a=p[j-1],b=p[j],n=Math.ceil(dist(a,b)/.1)
     for(let i=j===1?0:1;i<=n;i++){
       const q=a.map((v,k)=>v+(b[k]-v)*i/n)
       if(id!==24883320&&dist(q,p[0])<2.6)continue
       steps++
       if(s.safe(q,min))continue
       let lo=0,hi=min
       for(let d=0;d<18;d++){const m=(lo+hi)/2;if(s.safe(q,m))lo=m;else hi=m}
       min=lo;where=q
     }
   }
   console.log(id,steps,'puntos de eje, radio libre mínimo',round(min),'m en',pt(where))
   assert.ok(min>=1.126,id+' en '+pt(where))
 }
}
lanes()
centre()

// Mismos observadores, secuencia y duración que recorridos.mjs b3 --trafico.
// Distinguir la vuelta situada junto al destino desplazado y el rechazo
// en plena marcha. Medir respecto al eje confundiría las dos situaciones.
if(args.includes('--trafico')){
 const last=new WeakMap()
 const stats=new Map(branches.map(id=>[id,{seen:new Set(),turn:0,back:[],occupied:[],checks:0}]))
 const {visitas}=JSON.parse(read(file('scripts/viario-b3/recorridos.json')))
 for(const [id,n,d]of visitas){
   const r=map.street.viario.b3.runs.get(id),pos=r.at(r.chain(n),d)
   assert.ok(s.safe(pos,.34))
   s.resetTrafficClock()
   jump(s,{point:[-272,938],walk:pos,look:1,time:943})
   for(let i=0;i<1900;i++){
     s.tick(.05,{})
     for(const v of s.traffic){
       if(!v.e||!inside(v.p))continue
       const q=stats.get(v.e.r.id)
       if(!q)continue
       q.checks++
       q.seen.add(v)
       const prev=last.get(v)
       if(!s.safe(v.p,.84,v))q.occupied.push(pt(v.p))
       if(prev&&prev.pos===pos&&prev.i===i-1&&prev.e===v.e&&prev.to===v.from&&prev.to!==v.to){
         const gap=dist(prev.aim,prev.p)
         if(gap<.72)q.turn++
         else q.back.push({p:prev.p,gap,stop:dist(prev.p,v.p)<1e-6})
       }
       const aim=move(v.to.p,yaw(v.from.p,v.to.p),0,v.offset)
       last.set(v,{i,pos,e:v.e,to:v.to,p:[...v.p],aim})
     }
   }
 }
 for(const [id,q]of stats){
   console.log(id,'vehículos',q.seen.size,'posiciones',q.checks,'en obstáculo',q.occupied.length,
     'vueltas al final',q.turn,'antes de destino',q.back.length,'sin avance',q.back.filter(o=>o.stop).length)
   assert.equal(q.occupied.length,0,id+' sin radio en '+q.occupied.slice(0,4))
   if(q.back.length){
     const a=q.back.sort((a,b)=>a.gap-b.gap)
     for(const o of new Set([a[0],a.at(-1)]))console.log('inversión en',pt(o.p),'faltaban',round(o.gap),'m')
   }
 }
}
