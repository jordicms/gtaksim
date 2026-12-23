// Vuelve a escribir src/parcelasC/voramar/retiros.js. Conviene repetirlo si
// cambian las secciones de C7, C8 o C9.
//   node scripts/parcelas-c-voramar/retiros.mjs
import {readFile,writeFile} from 'node:fs/promises'
import {survey} from '../../src/survey.js'
import {edge,outer} from '../../src/viario/curbs.js'
import {lados} from '../../src/parcelasC/voramar/huellas.js'

// Retranqueo que necesita cada tramo para no pisar la acera dibujada en C7–C9:
// la línea catastral queda a veces unos decímetros dentro de ella.
const map=JSON.parse(await readFile('data/benicassim.json','utf8')),street=survey(map)
const canales=street.viario.channels.filter(c=>c.p.some(([x,z])=>x>-820&&x<260&&z>-2060&&z<-1160))
// Las calles interiores no tienen sección medida: ahí manda la calzada del plano.
const medidas=new Set(canales.map(c=>String(c.id)))
const sueltas=map.roads.filter(r=>!medidas.has(String(r.id))&&r.p.some(([x,z])=>x>-820&&x<-180&&z>-1620&&z<-1200))
function acera(q,interior){
 let m=99
 if(interior)for(const r of sueltas)for(let i=1;i<r.p.length;i++){
   const a=r.p[i-1],b=r.p[i],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((q[0]-a[0])*dx+(q[1]-a[1])*dz)/(dx*dx+dz*dz||1)))
   m=Math.min(m,Math.hypot(q[0]-a[0]-t*dx,q[1]-a[1]-t*dz)-(r.w??4)/2-.2)
 }
 // El trasdós real, que ya se para en la tapia medida (src/viario/tapias.js).
 for(const c of canales){
   const {s,d,offset}=c.project(...q)
   m=Math.min(m,d-Math.max(outer(c,s,offset<0?-1:1),c.w/2+.15))
 }
 return m
}
// Hasta dónde entra en la finca la acera dibujada, medida sobre el terreno.
function dibujada(a,x,u){
 let far=-1
 for(let d=-.6;d<2.3;d+=.1){
   if(street.pavement([a[0]+x[0]*u+x[1]*d,a[1]+x[1]*u-x[0]*d])>0)far=d
   else if(d-far>.25&&(far>-1||d>.2))break
 }
 return far
}
// Las calles estrechas de C7 no tienen canal: su línea catastral va a veces por
// la calzada. Cada cierre deja libre el bordillo y el paso mínimo de una acera.
const secciones=Object.values(street.viario).filter(v=>v?.runs?.values&&v.gates).flatMap(v=>[...v.runs.values()])
 .filter(r=>r.p?.some?.(([x,z])=>x>-820&&x<260&&z>-2060&&z<-1160)??true)
function seccion(q,x){
 let need=0
 for(const r of secciones){
   const {s,d}=r.project(...q)
   if(!(Math.abs(d)<7)||s<.3||s>r.length-.3)continue
   const c=r.at(s,0),e=r.at(s,1),n=[-x[1],x[0]].map(v=>-v),k=Math.sign((e[0]-c[0])*n[0]+(e[1]-c[1])*n[1])
   if(Math.abs((e[0]-c[0])*n[0]+(e[1]-c[1])*n[1])<.8)continue
   const b=edge(r,s,k),w=outer(r,s,k)-b,here=(q[0]-c[0])*n[0]+(q[1]-c[1])*n[1]
   const limit=b+(w<.65?.2:Math.min(w+.06,.86))
   if(here>-2.6&&here<limit)need=Math.max(need,limit-here)
 }
 return need
}
const retiros={}
for(const cp of Object.keys(lados))lados[cp].map(t=>t.split(' ').map(q=>q.split(',').map(Number))).forEach((p,n)=>{
 const paso=[],row=p.slice(1).map((b,j)=>{
   const a=p[j],l=Math.hypot(b[0]-a[0],b[1]-a[1]),x=[(b[0]-a[0])/(l||1),(b[1]-a[1])/(l||1)],skip=Math.min(3,l*.3)
   if(l<(cp<1628?.8:3))return 0
   let need=0
   for(let u=skip;u<=l-skip+.01;u+=1){
     need=Math.max(need,.06-acera([a[0]+x[0]*u,a[1]+x[1]*u],cp<1628))
     if(cp<1628)need=Math.max(need,dibujada(a,x,u)+.12)
   }
   for(let u=.1;u<l;u+=.5)paso[j]=Math.max(paso[j]??0,Math.round(seccion([a[0]+x[0]*u,a[1]+x[1]*u],x)*100)/100)
   need=Math.max(need,paso[j]??0)
   return Math.min(3.2,Math.round(need*100)/100)
 })
 // Los chaflanes cortos siguen a los tramos largos de los lados, sin perder el
 // paso que pide la acera que tienen delante.
 if(cp<1628){
   const long=p.slice(1).map((b,j)=>Math.hypot(b[0]-p[j][0],b[1]-p[j][1])>=6),ring=Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<.5
   row.forEach((_,j)=>{
     if(long[j])return
     const near=[-1,1].map(s=>{for(let k=1;k<row.length;k++){const i=ring?(j+s*k+row.length*2)%row.length:j+s*k;if(long[i])return row[i]}}).filter(v=>v!==undefined)
     if(near.length)row[j]=Math.max(paso[j]??0,...near)
   })
 }
 if(row.some(v=>v>0))retiros[cp+'/'+n]=row
})
// Metros del lado con un coche, un árbol o una farola justo delante: ahí no se
// coloca ninguna puerta de las hileras.
const cosas=street.obstacles.filter(o=>o.p&&(o.parked||o.fitting)&&o.p.some(([x,z])=>x>-820&&x<-180&&z>-1620&&z<-1200))
const borde=(q,p)=>Math.min(...p.map((a,i)=>{
 const b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((q[0]-a[0])*dx+(q[1]-a[1])*dz)/(dx*dx+dz*dz||1)))
 return Math.hypot(q[0]-a[0]-t*dx,q[1]-a[1]-t*dz)
}))
const dentro=([x,z],p)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[e,f]=p[j]
   if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}
const ocupado={}
for(const cp of Object.keys(lados).filter(k=>k<1628))lados[cp].map(t=>t.split(' ').map(q=>q.split(',').map(Number))).forEach((p,n)=>{
 p.slice(1).forEach((b,j)=>{
   const a=p[j],l=Math.hypot(b[0]-a[0],b[1]-a[1]),r=retiros[cp+'/'+n]?.[j]??0,x=[(b[0]-a[0])/(l||1),(b[1]-a[1])/(l||1)],out=[]
   for(let u=-2;u<l+2;u+=.25){
     const near=[.45,.75,1.05,1.4].some(v=>{const q=[a[0]+x[0]*u+x[1]*(r-v),a[1]+x[1]*u-x[0]*(r-v)];return cosas.some(o=>Math.abs(o.p[0][0]-q[0])<8&&Math.abs(o.p[0][1]-q[1])<8&&(borde(q,o.p)<.45||dentro(q,o.p)))})
     if(!near)continue
     const last=out.at(-1)
     if(last&&u-last[1]<.3)last[1]=u
     else out.push([u,u])
   }
   if(out.length)ocupado[cp+'/'+n+'/'+j]=out.map(v=>v.map(q=>Math.round(q*10)/10))
 })
})
await writeFile('src/parcelasC/voramar/retiros.js',`// Archivo generado: node scripts/parcelas-c-voramar/retiros.mjs
// 'CP/lado': metros hacia dentro de cada tramo para respetar la acera medida.
export const retiros={
${Object.entries(retiros).map(([k,v])=>` '${k}':${JSON.stringify(v)}`).join(',\n')}
}
// 'CP/lado/tramo': metros con un coche aparcado, un árbol o una farola delante.
export const ocupado={
${Object.entries(ocupado).map(([k,v])=>` '${k}':${JSON.stringify(v)}`).join(',\n')}
}
`)
console.log(Object.keys(retiros).length,'lados con retranqueo')
