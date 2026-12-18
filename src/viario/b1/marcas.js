import {dist,move,yaw} from '../../geo.js'
import {edge,opening} from '../curbs.js'
import {enB1} from './secciones.js'

// Marcas de B1. Las mismas cotas y tonos que las del lote A.
const marfil='#fffdf2'
export function marcasB1({viario,map,strip,paint}){
 const linea=(a,b,w=.115,c=marfil,y=.036)=>strip(paint,a,b,w,0,y,c)
 for(const r of viario.runs.values()){
   const {kind,length:l,at,w}=r
   // Eje discontinuo en las vías de dos sentidos con anchura para dos carriles.
   if(kind==='b1-eje'||kind==='b1-arcen')for(let s=1.4;s<l-2.8;s+=6.2){
     if(r.marks.some(m=>Math.abs(m.s-s-1.15)<3.05))continue
     linea(at(s),at(s+2.3),.112)
   }
   // Líneas de borde donde no hay bordillo ni acera.
   if(kind==='b1-arcen')for(const k of [-1,1])for(let s=0;s<l;s+=6){
     linea(at(s,k*(w/2-.18)),at(Math.min(l,s+6),k*(w/2-.18)),.12)
   }
   for(const b of r.bays){
     if(b.type!=='parallel')continue
     const {k,lo,hi}=b,d=k*(w/2+.033)
     for(let s=lo;s<hi;s+=3.8){
       if(r.cuts.some(c=>c.k===k&&Math.abs(s+.95-c.s)<c.width/2+1))continue
       linea(at(s,d),at(Math.min(s+1.89,hi),d),.1)
     }
     for(const s of [lo,hi])linea(at(s,d),at(s,d+k*(b.width-.19)),.108)
   }
 }
 for(const {p,a,enter,leave} of viario.marks){
   const span=leave-enter,n=Math.max(3,Math.round(span/.944))
   for(let i=0;i<n;i++){
     const d=enter+(i+.5)*span/n
     linea(move(p,a,0,d-.237),move(p,a,0,d+.237),3.12,marfil,.054)
   }
 }
 // El carril bici de Muntaner va sobre la acera norte. Se repinta encima
 // porque la franja general queda bajo el nuevo pavimento elevado.
 const bici=map.roads.find(r=>r.id===32602189),muntaner=viario.runs.get(25924252)
 if(bici&&muntaner)for(let i=1;i<bici.p.length;i++){
   const a=bici.p[i-1],b=bici.p[i],n=Math.ceil(dist(a,b)/3),giro=yaw(a,b)
   for(let j=0;j<n;j++){
     const u=move(a,giro,j*dist(a,b)/n),v=move(a,giro,(j+1)*dist(a,b)/n)
     const m=[(u[0]+v[0])/2,(u[1]+v[1])/2],hit=muntaner.project(...m)
     if(!enB1(...m)||hit.offset<edge(muntaner,hit.s,1)||hit.offset>muntaner.right||opening(muntaner,hit.s,1))continue
     strip(paint,u,v,2.2,0,.128,'#b46c56')
   }
 }
 // Cuarter central: banda roja a cota de calzada en el lado oeste, entre
 // la plataforma clara y Muntaner (PNOA 2024-07). Uso sin confirmar.
 const cuarter=viario.runs.get(75746296)
 if(cuarter){
   const desde=cuarter.chain(-196),hasta=cuarter.chain(-141)
   for(let s=Math.min(desde,hasta);s<Math.max(desde,hasta);s+=3){
     const t=Math.min(s+3,Math.max(desde,hasta))
     strip(paint,cuarter.at(s,1.45),cuarter.at(t,1.45),2.3,0,.04,'#b46c56')
   }
 }
}
