import {bayWidth} from './town.js'
import {pavedLane,streetType} from './streets.js'

// En un cruce, el bordillo, las bandas y el adoquín de una calle paran en la
// calzada de la otra. Antes llegaban hasta su eje y tapaban medio carril.
const adoquinada=r=>pavedLane(r)||['bayer','segarra'].includes(streetType(r))
const caja=(a,b,m)=>[Math.min(a[0],b[0])-m,Math.max(a[0],b[0])+m,Math.min(a[1],b[1])-m,Math.max(a[1],b[1])+m]
const rozan=(p,q)=>p[0]<q[1]&&p[1]>q[0]&&p[2]<q[3]&&p[3]>q[2]
export function calzadas(roads){
 const lista=[]
 for(const r of roads)if(!r.walk)for(let i=1;i<r.p.length;i++){
   const a=r.p[i-1],b=r.p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])
   if(l<.01)continue
   const z=(a[1]+b[1])/2,lados=[1,-1].map(k=>r.w/2+bayWidth(r,z,k))
   lista.push({r,a,l,u:(b[0]-a[0])/l,v:(b[1]-a[1])/l,lados,caja:caja(a,b,Math.max(...lados))})
 }
 return (road,a,b)=>{
   const l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,q=caja(a,b,12)
   // La misma calle que sigue recta no cruza nada.
   return lista.filter(c=>c.r!==road&&rozan(q,c.caja)&&Math.abs(u*c.v-v*c.u)>.4)
 }
}
// Los tramos de p-q, desplazado `offset`, que quedan fuera de esas calzadas.
export function fuera(p,q,offset,cruzan){
 const l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l<.01)return []
 const u=(q[0]-p[0])/l,v=(q[1]-p[1])/l,x=p[0]-v*offset,z=p[1]+u*offset
 let libres=[[0,l]]
 for(const c of cruzan){
   // En los ejes de la otra calle: s a lo largo y d hacia su derecha.
   const dx=x-c.a[0],dz=z-c.a[1],s=dx*c.u+dz*c.v,d=-dx*c.v+dz*c.u,ds=u*c.u+v*c.v,dd=-u*c.v+v*c.u
   let lo=0,hi=l
   for(const [o,k,min,max] of [[s,ds,0,c.l],[d,dd,-c.lados[1],c.lados[0]]]){
     if(Math.abs(k)<1e-6){if(o<min||o>max)hi=-1;continue}
     const m=(min-o)/k,n=(max-o)/k;lo=Math.max(lo,Math.min(m,n));hi=Math.min(hi,Math.max(m,n))
   }
   if(hi-lo<.05)continue
   libres=libres.flatMap(([i,j])=>hi<=i||lo>=j?[[i,j]]:[[i,lo],[hi,j]].filter(([m,n])=>n-m>.05))
 }
 return libres
}
// `strip` con esa regla: lo que asoma por encima del asfalto se corta.
// Un firme que no es asfalto (adoquín u hormigón) también para en la calle mayor.
export function cortando(strip,road,cruzan,tierra){
 if(!cruzan.length)return strip
 const propia=adoquinada(road),mayores=cruzan.filter(c=>!adoquinada(c.r)&&c.r.w>=road.w)
 return (capa,p,q,w,offset,y,color,extra)=>{
   const eje=Math.abs(offset)+w/2<=road.w/2+.01
   const contra=eje?propia||tierra&&capa===tierra?mayores:[]:y>=.008?cruzan:[]
   const libres=contra.length?fuera(p,q,offset,contra):null
   const l=Math.hypot(q[0]-p[0],q[1]-p[1])
   if(!libres||libres.length===1&&libres[0][0]===0&&libres[0][1]===l)return strip(capa,p,q,w,offset,y,color,extra)
   const en=t=>[p[0]+(q[0]-p[0])*t/l,p[1]+(q[1]-p[1])*t/l]
   for(const [i,j] of libres)strip(capa,en(i),en(j),w,offset,y,color,Math.min(extra??.18,.02))
 }
}
