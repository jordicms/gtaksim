import {pane} from '../parcelasB3/casas.js'
import {vertices} from './piezas.js'

// One call per plot. The street edges carry the elevation read from the
// photograph; whatever else stands in the open gets a sober back wall.
export const blanco='#f4f2ec',negro='#33353a',plomo='#8b9195',humo='#5c6166',nogal='#5f3f2c',barro='#b9806a',crudo='#ece0c4'
// The door sheet is already dark: lift the paint so that its colour reads.
const claro=(c,k=.42)=>'#'+[1,3,5].map(i=>{const v=parseInt(c.slice(i,i+2),16);return Math.round(v+(255-v)*k).toString(16).padStart(2,'0')}).join('')
export const puerta=(t,w=.94,c=nogal,m='portal',h=2.32)=>pane(t,w,m,.06,h,m==='portal'?claro(c):c)
export const garaje=(t,w=2.6,c=plomo,m='persiana',h=2.47)=>pane(t,w,m,.06,h,c)
export const persiana=(t,w=1.2,c=blanco,s=.9,h=2.32)=>pane(t,w,'persiana',s,h,c)
export const hueco=(t,w=1.2,c=blanco,s=.9,h=2.28)=>pane(t,w,'media',s,h,c)
export const balconera=(t,w=1.3,c=blanco,m='media')=>pane(t,w,m,.08,2.35,c)
export const reja=(t,w=1.2,c=blanco,b=negro,s=.96,h=2.2)=>pane(t,w,'media',s,h,c,b)
export const baranda=(t,w,d=.62,c=negro,k='barras',lo,hi)=>[t,w,d,k,c,lo,hi]
export const mirador=(t,w,d,c=blanco,lo,hi,k='galeria',span,borde)=>[t,w,d,c,lo,hi,k,span,borde]
export const terraza=(t,w,d=1.2,q={})=>({t,w,d,wall:.12,guard:1.02,kind:'barras',rail:negro,lining:q.tone??crudo,inside:q.tone??crudo,relative:true,
 slots:[[.5,w*.62,.13,2.2,'cerrada','#e9e7df']],...q})
export const celosia=(c=blanco,h=.86,n)=>['calado',n??0,h,c]
export const antepecho=(c=blanco,h=.62)=>['ático',0,h,c]
export const pretil=(c=negro,h=.92)=>['barras',0,h,c]

// Openings of an unseen back wall: estimated, evenly spread and quiet.
export function trasera(tone,length,levels,id){
 const n=Math.min(6,Math.floor(length/3.3+.35))
 if(!n)return {tone,plain:true,ground:[],upper:[]}
 const at=k=>(k+.5)/n
 const upper=Array.from({length:n},(_,k)=>(id+k)%3?hueco(at(k),1.15,'#e7e3d8'):persiana(at(k),1.15,'#e4dfd2'))
 return {tone,plain:true,upper,ground:Array.from({length:n},(_,k)=>k?hueco(at(k),1.05,'#e7e3d8',1.05):puerta(at(k),.86,'#8a8073','portal',2.25))}
}
// A wide box bay is closed by several blinds of ordinary width, not by one
// stretched panel. They hang just in front of its glazing.
function persianas(spec,length,paso){
 if(!spec?.boxes?.some(b=>b[6]))return spec
 const overlays=[...(spec.overlays??[])]
 const boxes=spec.boxes.map(([t,w,d,c,lo,hi,kind,span,border])=>{
   if(kind!=='galeria'){
     const wide=span??w-.26,n=Math.max(1,Math.round(wide/1.45))
     for(let y=lo;y<=hi;y++)for(let k=0;k<n;k++)
       overlays.push([t+((k+.5)/n-.5)*wide/length,wide/n-.04,y*paso+.6,paso-1.11,'#f7f5ef','persiana',d+.026])
   }
   return [t,w,d,c,lo,hi,undefined,span,border]
 })
 return {...spec,boxes,overlays}
}
export function catalogo(plantas){
 return function finca(cp,tone,caras={},{paso=3.17,tonos={},alto={},patio='#e6dfcf',datum,sin=[],cierra={}}={}){
   const bodies=plantas[cp]
   const lead=bodies.find(([id])=>caras[id])??bodies[0]
   const align=datum??vertices(lead[2])[Number(Object.keys(caras[lead[0]]??{0:1})[0])]
   return bodies.filter(([id])=>!sin.includes(id)).flatMap(([id,levels,text,open,kind=''])=>{
     const ring=vertices(text),front=caras[id]??{},raised=kind==='c'||kind[0]==='v'
     const paint=tonos[id]??(caras[id]||raised?tone:patio),floors=alto[id]??levels
     const storeys=[floors,floors*paso]
     const rest={tone:paint,plain:true,ground:[],upper:[]}
     const sides=new Set([...Object.keys(front).map(Number),...open.split('.').filter(Boolean).map(Number)])
     if(!sides.size)sides.add(0)
     const rows=[...sides].sort((a,b)=>a-b).map(i=>{
       const a=ring[i],b=ring[(i+1)%ring.length],length=Math.hypot(b[0]-a[0],b[1]-a[1])
       const own=persianas(front[i],length,paso)??(raised||cierra[id]||kind==='s'&&caras[id]?rest:trasera(paint,length,levels,id+i))
       return [id,i,[a,b,levels].join('/'),'F'+cp,{tone:paint,plain:!own.teja,upper:[],...own}]
     })
     // Shop panels keep their own inferred ground floor.
     if(kind==='s'){
       for(const r of rows)r[4]={...r[4],align,storeys,commonFloors:true}
       return rows
     }
     const whole=[ring.length,...ring.flatMap(([x,z],j)=>[j,x,z])]
     Object.assign(rows[0][4],{whole,domestic:true,rest:{...rest,domestic:true},align,storeys})
     if(kind[0]==='v')for(const r of rows)if(r[1]===0)r[4].cantilever=[paso,Number(kind.slice(1))]
     if(kind[0]==='v'&&rows[0][1]!==0)rows.push([id,0,[ring[0],ring[1],levels].join('/'),'F'+cp,{...rest,domestic:true,cantilever:[paso,Number(kind.slice(1))]}])
     for(const r of rows)r[4].ground??=[]
     return rows
   })
 }
}

// A row of n equal openings, and the two usual projecting strips: glazed bay and open balcony.
export const fila=(n,w=1.2,g=hueco,c=blanco)=>Array.from({length:n},(_,k)=>g((k+.5)/n,w,c))
export const vano=(w,c=blanco)=>[[.3,w*.36,.13,2.25,'cerrada',c],[.72,w*.36,.13,2.25,'media',c]]
export const cierre=(w,c=blanco,q={})=>({ground:[pane(.5,w-.35,'galeria',.75,2.55,c)],upper:[pane(.5,w-.35,'galeria',.75,2.55,c)],...q})
export const balcon=(w,tone,rail=negro,q={})=>{const l=[{...terraza(.5,w-.3,.8,{tone,rail}),from:0,slots:vano(w-.6)}];return {loggias:l,...q}}
