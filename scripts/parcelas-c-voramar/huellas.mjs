// Vuelve a escribir src/parcelasC/voramar/huellas.js a partir del mapa.
//   node scripts/parcelas-c-voramar/huellas.mjs
// Cada volumen guarda su contorno en decímetros, sus plantas y, por cara,
// las plantas del vecino que la tapa. Si el mapa cambia, las claves dejan de
// casar y la fachada vuelve a la genérica, como en el resto de parcelas.
import {readFile,writeFile} from 'node:fs/promises'

const {buildings}=JSON.parse(await readFile('data/benicassim.json','utf8'))
const plots=JSON.parse(await readFile('data/plots.json','utf8'))
const cells=new Set(['0,-10','-1,-10','-1,-9','-1,-8','0,-11','-1,-11','-2,-8','-3,-8','-4,-8','-2,-9','-3,-9','-4,-9','-2,-10','-2,-11','-3,-11'])
// Las fincas que lleva la sesión de les Vil·les aunque crucen Z = -1260.
const ajenas=new Set([1586,1594,1635,1654])
const inside=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[e,f]=p[j]
   if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}
function centre(p){
 let A=0,X=0,Z=0
 for(let i=0;i<p.length;i++){
   const [a,b]=p[i],[c,d]=p[(i+1)%p.length],k=a*d-c*b
   A+=k;X+=(a+c)*k;Z+=(b+d)*k
 }
 return [X/3/A,Z/3/A,A/2]
}
const box=p=>[0,1].flatMap(k=>[Math.min(...p.map(q=>q[k])),Math.max(...p.map(q=>q[k]))])
const zone=buildings.map((b,i)=>({...b,i,box:box(b.p)})).filter(({box:[a,b,c,d]})=>b>-760&&a<220&&d>-2020&&c<-1200)
const lots=plots.map((p,i)=>({p,i,box:box(p)})).filter(({box:[a,b,c,d]})=>b>-760&&a<220&&d>-2020&&c<-1200)
const hit=(r,x,z)=>x>=r.box[0]&&x<=r.box[1]&&z>=r.box[2]&&z<=r.box[3]&&inside(r.p,x,z)
const out=[]
for(const b of zone){
 const [x,z,area]=centre(b.p),plot=lots.find(l=>hit(l,x,z))?.i??-1
 const cell=Math.floor(x/180)+','+Math.floor(z/180)
 if(ajenas.has(plot)||!cells.has(cell)&&![1575,1578,1581,1583,1584,1585,1595,1626,1634,1637,1653,1656].includes(plot))continue
 const s=Math.sign(area),near=zone.filter(o=>o!==b&&o.box[0]<b.box[1]+1&&o.box[1]>b.box[0]-1&&o.box[2]<b.box[3]+1&&o.box[3]>b.box[2]-1)
 const party=b.p.map((a,j)=>{
   const c=b.p[(j+1)%b.p.length],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1
   const nx=(c[1]-a[1])/l*s*.3,nz=-(c[0]-a[0])/l*s*.3
   const cover=[.07,.29,.5,.71,.93].map(t=>Math.max(0,...near.filter(o=>hit(o,a[0]+(c[0]-a[0])*t+nx,a[1]+(c[1]-a[1])*t+nz)).map(o=>o.levels)))
   const lo=Math.min(...cover),hi=Math.max(...cover)
   return lo.toString(36)+(hi>lo?'*':'')
 })
 const dm=v=>Math.round(v*10)
 let last=[0,0]
 const ring=b.p.map(q=>{const d=[dm(q[0])-last[0],dm(q[1])-last[1]];last=q.map(dm);return d.join()}).join(' ')
 out.push([b.i,plot,`${b.levels} ${b.h} ${party.join('')}|${ring}`])
}
const groups=Map.groupBy(out,r=>r[1])
// Lados de cada finca que dan a la calle: la línea catastral, de izquierda a
// derecha vista desde fuera, sin vértices que se aparten menos de 12 cm.
// Fincas que son calle: las de la Pedrera, el Gurugú alto y Juan Carlos I.
const viales=new Set([1603,1718,1719])
const thin=(p,e=.12)=>{
 if(p.length<3)return p
 const [a,b]=[p[0],p.at(-1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])
 const d=p.map(q=>l<.01?Math.hypot(q[0]-a[0],q[1]-a[1]):Math.abs((q[0]-a[0])*(b[1]-a[1])-(q[1]-a[1])*(b[0]-a[0]))/l)
 const k=d.indexOf(Math.max(...d))
 return d[k]<e?[a,b]:[...thin(p.slice(0,k+1),e).slice(0,-1),...thin(p.slice(k),e)]
}
function fronts(cp){
 const {p}=lots.find(l=>l.i===cp),s=Math.sign(centre(p)[2]),n=p.length
 const open=p.map((a,j)=>{
   const b=p[(j+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1])
   if(l<.05)return
   const nx=(b[1]-a[1])/l*s*.9,nz=-(b[0]-a[0])/l*s*.9
   return [.2,.5,.8].filter(t=>!lots.some(o=>o.i!==cp&&!viales.has(o.i)&&hit(o,a[0]+(b[0]-a[0])*t+nx,a[1]+(b[1]-a[1])*t+nz))).length>1
 })
 for(let j=0;j<n;j++)open[j]??=open[(j+n-1)%n]
 const runs=[],start=open.findIndex((o,j)=>o&&!open[(j+n-1)%n])
 if(start<0)return open[0]?[thin(s>0?[...p,p[0]].reverse():[...p,p[0]])]:[]
 for(let k=0,run;k<n;k++){
   const j=(start+k)%n
   if(!open[j]){run=undefined;continue}
   if(!run)runs.push(run=[p[j]])
   run.push(p[(j+1)%n])
 }
 // A positive ring is walked with the street on its left-hand side.
 return runs.map(r=>thin(s>0?r.reverse():r)).filter(r=>r.slice(1).some((q,j)=>Math.hypot(q[0]-r[j][0],q[1]-r[j][1])>1))
}
// Linderos compartidos: [CP, CP vecina, 'x,z x,z …'], una sola vez por pareja
// y sin los tramos que cruza un vial dibujado.
const roads=JSON.parse(await readFile('data/benicassim.json','utf8')).roads.filter(r=>r.p.some(([x,z])=>x>-800&&x<260&&z>-2060&&z<-1160))
const ruta=([x,z])=>roads.some(r=>r.p.some((b,j)=>{
 if(!j)return false
 const a=r.p[j-1],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)))
 return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)<(r.w??4)/2+1.5
}))
// Fincas con modelo propio o de otra sesión: su contorno no se toca.
const propias=new Set([23,1663,1679,1701,1721,1729,...ajenas])
const done=new Set(),shared=[]
for(const cp of [...groups.keys()].filter(k=>k>=0&&!propias.has(k)).sort((a,b)=>a-b)){
 const {p}=lots.find(l=>l.i===cp),s=Math.sign(centre(p)[2]),n=p.length
 let run
 for(let j=0;j<n;j++){
   const a=p[j],b=p[(j+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1])
   if(l<.05)continue
   const nx=(b[1]-a[1])/l*s*.5,nz=-(b[0]-a[0])/l*s*.5,m=[a[0]+(b[0]-a[0])/2,a[1]+(b[1]-a[1])/2]
   const o=lots.find(o=>o.i!==cp&&hit(o,m[0]+nx,m[1]+nz))?.i
   const way=[.1,.3,.5,.7,.9].some(t=>ruta([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]))
   if(o===undefined||viales.has(o)||propias.has(o)||way||done.has(o)){run=undefined;continue}
   if(run?.[1]!==o)shared.push(run=[cp,o,[a]])
   run[2].push(b)
 }
 done.add(cp)
}
const text=`// Archivo generado: node scripts/parcelas-c-voramar/huellas.mjs
// CP: { BU: 'plantas altura medianeras|contorno en decímetros' }
export const huellas={
${[...groups].sort(([a],[b])=>a-b).map(([k,r])=>` '${k}':{${r.map(([i,,t])=>`${i}:'${t}'`).join(',')}}`).join(',\n')}
}
// CP: [lado 0, lado 1…], cada uno con sus vértices 'x,z x,z …'
export const lados={
${[...groups.keys()].filter(k=>k>=0).sort((a,b)=>a-b).map(k=>` '${k}':${JSON.stringify(fronts(k).map(r=>r.map(q=>q.join()).join(' ')))}`).join(',\n')}
}
export const comunes=[
${shared.map(([a,b,p])=>` [${a},${b},'${thin(p).map(q=>q.join()).join(' ')}']`).join(',\n')}
]
`
await writeFile('src/parcelasC/voramar/huellas.js',text)
console.log(out.length,'volúmenes en',groups.size,'fincas,',Math.round(text.length/1024),'KB')
