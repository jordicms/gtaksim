// Vuelve a escribir src/viario/tapias.js: hasta dónde llega cada acera de C4 a
// C9, y de las calles de D que se listan, cuando la linde del Catastro queda por
// delante de su trasdós dibujado.
//   node scripts/viario-tapias.mjs
import {writeFileSync} from 'node:fs'
import data from '../data/benicassim.json' with {type:'json'}
import plots from '../data/plots.json' with {type:'json'}
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {dist} from '../src/geo.js'
import {aceraMinima,edge,opening,trasdos} from '../src/viario/curbs.js'

const enteros=['c4','c5','c6','c7','c8','c9'],holgura=.2,paso=1
// En D la linde no siempre es el muro: a menudo cruza una acera o un aparcamiento
// que en la ortofoto existen (Romerets de D3, la Punta 25, Torreblanca, Cervantes).
// Solo se recorta donde la PNOA de 2024-07 enseña el muro sobre la linde y el
// cierre puede volver a ella. Donde una fila de coches lo impide quedaría una
// franja de tierra: lote → [vía, lado, desde, hasta].
const medidas={
 d4:[[428252174,-1,38],[586081104,-1]],
 d5:[[24018653,-1,0,238]],
 d6:[[1551509162,-1]],
}
const lotes=[...enteros,...Object.keys(medidas)]
const vale=(lote,id,k,s)=>enteros.includes(lote)||medidas[lote]?.some(([v,l,a=0,b=1e9])=>v===id&&l===k&&s>=a&&s<=b)
// Suelo público dibujado como parcela: el paseo, la avenida y su enlace.
const publicas=new Set([23,5729,5730])
const street=survey(data),{viario}=street,game=simulation({...data,street}),grid=new Map(),celda=20
plots.forEach((p,i)=>publicas.has(i)||p.forEach((a,j)=>{
 const b=p[(j+1)%p.length],lo=k=>Math.floor(Math.min(a[k],b[k])/celda),hi=k=>Math.floor(Math.max(a[k],b[k])/celda)
 for(let x=lo(0);x<=hi(0);x++)for(let z=lo(1);z<=hi(1);z++){
   const k=x+','+z
   if(!grid.has(k))grid.set(k,[])
   grid.get(k).push([a,b])
 }
}))
// Del eje a la primera linde, en perpendicular.
function linde(o,n){
 let best=Infinity
 const X=Math.floor(o[0]/celda),Z=Math.floor(o[1]/celda)
 for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const [a,b] of grid.get((X+i)+','+(Z+j))??[]){
   const x=b[0]-a[0],z=b[1]-a[1],D=n[0]*z-n[1]*x
   if(Math.abs(D)<1e-9)continue
   const t=((a[0]-o[0])*z-(a[1]-o[1])*x)/D,u=((a[0]-o[0])*n[1]-(a[1]-o[1])*n[0])/D
   if(u>=0&&u<=1&&t>0)best=Math.min(best,t)
 }
 return best
}
// Una persona cabe entre el bordillo y el trasdós `w`, como en las pruebas.
function pasa(r,s,k,w){
 const b=edge(r,s,k),n=Math.ceil((w-b-.64)/.08)
 for(let i=0;i<=n;i++)if(game.walkable(r.at(s,k*(b+.32+i*(w-b-.64)/n))))return true
 return n<0
}
// Junto a una farola, un árbol o un contenedor se deja el ancho que pide el paso.
function conPaso(r,s,k,d,w){
 let need=d
 for(let u=Math.max(1,s-1);u<=Math.min(r.length-.2,s+1);u+=.125){
   if(opening(r,u,k))continue
   const lim=trasdos(r,u,k)
   let q=Math.max(need,edge(r,u,k)+aceraMinima)
   while(q<lim&&!pasa(r,u,k,q))q+=.05
   if(q>Math.max(need,edge(r,u,k)+aceraMinima))need=q
 }
 return Math.min(need,w)
}
// En el borde del lote las dos mitades de la calle tienen que coincidir. Si el
// lote vecino no lleva tapias, la acera vuelve allí a su sección.
function enLimite(r,s,k,d,w){
 for(const [n,otro] of Object.entries(viario)){
   const u=otro?.runs?.get?.(r.id)
   if(!u||u===r)continue
   for(const t of [0,u.length])if(dist(r.at(s),u.at(t))<.001)return vale(n,r.id,k,t)?Math.max(d,hasta(u,t,k)):w
 }
 return d
}
function hasta(r,s,k){
 const o=r.at(s,0),e=r.at(s,1),l=Math.hypot(e[0]-o[0],e[1]-o[1])
 return linde(o,[(e[0]-o[0])/l*k,(e[1]-o[1])/l*k])
}
// Quita los puntos que no se apartan más de 4 cm de la recta.
function simple(p){
 let far=0,at=0
 const [a,b]=[p[0],p.at(-1)]
 for(let i=1;i<p.length-1;i++){
   const d=Math.abs(p[i][1]-a[1]-(b[1]-a[1])*(p[i][0]-a[0])/(b[0]-a[0]))
   if(d>far){far=d;at=i}
 }
 return far>.04?[...simple(p.slice(0,at+1)).slice(0,-1),...simple(p.slice(at))]:[a,b]
}
const out=[];let tramos=0,metros=0
for(const lote of lotes){
 const filas=[]
 for(const r of viario[lote].runs.values())for(const k of [-1,1]){
   let puntos=[],entra=0,limite=false
   // En D la tapia sigue por la boca vecina: el cierre de la finca va recto.
   const sigue=()=>{
     if(enteros.includes(lote)||puntos.length<2)return
     const w=s=>trasdos(r,Math.min(s,r.length),k)
     if(puntos[0][0]<14&&puntos[0][1]>=w(puntos[0][0])-.05)puntos.shift()
     const [a,b]=[puntos[0],puntos.at(-1)]
     if(a[0]<15&&a[1]<w(a[0])-.05)puntos.unshift([0,a[1]])
     if(b[0]>r.length-7&&b[1]<w(b[0])-.05&&b[0]<r.length)puntos.push([r.length,b[1]])
   }
   const cierra=()=>{
     sigue()
     // En el límite de un lote se guarda siempre: la acera sigue en el otro.
     if(entra>2||limite){tramos++;metros+=entra*paso;filas.push(`  [${r.id},${k},${simple(puntos).map(([s,d])=>(s===r.length?Math.ceil(s*1e3)/1e3:+s.toFixed(2))+','+ +d.toFixed(3)).join(',')}]`)}
     puntos=[];entra=0;limite=false
   }
   const cortes=[];for(let s=0;s<r.length-.3;s+=paso)cortes.push(s)
   for(const s of [...cortes,r.length]){
     const w=trasdos(r,s,k),b=edge(r,s,k)
     if(opening(r,s,k)||w<b+.05){cierra();continue}
     const d=hasta(r,s,k)
     // Más de tres metros es otra cosa: un quiebro o una linde que cruza.
     if(w-d>holgura&&w-d<3&&vale(lote,r.id,k,s)){
       const borde=!s||s===r.length
       puntos.push([s,borde?enLimite(r,s,k,d,w):conPaso(r,s,k,d,w)]);entra++
       if(borde)limite=true
     }
     else{if(entra)puntos.push([s,w]);cierra();puntos.push([s,w])}
   }
   cierra()
 }
 out.push(` ${lote}:[\n${filas.join(',\n')}\n ]`)
}
writeFileSync(new URL('../src/viario/tapias.js',import.meta.url),`// Generado por scripts/viario-tapias.mjs a partir de data/plots.json. No editar.
// Dónde está la tapia cuando la acera dibujada entraba en la finca:
// [vía, lado, metros por la vía, metros desde el eje, …].
export const tapias={
${out.join(',\n')}
}
`)
console.log(tramos+' tramos, '+metros+' m')
