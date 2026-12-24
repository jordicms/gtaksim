// Mide a qué distancia del eje empieza la primera finca del Catastro, por cada
// lado de las calles del lote h1, y escribe src/viario/h1/linderos.js. Las bocas de
// otras calles se saltan: el lindero sigue recto de esquina a esquina. El eje del
// mapa no se mueve: las lecturas de la ortofoto se tomaron desde él.
//   node scripts/viario-h1/linderos.mjs
import {writeFileSync as write,existsSync} from 'node:fs'
import data from '../../data/benicassim.json' with {type:'json'}
import plots from '../../data/plots.json' with {type:'json'}
import {sections} from '../../src/viario/sections.js'

const salida=new URL('../../src/viario/h1/linderos.js',import.meta.url)
if(!existsSync(salida))write(salida,'export const linderos=new Map()\n')
const v=await import('../../src/viario/h1/secciones.js')
const corta=refine=>sections(data,{profiles:v.perfiles,access:v.acceso,replaced:v.sustituidas,bounds:v.limites,inside:v.dentro,whole:v.enteras,refine,merge:true,metros:true}).runs
// Caminos, barrancos y autopista: parcelas del Catastro que no son de nadie.
const publicas=new Set([6319,6320,6321,6322,6323,6324,6325,6326,6327,6338,6339,6341,6352,6362,6364,6365,6427,6428,6429,6430,6431,6446,6448,6449,6450,6455,6458,6464,6466,6468,6478])
const inside=(p,x,z)=>{let h=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,e]=p[j];if(b>z!==e>z&&x<(c-a)*(z-b)/(e-b)+a)h=!h}return h}
const cajas=plots.map(p=>[Math.min(...p.map(v=>v[0])),Math.max(...p.map(v=>v[0])),Math.min(...p.map(v=>v[1])),Math.max(...p.map(v=>v[1]))])
const simple=(p,t)=>{
 if(p.length<3)return p
 const [a,b]=[p[0],p.at(-1)];let k=0,far=0
 p.forEach(([n,d],i)=>{const e=Math.abs(d-a[1]-(b[1]-a[1])*(n-a[0])/(b[0]-a[0]||1));if(e>far){far=e;k=i}})
 return far<t?[a,b]:[...simple(p.slice(0,k+1),t).slice(0,-1),...simple(p.slice(k),t)]
}
// El suelo público (caminos, barrancos) también es una finca: no cierra nada.
const lados=(r,ancho=r.w/2+5)=>{
 const cerca=plots.map((_,i)=>i).filter(i=>!publicas.has(i)&&cajas[i][1]>Math.min(...r.p.map(q=>q[0]))-12&&cajas[i][0]<Math.max(...r.p.map(q=>q[0]))+12&&cajas[i][3]>Math.min(...r.p.map(q=>q[1]))-12&&cajas[i][2]<Math.max(...r.p.map(q=>q[1]))+12)
 return [-1,1].map(k=>{
   const out=[]
   for(let s=.75;s<r.length;s+=1.5)for(let d=.3;d<ancho;d+=.05)if(cerca.some(i=>inside(plots[i],...r.at(s,k*d)))){if(d>.6)out.push([+s.toFixed(2),+(d-.05).toFixed(2)]);break}
   return out
 })
}
const filas=[]
for(const [id,r]of corta()){
 const l=lados(r).map(out=>{
   // Un chaflán abre la línea en la esquina: se queda la recta de la fachada.
   const m=out.filter(([,d],i)=>{const v=out.slice(Math.max(0,i-7),i+8).map(q=>q[1]).sort((a,b)=>a-b);return d<v[v.length>>1]+.9})
   return simple(m,.09)
 })
 filas.push(` [${id},${JSON.stringify(l)}]`)
}
write(salida,`// Generado por scripts/viario-h1/linderos.mjs con data/plots.json. No editar.
// Vía: lados izquierdo y derecho, [metros desde su comienzo, metros del eje a la finca].
export const linderos=new Map([
${filas.join(',\n')}
])
`)
console.log(filas.length,'vías',filas.join('').length,'bytes')
