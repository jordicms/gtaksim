// Vuelve a escribir src/parcelasC/voramar/retiros.js. Conviene repetirlo si
// cambian las secciones de C7, C8 o C9.
//   node scripts/parcelas-c-voramar/retiros.mjs
import {readFile,writeFile} from 'node:fs/promises'
import {survey} from '../../src/survey.js'
import {lados} from '../../src/parcelasC/voramar/huellas.js'

// Retranqueo que necesita cada tramo para no pisar la acera medida en C7–C9:
// la línea catastral queda a veces unos decímetros dentro de ella.
const map=JSON.parse(await readFile('data/benicassim.json','utf8')),street=survey(map)
const canales=street.viario.channels.filter(c=>c.p.some(([x,z])=>x>-820&&x<260&&z>-2060&&z<-1160))
function acera(q){
 let m=99
 for(const c of canales)for(let i=1;i<c.p.length;i++){
   const a=c.p[i-1],b=c.p[i],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((q[0]-a[0])*dx+(q[1]-a[1])*dz)/(dx*dx+dz*dz||1)))
   const d=Math.hypot(q[0]-a[0]-t*dx,q[1]-a[1]-t*dz),side=(q[0]-a[0])*dz-(q[1]-a[1])*dx>0?c.left:c.right
   m=Math.min(m,d-Math.max(side,c.w/2+.15))
 }
 return m
}
const retiros={}
for(const cp of Object.keys(lados))lados[cp].map(t=>t.split(' ').map(q=>q.split(',').map(Number))).forEach((p,n)=>{
 const row=p.slice(1).map((b,j)=>{
   const a=p[j],l=Math.hypot(b[0]-a[0],b[1]-a[1]),skip=Math.min(3,l*.3),d=[]
   for(let u=skip;u<=l-skip+.01;u+=1)d.push(acera([a[0]+(b[0]-a[0])*u/l,a[1]+(b[1]-a[1])*u/l]))
   return l<3?0:Math.min(1.2,Math.max(0,Math.round((.06-Math.min(...d))*100)/100))
 })
 if(row.some(v=>v>0))retiros[cp+'/'+n]=row
})
await writeFile('src/parcelasC/voramar/retiros.js',`// Archivo generado: node scripts/parcelas-c-voramar/retiros.mjs
// 'CP/lado': metros hacia dentro de cada tramo para respetar la acera medida.
export const retiros={
${Object.entries(retiros).map(([k,v])=>` '${k}':${JSON.stringify(v)}`).join(',\n')}
}
`)
console.log(Object.keys(retiros).length,'lados con retranqueo')
