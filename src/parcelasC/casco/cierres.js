import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'

// C, casco y Almadrava · catorce casillas: X de -6 a 0, Z -4 y -3.
// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
const redondo=v=>+v.toFixed(3)
// Hojas a ras de terreno por abajo y a nivel por arriba.
const puerta=([,u,w,abierta],[c,leaf,h])=>abierta?{u,w}:({u,w,h,c,leaf:leaf==='barras'?'calada':leaf,recess:.113,scribed:true,...(leaf==='barras'&&{iron:'varillas'})})
// `frentes`: {línea: estilo}, para la finca que cierra distinto a cada calle.
export function fila(cp,{source,st:comun,frentes},[a,b],j,gates,yard,zona='casco'){
 const st=frentes?.[j]??comun
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),{muro,reja,pilar,seto,jamba}=st
 const entries=gates.filter(g=>g[0]===j).sort((p,q)=>p[1]-q[1]).map(g=>puerta(g,st.hoja))
 const row={id:`${zona}-${cp}-${j}`,plot:cp,source:'F'+cp+(source==='E'?' · E':''),a,b,wall:muro,b4:true,pierLip:.014}
 if(reja){row.top=reja;row.noRim=['lamas','lamasBlancas','liston','rejilla'].includes(reja[1])}
 if(yard!==undefined)row.yard=yard
 if(entries.length)row.entries=entries
 const free=[];let from=0
 for(const {u,w}of entries){free.push([from,u-w/2]);from=u+w/2}
 free.push([from,L])
 const jamb=jamba??pilar,posts=[]
 for(const [l,r]of free){
   if(r-l<.3)continue
   const n=pilar?Math.max(1,Math.round((r-l)/(pilar[5]??3.9))):1
   for(let i=0;i<=n;i++){
     const q=i===0&&l>0||i===n&&r<L-.01?jamb:pilar
     if(!q)continue
     const u=Math.max(l+q[0]/2+.012,Math.min(r-q[0]/2-.012,l+(r-l)*i/n))
     if(!posts.some(p=>Math.abs(p[0]-u)<(p[1]+q[0])/2+.05))posts.push([redondo(u),...q.slice(0,5)])
   }
 }
 if(posts.length)row.piers=posts
 if(seto){
   const [h,w,tint]=seto,d=redondo(muro[1]+.053),spans=free.map(([l,r])=>[redondo(l+.313),redondo(r-.313)]).filter(([l,r])=>r-l>.7)
   row.rooted=row.plainHedge=true
   row.clipped=spans.map(([l,r])=>[l,r,d,h,w,.113,tint])
   row.solids=spans.map(([l,r])=>[l,r,d,redondo(d+w)])
 }
 return row
}
// Tapia lisa entre villas del paseo. No se ve desde la calle: estimada.
const medianera={source:'E',st:{muro:[1.587,.187,'#ebe5d8']}}
// El frente al paseo de Villa Dávalos, con portal, seto y rótulo, ya lo dibuja
// nordView.js dos metros más afuera. Otra tapia cortaría la visita a las gradas.
const resueltos=new Set(['1389/0'])
// El frente de Santa Rita, con verja, portillo, mamparas y seto, ya lo dibuja
// clot.js entre X -838,38 / Z -530,21 y X -833,63 / Z -481,41.
const dibujados={'1236/4':[2.6,51.7]}
// Hotel Albades: el paso al vestíbulo, abierto, y la valla de listones de la esquina.
const pasos=new Map([[1347,[[4,4.17,2.6,true]]]])
const listones={'1347/4':{reja:[1.013,'liston','#5f3f33',1.813]}}
const valla=(cp,j)=>{const v=vallas.get(cp),x=listones[cp+'/'+j];return x?{...v,st:{...v.st,...x}}:v}
const lineas=(cp,line,j,gates)=>{
 const hueco=dibujados[cp+'/'+j]
 if(!hueco)return [fila(cp,vallas.get(cp),line,j,gates)]
 const [a,b]=line,L=Math.hypot(b[0]-a[0],b[1]-a[1]),at=u=>[0,1].map(i=>a[i]+(b[i]-a[i])*u/L)
 return [[0,hueco[0]],[hueco[1],L]].map(([l,r],n)=>({
  ...fila(cp,vallas.get(cp),[at(l),at(r)],j,gates.filter(g=>g[0]===j&&g[1]>l&&g[1]<r).map(([k,u,...g])=>[k,u-l,...g])),
  id:`casco-${cp}-${j}${n?'b':''}`}))
}
export const limitesCCasco=[...lindes].flatMap(([cp,[lines,rejas,yards,,sides=[]]],_,__,gates=[...rejas,...pasos.get(cp)??[]])=>[...lines.flatMap((line,j)=>resueltos.has(cp+'/'+j)?[]:dibujados[cp+'/'+j]?lineas(cp,line,j,gates):[fila(cp,valla(cp,j),line,j,gates,yards[j])]),...sides.map((line,j)=>fila(cp,medianera,line,'m'+j,[]))])
export const cortesCCasco=cortesLindes
