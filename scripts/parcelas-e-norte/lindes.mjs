// Mide los frentes de calle de las fincas de E norte (mismo método que
// scripts/parcelas-d/lindes.mjs en D centro), retira cada línea
// hasta quedar detrás de la acera, busca las vallas genéricas que sustituye y
// coloca las puertas donde se puede pasar. Escribe src/parcelasE/norte/lindes.js.
//   node scripts/parcelas-e-norte/lindes.mjs
// La línea se midió con las calles de E (b6daf0ac) en una copia aparte.
import {writeFileSync as write,readFileSync as read,existsSync,unlinkSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join as path} from 'node:path'
import {fileURLToPath} from 'node:url'
import data from '../../data/benicassim.json' with {type:'json'}
import plots from '../../data/plots.json' with {type:'json'}
import families from '../../data/familias.json' with {type:'json'}
import streets from '../../data/calles.json' with {type:'json'}
import {cityBlocks} from '../../src/cityBlocks.js'
import {lotsOf} from '../../src/viario/lots.js'
import {outer} from '../../src/viario/curbs.js'
import {lineSafe} from '../parcelas-a/pie.mjs'
import plano from '../../src/parcelasE/norte/plano.js'
import {leer} from '../../src/parcelasC/casco/fachada.js'
import {casillasE} from '../parcelas-e/zonas.mjs'
import {casillasD} from '../parcelas-d/zonas.mjs'

// Second process: a fresh game, with the new fronts open, tries the gates.
const estado=process.argv[2]&&JSON.parse(read(process.argv[2],'utf8'))
const zona='norte',id='enorte',zone=casillasE.norte.filter(k=>+k.split(',')[0]>-6).map(k=>k.split(',').map(Number))
const out=new URL('../../src/parcelasE/'+zona+'/lindes.js',import.meta.url)
if(!existsSync(out))write(out,'export const lindes=new Map()\nexport const calles=new Map()\nexport const cortesLindes=[]\n')
const {fincas,vallas}=await import('../../src/parcelasE/'+zona+'/vallas.js')
const {frontsA}=await import('../../src/parcelasA/cierres.js')
const others=[...['B3/cierres.js','B4/cierres.js','B5/cierres.js'].map(f=>'../../src/parcelas'+f),...Object.keys(casillasD).map(z=>'../../src/parcelasD/'+z+'/cierres.js'),...['centro','sur'].map(z=>'../../src/parcelasE/'+z+'/cierres.js')]
const foreign=(await Promise.all(others.map(f=>import(f)))).flatMap(m=>Object.entries(m).filter(([k])=>k.startsWith('cortes')).flatMap(([,v])=>v))
const LIM=[Math.min(...zone.map(z=>z[0]))*180-80,Math.max(...zone.map(z=>z[0]))*180+260,Math.min(...zone.map(z=>z[1]))*180-80,Math.max(...zone.map(z=>z[1]))*180+260]
const t0=Date.now(),{buildings}=cityBlocks(data)
const inside=(p,x,z)=>{
 let hit=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[c,d]=p[j]
   if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit
 }
 return hit
}
const box=p=>[0,1].flatMap(k=>[Math.min(...p.map(v=>v[k])),Math.max(...p.map(v=>v[k]))])
const {survey}=await import('../../src/survey.js'),town={...data,street:survey(data)}
const near0=([x,z],m=0)=>x>LIM[0]-m&&x<LIM[1]+m&&z>LIM[2]-m&&z<LIM[3]+m
const sections=lotsOf(town.street.viario).flatMap(l=>[...l.runs.values()]).filter(r=>Array.from({length:Math.ceil(r.length/8)+1},(_,i)=>r.at(Math.min(r.length,i*8))).some(q=>near0(q)))
const carriles=data.roads.filter(r=>!r.walk&&r.p?.length>1).flatMap(r=>r.p.slice(1).map((q,i)=>[r.p[i],q])).filter(([p,q])=>Math.min(p[0],q[0])<LIM[1]&&Math.max(p[0],q[0])>LIM[0]&&Math.min(p[1],q[1])<LIM[3]&&Math.max(p[1],q[1])>LIM[2])
// How far the drawn pavement reaches past the cadastral line a-b, inwards.
function retiro(a,b){
 const l=dist(a,b),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
 let need=0,lane=0
 for(let u=Math.min(.6,l/2);u<=l-Math.min(.6,l/2)+.01;u+=.5){
   const at=d=>[a[0]+u*dx+d*dz,a[1]+u*dz-d*dx]
   let far=-1
   for(let d=-.5;d<2.9;d+=.05){
     if(town.street.pavement(at(d))>0)far=d
     else if(d-far>.3&&(far>-1||d>.2))break
   }
   if(far>-.05)need=Math.max(need,far+.1)
   // A car, a metre on each side and the thickness of a pier fit in the lane.
   for(const [p,q]of carriles){
     if(Math.abs((q[0]-p[0])*dx+(q[1]-p[1])*dz)<.8*dist(p,q))continue
     let d=0
     while(d<3&&segment(at(d),p,q)<2.17)d+=.05
     lane=Math.max(lane,d)
   }
   for(const r of sections){
     const {s,d}=r.project(...at(0))
     if(!(Math.abs(d)<13)||s<.3||s>r.length-.3)continue
     const c=r.at(s,0),e=r.at(s,1),n=[dz,-dx],k=Math.sign((e[0]-c[0])*n[0]+(e[1]-c[1])*n[1])
     if(Math.abs((e[0]-c[0])*n[0]+(e[1]-c[1])*n[1])<.8)continue
     const q=at(0),here=(q[0]-c[0])*n[0]+(q[1]-c[1])*n[1],limit=outer(r,s,k)
     if(here>-1&&here<limit+.05)need=Math.max(need,limit+.05-here)
   }
 }
 return Math.max(lane,Math.min(2.9,need))
}
const near=(p,[l,r,t,b],m)=>{const [a,c,d,e]=box(p);return c>l-m&&a<r+m&&e>t-m&&d<b+m}
const area=p=>p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-c*b},0)/2
const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
// The line of sight on arriving at a street by its name stays open.
const arrivals=(streets.streets??streets).filter(t=>t.walk).map(({walk:[x,z],look:a})=>[-5.95,1.72].map(d=>[x+Math.sin(a)*d,z-Math.cos(a)*d]))
const segment=([x,z],[a,b],[c,d])=>{const l=(c-a)**2+(d-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/l));return Math.hypot(x-a-(c-a)*t,z-b-(d-b)*t)}
const calleDe=m=>data.roads.filter(r=>r.name&&near(r.p,LIM,0)).map(r=>[Math.min(...r.p.slice(1).map((q,i)=>segment(m,r.p[i],q))),r.name]).sort((p,q)=>p[0]-q[0])[0][1]
// Every vertex, twice: end of the segment before it and start of the next one.
function retranquea(p,off){
 const dir=off.map((_,i)=>{const [a,b]=[p[i],p[i+1]],l=dist(a,b)||1;return [(b[0]-a[0])/l,(b[1]-a[1])/l]})
 const push=(q,i)=>[q[0]-dir[i][1]*off[i],q[1]+dir[i][0]*off[i]]
 return p.map((q,k)=>{
   if(!k)return [,push(q,0)]
   if(k===p.length-1)return [push(q,k-1),]
   const a=push(q,k-1),b=push(q,k),[ux,uz]=dir[k-1],[vx,vz]=dir[k],d=ux*vz-uz*vx
   if(Math.abs(d)<.15)return [a,b]
   const t=((b[0]-a[0])*vz-(b[1]-a[1])*vx)/d,m=[a[0]+ux*t,a[1]+uz*t]
   return Math.abs(t)>4?[a,b]:[m,m]
 })
}
// Douglas-Peucker: a rounded corner keeps only the bends that can be seen.
function plain(p,t=.3){
 if(p.length<3)return p
 const [a,b]=[p[0],p.at(-1)],l=dist(a,b)||1
 let k=0,far=0
 p.forEach((q,i)=>{const d=Math.abs((q[0]-a[0])*(b[1]-a[1])-(q[1]-a[1])*(b[0]-a[0]))/l;if(d>far){far=d;k=i}})
 return far<t?[a,b]:[...plain(p.slice(0,k+1),t).slice(0,-1),...plain(p.slice(k),t)]
}
const taken=new Set(frontsA.filter(r=>!r.id.startsWith(id+'-')).map(r=>r.plot))
const old=new Set(foreign.map(c=>c.slice(0,3).join()))
const party=new Map(estado?.party),rows=estado?.rows??[],cuts=estado?.cuts??[],seen=new Set()
for(const cp of estado?[]:fincas){
 if(taken.has(cp)){console.log('ya tiene cierre medido',cp);continue}
 let ring=plots[cp]
 if(area(ring)<0)ring=[...ring].reverse()
 const zone=box(ring),others=plots.map((p,i)=>i).filter(i=>i!==cp&&near(plots[i],zone,3)),built=buildings.filter(b=>near(b.p,zone,2))
 const n=ring.length,open=ring.map((a,i)=>{
   const b=ring[(i+1)%n],l=dist(a,b),nx=(b[1]-a[1])/l,nz=-(b[0]-a[0])/l
   return [.2,.5,.8].filter(t=>others.some(k=>[.5,1.2].some(d=>inside(plots[k],a[0]+(b[0]-a[0])*t+nx*d,a[1]+(b[1]-a[1])*t+nz*d)))).length<2
 })
 const start=open.findIndex((o,i)=>o&&!open[(i+n-1)%n]),runs=[]
 if(start<0&&!open[0])continue
 for(let k=0,run;k<n;k++){
   const i=(Math.max(start,0)+k)%n
   if(!open[i]){run=undefined;continue}
   if(!run)runs.push(run=[ring[i]])
   run.push(ring[(i+1)%n])
 }
 const strips=(runs,retira)=>{
  const lines=[]
 for(const run of runs){
    const p=plain(run),off=p.slice(1).map((q,i)=>retira&&dist(q,p[i])>2.5?+retiro(q,p[i]).toFixed(2):0)
    off.forEach((v,i)=>{if(dist(p[i],p[i+1])<=2.5)off[i]=Math.max(off[i-1]??0,off[i+1]??0)})
    off.forEach((v,i)=>{if(v>.25)console.log('retranqueo',cp,v,p[i].join(),p[i+1].join())})
    moved=Math.max(moved,...off)
    const join=retranquea(p,off)
    for(let i=0;i<p.length-1;i++){
      // Seen from the street, the outline runs from right to left.
      const [a,b]=[join[i+1][0],join[i][1]],l=dist(a,b),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
      const at=(u,d)=>[a[0]+u*dx+d*dz,a[1]+u*dz-d*dx]
      let from
      const push=(u,v)=>{if(v-u>.9)lines.push([at(u,.06),at(v,.06)])}
      for(let u=0;u<=l+.001;u+=.1){
        const busy=built.some(q=>[-.15,.1,.35].some(d=>inside(q.p,...at(u,d))))||arrivals.some(q=>segment(at(u,.2),...q)<.87)
        if(!busy)from??=u
        else if(from!==undefined){push(from,u-.1);from=undefined}
      }
      if(from!==undefined)push(from,l)
    }
  }
  return lines
 }
 let moved=0
 const calla=vallas.get(cp).calla&&new RegExp(vallas.get(cp).calla)
 const lines=strips(runs,true).filter(([a,b])=>!calla||!calla.test(calleDe([(a[0]+b[0])/2,(a[1]+b[1])/2])))
 // Between two villas on the promenade there is a single party wall.
 if(vallas.get(cp).mar){
   const own=[]
   for(let i=0;i<n;i++)if(!open[i])own.push([ring[i],ring[(i+1)%n]])
   const sides=strips(own).filter(([a,b])=>dist(a,b)>1.5&&![...party.values()].flat().some(([p,q])=>[0,.5,1].every(t=>{
     const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,l=dist(p,q)
     return Math.abs((x-p[0])*(q[1]-p[1])-(z-p[1])*(q[0]-p[0]))/l<.6&&Math.abs((x-p[0])*(q[0]-p[0])+(z-p[1])*(q[1]-p[1])-l*l/2)/l<l/2+.5
   })))
   party.set(cp,sides.map(s=>s.map(v=>v.map(x=>+x.toFixed(2)))))
 }
 // A stretch left open to the street splits its front in two.
 const whole=[...lines]
 for(const [j,from,to]of vallas.get(cp).abierto??[]){
   const [a,b]=lines[j],at=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
   lines.splice(j,1,...[[0,from],[to,1]].filter(([l,r])=>(r-l)*dist(a,b)>.9).map(([l,r])=>[at(l),at(r)]))
 }
 rows.push([cp,lines.map(s=>s.map(v=>v.map(x=>+x.toFixed(2))))])
 for(const [a,b]of [...whole,...party.get(cp)??[]]){
   const l=dist(a,b),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
   for(const [kind,list]of [['w',data.walls],['b',data.borders]])list.forEach(([,p],id)=>{
     if(!near(p,[Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[1],b[1])],Math.max(2.05,1.2+moved)))return
     for(let j=0;j<p.length-1;j++){
       const [q,r]=[p[j],p[j+1]].map(([x,z])=>[(x-a[0])*dx+(z-a[1])*dz,(x-a[0])*dz-(z-a[1])*dx]),m=dist(p[j],p[j+1]),key=[kind,id,j].join()
       if(m<.05||Math.abs(q[1]-r[1])/m>.3||Math.abs(q[1]+r[1])/2>Math.max(1.95,1.1+moved)||old.has(key))continue
       const u=t=>q[0]+(r[0]-q[0])*t,inside=[0,1].map(v=>(v*l-q[0])/(r[0]-q[0])).sort((x,y)=>x-y)
       const lo=Math.max(0,inside[0]),hi=Math.min(1,inside[1])
       if((hi-lo)*m<.4)continue
       const found=cuts.find(c=>c.slice(0,3).join()===key),s=lo*m<.5?0:+lo.toFixed(4),e=(1-hi)*m<.5?1:+hi.toFixed(4)
       if(found){found[4]=Math.min(found[4],s);found[5]=Math.max(found[5],e)}
       else cuts.push([kind,id,j,[p[j],p[j+1]].join('/'),s,e,'F'+cp])
     }
   })
 }
}
const names=new Map()
const save=rows=>write(out,`// Generado por scripts/parcelas-e-norte/lindes.mjs. No editar.
// Por finca: frentes de calle, de izquierda a derecha desde la acera, y
// puertas [frente, centro, ancho], qué jardín deducido sustituye cada frente y,
// en las villas, qué frentes dan al paseo.
export const lindes=new Map([
${rows.map(r=>' '+JSON.stringify(r)).join(',\n')}
])
// Calle a la que da cada frente.
export const calles=new Map([
${[...names].map(r=>' '+JSON.stringify(r)).join(',\n')}
])
// Tramos de valla genérica que esos frentes sustituyen.
export const cortesLindes=[
${cuts.map(c=>' '+JSON.stringify(c)).join(',\n')}
]
`)
// The gates are tried on the town without the new walls but also without the
// generic ones, so that only trees, lamps and houses rule a place out.
// A garden deduced from the same plot gives way to its measured front.
// Two gardens on one front split it where they meet, each half with its gate.
const yards=new Map(estado?.yards)
if(!estado){
// Dos o más jardines deducidos sobre un frente lo parten donde se tocan.
for(const cp of vallas.keys()){
 const own=rows.find(r=>r[0]===cp)?.[1],list=(families.yards??[]).flatMap(([,l])=>l).filter(t=>t[2]===cp)
 if(!own||list.length<2)continue
 const byFront=new Map()
 for(const t of list){
   const m=[(t[4]+t[6])/200,(t[5]+t[7])/200],[d,j]=own.map(([a,b],j)=>[segment(m,a,b),j]).sort((p,q)=>p[0]-q[0])[0]
   if(d<4)(byFront.get(j)??byFront.set(j,[]).get(j)).push(t)
 }
 for(const [j,ts]of [...byFront].sort((p,q)=>q[0]-p[0])){
   if(ts.length<2)continue
   const [a,b]=own[j],l=dist(a,b),u=(x,z)=>((x/100-a[0])*(b[0]-a[0])+(z/100-a[1])*(b[1]-a[1]))/l
   const spans=ts.map(t=>[u(t[4],t[5]),u(t[6],t[7])].sort((p,q)=>p-q)).sort((p,q)=>p[0]-q[0])
   const at=[0,...spans.slice(1).map((s,k)=>(spans[k][1]+s[0])/2),l].map(v=>[0,1].map(k=>+(a[k]+(b[k]-a[k])*v/l).toFixed(2)))
   own.splice(j,1,...at.slice(1).map((p,k)=>[at[k],p]))
 }
}
for(const [,series]of families.yards??[])for(const [index,,parcel,,x1,z1,x2,z2]of series)if(vallas.has(parcel)){
 const m=[(x1+x2)/200,(z1+z2)/200],lines=rows.find(r=>r[0]===parcel)?.[1]??[]
 const [d,j]=lines.map(([a,b],j)=>[Math.abs((m[0]-a[0])*(b[1]-a[1])-(m[1]-a[1])*(b[0]-a[0]))/dist(a,b)+Math.max(0,dist(m,[(a[0]+b[0])/2,(a[1]+b[1])/2])-dist(a,b)/2),j]).sort((p,q)=>p[0]-q[0])[0]??[99]
 if(d>4){console.log('jardín deducido sin frente',parcel,index,d.toFixed(1));continue}
 const own=yards.get(parcel)??yards.set(parcel,{}).get(parcel)
 if(own[j]!==undefined)console.log('dos jardines deducidos en un frente',parcel,own[j],index)
 else own[j]=index
}
}
const patio=cp=>yards.get(cp)??{}
save(rows.map(([cp,lines])=>[cp,[lines,lines.map(([a,b],j)=>[j,dist(a,b)/2,dist(a,b),1]),patio(cp)]]))
if(!estado){
 const file=path(tmpdir(),`lindes-${id}-${process.pid}.json`)
 write(file,JSON.stringify({rows,cuts,party:[...party],yards:[...yards]}))
 const {status}=spawnSync(process.execPath,[fileURLToPath(import.meta.url),file],{stdio:'inherit'})
 unlinkSync(file)
 process.exit(status)
}
const {simulation}=await import('../../src/sim.js')
const map=town,s=simulation(map)
console.log('plano',Date.now()-t0)
const roads=data.roads.filter(r=>r.name&&near(r.p,LIM,0)),wide={p:1.113,C:3.413,G:4.413}
const result=[]
for(const [cp,lines]of rows){
 const v=vallas.get(cp),gates=[],frames=lines.map(([a,b])=>{
   const L=dist(a,b),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,at=(u,d)=>[a[0]+u*dx+d*dz,a[1]+u*dz-d*dx]
   const road=roads.map(r=>[Math.min(...r.p.slice(1).map((q,i)=>segment(at(L/2,-4),r.p[i],q))),r.name]).sort((p,q)=>p[0]-q[0])[0]
   return {L,at,heading:(Math.atan2(dz,dx)*180/Math.PI+360)%360,name:road[0]<16?road[1]:'',way:road[0]}
 })
 names.set(cp,frames.map(f=>f.name))
 const house=buildings.filter(b=>near(b.p,box(plots[cp]),1)&&inside(plots[cp],b.p.reduce((t,q)=>t+q[0],0)/b.p.length,b.p.reduce((t,q)=>t+q[1],0)/b.p.length))
 const deep=(f,u)=>{for(let d=.5;d<16;d+=.5)if(house.some(b=>inside(b.p,...f.at(u,d))))return d;return 16}
 const good=(f,u,w)=>{
   if(u-w/2<.42||u+w/2>f.L-.42)return false
   if(gates.some(g=>g[0]===frames.indexOf(f)&&Math.abs(g[1]-u)<(g[2]+w)/2+.45))return false
   const last=f.at(u,-.309)
   if(![[u,-1.658],[u,-1.034],[u-1.741,-.738],[u+1.741,-.738]].some(q=>lineSafe(s,f.at(...q),last,.335)))return false
   return w<2||[-.36,0,.36].every(t=>s.safe(f.at(u+t*w,-1.35),.72))
 }
 const place=(f,w,want)=>{
   for(let k=0;k<f.L*4;k++)for(const u of [want+k*.25,want-k*.25])if(good(f,u,w)){gates.push([frames.indexOf(f),+u.toFixed(2),w]);return true}
   return false
 }
 const pattern=new RegExp(v.calle,'i'),fit=frames.filter(f=>f.L>1.9&&f.way<16),street=fit.filter(f=>pattern.test(f.name)).sort((p,q)=>q.L-p.L)
 const order=[...street,...fit.filter(f=>!street.includes(f)).sort((p,q)=>q.L-p.L)]
 for(const text of v.puertas.split(' ').filter(Boolean).sort((p,q)=>(q[0]==='C')-(p[0]==='C')||(q[0]==='G')-(p[0]==='G'))){
   // p@.3: al 30 % del primer frente donde quepa. p@4/.3: al 30 % del frente 4.
   const [kind,sitio]=text.split('@'),[front,want]=sitio?.includes('/')?sitio.split('/'):[undefined,sitio],w=wide[kind],sizes=kind==='p'?[w,.94]:[w,2.913,2.513]
   if(order.length&&!sizes.some(w=>(front===undefined?order:[frames[front]]).some(f=>{
     if(want!==undefined)return place(f,w,f.L*want)
     const ends=[w/2+.9,f.L-w/2-.9],first=deep(f,ends[0])>=deep(f,ends[1])?ends[0]:ends[1]
     if(kind!=='p')return place(f,w,first)
     const mid=house.length?Math.min(...Array.from({length:Math.ceil(f.L)},(_,i)=>deep(f,i+.5))):16
     const span=Array.from({length:Math.ceil(f.L)},(_,i)=>i+.5).filter(u=>deep(f,u)<=mid+1)
     return place(f,w,span[span.length>>1]??f.L/2)
   })))console.log('sin sitio',cp,text,frames.map(f=>f.name+' '+f.L.toFixed(1)).join(' | '))
 }
 if(v.mar&&!v.ciega){const f=fit.filter(f=>/Passeig/.test(f.name)).sort((p,q)=>q.L-p.L)[0];if(!f||!place(f,wide.p,f.L/2))console.log('sin puerta al mar',cp,frames.map(f=>f.heading.toFixed(0)+' '+f.name+' '+f.L.toFixed(1)).join(' | '))}
 if(!street.length)console.log('sin calle',cp,v.calle,frames.map(f=>f.name+' '+f.way.toFixed(1)+' '+f.L.toFixed(1)).join(' | '))
 result.push([cp,[lines,gates,patio(cp),...(v.mar?[frames.flatMap((f,j)=>/Passeig/.test(f.name)?[j]:[]),party.get(cp)]:[])]])
}
// Recorta también las puntas de valla genérica que asomarían a la acera por fuera
// de un cierre medido y las que irían pegadas a la fachada de una casa.
const frentes=rows.flatMap(([cp,lines])=>lines.map(([a,b])=>({cp,a,l:dist(a,b),dx:(b[0]-a[0])/dist(a,b),dz:(b[1]-a[1])/dist(a,b)})))
const fuera=([x,z])=>frentes.find(({a,l,dx,dz})=>{const u=(x-a[0])*dx+(z-a[1])*dz,d=(x-a[0])*dz-(z-a[1])*dx;return u>-.4&&u<l+.4&&d>-1.7&&d<.3})
const casas=[...leer(plano)].filter(([cp])=>vallas.has(cp)).flatMap(([cp,vs])=>vs.map(v=>({cp,p:data.buildings[v.bu].p})))
const pegada=([x,z],[ux,uz])=>casas.find(({p})=>p.some((a,i)=>{
 const b=p[(i+1)%p.length],l=dist(a,b);if(l<1.5)return false
 const dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l,u=(x-a[0])*dx+(z-a[1])*dz
 return Math.abs(dx*uz-dz*ux)<.2&&u>-.3&&u<l+.3&&Math.abs((x-a[0])*dz-(z-a[1])*dx)<.75
}))
for(const [kind,list]of [['w',data.walls],['b',data.borders]])list.forEach(([,p],id)=>{
 if(!near(p,LIM,-60))return
 for(let j=0;j<p.length-1;j++){
   const [q,r]=[p[j],p[j+1]],m=dist(q,r),key=[kind,id,j].join();if(m<.05||old.has(key))continue
   const n=Math.max(2,Math.ceil(m/.1)),was=cuts.find(c=>c.slice(0,3).join()===key),dir=[(r[0]-q[0])/m,(r[1]-q[1])/m]
   const hit=Array.from({length:n+1},(_,i)=>{const t=i/n,o=[q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t];return was&&t>=was[4]&&t<=was[5]?+was[6].slice(1):(fuera(o)??pegada(o,dir))?.cp})
   const runs=[]
   hit.forEach((h,i)=>{if(!h)return;const l=runs.at(-1);if(l&&(i-l[1])*m/n<.9)l[1]=i;else runs.push([i,i,h])})
   const own=runs.filter(([a,b])=>(b-a)*m/n>.12).sort((a,b)=>b[1]-b[0]-a[1]+a[0])
   if(!own.length)continue
   let [a,b,cp]=own[0];a=a*m/n<.35?0:+(a/n).toFixed(4);b=(n-b)*m/n<.35?1:+(b/n).toFixed(4)
   if(was){was[4]=a;was[5]=b}else cuts.push([kind,id,j,[q,r].join('/'),a,b,'F'+cp])
 }
})
save(result)
console.log('puertas',Date.now()-t0)
console.log(result.length,'fincas',result.reduce((n,r)=>n+r[1][0].length,0),'tramos',result.reduce((n,r)=>n+r[1][1].length,0),'puertas',cuts.length,'cortes')
