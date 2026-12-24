// Mide los frentes de calle de las fincas de Montornés o del centro, retira cada línea hasta
// quedar detrás de la acera, busca las vallas genéricas que sustituye y coloca
// las puertas donde se puede pasar. Escribe el lindes.js de esa zona.
// Es el medidor de scripts/parcelas-g/lindes.mjs.
//   node scripts/parcelas-h-montornes/lindes.mjs [montornes|centro]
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
import {centrados as oeste} from '../../src/viario/h2/ejes.js'
import {centrados as centro} from '../../src/viario/h5/ejes.js'

// Second process: a fresh game, with the new fronts open, tries the gates.
const [carpeta='montornes',paso]=process.argv.slice(2),zona='h-'+carpeta,estado=paso&&JSON.parse(read(paso,'utf8'))
const centrados=new Map([...oeste,...centro])
const {celdas}=await import(`../parcelas-${zona}/zona.mjs`)
const zone=[...new Set(celdas.values())].map(k=>k.split(',').map(Number))
const out=new URL(`../../src/parcelasH/${carpeta}/lindes.js`,import.meta.url)
if(!existsSync(out))write(out,'export const lindes=new Map()\nexport const calles=new Map()\nexport const cortesLindes=[]\n')
const {fincas,vallas}=await import(`../../src/parcelasH/${carpeta}/vallas.js`)
const {frontsA}=await import('../../src/parcelasA/cierres.js')
const others=['../../src/parcelasB3/cierres.js','../../src/parcelasB4/cierres.js','../../src/parcelasB5/cierres.js',...['norte','centro','sur'].map(z=>'../../src/parcelasE/'+z+'/cierres.js')]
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
const carriles=data.roads.filter(r=>!r.walk&&r.p?.length>1).map(r=>centrados.get(r.id)??r.p).flatMap(p=>p.slice(1).map((q,i)=>[p[i],q])).filter(([p,q])=>Math.min(p[0],q[0])<LIM[1]&&Math.max(p[0],q[0])>LIM[0]&&Math.min(p[1],q[1])<LIM[3]&&Math.max(p[1],q[1])>LIM[2])
// Solo cuentan las calles que pasan a menos de 16 m de la linde.
const cajas=new Map(sections.map(r=>{const q=Array.from({length:Math.ceil(r.length)+1},(_,i)=>r.at(Math.min(r.length,i)));return [r,[0,1].flatMap(k=>[Math.min(...q.map(v=>v[k])),Math.max(...q.map(v=>v[k]))])]}))
const junto=(a,b)=>sections.filter(r=>{const c=cajas.get(r);return [0,1].every(k=>Math.max(a[k],b[k])+16>c[2*k]&&Math.min(a[k],b[k])-16<c[2*k+1])})
// How far the drawn pavement reaches past the cadastral line a-b, inwards.
function retiro(a,b){
 const l=dist(a,b),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
 const proximas=junto(a,b),carril=carriles.filter(([p,q])=>[0,1].every(k=>Math.max(a[k],b[k])+8>Math.min(p[k],q[k])&&Math.min(a[k],b[k])-8<Math.max(p[k],q[k])))
 let need=0,lane=0
 for(let u=Math.min(.6,l/2);u<=l-Math.min(.6,l/2)+.01;u+=.5){
   const at=d=>[a[0]+u*dx+d*dz,a[1]+u*dz-d*dx]
   let far=-1
   for(let d=-.5;d<3.3;d+=.05){
     if(town.street.pavement(at(d))>0)far=d
     else if(d-far>.3&&(far>-1||d>.2))break
   }
   if(far>-.05)need=Math.max(need,far+.1)
   // A car, a metre on each side and the thickness of a pier fit in the lane.
   for(const [p,q]of carril){
     if(Math.abs((q[0]-p[0])*dx+(q[1]-p[1])*dz)<.8*dist(p,q))continue
     let d=0
     while(d<3&&segment(at(d),p,q)<2.17)d+=.05
     lane=Math.max(lane,d)
   }
   for(const r of proximas){
     const {s,d}=r.project(...at(0))
     if(!(Math.abs(d)<13)||s<.3||s>r.length-.3)continue
     const c=r.at(s,0),e=r.at(s,1),n=[dz,-dx],k=Math.sign((e[0]-c[0])*n[0]+(e[1]-c[1])*n[1])
     if(Math.abs((e[0]-c[0])*n[0]+(e[1]-c[1])*n[1])<.8)continue
     const q=at(0),here=(q[0]-c[0])*n[0]+(q[1]-c[1])*n[1],limit=outer(r,s,k)
     if(here>-1&&here<limit+.05)need=Math.max(need,limit+.05-here)
   }
 }
 return Math.max(lane,Math.min(3.3,need))
}
// A plot can ask for a deeper setback on one street, where the verge is used.
function mete(cp,a,b){
 const ask=Object.entries(vallas.get(cp).mete??{})
 if(!ask.length)return 0
 const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],way=r=>Math.min(...r.p.slice(1).map((q,i)=>segment(m,r.p[i],q)))
 const name=data.roads.filter(r=>r.name&&!r.walk&&r.p?.length>1).reduce((t,r)=>{const d=way(r);return d<t[0]?[d,r.name]:t},[16,''])[1]
 return Math.max(0,...ask.filter(([k])=>name.includes(k)).map(([,d])=>d))
}
// Muros que en la ortofoto están más cerca de la calle que su linde: `saca` dice
// cuánto salen, sin pasar nunca del trasdós de la acera.
function saca(cp,a,b){
 const ask=vallas.get(cp).saca??0
 if(!ask)return 0
 const l=dist(a,b),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
 const proximas=junto(a,b)
 let libre=ask
 for(let u=0;u<=l;u+=.5)for(const r of proximas){
   const p=[a[0]+u*dx,a[1]+u*dz],{s,d}=r.project(...p)
   if(s<.3||s>r.length-.3||Math.abs(d)>13)continue
   const c=r.at(s,0),e=r.at(s,1),k=Math.sign((e[0]-c[0])*(p[0]-c[0])+(e[1]-c[1])*(p[1]-c[1]))||1
   libre=Math.min(libre,Math.abs(d)-outer(r,s,k)-.1)
 }
 return Math.max(0,libre)
}
const near=(p,[l,r,t,b],m)=>{const [a,c,d,e]=box(p);return c>l-m&&a<r+m&&e>t-m&&d<b+m}
const area=p=>p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-c*b},0)/2
const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
// The line of sight on arriving at a street by its name stays open.
const arrivals=(streets.streets??streets).filter(t=>t.walk).map(({walk:[x,z],look:a})=>[-5.95,1.72].map(d=>[x+Math.sin(a)*d,z-Math.cos(a)*d]))
const segment=([x,z],[a,b],[c,d])=>{const l=(c-a)**2+(d-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/l));return Math.hypot(x-a-(c-a)*t,z-b-(d-b)*t)}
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
const taken=new Set(frontsA.filter(r=>!r.id.startsWith(zona+'-')).map(r=>r.plot))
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
 // Una manzana de un solo dueño no tiene vecinos: su contorno cerrado se parte
 // por el vértice más lejano para que quede en dos tramos.
 if(start<0){
   const [r]=runs.splice(0),m=r.reduce((m,p,i)=>dist(p,r[0])>dist(r[m],r[0])?i:m,0)
   runs.push(r.slice(0,m+1),r.slice(m))
 }
 const strips=(runs,retira)=>{
  const lines=[]
 for(const run of runs){
    const p=plain(run),off=p.slice(1).map((q,i)=>retira&&dist(q,p[i])>2.5?+(Math.max(retiro(q,p[i]),mete(cp,q,p[i]))||-saca(cp,q,p[i])).toFixed(2):0)
    off.forEach((v,i)=>{if(dist(p[i],p[i+1])<=2.5)off[i]=Math.max(off[i-1]??0,off[i+1]??0)})
    off.forEach((v,i)=>{if(v>.25)console.log('retranqueo',cp,v,p[i].join(),p[i+1].join())})
    moved=Math.max(moved,...off.map(Math.abs))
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
 const lines=strips(runs,true)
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
 // Positions refer to the measured fronts, whatever else is opened.
 const gaps=Map.groupBy(vallas.get(cp).abierto??[],g=>g[0])
 for(const j of [...gaps.keys()].sort((p,q)=>q-p)){
   if(!lines[j])throw Error('frente '+j+' inexistente en '+cp)
   const [a,b]=lines[j],at=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],keep=[]
   let u=0
   for(const [,from,to]of gaps.get(j).toSorted((p,q)=>p[1]-q[1])){keep.push([u,from]);u=to}
   lines.splice(j,1,...[...keep,[u,1]].filter(([l,r])=>(r-l)*dist(a,b)>.9).map(([l,r])=>[at(l),at(r)]))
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
const save=rows=>write(out,`// Generado por scripts/parcelas-h-montornes/lindes.mjs${carpeta==='montornes'?'':' '+carpeta}. No editar.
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
// Several gardens on one front split it between them, each part with its gate.
const yards=new Map(estado?.yards),halves=new Map(estado?.halves)
if(!estado){
const gardens=Map.groupBy((families.yards??[]).flatMap(([,series])=>series),t=>t[2])
for(const [cp,own]of rows){
 const fronts=new Map()
 for(const t of gardens.get(cp)??[]){
   const m=[(t[4]+t[6])/200,(t[5]+t[7])/200]
   const [d,j]=own.map(([a,b],j)=>[segment(m,a,b),j]).sort((p,q)=>p[0]-q[0])[0]??[99]
   if(d>4)continue
   const [a,b]=own[j],u=((m[0]-a[0])*(b[0]-a[0])+(m[1]-a[1])*(b[1]-a[1]))/dist(a,b)
   ;(fronts.get(j)??fronts.set(j,[]).get(j)).push(u)
 }
 const parts=[]
 for(const [j,us]of [...fronts].sort((p,q)=>q[0]-p[0])){
   if(us.length<2)continue
   us.sort((p,q)=>p-q)
   const [a,b]=own[j],l=dist(a,b),at=u=>[0,1].map(k=>+(a[k]+(b[k]-a[k])*u/l).toFixed(2))
   const cuts=us.slice(1).map((u,k)=>(u+us[k])/2),ends=[0,...cuts,l],split=cuts.map((_,k)=>[at(ends[k]),at(ends[k+1])])
   split.push([at(ends.at(-2)),b]);split[0][0]=a
   own.splice(j,1,...split);parts.push(...split)
 }
 if(parts.length)halves.set(cp,parts.map(p=>own.indexOf(p)))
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
const enSerie=new Set((families.yards??[]).filter(t=>t[1].length>1).flatMap(t=>t[1].map(r=>r[0])))
const patio=cp=>yards.get(cp)??{}
save(rows.map(([cp,lines])=>[cp,[lines,lines.map(([a,b],j)=>[j,dist(a,b)/2,dist(a,b),1]),patio(cp)]]))
if(!estado){
 const file=path(tmpdir(),`lindes-${zona}-${process.pid}.json`)
 write(file,JSON.stringify({rows,cuts,party:[...party],yards:[...yards],halves:[...halves]}))
 const {status}=spawnSync(process.execPath,[fileURLToPath(import.meta.url),carpeta,file],{stdio:'inherit'})
 unlinkSync(file)
 process.exit(status)
}
const {simulation}=await import('../../src/sim.js')
const {inTerrers}=await import('../../src/terrers.js')
const map=town,s=simulation(map)
console.log('plano',Date.now()-t0)
const roads=data.roads.filter(r=>r.name&&near(r.p,LIM,0)),wide={p:1.113,C:3.413,G:4.413}
const result=[]
for(const [cp,lines]of rows){
 const v=vallas.get(cp),gates=[],frames=lines.map(([a,b])=>{
   const L=dist(a,b),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,at=(u,d)=>[a[0]+u*dx+d*dz,a[1]+u*dz-d*dx]
   const road=roads.map(r=>[Math.min(...r.p.slice(1).map((q,i)=>segment(at(L/2,-4),r.p[i],q))),r.name]).sort((p,q)=>p[0]-q[0])[0]
   return {L,at,heading:(Math.atan2(dz,dx)*180/Math.PI+360)%360,name:[.1,.5,.9].filter(t=>inTerrers(...at(L*t,-1))).length>1?'(avenida)':road[0]<16?road[1]:'',way:road[0]}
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
 const pattern=new RegExp(v.calle,'i'),fit=frames.filter(f=>f.L>1.9&&f.way<16&&(f.name!=='(avenida)'||frames.every(f=>f.name==='(avenida)'))),street=fit.filter(f=>pattern.test(f.name)).sort((p,q)=>q.L-p.L)
 const order=[...street,...fit.filter(f=>!street.includes(f)).sort((p,q)=>q.L-p.L)]
 for(const text of v.puertas.split(' ').filter(Boolean).sort((p,q)=>(q[0]==='C')-(p[0]==='C')||(q[0]==='G')-(p[0]==='G'))){
   const [kind,want]=text.split('@'),w=wide[kind],sizes=kind==='p'?[w,.94]:[w,2.913,2.513]
   if(order.length&&!sizes.some(w=>order.some(f=>{
     if(want!==undefined)return place(f,w,f.L*want)
     const ends=[w/2+.9,f.L-w/2-.9],first=deep(f,ends[0])>=deep(f,ends[1])?ends[0]:ends[1]
     if(kind!=='p')return place(f,w,first)
     const mid=house.length?Math.min(...Array.from({length:Math.ceil(f.L)},(_,i)=>deep(f,i+.5))):16
     const span=Array.from({length:Math.ceil(f.L)},(_,i)=>i+.5).filter(u=>deep(f,u)<=mid+1)
     return place(f,w,span[span.length>>1]??f.L/2)
   })))console.log('sin sitio',cp,kind,frames.map(f=>f.name+' '+f.L.toFixed(1)).join(' | '))
 }
 for(const j of halves.get(cp)??[])if(!gates.some(g=>g[0]===j)&&!place(frames[j],wide.p,frames[j].L/2))console.log('mitad sin puerta',cp,j)
 // Un jardín que comparte valla con el de al lado abre a su calle.
 for(const [j,bi]of Object.entries(patio(cp)))if(enSerie.has(bi)&&!gates.some(g=>g[0]===+j)&&!place(frames[j],wide.p,frames[j].L/2)&&!place(frames[j],.94,frames[j].L/2))console.log('jardín sin puerta',cp,j)
 if(v.mar&&!v.ciega){const f=fit.filter(f=>/Passeig/.test(f.name)).sort((p,q)=>q.L-p.L)[0];if(!f||!place(f,wide.p,f.L/2))console.log('sin puerta al mar',cp,frames.map(f=>f.heading.toFixed(0)+' '+f.name+' '+f.L.toFixed(1)).join(' | '))}
 if(!street.length)console.log('sin calle',cp,v.calle,frames.map(f=>f.name+' '+f.way.toFixed(1)+' '+f.L.toFixed(1)).join(' | '))
 result.push([cp,[lines,gates,patio(cp),...(v.mar?[frames.flatMap((f,j)=>/Passeig/.test(f.name)?[j]:[]),party.get(cp)]:[])]])
}
save(result)
console.log('puertas',Date.now()-t0)
console.log(result.length,'fincas',result.reduce((n,r)=>n+r[1][0].length,0),'tramos',result.reduce((n,r)=>n+r[1][1].length,0),'puertas',cuts.length,'cortes')
