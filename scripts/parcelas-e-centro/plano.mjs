// Mide las caras de los edificios de una zona de E y escribe
// src/parcelasE/<zona>/plano.js. No decide acabados: solo dice qué da a la
// calle, qué a un jardín o patio y qué queda tapado por el vecino.
//   node scripts/parcelas-e-centro/plano.mjs centro
import {writeFileSync as write,existsSync} from 'node:fs'
import data from '../../data/benicassim.json' with {type:'json'}
import plots from '../../data/plots.json' with {type:'json'}
import {cityBlocks} from '../../src/cityBlocks.js'
import {casillasE,repartoE} from '../parcelas-e/zonas.mjs'

const zona=process.argv[2]
if(!casillasE[zona])throw Error('Zona: '+Object.keys(casillasE))
const out=new URL('../../src/parcelasE/'+zona+'/plano.js',import.meta.url)
if(!existsSync(out))write(out,'export default ``\n')
const {surveyedFaces}=await import('../../src/parcelasA/alzados.js')
const own=new Set(Object.values(await import('../../src/parcelasE/'+zona+'/alzados.js'))[0])
// Shops keep their own front, and so do the volumes another sector measured.
const {buildings,fronts}=cityBlocks(data)
const done=new Set(surveyedFaces.filter(r=>!own.has(r)).map(r=>r[0]))
const shops=b=>new Set(Object.entries(fronts.get(b)||{}).filter(([,f])=>f.stores?.length).map(([i])=>+i))
const mine=repartoE(plots,zona),zone=casillasE[zona].map(k=>k.split(',').map(Number))
const X=zone.map(z=>z[0]*180),Z=zone.map(z=>z[1]*180),L=Math.min(...X)-140,R=Math.max(...X)+320,T=Math.min(...Z)-140,B=Math.max(...Z)+320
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
   if(r<L||l>R||b<T||t>B)return
   for(let x=Math.floor(l/20);x<=r/20;x++)for(let z=Math.floor(t/20);z<=b/20;z++){
     const k=x+','+z
     if(!grid.has(k))grid.set(k,[])
     grid.get(k).push(i)
   }
 })
 return (x,z)=>(grid.get(Math.floor(x/20)+','+Math.floor(z/20))||[]).filter(i=>inside(rings[i],x,z))
}
const volumesAt=finder(buildings.map(b=>b.p)),plotsAt=finder(plots)
const home=new Map()
const wide=buildings.map((b,i)=>i).filter(i=>{const [l,r,t,b]=box(buildings[i].p);return r>L&&l<R&&b>T&&t<B})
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
// Bays drawn over the pavement have no plot below. None in the centre zone.
const lots=new Map()
for(const [i,k]of home)(lots.get(k)||lots.set(k,[]).get(k)).push(i)
const rows=[],count={}
for(const [k,ids]of [...lots].sort((a,b)=>a[0]-b[0])){
 if(!mine.has(k))continue
 count[mine.get(k)]=(count[mine.get(k)]||0)+ids.length
 for(const i of ids.sort((a,b)=>a-b)){
   const {p,levels}=buildings[i],n=p.length,s=area(p)>0?1:-1,store=shops(buildings[i])
   const faces=p.map((a,j)=>{
     const b=p[(j+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=s*(b[1]-a[1])/l,nz=-s*(b[0]-a[0])/l
     const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2
     let from=0,other=false,roofs=0
     for(let r=.35;r<26;r+=r<1?.3:.5){
       const u=mx+nx*r,v=mz+nz*r,hit=volumesAt(u,v).filter(q=>q!==i)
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
   for(const j of store)faces[j]='S'
   let [x,z]=p[0].map(v=>Math.round(v*10))
   const start=[x,z],steps=[]
   for(const q of p.slice(1)){const [u,v]=q.map(v=>Math.round(v*10));steps.push(u-x,v-z);x=u;z=v}
   rows.push(`${k}:${i}:${levels}:${start}:${steps.join(' ').replace(/ -/g,'-')}:${faces.join('')}${done.has(i)?':1':''}`)
 }
}
const hard=wide.filter(i=>!home.has(i)&&zone.some(z=>buildings[i].p.some(([x,y])=>Math.floor(x/180)===z[0]&&Math.floor(y/180)===z[1])))
if(hard.length)console.log('Volúmenes sin parcela debajo, fuera del plano:',hard.join(' '))
write(out,`// Generado por scripts/parcelas-e-centro/plano.mjs a partir del inventario. No editar.
// parcela : BU : plantas : primer vértice : pasos (decímetros) : caras
// s calle · t calle por encima de un cuerpo bajo · f fachada tras jardín
// S comercio con fachada propia · un 1 final: ya medido por otro sector
// p patio · q patio por encima de un cuerpo propio · l sobre un vecino · m tapada
export default \`${rows.join('\n')}\`
`)
console.log(count,rows.length,'volúmenes',(rows.join('\n').length/1024).toFixed(0)+' KB')
