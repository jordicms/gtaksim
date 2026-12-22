// Rehace src/parcelasD/sur/lindes.js. Primero abre de par en par los cierres que
// ya había: así las puertas se prueban sin ellos y sin la tapia supuesta de
// Ferrandis (src/parcelasD/sur/ferrandis.js), que solo falta donde hay medida.
// Al final recorta también las puntas de valla genérica que asomarían a la acera
// por fuera de un cierre medido.
//   node scripts/parcelas-d-sur/lindes.mjs
import {readFileSync as read,writeFileSync as write} from 'node:fs'
import {spawnSync} from 'node:child_process'
import data from '../../data/benicassim.json' with {type:'json'}
import families from '../../data/familias.json' with {type:'json'}
import plano from '../../src/parcelasD/sur/plano.js'
import {leer} from '../../src/parcelasC/casco/fachada.js'
const out=new URL('../../src/parcelasD/sur/lindes.js',import.meta.url),run=()=>spawnSync(process.execPath,['scripts/parcelas-d/lindes.mjs','sur'],{stdio:'inherit'}).status
let {lindes}=await import(out)
if(!lindes.size){if(run())process.exit(1);({lindes}=await import(out+'?medido'))}
const rows=[...lindes].map(([cp,[lines,,...rest]])=>[cp,[lines,lines.map(([a,b],j)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [j,l/2,l,1]}),...rest]])
write(out,`export const lindes=new Map(${JSON.stringify(rows)})\nexport const cortesLindes=[]\n`)
if(run())process.exit(1)
const final=await import(out+'?final'),cortes=final.cortesLindes
// Dos jardines deducidos sobre un mismo frente: se parte donde se tocan, y cada
// mitad sustituye al suyo.
for(const t of families.yards.flatMap(([,l])=>l)){
 const row=final.lindes.get(t[2]);if(!row||Object.values(row[2]).includes(t[0]))continue
 const [lines,gates,yards]=row,mid=v=>[(v[4]+v[6])/200,(v[5]+v[7])/200],on=([a,b],p)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l;return {l,u:(p[0]-a[0])*dx+(p[1]-a[1])*dz,d:Math.abs((p[0]-a[0])*dz-(p[1]-a[1])*dx)}}
 const j=lines.map((l,j)=>[on(l,mid(t)),j]).filter(([o])=>o.d<3&&o.u>0&&o.u<o.l)[0]?.[1],o=families.yards.flatMap(([,l])=>l).find(v=>v[0]===yards[j])
 if(!o){console.log('jardín sin frente',t[0],t[2]);continue}
 const L=on(lines[j],[0,0]).l,span=v=>[on(lines[j],[v[4]/100,v[5]/100]).u,on(lines[j],[v[6]/100,v[7]/100]).u].sort((a,b)=>a-b),[p,q]=[[t,span(t)],[o,span(o)]].sort((x,y)=>x[1][0]-y[1][0])
 let u=(p[1][1]+q[1][0])/2;const g=gates.find(g=>g[0]===j&&Math.abs(g[1]-u)<g[2]/2+.6);if(g)u=g[1]+(u<g[1]?-1:1)*(g[2]/2+.6)
 const [a,b]=lines[j],c=[0,1].map(k=>+(a[k]+(b[k]-a[k])*u/L).toFixed(2)),n=lines.length
 lines[j]=[a,c];lines.push([c,b]);yards[j]=p[0][0];yards[n]=q[0][0]
 for(const g of gates)if(g[0]===j&&g[1]>u){g[0]=n;g[1]=+(g[1]-u).toFixed(2)}
 console.log('frente partido',t[2],p[0][0],q[0][0])
}
const frentes=[...final.lindes].flatMap(([cp,[lines]])=>lines.map(([a,b])=>{
 const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return {cp,a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}
}))
const fuera=([x,z])=>frentes.find(({a,l,dx,dz})=>{
 const u=(x-a[0])*dx+(z-a[1])*dz,d=(x-a[0])*dz-(z-a[1])*dx
 return u>-.4&&u<l+.4&&d>-1.7&&d<.3
})
// Una reja pegada a la fachada de una casa a línea de calle también sobra.
const casas=[...leer(plano)].filter(([cp])=>final.lindes.has(cp)).flatMap(([cp,vs])=>vs.map(v=>({cp,p:data.buildings[v.bu].p})))
const pegada=([x,z],[ux,uz])=>casas.find(({p})=>p.some((a,i)=>{
 const b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1.5)return false
 const dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l,u=(x-a[0])*dx+(z-a[1])*dz
 return Math.abs(dx*uz-dz*ux)<.2&&u>-.3&&u<l+.3&&Math.abs((x-a[0])*dz-(z-a[1])*dx)<.75
}))
let nuevos=0,dobles=0
for(const [kind,list]of [['w',data.walls],['b',data.borders]])list.forEach(([,p],id)=>{
 for(let j=0;j<p.length-1;j++){
   const [q,r]=[p[j],p[j+1]]
   if(Math.max(q[0],r[0])< -760||Math.min(q[0],r[0])>0||Math.max(q[1],r[1])<860||Math.min(q[1],r[1])>1300)continue
   const m=Math.hypot(r[0]-q[0],r[1]-q[1]),n=Math.max(2,Math.ceil(m/.1)),old=cortes.find(c=>c[0]===kind&&c[1]===id&&c[2]===j)
   const hit=Array.from({length:n+1},(_,i)=>{const t=i/n;return old&&t>=old[4]&&t<=old[5]?'F':(fuera([q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t])??pegada([q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t],[(r[0]-q[0])/m,(r[1]-q[1])/m]))?.cp})
   const runs=[]
   hit.forEach((h,i)=>{if(!h)return;const l=runs.at(-1);if(l&&(i-l[1])*m/n<.9)l[1]=i;else runs.push([i,i,h])})
   const own=runs.filter(([a,b])=>(b-a)*m/n>.12).sort((a,b)=>b[1]-b[0]-a[1]+a[0])
   if(!own.length)continue
   if(own.length>1){dobles++;console.log('dos puntas',kind,id,j,own.map(([a,b])=>((b-a)*m/n).toFixed(1)).join(' y '))}
   let [a,b,cp]=own[0];a=a*m/n<.35?0:+(a/n).toFixed(4);b=(n-b)*m/n<.35?1:+(b/n).toFixed(4)
   if(old){if(old[4]!==a||old[5]!==b)nuevos++;old[4]=a;old[5]=b}
   else{nuevos++;cortes.push([kind,id,j,[q,r].join('/'),a,b,'F'+cp])}
 }
})
const text=read(out,'utf8'),k=text.indexOf('export const lindes=')
write(out,text.slice(0,k)+`export const lindes=new Map([\n${[...final.lindes].map(r=>' '+JSON.stringify(r)).join(',\n')}\n])\n// Tramos de valla genérica que esos frentes sustituyen.\nexport const cortesLindes=[\n${cortes.map(c=>' '+JSON.stringify(c)).join(',\n')}\n]\n`)
console.log(nuevos,'cortes ampliados o nuevos',dobles,'con dos puntas')
