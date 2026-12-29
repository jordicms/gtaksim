import {lotRemainder,lotsOf} from './lots.js'
import {tiled} from './curbs.js'
import {pavedLane} from '../streets.js'

// Recorta al dibujar lo que una calle deja sobre la calzada de otra: la cuña de acera de los
// cruces torcidos, donde la boca se abre a escuadra, y la lengua de hormigón o de adoquín que
// llegaba hasta el eje de la calle que cruza. No cambia bocas, coches ni recorridos.
const L=16,redes=new WeakMap()
const firme=r=>tiled(r)?'losa':/hormigon|concrete/.test(r.kind)?'hormigon':'asfalto'
function red(viario,roads){
 let celdas=redes.get(viario)
 if(celdas)return celdas
 redes.set(viario,celdas=new Map())
 const pon=(id,p,w,tipo,via=p,seguro=true)=>{
   for(let i=1;i<p.length;i++){
     const [a,b]=[p[i-1],p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.01)continue
     // En los quiebros se alarga un poco para no dejar un pico sin cubrir.
     const c={id,a,l,u:(b[0]-a[0])/l,v:(b[1]-a[1])/l,m:w/2,w,tipo,via,seguro,lo:i>1?-.3:0,hi:i<p.length-1?l+.3:l},m=w/2+.3
     for(let x=Math.floor((Math.min(a[0],b[0])-m)/L);x<=Math.floor((Math.max(a[0],b[0])+m)/L);x++)
       for(let z=Math.floor((Math.min(a[1],b[1])-m)/L);z<=Math.floor((Math.max(a[1],b[1])+m)/L);z++){
         const k=x*100003+z
         if(!celdas.has(k))celdas.set(k,[])
         celdas.get(k).push(c)
       }
   }
 }
 for(const l of lotsOf(viario))for(const r of l.runs.values())if(!r.deck&&r.kind!=='alameda')pon(r.id,r.p,r.w,firme(r))
 for(const r of roads){
   if(r.walk||r.rail||r.foot||r.coastal)continue
   const tipo=pavedLane(r)||r.surface==='paving_stones'?'losa':'asfalto'
   for(let i=1;i<r.p.length;i++){
     const queda=lotRemainder(viario,r,i)
     if(queda!==null)pon(r.id,queda??[r.p[i-1],r.p[i]],r.w,tipo,r.p,/^(asphalt|paved)$/.test(r.surface??''))
   }
 }
 return celdas
}
// Parte de un polígono convexo [x, z, alto] a un lado de n·p = c.
function lado(p,nx,nz,c,k){
 const q=[]
 for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length],d=k*(a[0]*nx+a[1]*nz-c),e=k*(b[0]*nx+b[1]*nz-c)
   if(d>=0)q.push(a)
   if(d*e<0){const t=d/(d-e);q.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t])}
 }
 return q
}
const area=p=>{let s=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]}return Math.abs(s)/2}
function quita(p,c){
 const {a,l,u,v,m,lo,hi}=c,s=a[0]*u+a[1]*v,d=-a[0]*v+a[1]*u,fuera=[]
 let resto=p
 for(const [nx,nz,n,k] of [[-v,u,d+m,1],[-v,u,d-m,-1],[u,v,s+hi,1],[u,v,s+lo,-1]]){
   const f=lado(resto,nx,nz,n,k)
   if(f.length>2&&area(f)>.004)fuera.push(f)
   resto=lado(resto,nx,nz,n,-k)
   if(resto.length<3||area(resto)<.004)return null
 }
 return fuera
}
// `parte(p, acera)`: los trozos de `p` que quedan fuera de las otras calzadas, o null si no
// toca ninguna. `dentro(x, z)`: si el punto cae en una.
export function recorte(viario,roads,r,propio=firme(r)){
 const celdas=red(viario,roads)
 const vecinas=(x0,x1,z0,z1)=>{
   const s=new Set()
   for(let x=Math.floor(x0/L);x<=Math.floor(x1/L);x++)for(let z=Math.floor(z0/L);z<=Math.floor(z1/L);z++)
     for(const c of celdas.get(x*100003+z)??[])if(c.id!==r.id)s.add(c)
   return s
 }
 // Una acera se corta en cualquier calzada. Un firme que no es asfalto, solo en el asfalto de
 // otra calle igual o más ancha, o de la que pasa de largo donde esta termina. Con la que sigue
 // recta solo se toca en la junta, y no se pierde nada. Una pista de tierra, además, solo si
 // consta que la otra es de asfalto: dos pistas que se cruzan no se cortan entre sí.
 const puntas=[r.p[0],r.p.at(-1)],pasa=new Map()
 const muere=c=>{
   if(!pasa.has(c.via))pasa.set(c.via,c.via.slice(1,-1).some(q=>puntas.some(p=>Math.hypot(p[0]-q[0],p[1]-q[1])<.3)))
   return pasa.get(c.via)
 }
 const manda=(c,acera)=>acera||c.tipo==='asfalto'&&(c.seguro||propio!=='tierra')&&propio!=='asfalto'&&(c.w>=r.w-.01||muere(c))
 return {
   parte(p,acera){
     const xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
     let l=[p],tocado=false
     for(const c of vecinas(Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs))){
       if(!manda(c,acera))continue
       l=l.flatMap(q=>{const f=quita(q,c);if(!f)return [q];tocado=true;return f})
     }
     return tocado?l:null
   },
   dentro(x,z){
     for(const c of vecinas(x,x,z,z)){
       const dx=x-c.a[0],dz=z-c.a[1],s=dx*c.u+dz*c.v
       if(s>c.lo&&s<c.hi&&Math.abs(-dx*c.v+dz*c.u)<c.m)return true
     }
     return false
   }
 }
}
