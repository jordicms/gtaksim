// Compone las fachadas de C · casco. El plano medido (plano.js) dice qué da
// a la calle. Aquí cada parcela escribe lo que se ve, de izquierda a
// derecha desde la acera, y sale la misma fila que usan A y B.
//
//   'V1.2 B2.6'   ventana de 1,2 m y balcón de 2,6 m, repartidos en el paño
//   '~V1.2 B2.6'  la misma pareja repetida hasta llenar el paño
//   'P1@.2'       puerta de 1 m con el centro al 20 % del paño
//   'V1.2#azul'   color propio · 'V.6x.7' alto propio · '_2' doble separación
//
// V ventana · R ventana con reja · v ventanuco · H ventana de suelo a techo
// B balcón volado · Q balcón a ras · M mirador · K galería · T terraza metida
// W porche abierto · P puerta · D puerta de madera · A arco · O portón de madera · G persiana de
// garaje · S puerta seccional · E escaparate · N entrada en sombra · L lamas
import plano from './plano.js'
import {blank} from '../../parcelasB3/casas.js'

export const tinta={blanco:'#f8f6ee',hueso:'#efe6d0',crema:'#ecdcb4',negro:'#2f3030',gris:'#8e908e',claro:'#c4c5c1',
 pardo:'#6b4a36',nogal:'#7a5138',teja:'#b9623f',rojo:'#8f3436',granate:'#6f2b31',verde:'#47614c',menta:'#a6c9ab',
 azul:'#35638b',marino:'#2b3b52',amarillo:'#e3bf56',ocre:'#cf9a4c',naranja:'#d98a4e',rosa:'#dba597',ladrillo:'#a5654a',
 plomo:'#5e6468',piedra:'#b9a98c',aluminio:'#d6d8d6',humo:'#475057',magenta:'#a3265f',carbon:'#3b3d3f'}
export const color=c=>tinta[c]??(/^[0-9a-f]{6}$/.test(c)?'#'+c:c)

// Brick and stone plates darken the paint laid over them.
const aclara=(c,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*(1-k)+255*k).toString(16).padStart(2,'0')).join('')
const luz={ladrillo:.3,mamposteria:.55,laja:.3,pelado:.3,piedra:.3}

const area=p=>p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-c*b},0)/2
const span=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
export const lotes=new Map()
for(const line of plano.split('\n')){
 const [cp,bu,levels,start,steps,faces,hecho]=line.split(':')
 const at=start.split(',').map(Number),d=steps.match(/-?\d+/g).map(Number),ring=[at.map(v=>v/10)]
 for(let i=0;i<d.length;i+=2){at[0]+=d[i];at[1]+=d[i+1];ring.push(at.map(v=>v/10))}
 const kinds=[...faces.matchAll(/([a-zS])(\d*)/g)].map(([,c,k])=>c==='v'?{c:'s',from:0,tapa:+k}:{c,from:+k||0})
 const volume={cp:+cp,bu:+bu,levels:+levels,ring,kinds,hecho:hecho==='1',volado:hecho==='2',area:Math.abs(area(ring))}
 if(!lotes.has(+cp))lotes.set(+cp,[])
 lotes.get(+cp).push(volume)
}

// Consecutive edges of one kind on nearly the same line make one façade.
export function lienzos({ring,kinds}){
 const n=ring.length,turn=i=>{
   const a=ring[i],b=ring[(i+1)%n],c=ring[(i+2)%n]
   const u=Math.atan2(b[1]-a[1],b[0]-a[0]),v=Math.atan2(c[1]-b[1],c[0]-b[0])
   return Math.abs(Math.atan2(Math.sin(v-u),Math.cos(v-u)))
 }
 const same=i=>{const a=kinds[i],b=kinds[(i+1)%n];return a.c===b.c&&a.from===b.from&&turn(i)<.24}
 let first=0
 while(first<n&&same((first+n-1)%n))first++
 const runs=[]
 for(let k=0;k<n;k++){
   const i=(first+k)%n
   if(k&&same((i+n-1)%n))runs.at(-1).edges.push(i)
   else runs.push({edges:[i],...kinds[i]})
 }
 for(const r of runs){
   // From the street the ring runs right to left.
   let u=0
   r.parts=[...r.edges].reverse().map(i=>{const l=span(ring[i],ring[(i+1)%n]),o={i,u,l};u+=l;return o})
   r.length=u
   r.tapas=Object.fromEntries(r.edges.map(i=>[i,kinds[i].tapa??0]))
   const a=ring[r.edges[0]],b=ring[(r.edges.at(-1)+1)%n]
   r.mid=[(a[0]+b[0])/2,(a[1]+b[1])/2]
   // Game bearing the face looks at: 0 north (−Z), 90 east (+X).
   r.mira=(Math.round(Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI)+360)%360
 }
 return runs
}

function parse(text){
 return text.trim().split(/\s+/).filter(Boolean).map(t=>{
   if(t[0]==='_')return {gap:+t.slice(1)||2}
   const m=/^([A-Za-z])([\d.]+)?(?:x([\d.]+))?(?:#(#?\w+))?(?:@([\d.]+))?$/.exec(t)
   if(!m)throw Error('Hueco sin leer: '+t)
   return {k:m[1],w:+(m[2]||1),h:m[3]&&+m[3],c:m[4]&&color(m[4]),t:m[5]&&+m[5]}
 })
}
// Spread the openings along the façade with equal piers between them.
function spread(text,length,pitch){
 const fill=text.trim()[0]==='~'
 let items=parse(fill?text.trim().slice(1):text)
 const wide=l=>l.reduce((s,o)=>s+(o.w||0),0)
 if(fill){
   const one=wide(items)+items.length*pitch,n=Math.max(1,Math.round((length-.2)/one))
   items=Array.from({length:n},()=>items).flat()
 }
 while(items.length&&wide(items)>length-.34){
   const scale=(length-.34)/wide(items)
   if(scale>.74){items=items.map(o=>o.w?{...o,w:o.w*scale}:o);break}
   items=items.slice(0,-1)
 }
 let units=1,gaps=[]
 for(const o of items){if(o.gap){units+=o.gap-1;gaps[gaps.length-1]=(gaps.at(-1)||1)+o.gap-1}else{gaps.push(1);units++}}
 const free=(length-wide(items))/units
 let u=free,k=0
 const out=[]
 for(const o of items){
   if(o.gap)continue
   const c=o.t===undefined?u+o.w/2:o.t*length
   u+=o.w+free*gaps[k++]
   out.push({...o,u:c})
 }
 return out
}
// Keep every opening inside one surveyed edge.
function settle(run,o){
 let best
 for(const p of run.parts){
   const lap=Math.min(p.u+p.l,o.u+o.w/2)-Math.max(p.u,o.u-o.w/2)
   if(!best||lap>best.lap)best={...p,lap}
 }
 const w=Math.min(o.w,best.l-.06)
 if(w<Math.min(.42,o.w))return
 const u=Math.max(w/2+.03,Math.min(best.l-w/2-.03,o.u-best.u))
 return {i:best.i,t:+(u/best.l).toFixed(4),w:+w.toFixed(3)}
}

const pick=(v,j)=>Array.isArray(v)?v[j%v.length]:v
// Openings of one floor. n=0 is the street floor.
function floor(face,run,text,n,s,last){
 const items=spread(text,run.length,s.aire??1.15)
 items.forEach((o,j)=>{
   const p=settle(run,o)
   if(!p||n&&n<=run.tapas[p.i])return
   const f=face(p.i),{t,w}=p,row=n?(f.rows[n]??=[]):f.ground
   const put=(name,lo,hi,c,metal,x=t,width=w)=>row.push([x,width,name,lo,o.h?lo+o.h:hi,color(c),metal&&color(metal)])
   const v=o.c??s.v??tinta.blanco,reja=s.reja??tinta.negro,q=o.c??s.p??tinta.pardo
   const kind=pick(s.hoja??['persiana','media'],j+n)
   switch(o.k){
     case 'V':put(kind,s.alf??.92,2.3,v);break
     case 'R':put(kind,s.alf??.9,2.2,v,reja);break
     case 'v':row.push([t,Math.min(w,.7),'media',1.3,1.3+(o.h??.7),color(v)]);break
     case 'H':put(o.h?'media':'vidrio',.1,2.42,v);break
     case 'B':case 'Q':{
       const many=o.k==='B'&&w>3?2:1,leaf=Math.min(s.bw??1.2,w/many-.3)
       for(let a=0;a<many;a++)put(s.puerta??kind,.12,2.4,v,undefined,t+(many>1?(a-.5)*w*.52/part(run,p.i).l:0),Math.max(.55,leaf))
       if(n>run.from||!run.from)f.rails.push([t,w,o.k==='Q'?.14:s.vuelo??.72,s.baranda??'barras',color(s.hierro??tinta.negro),n,n])
       break
     }
     case 'M':f.boxes.push([t,w,s.fondo??.62,color(o.c??s.mirador??s.tone),n,n,s.luz??'media']);break
     case 'K':f.boxes.push([t,w,s.fondo??.62,color(o.c??s.mirador??tinta.blanco),n,n,'galeria']);break
     case 'T':f.loggias.push({t,w,d:s.hondo??1.25,from:n,to:n,guard:1.02,kind:s.baranda??'barras',rail:color(s.hierro??tinta.negro),
       inside:color(s.dentro??s.tone),lining:color(s.dentro??s.tone),blind:kind,bay:Math.max(1,Math.round(w/2.1)),
       ...(s.peto?{wall:s.peto}:{}),...(s.arco?{arc:[s.arco]}:{})});break
     case 'W':f.loggias.push({t,w,d:s.porche??1.6,from:0,to:0,walkIn:true,guard:0,wall:0,soffit:.26,lining:color(s.dentro??s.tone),inside:color(s.dentro??s.tone),
       slots:w<2.6?[[.5,1.05,.08,2.3,'portal',color(q)]]:[[.27,Math.min(1.05,w*.3),.08,2.3,'portal',color(q)],[.7,Math.min(1.7,w*.34),.9,2.2,kind,color(v)]]});break
     case 'P':put('portal',.06,2.4,q);break
     case 'D':put('lacado',.06,2.35,o.c??s.d??'#ffffff');break
     case 'A':put('arco',.06,2.7,o.c??'#ffffff');break
     case 'O':put('liston',.05,2.65,o.c??s.o??tinta.nogal);break
     case 'G':put('persiana',.05,2.6,o.c??s.g??tinta.claro);break
     case 'S':put('seccional',.05,2.55,o.c??s.g??tinta.aluminio);break
     case 'E':put('vidrio',.3,2.6,o.c??tinta.blanco);break
     case 'N':put('carbon',.02,2.55,o.c??tinta.humo);break
     case 'L':put('lamas',.4,2.4,o.c??s.p??tinta.pardo);break
     default:throw Error('Pieza desconocida '+o.k)
   }
 })
}
const part=(run,i)=>run.parts.find(p=>p.i===i)

// Tiled roof over one volume, squared to the edge that follows its length.
function tejado(v,kind,opt={}){
 const {ring}=v,n=ring.length
 let best
 for(let i=0;i<n;i++){
   const a=ring[i],b=ring[(i+1)%n],l=span(a,b)
   if(l<1.2)continue
   const dx=(a[0]-b[0])/l,dz=(a[1]-b[1])/l,mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2
   const us=ring.map(([x,z])=>(x-mx)*dx+(z-mz)*dz),vs=ring.map(([x,z])=>(x-mx)*dz-(z-mz)*dx)
   const w=Math.max(...us)-Math.min(...us),d=Math.max(...vs)-Math.min(...vs)
   if(Math.max(...vs)>.35)continue
   const score=l*(w>=d*.98?1:.25)
   if(!best||score>best.score)best={i,l,w,d,score,left:-Math.min(...us)-l/2,right:Math.max(...us)-l/2}
 }
 if(!best||v.area/(best.w*best.d)<(opt.minimo??.7))return
 const {i,w,d,left,right}=best,round=x=>+x.toFixed(3),eave=opt.alero??.38
 const rise=round(Math.min(2.6,d*(opt.caida??.17)))
 return [i,kind==='ridge'?{ridge:[round(d),rise,round(d/2),eave,'#f2d5b5',undefined,round(left),round(right)]}:
   kind==='lean'?{lean:[round(d),rise]}:{hip:[round(d),rise,eave,round(left),round(right),undefined,round(Math.min(d/2,w/2))]}]
}

const salida=[]
// One plot. s describes what is seen; volumes and edges come from the plan.
export function finca(cp,source,s){
 const volumes=lotes.get(cp)
 if(!volumes)throw Error('Parcela fuera del plano '+cp)
 const tone=aclara(color(s.tone),luz[s.obra]??0),trim=color(s.trim??tinta.hueso),wall=color(s.pared??tone)
 s={...s,tone,mirador:s.mirador&&color(s.mirador)}
 const scenes=volumes.map(v=>({v,runs:lienzos(v)}))
 const street=scenes.flatMap(({v,runs})=>runs.filter(r=>'sStf'.includes(r.c)).map(r=>({v,r})))
 const weight=({v,r})=>(r.c==='f'?.6:r.c==='t'?.8:1)*r.length*(1+.15*v.levels)
 const main=street.filter(o=>o.r.c!=='t'&&!o.v.volado).sort((a,b)=>weight(b)-weight(a))[0]??street[0]
 const datum=s.cota??main?.r.mid
 const front=main?.r.mira,alto=Math.max(...volumes.map(v=>v.levels))
 for(const {runs}of scenes)for(const r of runs)if(r.c==='q'&&front!==undefined&&Math.abs((r.mira-front+540)%360-180)<38)r.c='t'
 for(const {v,runs}of scenes){
   if(v.hecho||s.salta?.includes(v.bu))continue
   const own={...s,...(v.volado&&{tone:s.mirador??tone,zocalo:undefined,bajo:undefined,remate:undefined,teja:undefined}),...(!v.volado&&v.levels<alto&&s.bajos),...s.vol?.[v.bu]},faces={},body=own.tone===s.tone?tone:color(own.tone)
   const face=i=>faces[i]??={ground:[],rows:[],rails:[],boxes:[],loggias:[]}
   const look=color(own.pared??own.tone)
   const done=runs.filter(r=>r.c!=='m')
   for(const r of done){
     const facade='sSt'.includes(r.c)||r.c==='f',lead=main&&r===main.r
     const cara=own.caras?.[v.bu+'/'+r.edges[0]]??{}
     for(const i of r.edges)Object.assign(face(i),{facade,shop:r.c==='S',tone:color(cara.tone??(facade?body:look)),cara})
     if(r.c==='l'&&!cara.a)continue
     if(r.length<(facade?.9:1.7))continue
     if(v.volado){
       // An oriel or terrace over the pavement: its first row is already upstairs.
       const text=own.vuela??'~V1.4',style={...own,...cara,tone:body,aire:.7,hondo:Math.max(.3,Math.min(own.hondo??1.25,v.area/r.length*.8))}
       for(let n=0;n<v.levels;n++)floor(face,r,Array.isArray(text)?text[Math.min(n,text.length-1)]:text,n,style)
       continue
     }
     // Same letters on every street face of the plot; a second street
     // or a yard gets its own line, or a plain row of windows.
     const below=cara.b??(lead?own.b:facade?own.bb??'~R1':own.bp??(r===done.filter(q=>q.c==='p').sort((a,b)=>b.length-a.length)[0]?'~V1 D.85':'~V1'))
     const above=cara.a??(lead||r.c==='t'&&!own.aa?own.a:facade?own.aa??own.a:own.ap??'~V1.1')
     const deep=v.area/r.length*.75
     const style={...own,...cara,tone:body,porche:Math.min(own.porche??1.8,deep),hondo:Math.min(own.hondo??1.25,deep),aire:facade?cara.aire??own.aire:own.hueco??2.3}
     if(!r.from&&r.c!=='S'&&below)floor(face,r,below,0,style)
     for(let n=Math.max(1,r.from);n<v.levels;n++){
       const text=Array.isArray(above)?above[Math.min(n,above.length)-1]:above
       if(text)floor(face,r,text,n,style)
     }
   }
   // Stories that repeat share one entry, so rails and bays do not multiply.
   const rows=[],n=v.ring.length,far=Math.floor(n/2),far2=Math.floor(n/4)
   const roof=own.teja&&(own.tejas?own.tejas.includes(v.bu):v.area>14)?tejado(v,own.teja,own):undefined
   const keys=new Set(Object.keys(faces).map(Number))
   if(roof)keys.add(roof[0])
   if(!keys.size)keys.add(0)
   const signature=[n,...[...new Set([0,far2,far])].flatMap(j=>[j,...v.ring[j]])]
   let first=true
   for(const i of keys){
     const f=faces[i]??{tone:look,ground:[],rows:[],rails:[],boxes:[],loggias:[]},{cara={}}=f
     const spec={...blank(f.tone),trim}
     if(f.facade){
       const l=span(v.ring[i],v.ring[(i+1)%n]),rims=l>1.1
       if(!own.liso&&rims)delete spec.plain
       if(own.alero&&own.teja&&rims)spec.eave=own.alero
       if(own.teja==='alero'&&rims){spec.teja=true;spec.eave=own.vueloAlero??.38}
       if(own.zocalo&&!f.shop)spec.dado=[aclara(color(own.zocalo[0]),luz[own.zocalo[2]]??0),own.zocalo[1],own.zocalo[2]]
       if(own.obra)spec.finish=own.obra
       if(own.franja)spec.belt=color(own.franja)
       if(own.marco)spec.frame=color(own.marco)
       if(own.marcoBajo??own.marco)spec.surround=color(own.marcoBajo??own.marco)
       if(own.losa)spec.slab=color(own.losa)
       if(own.bandas)spec.courses=[color(own.bandas[0]),...own.bandas.slice(1)]
       if(own.bajo&&!f.shop&&v.levels>1)spec.patches=[[.5,l,-.5,own.bajo[1]??3.1,aclara(color(own.bajo[0]),luz[own.bajo[2]]??0),own.bajo[2]]]
       if(own.remate&&rims&&(own.remate[2]===undefined||v.levels>=own.remate[2])){
         const [type,h,,c]=own.remate
         spec.cap=[type,Math.max(2,Math.round(l/2.6)),h??.8,color(c??(type==='ático'?f.tone:trim))]
       }
       Object.assign(spec,own.extra,cara.extra)
     }else{
       spec.lightJoinery=true
       if(own.obraPatio)spec.finish=own.obraPatio
     }
     if(f.shop)delete spec.ground
     else spec.ground=f.ground
     const high=Array.from({length:v.levels-1},(_,k)=>f.rows[k+1]??[])
     if(high.some(r=>r.length)){
       if(high.every(r=>JSON.stringify(r)===JSON.stringify(high[0])))spec.upper=high[0]
       else spec.rows=high
     }
     for(const key of ['rails','boxes']){
       const merged=[]
       for(const e of f[key]){
         const at=key==='rails'?5:4,twin=merged.find(m=>m[at+1]===e[at]-1&&m.every((x,k)=>k===at||k===at+1||x===e[k]))
         if(twin)twin[at+1]=e[at]
         else merged.push([...e])
       }
       if(merged.length)spec[key]=merged
     }
     if(f.loggias.length){
       const merged=[]
       for(const e of f.loggias){
         const twin=merged.find(m=>m.to===e.from-1&&m.t===e.t&&m.w===e.w)
         if(twin)twin.to=e.to
         else merged.push(e)
       }
       spec.loggias=merged.sort((a,b)=>a.t-b.t)
     }
     if(roof?.[0]===i)Object.assign(spec,roof[1])
     if(first){
       const near=datum&&span(datum,v.ring[0])<(own.lejos??30)?datum:(done.find(r=>r.c==='f'||r.c==='s')??done[0])?.mid
       Object.assign(spec,{whole:signature,rest:{...blank(look),lightJoinery:true},domestic:true})
       if(near)spec.align=near
       first=false
     }
     spec.roofTone=color(own.azotea??(own.teja&&own.teja!=='alero'?'#b5734f':body))
     salida.push([v.bu,i,[v.ring[i],v.ring[(i+1)%n],v.levels].join('/'),source,spec])
   }
 }
}
export const filas=()=>salida
