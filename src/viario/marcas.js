import {dist,move,yaw} from '../geo.js'
import {edge,opening} from './curbs.js'
import {marcasCasco} from './casco.js'

// Marcas comunes de los lotes posteriores al A, con sus mismas cotas y tonos.
const marfil='#fffdf2'
// Gran Avinguda Jaume I: el eje es una doble línea continua que se corta en los cruces.
const doble=new Set([467794289,467794293,597036558,545878493,597036557,467794307,467794300,343272066,866472329,169409385,169409386,1017310423,467794277,467794271,467797009,1017310418,1584703516,467797004,467797002,1584703515,1017310416,1017310417,1017018944,37524039])
// Avinguda del Ferrocarril: eje y bordes continuos, sin cortar más que en cebras y bocas.
const seguido=new Set([563917383,24037285,1150499671,586081109])
// La subida de Ausiàs March lleva los bordes a trazos hasta Z 120, donde se aparca en la tierra.
const bordeCortado=(r,s)=>r.id===23970656&&r.at(s)[1]<120
export function marcasLote(view){
 const {viario,strip,paint}=view
 marcasCasco(view)
 const linea=(a,b,w=.115,c=marfil,y=.036)=>strip(paint,a,b,w,0,y,c)
 for(const r of viario.runs.values()){
   const {kind,length:l,at,w}=r
   // `rayado`: el eje leído por tramos, [desde, hasta, continuo]. Donde no hay tramo no hay eje.
   if(r.rayado)for(const [desde,hasta,continuo]of r.rayado){
     const [lo,hi]=[r.chain(desde),r.chain(hasta)].sort((a,b)=>a-b)
     for(let s=lo;s<hi-.3;s+=continuo?2.4:6.2){
       const t=Math.min(hi,s+(continuo?2.4:2.3))
       if(r.marks.some(q=>Math.abs(q.s-(s+t)/2)<3.05)||continuo&&opening(r,(s+t)/2,1)&&opening(r,(s+t)/2,-1))continue
       linea(at(s),at(t),.112)
     }
   }
   // Eje discontinuo en las vías de dos sentidos con anchura para dos carriles.
   else if(!r.divider&&kind==='b1-eje'&&doble.has(r.id))for(let s=.6;s<l-.6;s+=2.4){
     const t=Math.min(l-.6,s+2.4),m=(s+t)/2
     if(r.marks.some(q=>Math.abs(q.s-m)<3.2)||opening(r,m,1)&&opening(r,m,-1))continue
     for(const d of [-.13,.13])linea(at(s,d),at(t,d),.1)
   }else if(kind==='b1-eje'&&seguido.has(r.id))for(let s=0;s<l;s+=2.4){
     const t=Math.min(l,s+2.4),m=(s+t)/2
     if(r.marks.some(q=>Math.abs(q.s-m)<3.2))continue
     if(!opening(r,m,1)||!opening(r,m,-1))linea(at(s),at(t),.112)
     for(const k of [-1,1])if(!opening(r,m,k))linea(at(s,k*(w/2-.35)),at(t,k*(w/2-.35)),.12)
   }else if(!r.divider&&(kind==='b1-eje'||kind==='b1-arcen'))for(let s=1.4;s<l-2.8;s+=6.2){
     if(r.marks.some(m=>Math.abs(m.s-s-1.15)<3.05))continue
     linea(at(s),at(s+2.3),.112)
   }
   // Líneas de borde donde no hay bordillo ni acera.
   if(kind==='b1-arcen')for(const k of [-1,1])for(let s=0;s<l;s+=6){
     const d=k*((r.arcen??w/2)-.18)
     linea(at(s,d),at(Math.min(l,s+(bordeCortado(r,s)?2.6:6)),d),.12)
   }
   for(const b of r.bays){
     // Una fila metida en la calzada lleva su raya con ella.
   const {k,lo,hi}=b,d=k*(w/2+Math.min(0,b.inset||0)+.033)
     // Batería: una línea entre plazas, de la calzada al fondo.
     if(b.type==='across'){
       const n=Math.max(1,Math.round((hi-lo)/2.5))
       for(let j=0;j<=n;j++)linea(at(lo+j*(hi-lo)/n,d),at(lo+j*(hi-lo)/n,d+k*(b.width-.25)),.1)
       continue
     }
     if(b.type!=='parallel')continue
     for(let s=lo;s<hi;s+=3.8){
       if(r.cuts.some(c=>c.k===k&&Math.abs(s+.95-c.s)<c.width/2+1))continue
       linea(at(s,d),at(Math.min(s+1.89,hi),d),.1)
     }
     for(const s of [lo,hi])linea(at(s,d),at(s,d+k*(b.width-.19)),.108)
   }
 }
 for(const {p,a,enter,leave,bars=a,strokes} of viario.marks){
   if(strokes){
     for(const [u,v,w] of strokes)linea(u,v,w,marfil,.054)
     continue
   }
   const span=leave-enter,n=Math.max(3,Math.round(span/.944))
   for(let i=0;i<n;i++){
     const d=enter+(i+.5)*span/n
     const centro=move(p,a,0,d)
     linea(move(centro,bars,0,-.237),move(centro,bars,0,.237),3.12,marfil,.054)
   }
 }
}

// Carril bici cartografiado que va sobre la acera de una vía con sección.
// Se repinta encima porque la franja general queda bajo el pavimento
// elevado. Cada lote pinta solo la parte que cae dentro de su ámbito.
export function carrilSobreAcera({viario,map,strip,paint},idCarril,idVia,lado,dentro,color='#b46c56'){
 const bici=map.roads.find(r=>r.id===idCarril),via=viario.runs.get(idVia)
 if(!bici||!via)return 0
 let tramos=0
 for(let i=1;i<bici.p.length;i++){
   const a=bici.p[i-1],b=bici.p[i],n=Math.ceil(dist(a,b)/3),giro=yaw(a,b)
   for(let j=0;j<n;j++){
     const u=move(a,giro,j*dist(a,b)/n),v=move(a,giro,(j+1)*dist(a,b)/n)
     const m=[(u[0]+v[0])/2,(u[1]+v[1])/2],hit=via.project(...m),d=hit.offset*lado
     if(!dentro(...m)||d<edge(via,hit.s,lado)||d>(lado<0?via.left:via.right)||opening(via,hit.s,lado))continue
     strip(paint,u,v,2.2,0,.128,color)
     tramos++
   }
 }
 return tramos
}
