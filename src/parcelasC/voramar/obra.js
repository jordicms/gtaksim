import {huellas} from './huellas.js'
import {pane} from '../../parcelasB3/casas.js'

// Constructor de las fincas de Voramar. Cada fachada se escribe por el lado
// al que mira y no por su clave: el contorno, la clave de cada cara y la
// altura de los vecinos salen de huellas.js. x crece hacia el mar (E) y
// z hacia el sur (S).
export const hueco=pane
const round=v=>Math.round(v*1000)/1000
function parse(text){
 const [head,path]=text.split('|'),[levels,h,code]=head.split(' ')
 let q=[0,0]
 const p=path.split(' ').map(t=>{const [x,z]=t.split(',').map(Number);q=[q[0]+x,q[1]+z];return q.map(v=>v/10)})
 const marks=code.match(/.\*?/g)
 const area=p.reduce((s,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-u*z},0)
 const faces=p.map((a,i)=>{
   const b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),s=Math.sign(area)/(l||1)
   const n=[(b[1]-a[1])*s,-(b[0]-a[0])*s]
   return {i,a,b,l,n,side:Math.abs(n[0])>Math.abs(n[1])?n[0]>0?'E':'O':n[1]>0?'S':'N',party:parseInt(marks[i],36),partial:marks[i].length>1}
 })
 return {levels:Number(levels),h:Number(h),p,faces}
}
const lots={}
export const finca=cp=>lots[cp]??=Object.fromEntries(Object.entries(huellas[cp]).map(([k,t])=>[k,parse(t)]))
export const key=({p,levels},i)=>[p[i],p[(i+1)%p.length],levels].join('/')

// 'E' is the longest exposed face on that side, 'E2' the second one.
export function face(b,name){
 if(!/[A-Z]/.test(name))return b.faces[name]
 const n=Number(name.slice(1)||1)-1
 const open=f=>f.party<b.levels||f.partial
 return b.faces.filter(f=>f.side===name[0]).sort((a,c)=>open(c)-open(a)||c.l-a.l)[n]
}
// Openings at a regular pitch, never closer than 40 cm to a corner.
export function ritmo(l,[w,...rest],pitch=3.1){
 const n=l<w+.7?l>1.5?1:0:Math.max(1,Math.round((l-.4)/pitch))
 return Array.from({length:n},(_,j)=>pane(round((j+.5)/n),Math.min(w,l/n-.6),...rest))
}
function frame(b,f){
 // u runs from left to right seen from the street, v into the house.
 const x=[(f.a[0]-f.b[0])/f.l,(f.a[1]-f.b[1])/f.l],m=[(f.a[0]+f.b[0])/2,(f.a[1]+f.b[1])/2]
 const us=b.p.map(q=>(q[0]-m[0])*x[0]+(q[1]-m[1])*x[1]),vs=b.p.map(q=>-((q[0]-m[0])*f.n[0]+(q[1]-m[1])*f.n[1]))
 return [round(Math.max(...vs)),round(-Math.min(...us)-f.l/2),round(Math.max(...us)-f.l/2)]
}
// ['cuatro'|'dos'|'una', cara, subida, alero, color]. 'una' is a single slope
// that falls towards that face. The depth comes from the ring.
function roof(b,[kind,name,rise,eave=.413,tint]){
 const f=face(b,name)
 if(!f)throw Error('No hay cara '+name+' para la cubierta')
 const [d,l,r]=frame(b,f)
 return kind==='cuatro'?[f.i,{hip:[d,rise,eave,l,r,undefined,round(Math.min(d,f.l+l+r)/2+eave),tint]}]:
   [f.i,{ridge:[d,rise,round(kind==='una'?d-.2:d/2),eave,tint,undefined,l,r]}]
}
const known=new Set(['plantas','caras','techo','hueco','bajo','paso','ciega','suelo'])
const clean=s=>Object.fromEntries(Object.entries(s).filter(([k])=>!known.has(k)))
// estilo: any relief field plus
//  hueco / bajo  window by default upstairs / on the ground floor
//  paso          pitch of those windows
//  plantas       [levels, height] of the built volume
//  suelo         vertex that fixes the ground level
// Every declared face replaces the default one; the rest keep sober openings.
export function casa(cp,id,source,style){
 const b=finca(cp)[id],levels=style.plantas?.[0]??b.levels,h=style.plantas?.[1]??b.h,step=h/levels
 const {hueco:win,bajo:low=win,paso,ciega,caras={},techo}=style,common=clean(style)
 const own=new Map()
 for(const [name,spec]of Object.entries(caras)){
   const f=face(b,name)
   if(!f)throw Error(`CP ${cp} BU ${id}: no hay cara ${name}`)
   own.set(f.i,typeof spec==='function'?spec(f.l,f):spec)
 }
 const roofs=(techo?(Array.isArray(techo[0])?techo:[techo]):[]).map(t=>roof(b,t))
 const specs=b.faces.map(f=>{
   const mine=own.get(f.i),k=Math.min(f.party,levels)
   const covered=k>=levels&&!f.partial&&!mine
   const base={...common,lightJoinery:true,ground:[],upper:[]}
   const extra=Object.assign({},...roofs.filter(([i])=>i===f.i).map(r=>r[1]))
   if(covered)return Object.keys(extra).length?{...base,...extra,plain:true,partyTop:round(h-.05)}:null
   if(!k||f.partial){
     // A face half hidden by a neighbour stays blind unless it is signed.
     const plain=ciega||f.partial||f.l<1.2
     return {...base,...(plain||mine?.loggias?{}:{ground:low?ritmo(f.l,low,paso):[],upper:win?ritmo(f.l,win,paso):[]}),...mine,...extra}
   }
   const slots=!ciega&&win&&f.l>1.2&&!mine?.loggias?ritmo(f.l,win,paso):[]
   return {...base,rows:Array.from({length:levels-1},(_,n)=>n+1<k?[]:slots),dado:undefined,...mine,...extra,ground:[],partyTop:round(k*step-.3)}
 })
 const shop=specs.some((s,i)=>own.get(i)?.local)
 const align=style.suelo??b.p[0],storeys=[levels,h],rows=[]
 const mid=Math.floor(b.p.length/2)
 specs.forEach((s,i)=>{
   if(shop){
     if(!s)s={continuation:true,ground:[],upper:[],plain:true}
     if(own.get(i)?.local){const {local,ground,...rest}=s;s=rest}
     rows.push([Number(id),i,key(b,i),source,{...s,align,storeys}])
   }else if(i===0)rows.push([Number(id),0,key(b,0),source,{...(s??{continuation:true,ground:[],upper:[],plain:true}),
     whole:[b.p.length,0,...b.p[0],mid,...b.p[mid]],domestic:true,roofTone:style.roofTone??style.tone,align,storeys}])
   else if(s)rows.push([Number(id),i,key(b,i),source,s])
 })
 return rows
}
const within=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>z)!==(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c
 return c
}
const middle=ps=>[0,1].map(k=>(Math.min(...ps.map(q=>q[k]))+Math.max(...ps.map(q=>q[k])))/2)
// Ground level of each house. Adjoining main bodies share one, and every
// lower annexe follows the main body it touches. A long sloping property
// steps down house by house instead of taking the level of its first one.
export function suelos(lot){
 const all=Object.entries(lot).map(([id,b])=>({id,b,c:middle(b.p),r:Math.max(...b.p.map(q=>Math.hypot(q[0]-b.p[0][0],q[1]-b.p[0][1])))}))
 const beside=(a,o)=>Math.hypot(a.c[0]-o.c[0],a.c[1]-o.c[1])<a.r+o.r&&a.b.faces.some(f=>f.party&&[.15,.5,.85].some(t=>within(o.b.p,f.a[0]+(f.b[0]-f.a[0])*t+f.n[0]*.3,f.a[1]+(f.b[1]-f.a[1])*t+f.n[1]*.3)))
 const next=all.map(a=>all.filter(o=>o!==a&&(beside(a,o)||beside(o,a)))),home=new Map()
 const spread=(a,h,ok)=>{
   const line=[a]
   for(const v of line){home.set(v,h);h.push(v);for(const o of next[all.indexOf(v)])if(!home.has(o)&&!line.includes(o)&&ok(o))line.push(o)}
 }
 // Main bodies first. A property of single-storey volumes is one house.
 const main=a=>a.b.levels>1
 for(const a of all)if(main(a)&&!home.has(a))spread(a,[],main)
 for(let left=true;left;){
   left=false
   for(const a of all)if(!home.has(a)){
     const near=next[all.indexOf(a)].filter(o=>home.has(o)).sort((u,v)=>Math.hypot(u.c[0]-a.c[0],u.c[1]-a.c[1])-Math.hypot(v.c[0]-a.c[0],v.c[1]-a.c[1]))[0]
     if(near){home.set(a,home.get(near));left=true}
   }
 }
 for(const a of all)if(!home.has(a))spread(a,[],()=>true)
 return Object.fromEntries(all.map(a=>[a.id,middle(home.get(a).flatMap(v=>v.b.p)).map(round)]))
}
// One property: a shared style and the volumes that depart from it.
export function obra(cp,source,style,volumes={}){
 const lot=finca(cp),ids=Object.keys(lot)
 for(const id of Object.keys(volumes))if(!lot[id])throw Error(`CP ${cp}: falta el BU ${id}`)
 const suelo=suelos(lot)
 return ids.filter(id=>volumes[id]!==null).flatMap(id=>casa(cp,id,source,{suelo:suelo[id],...style,...volumes[id]}))
}
// Repeated houses: fn(volume, id) returns the volume style, null to skip it.
export const conjunto=(cp,source,style,fn)=>obra(cp,source,style,Object.fromEntries(Object.entries(finca(cp)).map(([id,b])=>[id,fn(b,Number(id))])))
// Exposed faces of a volume, longest first.
export const libre=(b,min=1.2,side='')=>b.faces.filter(f=>!f.party&&!f.partial&&f.l>=min&&(!side||side.includes(f.side))).sort((a,c)=>c.l-a.l||a.i-c.i)
