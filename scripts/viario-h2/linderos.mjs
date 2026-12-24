// Recoloca el eje del mapa en el centro de la calle, entre las fincas de los dos
// lados, y escribe src/viario/<lote>/ejes.js. No mueve cruces ni extremos. Después
// mide a qué distancia del eje empieza la primera finca del Catastro, por cada
// lado de las calles de un lote G, y escribe src/viario/<lote>/linderos.js. Las
// bocas de otras calles se saltan: el lindero sigue recto de esquina a esquina.
//   node scripts/viario-h2/linderos.mjs [h2|h5]
// Es el medidor de scripts/viario-g/linderos.mjs.
import {writeFileSync as write,existsSync} from 'node:fs'
import data from '../../data/benicassim.json' with {type:'json'}
import plots from '../../data/plots.json' with {type:'json'}
import {sections} from '../../src/viario/sections.js'

const nombre=process.argv[2]??'h2',salida=new URL(`../../src/viario/${nombre}/linderos.js`,import.meta.url)
const centros=new URL(`../../src/viario/${nombre}/ejes.js`,import.meta.url)
if(!existsSync(salida))write(salida,'export const linderos=new Map()\n')
if(!existsSync(centros))write(centros,'export const centrados=new Map()\n')
const v=await import(`../../src/viario/${nombre}/secciones.js`)
const corta=refine=>sections(data,{profiles:v.perfiles,access:v.acceso,replaced:v.sustituidas,bounds:v.limites,inside:v.dentro,whole:v.enteras,refine,merge:true,metros:true}).runs
// Las fincas del monte tienen miles de vértices: en cada punto de la calle se guardan
// solo los lados que cruzan su franja de Z. La cuenta de dentro o fuera es la misma.
const franja=(p,z,m)=>{const l=[];for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,e]=p[j];if(b>z-m!==e>z-m||b>z+m!==e>z+m||Math.abs(b-z)<=m)l.push(a,b,c,e)}return l}
const inside=(l,x,z)=>{let h=false;for(let i=0;i<l.length;i+=4){const a=l[i],b=l[i+1],c=l[i+2],e=l[i+3];if(b>z!==e>z&&x<(c-a)*(z-b)/(e-b)+a)h=!h}return h}
const cajas=plots.map(p=>[Math.min(...p.map(v=>v[0])),Math.max(...p.map(v=>v[0])),Math.min(...p.map(v=>v[1])),Math.max(...p.map(v=>v[1]))])
const simple=(p,t)=>{
 if(p.length<3)return p
 const [a,b]=[p[0],p.at(-1)];let k=0,far=0
 p.forEach(([n,d],i)=>{const e=Math.abs(d-a[1]-(b[1]-a[1])*(n-a[0])/(b[0]-a[0]||1));if(e>far){far=e;k=i}})
 return far<t?[a,b]:[...simple(p.slice(0,k+1),t).slice(0,-1),...simple(p.slice(k),t)]
}
// El suelo público (caminos, barrancos) también es una finca: no cierra nada.
const lados=(r,ancho=r.w/2+5)=>{
 const cerca=plots.map((_,i)=>i).filter(i=>!v.publicas?.has(i)&&cajas[i][1]>Math.min(...r.p.map(q=>q[0]))-12&&cajas[i][0]<Math.max(...r.p.map(q=>q[0]))+12&&cajas[i][3]>Math.min(...r.p.map(q=>q[1]))-12&&cajas[i][2]<Math.max(...r.p.map(q=>q[1]))+12)
 return [-1,1].map(k=>{
   const out=[]
   for(let s=.75;s<r.length;s+=1.5){
     const [x,z]=r.at(s),m=r.at(s,k),en=d=>[x+(m[0]-x)*d,z+(m[1]-z)*d],lejos=ancho*1.3,junto=cerca.filter(i=>cajas[i][0]<x+lejos&&cajas[i][1]>x-lejos&&cajas[i][2]<z+lejos&&cajas[i][3]>z-lejos).map(i=>franja(plots[i],z,lejos))
     for(let d=.3;d<ancho;d+=.05){const q=en(d);if(junto.some(l=>inside(l,...q))){if(d>.6)out.push([+s.toFixed(2),+(d-.05).toFixed(2)]);break}}
   }
   return out
 })
}
const redondo=p=>p.map(v=>+v.toFixed(2))
const recta=(p,t)=>{
 if(p.length<3)return p
 const [a,b]=[p[0],p.at(-1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let k=0,far=0
 p.forEach((q,i)=>{const e=Math.abs((q[0]-a[0])*(b[1]-a[1])-(q[1]-a[1])*(b[0]-a[0]))/l;if(e>far){far=e;k=i}})
 return far<t?[a,b]:[...recta(p.slice(0,k+1),t).slice(0,-1),...recta(p.slice(k),t)]
}
const nudos=data.roads.filter(r=>!r.walk).flatMap(r=>r.p.map(p=>[r.id,p])),nuevos=[]
for(const [id,r]of corta()){
 if(!v.centradas.has(id))continue
 const [izq,der]=lados(r),en=(l,s,m)=>Math.min(...l.filter(q=>Math.abs(q[0]-s)<m).map(q=>q[1]))
 // Donde la linde pasa de la media calle real, el muro está más adentro que ella:
 // cuenta solo `media`, lo que mide la calle en la ortofoto.
 // Los cruces con otras calles y los dos extremos se quedan donde están.
 const quietos=[0,r.length,...r.p.flatMap((p,i)=>nudos.some(([o,q])=>o!==id&&Math.hypot(p[0]-q[0],p[1]-q[1])<.02)?[r.stations[i]]:[])]
 // Una calle con el monte a un lado se centra con su ancho, contado desde la finca.
 const ancho=v.abiertas?.get(id)??Infinity
 const bruto=s=>{let [a,b]=[en(izq,s,3),en(der,s,3)];if(a<9)b=Math.min(b,Math.max(1.5,ancho-a));else if(b<9)a=Math.min(a,Math.max(1.5,ancho-b));return Number.isFinite(a+b)&&a+b<11?Math.max(-1.5,Math.min(1.5,(Math.min(b,v.media)-Math.min(a,v.media))/2)):undefined}
 const suave=s=>{let n=0,t=0;for(let u=-6;u<=6;u+=1.5){const d=bruto(s+u);if(d!==undefined){n++;t+=d}}return (n?t/n:0)*Math.min(1,...quietos.map(q=>Math.abs(q-s)/v.arranque))}
 const cortes=[...quietos].sort((a,b)=>a-b).filter((q,i,l)=>!i||q-l[i-1]>.05),linea=[]
 for(let i=1;i<cortes.length;i++){
   const [a,b]=[cortes[i-1],cortes[i]],n=Math.max(1,Math.round((b-a)/2)),tramo=Array.from({length:n+1},(_,j)=>{const s=a+(b-a)*j/n;return j===0||j===n?r.at(s):redondo(r.at(s,suave(s)))})
   linea.push(...recta(tramo,.14).slice(i>1?1:0))
 }
 nuevos.push([id,linea])
}
write(centros,`// Generado por scripts/viario-h2/linderos.mjs ${nombre==='h2'?'':nombre+' '}con data/plots.json. No editar.
// Eje de cada calle en el centro de lo que dejan las fincas de los dos lados.
export const centrados=new Map([
${nuevos.map(t=>' '+JSON.stringify(t)).join(',\n')}
])
`)
const mapa=new Map(nuevos),filas=[]
for(const [id,r]of corta(id=>mapa.get(id))){
 const l=lados(r).map(out=>{
   // Un chaflán abre la línea en la esquina: se queda la recta de la fachada.
   const m=out.filter(([,d],i)=>{const v=out.slice(Math.max(0,i-7),i+8).map(q=>q[1]).sort((a,b)=>a-b);return d<v[v.length>>1]+.9})
   return simple(m,.09)
 })
 filas.push(` [${id},${JSON.stringify(l)}]`)
}
write(salida,`// Generado por scripts/viario-h2/linderos.mjs ${nombre==='h2'?'':nombre+' '}con data/plots.json. No editar.
// Vía: lados izquierdo y derecho, [metros desde su comienzo, metros del eje a la finca].
export const linderos=new Map([
${filas.join(',\n')}
])
`)
console.log(filas.length,'vías',filas.join('').length,'bytes')
