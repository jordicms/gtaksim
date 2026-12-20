import {dist,segment} from '../geo.js'

// Punto común de reparto de un eje entre lotes. Cada lote recorta sus
// tramos por posición (sections.js). Aquí se decide, también por
// posición, qué lote responde de cada trozo de una vía compartida. Así
// ningún lote gana por haber llegado antes con el mismo identificador.
export const lotsOf=v=>v?[v,...(v.lots||[])]:[]
export const lotAt=(v,x,z)=>lotsOf(v).find(l=>l.inside(x,z))

// Nodos de navegación. Cada lote parte la línea almacenada en su borde.
// Se conservan todos los cortes, una vez, en el orden de la vía.
export function lotPath(v,r){
 const lots=lotsOf(v)
 const found=lots.map(l=>l.paths.get(r.id)).filter(Boolean)
 let path=combine(found,r)
 for(const lot of lots){
   const run=lot.runs?.get(r.id)
   if(!run?.adjusted)continue
   // Solo se reemplaza el intervalo entre los cortes de este lote.
   // Los nudos de las calles transversales se mantienen en el trazado.
   const line=path??r.p
   const first=line.findIndex(p=>dist(p,run.p[0])<.001)
   const last=line.findIndex(p=>dist(p,run.p.at(-1))<.001)
   if(first<0||last<=first)throw Error('Extremos de trazado '+r.id)
   path=[...line.slice(0,first),...run.p,...line.slice(last+1)]
 }
 return path
}
function combine(found,r){
 const plain=p=>r.p.every(q=>p.includes(q))
 if(found.length<2)return found[0]
 if(!found.every(plain))return rectified(found)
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

// Eje rectificado: los lotes comparten una línea que no conserva todos
// los vértices almacenados (la Corte junto a su parada). Se ordenan los
// nodos de todos por su posición sobre la primera línea. El corte exacto
// de un borde de casilla sustituye al nodo regular que lo roza.
function rectified(found){
 const base=found[0],cum=[0]
 for(let i=1;i<base.length;i++)cum.push(cum[i-1]+dist(base[i-1],base[i]))
 const along=q=>{
   let best=Infinity,at=0
   for(let i=1;i<base.length;i++){
     const h=segment(...q,base[i-1],base[i]),t=Math.max(0,Math.min(1,h.t))
     if(h.d<best){best=h.d;at=cum[i-1]+t*(cum[i]-cum[i-1])}
   }
   return at
 }
 const border=q=>q.some(n=>Math.abs(n/180-Math.round(n/180))<1e-9)
 const items=base.map((p,i)=>({s:cum[i],p}))
 for(const path of found.slice(1))for(const q of path){
   if(items.some(t=>dist(t.p,q)<.001))continue
   const near=items.findIndex(t=>dist(t.p,q)<.05)
   if(near<0)items.push({s:along(q),p:q})
   else if(border(q)&&!border(items[near].p))items[near]={s:items[near].s,p:q}
 }
 return items.sort((x,y)=>x.s-y.s).map(t=>t.p)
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
     // En una unión recta manda la normal del corte. La tolerancia del
     // extremo redondeado proyectaba la acera vecina sobre el rebaje.
     if(Math.cos(u.angle(s)-w.angle(t))>.999999){
       if(s)u.joinsEnd=true
       else u.joinsStart=true
     }
     for(const c of w.cuts){
       const gap=Math.abs(c.s-t)
       if(c.joined||gap>c.width/2+.88)continue
       u.cuts.push({...c,s:s?s+gap:-gap,gate:undefined,joined:true})
     }
   }
 }
}
