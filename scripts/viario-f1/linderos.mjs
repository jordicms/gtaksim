// Mide a qué distancia del eje empieza la primera finca del Catastro, por cada
// lado de las calles de F1, y escribe src/viario/f1/linderos.js. Las bocas de
// otras calles se saltan: el lindero sigue recto de esquina a esquina.
//   node scripts/viario-f1/linderos.mjs
import {writeFileSync as write} from 'node:fs'
import data from '../../data/benicassim.json' with {type:'json'}
import plots from '../../data/plots.json' with {type:'json'}
import {perfiles,ejes,limites} from '../../src/viario/f1/secciones.js'

const inside=(p,x,z)=>{let h=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,e]=p[j];if(b>z!==e>z&&x<(c-a)*(z-b)/(e-b)+a)h=!h}return h}
const cajas=plots.map(p=>[Math.min(...p.map(v=>v[0])),Math.max(...p.map(v=>v[0])),Math.min(...p.map(v=>v[1])),Math.max(...p.map(v=>v[1]))])
const simple=(p,t)=>{
 if(p.length<3)return p
 const [a,b]=[p[0],p.at(-1)];let k=0,far=0
 p.forEach(([n,d],i)=>{const e=Math.abs(d-a[1]-(b[1]-a[1])*(n-a[0])/(b[0]-a[0]||1));if(e>far){far=e;k=i}})
 return far<t?[a,b]:[...simple(p.slice(0,k+1),t).slice(0,-1),...simple(p.slice(k),t)]
}
// El lado largo se mira en el tramo que cae dentro del ámbito, como hace el lote.
const extremos=p=>{
 const l=p.slice(1).flatMap((b,i)=>{const a=p[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]));return Array.from({length:n+1},(_,j)=>[a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}).filter(([x,z])=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d))
 return [l[0]??p[0],l.at(-1)??p.at(-1)]
}
const filas=[]
for(const [id,[w]]of perfiles){
 const via=data.roads.find(r=>r.id===id),p=ejes.get(id)??via.p,[ini,fin]=extremos(p),eje=Math.abs(ini[0]-fin[0])>Math.abs(ini[1]-fin[1])?0:1
 const cerca=plots.map((_,i)=>i).filter(i=>{const [l,r,t,b]=cajas[i];return p.some((q,j)=>j&&r>Math.min(q[0],p[j-1][0])-12&&l<Math.max(q[0],p[j-1][0])+12&&b>Math.min(q[1],p[j-1][1])-12&&t<Math.max(q[1],p[j-1][1])+12)})
 const lados=[-1,1].map(k=>{
   const out=[]
   for(let i=1;i<p.length;i++){
     const [a,b]=[p[i-1],p[i]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=Math.max(1,Math.round(L/1.5))
     for(let j=0;j<n;j++){
       const s=(j+.5)*L/n,q=[a[0]+t[0]*s,a[1]+t[1]*s]
       if(!limites.some(([x,X,z,Z])=>q[0]>x-6&&q[0]<X+6&&q[1]>z-6&&q[1]<Z+6))continue
       for(let d=.3;d<w/2+5;d+=.05)if(cerca.some(i=>inside(plots[i],q[0]-t[1]*k*d,q[1]+t[0]*k*d))){out.push([+q[eje].toFixed(1),+(d-.05).toFixed(2)]);break}
     }
   }
   // Un chaflán abre la línea en la esquina: se queda la recta de la fachada.
   const m=out.filter(([,d],i)=>{const v=out.slice(Math.max(0,i-7),i+8).map(q=>q[1]).sort((a,b)=>a-b);return d<v[v.length>>1]+.9})
   return simple(m.sort((a,b)=>a[0]-b[0]).filter(([n],i,l)=>!i||n-l[i-1][0]>.05),.09)
 })
 filas.push(` [${id},${JSON.stringify(lados)}]`)
}
write(new URL('../../src/viario/f1/linderos.js',import.meta.url),`// Generado por scripts/viario-f1/linderos.mjs con data/plots.json. No editar.
// Vía: lados izquierdo y derecho, [X o Z, metros del eje a la finca].
export const linderos=new Map([
${filas.join(',\n')}
])
`)
console.log(filas.length,'vías',filas.join('').length,'bytes')
