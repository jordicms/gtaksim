import {plantas} from './plantas.js'

// Las fincas de esta zona suman más de mil volúmenes. Cada uno se firma
// contra su anillo de Catastro y recibe un estilo: color, plantas, remate y
// una «piel» para el frente, los lados y la trasera. Las medidas van en
// metros y las posiciones en fracción de cara, de izquierda a derecha
// vista desde la calle.
const digits='0123456789abcdefghijklmnop'
const read=new Map()
export function volumenes(cp){
 if(!read.has(cp))read.set(cp,plantas[cp].split('\n').map(row=>{
   const [head,ring,cover,view]=row.split('|'),[id,n]=head.split(' ').map(Number),v=ring.split(' ').map(Number)
   const p=v.flatMap((x,j)=>j%2?[]:[[x,v[j+1]]])
   const area=Math.abs(p.reduce((s,a,j)=>{const b=p[(j+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0))/2
   return {cp,id,n,p,area,cover:[...cover].map(c=>digits.indexOf(c)),view}
 }))
 return read.get(cp)
}
const round=v=>+v.toFixed(3)
// Repeatable variety: which blinds are down, without a random generator.
const dice=(...v)=>v.reduce((s,n)=>(s*31+n*17+7)%997,3)/997

// Openings. `paso` is the bay; `tipo` may be a list that alternates.
export function huecos({paso=3.1,w=1.213,tipo='media',s=.913,h=2.253,c='#fbfaf5',metal,persiana='persiana',bajada=.34,bajo,puerta,max=99,min=1,ends=.42}={}){
 return e=>{
   const n=Math.min(max,e.L>=w+.36?Math.max(min,Math.round((e.L-ends)/paso)):0),rows=[]
   const slot=(j,k)=>{
     const t=round((j+.5)/n),kind=Array.isArray(tipo)?tipo[(j+(Array.isArray(tipo[0])?k:0))%tipo.length]:tipo
     const [name,width=w,sill=s,head=h]=Array.isArray(kind)?kind:[kind]
     const shut=name==='media'&&persiana&&dice(e.id,e.i,j,k)<bajada
     return [t,Math.min(width,round(e.L/n-.21)),shut?persiana:name,sill,head,c,metal]
   }
   for(let k=1;k<e.n;k++)rows.push(k<e.k?[]:Array.from({length:n},(_,j)=>slot(j,k)))
   let ground=e.k?[]:Array.from({length:n},(_,j)=>slot(j,0))
   if(!e.k&&bajo)ground=bajo(e)
   if(!e.k&&puerta&&e.frente&&e.L>1.6){
     const [t=.5,dw=1.013,name='portal',paint='#6d5a48',head=2.387]=puerta
     ground=ground.filter(o=>Math.abs(o[0]-t)*e.L>(o[1]+dw)/2+.12)
     ground.push([t,Math.min(dw,round(e.L-.3)),name,.05,head,paint])
   }
   return {ground,rows}
 }
}
export const liso=()=>({ground:[],rows:undefined,upper:[]})

// Covered terraces inside the surveyed ring, storey after storey.
export function terrazas({d=1.413,kind='barras',rail='#f4f2ec',guard=1.013,paso=4.3,tabique=.147,hueco='galeria',w,cierre='#eceae3',desde=1,hasta=99,margen=.313,wall=.147,soffit=.287,inside,lining,cristal=0,resto,toldos}={}){
 const plain=resto??huecos({})
 return e=>{
   const from=Math.max(desde,e.k),to=Math.min(hasta,e.n-1),span=e.L-2*margen
   const base=plain(e)
   if(span<1.313||from>to)return base
   const n=Math.max(1,Math.round(span/paso)),bay=span/n,rows=(base.rows??Array.from({length:e.n-1},()=>[])).map((r,j)=>j+1>=from&&j+1<=to?[]:r)
   const door=Math.min(w??bay*.62,bay-.45)
   const f={...base,rows,loggias:[{t:.5,w:round(span),d,from,to,wall,guard,kind,rail,soffit,relative:true,
     inside:inside??e.tone,lining:lining??e.tone,posts:tabique?Array.from({length:n-1},(_,j)=>[round((j+1)/n),tabique]):[],
     slots:Array.from({length:n},(_,j)=>[round((j+.5)/n),round(Math.max(.6,door)),wall+.02,2.287,Array.isArray(hueco)?hueco[j%hueco.length]:hueco,cierre])}]}
   if(from===0)f.ground=[]
   const shut=Array.from({length:to-from+1},(_,j)=>from+j).filter(k=>cristal&&dice(e.id,e.i,k)<cristal)
   if(shut.length)f.loggias[0].glass=shut
   if(toldos){
     f.shades=[]
     for(let k=from;k<=to;k++)for(let j=0;j<n;j++)if(dice(e.id,j,k,e.i)<toldos[1])f.shades.push([round((margen+bay*(j+.5))/e.L),round(bay-.3),.787,toldos[0],k,k])
   }
   return f
 }
}
// Balconies that project from the wall, one for each opening of a bay.
export function balcones({paso=3.6,w=2.213,d=.787,kind='barras',rail='#3b3d3f',cada=1,desde=1,hasta=99,hueco='galeria',ancho=1.413,c='#fbfaf5',resto}={}){
 return e=>{
   const base=(resto??huecos({paso}))(e),n=Math.max(1,Math.round((e.L-.42)/paso))
   if(e.L<w+.3)return base
   const rails=[],rows=(base.rows??[]).map((r,q)=>{
     const k=q+1
     if(k<Math.max(desde,e.k)||k>hasta)return r
     const row=r.slice()
     for(let j=0;j<n;j+=cada){
       const t=round((j+.5)/n)
       rails.push([t,Math.min(w,round(e.L/n-.1)),d,kind,rail,k,k])
       for(let m=row.length-1;m>=0;m--)if(Math.abs(row[m][0]-t)*e.L<w/2+.1)row.splice(m,1)
       row.push([t,ancho,hueco,.087,2.353,c])
     }
     return row
   })
   return {...base,rows,rails}
 }
}
const spots={ground:0,loggias:'t',rails:0,patches:0,strips:0,ledges:0,boxes:0,shades:0,overlays:0,signs:0,flues:0}
// Several skins side by side on the same face: [share of the length, skin].
export function tramos(...parts){
 return e=>{
   const total=parts.reduce((s,[v])=>s+v,0),out={ground:[],rows:Array.from({length:Math.max(0,e.n-1)},()=>[])}
   let from=0
   for(const [share,skin]of parts){
     const f=share/total,part=skin({...e,L:e.L*f,i:e.i+from}),put=t=>round(from+t*f)
     for(const [key,how]of Object.entries(spots))if(part[key])out[key]=[...(out[key]??[]),...part[key].map(o=>how==='t'?{...o,t:put(o.t)}:[put(o[0]),...o.slice(1)])]
     ;(part.rows??[]).forEach((r,k)=>out.rows[k].push(...r.map(o=>[put(o[0]),...o.slice(1)])))
     for(const key of ['recesses','cap','hip'])if(part[key])out[key]=part[key]
     from+=f
   }
   if(!out.loggias?.length)delete out.loggias
   return out
 }
}
// Adds fixed pieces to a skin; functions receive the edge.
export const con=(skin,extra)=>e=>{
 const a=skin(e),b=typeof extra==='function'?extra(e):extra,out={...a}
 for(const [k,v]of Object.entries(b))out[k]=Array.isArray(v)&&Array.isArray(a[k])&&!['cap','dado','hip','ridge','courses'].includes(k)?[...a[k],...v]:v
 return out
}
// Slab edges in another colour, storey after storey.
export const cantos=(c,h=.287,d=.053,desde=1)=>e=>({ledges:Array.from({length:Math.max(0,e.n-Math.max(desde,e.k||0)+(e.k?0:0))},(_,j)=>j+Math.max(desde,e.k)).map(k=>[.5,round(e.L-.013),round(k*e.step-h/2),h,d,c])})

// Outer frame of a ring along one of its edges.
function marco(p,i){
 const a=p[(i+1)%p.length],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),x=(b[0]-a[0])/l,z=(b[1]-a[1])/l
 const u=p.map(([m,n])=>(m-a[0])*x+(n-a[1])*z),v=p.map(([m,n])=>(m-a[0])*z-(n-a[1])*x)
 return {l,left:-Math.min(...u),right:Math.max(...u)-l,front:-Math.min(...v),depth:Math.max(...v)}
}
const lengths=p=>p.map((a,i)=>Math.hypot(p[(i+1)%p.length][0]-a[0],p[(i+1)%p.length][1]-a[1]))
function cubierta(v,st,top){
 const t=st.teja
 if(!t||v.area<(t.min??9))return
 if(t.cara!==undefined)return {i:t.cara,spec:t.spec}
 const len=lengths(v.p),order=len.map((l,i)=>[l,i]).sort((a,b)=>b[0]-a[0])
 // One slope that falls to the street, for houses in a row.
 if(t.agua){
   const free=order.filter(([l,i])=>l>order[0][0]*.55&&v.cover[i]<v.n),[,i]=free.find(([,i])=>v.view[i]==='f')??free.find(([,i])=>v.view[i]==='t')??free[0]??[]
   if(i===undefined)return
   const m=marco(v.p,i),d=round(m.depth)
   return {i,spec:{ridge:[d,t.rise??1.013,round(d-.087),t.eave??.387,t.tint??'#e3b795',undefined,round(m.left),round(m.right)]}}
 }
 for(const [,i]of order.slice(0,4)){
   if(v.cover[i]>=v.n)continue
   const m=marco(v.p,i),w=m.l+m.left+m.right,box=w*(m.depth+m.front)
   if(m.front>.6||m.left<-.01||v.area/box<(t.lleno??.84))continue
   const eave=t.eave??.413,d=round(m.depth),rise=t.rise??round(Math.min(2.4,Math.min(d,w)*.17))
   if(t.gable)return {i,spec:{ridge:[d,rise,round(d/2),eave,t.tint??'#f0cba4',undefined,round(m.left),round(m.right)]}}
   return {i,spec:{hip:[d,rise,eave,round(m.left),round(m.right),undefined,round(Math.min(d,w)/2+eave*.9),t.tint??'#f0cba4']}}
 }
}
// All the faces of one volume.
export function vestir(v,st,source){
 const n=st.n??v.n,alto=round(st.h??n*(st.alto??3.013)),step=alto/n,scale=(st.n?v.n/n:1),len=lengths(v.p)
 const {tone,trim='#f6f3ea'}=st,roof=cubierta(v,st,alto),last=v.p.length-1,half=v.p.length>>1
 const flat=!st.teja&&st.cap
 const own={}
 for(const key of ['belt','dado','finish','frame','surround','courses','slab'])if(st[key])own[key]=st[key]
 return v.p.map((a,i)=>{
   const b=v.p[(i+1)%v.p.length],L=len[i],k=Math.min(n,st.tapa?.[i]??(st.n?Math.round(v.cover[i]/scale):v.cover[i])),view=v.view[i]
   let f
   if(k>=n||L<.02)f={continuation:true,ground:[]}
   else{
     const e={id:v.id,i,L,n,k,step,tone,trim,frente:view==='f',vista:view,alto,a,b}
     const skin=st.caras?.[i]??(L<.7?liso:view==='f'?st.frente:view==='l'?st.lado??st.frente:st.tras??st.lado??st.frente)??liso
     f={tone,trim,lightJoinery:true,plain:true,...own,...skin(e)}
     if(f.rows&&!f.rows.length)delete f.rows
     if(!f.rows&&!f.upper)f.upper=[]
     if(flat&&!f.cap)f.cap=['ático',0,...st.cap]
     if(st.teja&&!st.teja.agua&&!roof&&v.area>=(st.teja.min??9)){f.plain=false;f.teja=true;f.eave=st.teja.eave??.413}
     if(roof?.i===i)Object.assign(f,roof.spec)
     if(st.finish&&f.loggias)f.finish=st.finish
     f.roofTone=st.techo??(st.teja?'#b8734f':tone)
   }
   f.storeys=[n,alto]
   if(st.align)f.align=st.align
   if(st.propias)f.ownTerraces=true
   if(!i){f.domestic=true;f.whole=[last+1,0,...v.p[0],half,...v.p[half],last,...v.p[last]];f.rest={domestic:true,continuation:true,ground:[]}}
   return [v.id,i,[a,b,v.n].join('/'),source,f]
 })
}
// One plot. `reglas` pairs a selection of BU with its style; the first match
// wins. A style may be a function of the volume.
export function finca(cp,source,reglas,comun={}){
 return volumenes(cp).flatMap(v=>{
   const rule=reglas.find(([who])=>who==='*'||(typeof who==='function'?who(v):who.includes(v.id)))
   if(!rule||!rule[1])return []
   const st={...comun,...(typeof rule[1]==='function'?rule[1](v):rule[1])}
   return vestir(v,st,source)
 })
}
// A volume with a shop keeps its inferred front on `tienda`; the other faces
// are signed one by one so that the premises and its door never move.
export function conLocal(cp,id,source,st,tienda,extra={}){
 const v=volumenes(cp).find(t=>t.id===id)
 return vestir(v,st,source).filter(([,i])=>!tienda.includes(i)||extra[i]).map(([b,i,key,src,f])=>{
   const {whole,rest,domestic,storeys,ownTerraces,align,...face}=f
   return [b,i,key,src,{...face,commonFloors:true,...(st.h?{storeys,align}:{}),...extra[i]}]
 })
}
export const casa=v=>v.area>=32,caseta=v=>v.area<14
