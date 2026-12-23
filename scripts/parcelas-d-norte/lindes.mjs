// Mide los frentes de calle de las fincas con jardín de D · norte y las vallas
// genéricas que ya hay sobre esa misma línea. Escribe
// src/parcelasD/norte/lindes.js. Los acabados y las puertas van en cierres.js.
//   node scripts/parcelas-d-norte/lindes.mjs
import {writeFileSync as write} from 'node:fs'
import data from '../../data/benicassim.json' with {type:'json'}
import plots from '../../data/plots.json' with {type:'json'}
import families from '../../data/familias.json' with {type:'json'}
import streets from '../../data/calles.json' with {type:'json'}
import {cityBlocks} from '../../src/cityBlocks.js'
import {limitesB3,cortesB3} from '../../src/parcelasB3/cierres.js'
import {limitesB4,cortesB4} from '../../src/parcelasB4/cierres.js'
import {limitesB5,cortesB5} from '../../src/parcelasB5/cierres.js'
import {fincas,vallas} from '../../src/parcelasD/norte/vallas.js'
import {terracedPlots} from '../../src/patioRows.js'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {lineSafe} from '../parcelas-a/pie.mjs'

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
const near=(p,[l,r,t,b],m)=>{const [a,c,d,e]=box(p);return c>l-m&&a<r+m&&e>t-m&&d<b+m}
const area=p=>p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-c*b},0)/2
const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
// The line of sight on arriving at a street by its name stays open.
const arrivals=(streets.streets??streets).filter(t=>t.walk).map(({walk:[x,z],look:a})=>[-5.95,1.72].map(d=>[x+Math.sin(a)*d,z-Math.cos(a)*d]))
const segment=([x,z],[a,b],[c,d])=>{const l=(c-a)**2+(d-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/l));return Math.hypot(x-a-(c-a)*t,z-b-(d-b)*t)}
// Douglas-Peucker: a rounded corner keeps only the bends that can be seen.
function plain(p,t=.3){
 if(p.length<3)return p
 const [a,b]=[p[0],p.at(-1)],l=dist(a,b)||1
 let k=0,far=0
 p.forEach((q,i)=>{const d=Math.abs((q[0]-a[0])*(b[1]-a[1])-(q[1]-a[1])*(b[0]-a[0]))/l;if(d>far){far=d;k=i}})
 return far<t?[a,b]:[...plain(p.slice(0,k+1),t).slice(0,-1),...plain(p.slice(k),t)]
}
// Footpaths between villas run right along the plots: keep their clear width.
// The first one bends as src/villas.js draws it.
const passages=[]
const clear=(q,core)=>{
 for(const [p,need]of passages)for(let i=1;i<p.length;i++){
   const [a,b]=[p[i-1],p[i]],l=dist(a,b),u=((q[0]-a[0])*(b[0]-a[0])+(q[1]-a[1])*(b[1]-a[1]))/l,off=([x,z])=>((x-a[0])*(b[1]-a[1])-(z-a[1])*(b[0]-a[0]))/l
   const side=Math.sign(off(core)),d=off(q)*side
   if(u<0||u>l||Math.abs(d)>=need)continue
   const m=(need-d)*side
   q=[q[0]+(b[1]-a[1])/l*m,q[1]-(b[0]-a[0])/l*m]
 }
 return q
}
const taken=new Set([...limitesB3,...limitesB4,...limitesB5].map(r=>r.plot))
const old=new Set([...cortesB3,...cortesB4,...cortesB5].map(c=>c.slice(0,3).join()))
// Front gardens already built by hand (src/patioRows.js) keep their own wall.
// survey.js is loaded later on: it would bring in the previous fences.
const handmade=[]
terracedPlots(data,handmade)
const patios=handmade.filter(o=>o.patio==='front').map(o=>o.p)
const party=new Map(),rows=[],cuts=[],seen=new Set()
for(const cp of fincas){
 if(taken.has(cp)){console.log('ya tiene cierre medido',cp);continue}
 let ring=plots[cp]
 if(area(ring)<0)ring=[...ring].reverse()
 const core=[0,1].map(k=>ring.reduce((t,q)=>t+q[k],0)/ring.length)
 ring=ring.map(q=>clear(q,core))
 const zone=box(ring),others=plots.map((p,i)=>i).filter(i=>i!==cp&&near(plots[i],zone,3)),built=buildings.filter(b=>near(b.p,zone,2))
 const n=ring.length,open=ring.map((a,i)=>{
   if(vallas.get(cp).todo)return true
   const b=ring[(i+1)%n],l=dist(a,b),nx=(b[1]-a[1])/l,nz=-(b[0]-a[0])/l
   return [.2,.5,.8].filter(t=>others.some(k=>[.5,1.2].some(d=>inside(plots[k],a[0]+(b[0]-a[0])*t+nx*d,a[1]+(b[1]-a[1])*t+nz*d)))).length<2
 })
 const start=open.findIndex((o,i)=>o&&!open[(i+n-1)%n]),runs=[]
 if(start<0&&!open[0])continue
 // A plot open all round is walked in two halves.
 for(let k=0,run;k<n;k++){
   if(start<0&&k===n>>1)run=undefined
   const i=(Math.max(start,0)+k)%n
   if(!open[i]){run=undefined;continue}
   if(!run)runs.push(run=[ring[i]])
   run.push(ring[(i+1)%n])
 }
 const back=.06,strips=runs=>{
  const lines=[]
 for(const run of runs){
    const p=plain(run)
    for(let i=0;i<p.length-1;i++){
      // Seen from the street, the outline runs from right to left.
      const [a,b]=[p[i+1],p[i]],l=dist(a,b),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
      const at=(u,d)=>[a[0]+u*dx+d*dz,a[1]+u*dz-d*dx]
      let from
      const push=(u,v)=>{if(v-u>.5)lines.push([at(u,back),at(v,back)])}
      for(let u=0;u<=l+.001;u+=.1){
        const busy=built.some(q=>[-.15,.1,.35].some(d=>inside(q.p,...at(u,d))))||arrivals.some(q=>segment(at(u,.2),...q)<.87)||patios.some(q=>dist(q[0],at(u,0))<9&&q.some((c,k)=>segment(at(u,0),c,q[(k+1)%q.length])<1.9))
        if(!busy)from??=u
        else if(from!==undefined){push(from,u-.1);from=undefined}
      }
      if(from!==undefined)push(from,l)
    }
  }
  return lines
 }
 const lines=strips(runs)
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
 // Streets whose fence is already drawn by hand keep it.
 const {salvo}=vallas.get(cp)
 if(salvo){
   const named=data.roads.filter(r=>r.name),busy=([a,b])=>{
     const m=[(a[0]+b[0])/2,(a[1]+b[1])/2]
     return salvo.test(named.map(r=>[Math.min(...r.p.slice(1).map((q,i)=>segment(m,r.p[i],q))),r.name]).sort((p,q)=>p[0]-q[0])[0][1])
   }
   lines.splice(0,lines.length,...lines.filter(l=>!busy(l)))
 }
 rows.push([cp,lines])
}
// Where the pavement of the game runs over the plot, the fence steps back
// behind it and the corners are found again.
{
 const all=rows.flatMap(r=>r[1]),back=JSON.parse(execFileSync(process.execPath,[fileURLToPath(new URL('aceras.mjs',import.meta.url))],{input:JSON.stringify(all),maxBuffer:1<<26}))
 let i=0
 for(const row of rows){
   const old=row[1],moved=old.map(([a,b])=>{
     const [s,e]=back[i++].map(v=>v+(vallas.get(row[0]).retira??0)),l=dist(a,b),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
     if(s||e)console.log('retirado de la acera',row[0],s.toFixed(2),e.toFixed(2))
     return [[a[0]+s*dz,a[1]-s*dx],[b[0]+e*dz,b[1]-e*dx]]
   })
   for(const [j,p]of old.entries())for(const [k,q]of old.entries())if(j!==k&&dist(p[0],q[1])<.5&&(dist(moved[j][0],p[0])>.01||dist(moved[k][1],q[1])>.01)){
     const [a,b]=moved[j],[c,d]=moved[k],[ux,uz,vx,vz]=[b[0]-a[0],b[1]-a[1],d[0]-c[0],d[1]-c[1]],det=ux*vz-uz*vx
     const lu=Math.hypot(ux,uz),lv=Math.hypot(vx,vz)
     if(Math.abs(det)>.35*lu*lv){
       const t=((c[0]-a[0])*vz-(c[1]-a[1])*vx)/det,m=[a[0]+t*ux,a[1]+t*uz]
       if(dist(m,p[0])<4){moved[j][0]=m;moved[k][1]=m.slice();continue}
     }
     // Nearly straight on: both take the larger step back.
     const w=Math.max(dist(a,p[0]),dist(d,q[1])),nx=uz/lu+vz/lv,nz=-ux/lu-vx/lv,n=Math.hypot(nx,nz)
     moved[j][0]=[p[0][0]+w*nx/n,p[0][1]+w*nz/n];moved[k][1]=moved[j][0].slice()
   }
   row[1]=moved.map(s=>s.map(v=>v.map(x=>+x.toFixed(2))))
   for(const [a,b]of row[1])for(let t=0;t<=1;t+=.02){const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;if(buildings.some(q=>inside(q.p,x,z))){console.log('cierre dentro de un edificio',row[0],x.toFixed(1),z.toFixed(1));break}}
 }
}
for(const [cp,lines]of rows){
 for(const [a,b]of [...lines,...party.get(cp)??[]]){
   const l=dist(a,b),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
   for(const [kind,list]of [['w',data.walls],['b',data.borders]])list.forEach(([,p],id)=>{
     if(!near(p,[Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[1],b[1])],2.5))return
     for(let j=0;j<p.length-1;j++){
       const [q,r]=[p[j],p[j+1]].map(([x,z])=>[(x-a[0])*dx+(z-a[1])*dz,(x-a[0])*dz-(z-a[1])*dx]),m=dist(p[j],p[j+1]),key=[kind,id,j].join()
       // The short chamfer of a corner goes with the fence that replaces it.
       if(m<1.9&&!old.has(key)&&[p[j],p[j+1]].every(v=>segment(v,a,b)<1.5)&&Math.abs(q[1]-r[1])/m>.3&&!cuts.some(c=>c.slice(0,3).join()===key)){cuts.push([kind,id,j,[p[j],p[j+1]].join('/'),0,1,'F'+cp]);continue}
       if(m<.05||Math.abs(q[1]-r[1])/m>.3||Math.abs(q[1]+r[1])/2>2.35||old.has(key))continue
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
const out=new URL('../../src/parcelasD/norte/lindes.js',import.meta.url)
const save=rows=>write(out,`// Generado por scripts/parcelas-d-norte/lindes.mjs. No editar.
// Por finca: frentes de calle, de izquierda a derecha desde la acera, y
// puertas [frente, centro, ancho], qué jardín deducido sustituye cada frente y,
// en las villas, qué frentes dan al paseo.
export const lindes=new Map([
${rows.map(r=>' '+JSON.stringify(r)).join(',\n')}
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
const yards=new Map(),halves=new Map()
for(const [,series]of families.yards??[])for(const [k,t]of series.entries()){
 const n=series[k+1],own=rows.find(r=>r[0]===t[2])?.[1]
 if(!n||n[2]!==t[2]||!own)continue
 const ends=[[t[4],t[5]],[t[6],t[7]]].map(p=>p.map(v=>v/100)),next=[[n[4],n[5]],[n[6],n[7]]].map(p=>p.map(v=>v/100))
 const m=ends.sort((p,q)=>Math.min(...next.map(v=>dist(v,p)))-Math.min(...next.map(v=>dist(v,q))))[0]
 const j=own.map(([a,b],j)=>[segment(m,a,b),j]).sort((p,q)=>p[0]-q[0])[0][1],[a,b]=own[j],l=dist(a,b)
 const u=((m[0]-a[0])*(b[0]-a[0])+(m[1]-a[1])*(b[1]-a[1]))/l,cut=[0,1].map(k=>+(a[k]+(b[k]-a[k])*u/l).toFixed(2))
 if(u<2||u>l-2)continue
 own.splice(j,1,[a,cut],[cut,b])
 halves.set(t[2],[j,j+1])
}
for(const [,series]of families.yards??[])for(const [index,,parcel,,x1,z1,x2,z2]of series)if(vallas.has(parcel)){
 const m=[(x1+x2)/200,(z1+z2)/200],lines=rows.find(r=>r[0]===parcel)?.[1]??[]
 const [d,j]=lines.map(([a,b],j)=>[Math.abs((m[0]-a[0])*(b[1]-a[1])-(m[1]-a[1])*(b[0]-a[0]))/dist(a,b)+Math.max(0,dist(m,[(a[0]+b[0])/2,(a[1]+b[1])/2])-dist(a,b)/2),j]).sort((p,q)=>p[0]-q[0])[0]??[99]
 if(d>4){console.log('jardín deducido sin frente',parcel,index,d.toFixed(1));continue}
 const own=yards.get(parcel)??yards.set(parcel,{}).get(parcel)
 if(own[j]!==undefined)console.log('dos jardines deducidos en un frente',parcel,own[j],index)
 else own[j]=index
}
const patio=cp=>yards.get(cp)??{}
save(rows.map(([cp,lines])=>[cp,[lines,lines.map(([a,b],j)=>[j,dist(a,b)/2,dist(a,b),1]),patio(cp)]]))
const {simulation}=await import('../../src/sim.js'),{survey}=await import('../../src/survey.js')
const map={...data,street:survey(data)},s=simulation(map)
console.log('plano',Date.now()-t0)
const roads=data.roads.filter(r=>r.name&&near(r.p,[-1650,60,300,780],0)),wide={p:1.113,C:3.413,G:4.413}
const result=[]
for(const [cp,lines]of rows){
 const v=vallas.get(cp),gates=[],frames=lines.map(([a,b])=>{
   const L=dist(a,b),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,at=(u,d)=>[a[0]+u*dx+d*dz,a[1]+u*dz-d*dx]
   const road=roads.map(r=>[Math.min(...r.p.slice(1).map((q,i)=>segment(at(L/2,-4),r.p[i],q))),r.name]).sort((p,q)=>p[0]-q[0])[0]
   return {L,at,heading:(Math.atan2(dz,dx)*180/Math.PI+360)%360,name:road[0]<16?road[1]:'',way:road[0]}
 })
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
 // Open ways to a shop or a public passage come first and have no leaf.
 for(const [x,z,w]of v.pasos??[]){
   const [d,f]=frames.map(f=>{const o=f.at(0,0),e=f.at(1,0);return [segment([x,z],o,f.at(f.L,0)),f,((x-o[0])*(e[0]-o[0])+(z-o[1])*(e[1]-o[1]))]}).sort((p,q)=>p[0]-q[0]).map(([d,f,u])=>[d,f,u])[0]
   const o=f.at(0,0),e=f.at(1,0),u=(x-o[0])*(e[0]-o[0])+(z-o[1])*(e[1]-o[1])
   if(d>2)console.log('paso lejos del cierre',cp,d.toFixed(1))
   gates.push([frames.indexOf(f),+Math.max(w/2+.35,Math.min(f.L-w/2-.35,u)).toFixed(2),w,1])
 }
 for(const kind of v.puertas.split(' ').sort((p,q)=>(q==='C')-(p==='C')||(q==='G')-(p==='G'))){
   const w=wide[kind],sizes=kind==='p'?[w,.94]:[w,2.913,2.513]
   if(order.length&&!sizes.some(w=>order.some(f=>{
     const ends=[w/2+.9,f.L-w/2-.9],first=deep(f,ends[0])>=deep(f,ends[1])?ends[0]:ends[1]
     if(kind!=='p')return place(f,w,first)
     const mid=house.length?Math.min(...Array.from({length:Math.ceil(f.L)},(_,i)=>deep(f,i+.5))):16
     const span=Array.from({length:Math.ceil(f.L)},(_,i)=>i+.5).filter(u=>deep(f,u)<=mid+1)
     return place(f,w,span[span.length>>1]??f.L/2)
   })))console.log('sin sitio',cp,kind,frames.map(f=>f.name+' '+f.L.toFixed(1)).join(' | '))
 }
 for(const j of halves.get(cp)??[])if(!gates.some(g=>g[0]===j)&&!place(frames[j],wide.p,frames[j].L/2))console.log('mitad sin puerta',cp,j)
 if(v.mar&&!v.ciega){const f=fit.filter(f=>/Passeig/.test(f.name)).sort((p,q)=>q.L-p.L)[0];if(!f||!place(f,wide.p,f.L/2))console.log('sin puerta al mar',cp,frames.map(f=>f.heading.toFixed(0)+' '+f.name+' '+f.L.toFixed(1)).join(' | '))}
 if(!street.length)console.log('sin calle',cp,v.calle,frames.map(f=>f.name+' '+f.way.toFixed(1)+' '+f.L.toFixed(1)).join(' | '))
 result.push([cp,[lines,gates,patio(cp),...(v.mar?[frames.flatMap((f,j)=>/Passeig/.test(f.name)?[j]:[]),party.get(cp)]:[])]])
}
save(result)
console.log('puertas',Date.now()-t0)
console.log(result.length,'fincas',result.reduce((n,r)=>n+r[1][0].length,0),'tramos',result.reduce((n,r)=>n+r[1][1].length,0),'puertas',cuts.length,'cortes')
