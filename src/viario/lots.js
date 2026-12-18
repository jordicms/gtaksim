import {dist} from '../geo.js'

// Punto común de reparto de un eje entre lotes. Cada lote recorta sus
// tramos por posición (sections.js). Aquí se decide, también por
// posición, qué lote responde de cada trozo de una vía compartida. Así
// ningún lote gana por haber llegado antes con el mismo identificador.
export const lotsOf=v=>v?[v,...(v.lots||[])]:[]
export const lotAt=(v,x,z)=>lotsOf(v).find(l=>l.inside(x,z))

// Nodos de navegación. Cada lote parte la línea almacenada en su borde.
// Se conservan todos los cortes, una vez, en el orden de la vía.
export function lotPath(v,r){
 const found=lotsOf(v).map(l=>l.paths.get(r.id)).filter(Boolean)
 const plain=p=>r.p.every(q=>p.includes(q))
 if(found.length<2||!found.every(plain))return found[0]
 const out=[r.p[0]]
 for(let i=1;i<r.p.length;i++){
   const a=r.p[i-1],b=r.p[i],l=dist(a,b),steps=Math.ceil(l/18)
   const cuts=[],grid=[]
   for(const p of found)for(let j=p.indexOf(a)+1;p[j]!==b;j++){
     const t=dist(a,p[j])/l,regular=Math.abs(t*steps-Math.round(t*steps))*l<.001
     const list=regular?grid:cuts
     if(!list.some(q=>dist(q.p,p[j])<.001))list.push({t,p:p[j]})
   }
   // El corte exacto del borde sustituye al nodo regular que lo roza.
   const kept=[...cuts,...grid.filter(g=>!cuts.some(c=>dist(c.p,g.p)<.05))]
   out.push(...kept.sort((x,y)=>x.t-y.t).map(q=>q.p),b)
 }
 return out
}

// Arista de tráfico de un trozo: la del lote que contiene su punto medio.
export function lotRoad(v,r,a,b){
 for(const l of lotsOf(v)){
   const e=l.road(r,a,b)
   if(e!==r)return e
 }
 return r
}

// Parte del segmento `i` que sigue dibujando el juego. `undefined`: todo.
// `null`: nada. Si dos lotes cubren trozos distintos, queda la
// intersección de lo que cada uno deja libre y nada se dibuja dos veces.
export function lotRemainder(v,r,i){
 const a=r.p[i-1],b=r.p[i],l=dist(a,b)
 let lo=0,hi=1,touched=false
 for(const lot of lotsOf(v)){
   const spans=lot.overrides.get(r.id)
   if(!spans||spans[i]===undefined)continue
   touched=true
   if(spans[i]===null)return null
   lo=Math.max(lo,dist(a,spans[i][0])/l)
   hi=Math.min(hi,dist(a,spans[i][1])/l)
 }
 if(!touched)return
 if(hi-lo<1e-6)return null
 const point=t=>t===0?a:t===1?b:a.map((x,j)=>x+(b[j]-x)*t)
 return [point(lo),point(hi)]
}

export const lotRepainted=(v,key)=>lotsOf(v).some(l=>l.repainted.has(key))
export const lotMarks=v=>lotsOf(v).flatMap(l=>l.marks||[])
export const lotPavement=(v,x,z)=>{
 for(const l of lotsOf(v)){
   const y=l.pavement(x,z)
   if(y)return y
 }
 return 0
}

// Un rebaje junto a un límite continúa en el tramo vecino. Sin esto la
// acera de un lote llega al límite a cota plena y la del otro, rebajada.
// Solo cambia la cota de los últimos decímetros de cada tramo.
export function joinCuts(v){
 const all=lotsOf(v)
 for(const lot of all)for(const u of lot.runs.values())for(const other of all){
   const w=other!==lot&&other.runs.get(u.id)
   if(!w)continue
   for(const s of [0,u.length])for(const t of [0,w.length]){
     if(dist(u.at(s),w.at(t))>1e-6)continue
     for(const c of w.cuts){
       const gap=Math.abs(c.s-t)
       if(c.joined||gap>c.width/2+.88)continue
       u.cuts.push({...c,s:s?s+gap:-gap,gate:undefined,joined:true})
     }
   }
 }
}
