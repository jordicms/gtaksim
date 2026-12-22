// node scripts/parcelas-e-centro/umbrales.mjs centro
// Portones de una zona de E con un coche aparcado delante, para viario. Solo lee.
// Misma proyección que scripts/parcelas-b5/umbrales.mjs.
import data from '../../data/benicassim.json' with {type:'json'}
import {survey} from '../../src/survey.js'
import {segment} from '../../src/geo.js'
import {lineFrame} from '../../src/parcelasA/parcelas.js'

const limites=Object.entries(await import('../../src/parcelasE/'+process.argv[2]+'/cierres.js')).find(([k])=>k.startsWith('limites'))[1]
const street=survey(data),parked=street.obstacles.filter(o=>o.parked&&o.p),n=v=>v.toFixed(2).replace('.',',').replace('-','−')
const roads=data.roads.filter(r=>r.p?.length>1&&!r.walk)
const way=p=>roads.flatMap(r=>r.p.slice(1).map((b,i)=>({d:segment(...p,r.p[i],b).d,name:r.name}))).sort((a,b)=>a.d-b.d)[0]
const rows=[]
let all=0
for(const spec of limites)for(const e of spec.entries??[])if(e.w>1.96){
 all++
 const f=lineFrame(spec),o=f.point(e.u),q=f.point(e.u,-1),[nx,nz]=[q[0]-o[0],q[1]-o[1]],spans=[],cars=[],{d,name}=way(o)
 for(const {p}of parked){
   const t=p.map(([x,z])=>[(x-o[0])*-nz+(z-o[1])*nx,(x-o[0])*nx+(z-o[1])*nz]),v=Math.min(...t.map(a=>a[1])),u=t.map(a=>a[0])
   if(v<.1||v>Math.min(7.2,d))continue
   const l=Math.max(-e.w/2,Math.min(...u)),r=Math.min(e.w/2,Math.max(...u))
   if(r-l>.025){spans.push([l,r]);cars.push([0,1].map(k=>p.reduce((s,a)=>s+a[k],0)/p.length))}
 }
 let at=-e.w/2,free=0
 for(const [l,r]of spans.sort((a,b)=>a[0]-b[0])){free=Math.max(free,l-at);at=Math.max(at,r)}
 free=Math.max(free,e.w/2-at)
 if(free<Math.min(e.w,2.2)-.01)rows.push([Math.floor(o[1]/180),Math.floor(o[0]/180),`| ${Math.floor(o[0]/180)},${Math.floor(o[1]/180)} | CP ${spec.plot} · ${name} | ${n(o[0])} / ${n(o[1])} | ${n(e.w)} | ${n(free)} | ${cars.map(c=>c.map(n).join(' / ')).join(' y ')} |`.replaceAll('| -','| −').replace(/,-(\d) \|/,',−$1 |')])
}
console.log('| Casilla | Finca y calle | X / Z del portón | Luz | Libre | Coches en |\n|---|---|---:|---:|---:|---|')
for(const r of rows.sort((a,b)=>b[0]-a[0]||a[1]-b[1]))console.log(r[2])
console.error(rows.length+' de '+all)
