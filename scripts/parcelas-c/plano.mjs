// Mide las caras de los edificios de C · casco y escribe
// src/parcelasC/casco/plano.js. No decide acabados: solo dice qué da a la
// calle, qué a un jardín o patio y qué queda tapado por el vecino.
//   node scripts/parcelas-c/plano.mjs
// Con la ruta de un ámbito (nombre, carpeta, sufijo, caja y fincas) mide otra zona:
//   node scripts/parcelas-c/plano.mjs scripts/parcelas-d-ametlers/zona.mjs
import {writeFileSync as write} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import data from '../../data/benicassim.json' with {type:'json'}
import plots from '../../data/plots.json' with {type:'json'}
import {cityBlocks} from '../../src/cityBlocks.js'
import {surveyedFaces} from '../../src/parcelasA/alzados.js'

const {nombre,carpeta,sufijo,caja,fincas,vistas=[],vacios=[],hechos=[]}=process.argv[2]?(await import(pathToFileURL(resolve(process.argv[2])))).default:
 {nombre:'C · casco',carpeta:'parcelasC/casco',sufijo:'CCasco',caja:[-1180,60,-800,-280]}
const {['alzados'+sufijo]:propias}=await import(`../../src/${carpeta}/alzados.js`)
const casillas=[-6,-5,-4,-3,-2,-1].flatMap(x=>[-3,-4].map(z=>x+','+z))
const ajenas=[1271,1318,1400,1401,1402]
// Shops keep their own front, and so do the volumes another sector measured.
// The drawn city, where a few shopfronts already join their short edges.
const {buildings,fronts}=cityBlocks(data),own=new Set(propias)
// `hechos`: volúmenes que otra parte del juego ya dibuja.
const done=new Set([...surveyedFaces.filter(r=>!own.has(r)).map(r=>r[0]),...hechos])
// The petrol station keeps the hand-cut footprint of its shop (civic.js).
buildings.forEach((b,i)=>{if(b.p.some(q=>q.some(v=>Math.abs(v*10-Math.round(v*10))>1e-6)))done.add(i)})
const shops=b=>new Set(Object.entries(fronts.get(b)||{}).filter(([,f])=>f.stores?.length).map(([i])=>+i))
const box=p=>[0,1].flatMap(k=>[Math.min(...p.map(v=>v[k])),Math.max(...p.map(v=>v[k]))])
const inside=(p,x,z)=>{
 let hit=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[c,d]=p[j]
   if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit
 }
 return hit
}
const area=p=>p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-c*b},0)/2
const middle=p=>{
 const s=area(p)||1
 return [0,1].map(k=>p.reduce((t,v,i)=>{const w=p[(i+1)%p.length];return t+(v[k]+w[k])*(v[0]*w[1]-w[0]*v[1])},0)/(6*s))
}
function finder(rings){
 const grid=new Map()
 rings.forEach((p,i)=>{
   const [l,r,t,b]=box(p)
   if(r<caja[0]||l>caja[1]||b<caja[2]||t>caja[3])return
   for(let x=Math.floor(l/20);x<=r/20;x++)for(let z=Math.floor(t/20);z<=b/20;z++){
     const k=x+','+z
     if(!grid.has(k))grid.set(k,[])
     grid.get(k).push(i)
   }
 })
 return (x,z)=>(grid.get(Math.floor(x/20)+','+Math.floor(z/20))||[]).filter(i=>inside(rings[i],x,z))
}
// `vacios`: volúmenes que son suelo abierto (openCourt en civic.js). No tapan a nadie.
const volumesAt=finder(buildings.map((b,i)=>vacios.includes(i)?[[0,0],[0,.1],[.1,0]]:b.p)),plotsAt=finder(plots)
const home=new Map()
const wide=data.buildings.map((b,i)=>i).filter(i=>{if(vacios.includes(i))return false;const [l,r,t,b]=box(buildings[i].p);return l>caja[0]+60&&r<caja[1]-40&&t>caja[2]+40&&b<caja[3]-40})
for(const i of wide){
 const votes=new Map(),[l,r,t,b]=box(buildings[i].p)
 for(let u=.5;u<10;u++)for(let v=.5;v<10;v++){
   const x=l+(r-l)*u/10,z=t+(b-t)*v/10
   if(!inside(buildings[i].p,x,z))continue
   for(const k of plotsAt(x,z))votes.set(k,(votes.get(k)||0)+1)
 }
 const best=[...votes].sort((a,b)=>b[1]-a[1])[0]
 if(best)home.set(i,best[0])
}
// Bays and balconies that the land register draws over the pavement have no
// plot below. They belong to the house they touch and start on its first floor,
// unless the game already keeps a shop on their outer face.
const volados=new Map()
for(const i of wide)if(!home.has(i)&&Math.abs(area(buildings[i].p))<60){
 const {p}=buildings[i],votes=new Map(),s=area(p)>0?1:-1
 p.forEach((a,j)=>{
   const b=p[(j+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1])
   if(!l)return
   for(const r of [.3,.9])for(const q of volumesAt((a[0]+b[0])/2+s*(b[1]-a[1])/l*r,(a[1]+b[1])/2-s*(b[0]-a[0])/l*r))
     if(home.has(q)&&!volados.has(q))votes.set(home.get(q),(votes.get(home.get(q))||0)+l)
 })
 const best=[...votes].sort((a,b)=>b[1]-a[1])[0]
 if(!best)continue
 home.set(i,best[0])
 if(!shops(buildings[i]).size)volados.set(i,best[0])
}
// A plot belongs to the square of the area-weighted centre of its volumes.
const lots=new Map()
for(const [i,k]of home)(lots.get(k)||lots.set(k,[]).get(k)).push(i)
const rows=[],count={},arriba=[]
for(const [k,ids]of [...lots].sort((a,b)=>a[0]-b[0])){
 let w=0,x=0,z=0
 for(const i of ids){const a=Math.abs(area(buildings[i].p)),c=middle(buildings[i].p);w+=a;x+=c[0]*a;z+=c[1]*a}
 const cell=Math.floor(x/w/180)+','+Math.floor(z/w/180)
 // Of an estate centred on the finished row to the south, only the volumes that
 // stand north of Z=-360 and nobody has measured yet are drawn here.
 // Plots that cross Z=-720 are drawn whole by the villas session.
 const mine=fincas?fincas.includes(k)?ids:[]:ajenas.includes(k)?[]:casillas.includes(cell)?ids:!cell.endsWith(',-2')?[]:ids.filter(i=>{
   const [x,z]=middle(buildings[i].p)
   return !done.has(i)&&casillas.includes(Math.floor(x/180)+','+Math.floor(z/180))
 })
 if(!mine.length)continue
 count[cell]=(count[cell]||0)+mine.length
 for(const i of mine.sort((a,b)=>a-b)){
   const {p,levels}=buildings[i],n=p.length,s=area(p)>0?1:-1,store=shops(buildings[i])
   const faces=p.map((a,j)=>{
     const b=p[(j+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=s*(b[1]-a[1])/l,nz=-s*(b[0]-a[0])/l
     const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2
     let from=0,other=false,roofs=0
     if(volados.has(i)){
       const u=mx+nx*.35,v=mz+nz*.35
       return plotsAt(u,v).length||volumesAt(u,v).some(q=>q!==i&&buildings[q].levels>=levels)?'m':'s'
     }
     for(let r=.35;r<26;r+=r<1?.3:.5){
       const u=mx+nx*r,v=mz+nz*r,all=volumesAt(u,v).filter(q=>q!==i),hit=all.filter(q=>!volados.has(q))
       if(r<.5&&!hit.length){const bay=all.find(q=>volados.get(q)===k);if(bay!==undefined)return 'v'+buildings[bay].levels}
       const tall=Math.max(0,...hit.map(q=>buildings[q].levels))
       if(tall>=levels)return r<.5?'m':from?(other?'l':'q')+from:'p'
       if(r<.5){from=tall;other=hit.some(q=>home.get(q)!==k)}
       if(tall){roofs=r;continue}
       const land=plotsAt(u,v)
       if(!land.length)return from?(other?'l'+from:r<8?'t'+from:'q'+from):r<2.2?'s':roofs&&r<8?'s':'f'
       if(!land.includes(k))return from?(other?'l':'q')+from:'p'
     }
     return from?(other?'l':'q')+from:'p'
   })
   // A tower standing free in its garden shows its four sides, not just the street.
   if(vistas.includes(k))faces.forEach((f,j)=>{faces[j]=f.replace('p','f').replace('q','t')})
   for(const j of store)faces[j]='S'
   let [x,z]=p[0].map(v=>Math.round(v*10))
   const start=[x,z],steps=[]
   for(const q of p.slice(1)){const [u,v]=q.map(v=>Math.round(v*10));steps.push(u-x,v-z);x=u;z=v}
   rows.push(`${k}:${i}:${levels}:${start}:${steps.join(' ').replace(/ -/g,'-')}:${faces.join('')}${done.has(i)?':1':volados.has(i)?':2':''}`)
   if(volados.has(i)&&!done.has(i))arriba.push(`${p[0]}/${p[1]}`)
 }
}
write(new URL(`../../src/${carpeta}/plano.js`,import.meta.url),`// Generado por scripts/parcelas-c/plano.mjs a partir del inventario. No editar.
// parcela : BU : plantas : primer vértice : pasos (decímetros) : caras
// s calle · t calle por encima de un cuerpo bajo · f fachada tras jardín
// S comercio con fachada propia · un 1 final: ya medido por otro sector
// v calle con un cuerpo volado delante, y sus plantas · un 2 final: cuerpo volado
// p patio · q patio por encima de un cuerpo propio · l sobre un vecino · m tapada
export default \`${rows.join('\n')}\`
`)
if(arriba.length)write(new URL(`../../src/${carpeta}/vuelos.js`,import.meta.url),`// Generado por scripts/parcelas-c/plano.mjs. Miradores y terrazas voladas de
// ${nombre}: el Catastro los dibuja sobre la acera y empiezan en la primera planta.
export const vuelos${sufijo}=new Set(${JSON.stringify(arriba).replaceAll('"',"'").replaceAll("','","',\n '")})
`)
console.log(arriba.length,'cuerpos volados')
console.log(count,rows.length,'volúmenes',(rows.join('\n').length/1024).toFixed(0)+' KB')
const t={};for(const r of rows)for(const [c]of r.split(':')[5].matchAll(/[a-zS]/g))t[c]=(t[c]||0)+1
console.log(t)
