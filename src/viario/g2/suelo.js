import {firmeSinAcera} from '../trazos.js'
import * as v from './secciones.js'

export function dibuja(view){
 const {runs}=view.viario
 if(!runs.size)return
 firmeSinAcera(view)
 const {asphalt,height,strip,gravel}=view
 const en=([x,z])=>[x,height(x,z)+.012,z],lado=(a,b,t)=>a.map((q,i)=>q+(b[i]-q)*t)
 for(const [a,b,c,d]of v.explanadas)for(let i=0;i<5;i++)for(let j=0;j<5;j++){
   const p=(m,n)=>en(lado(lado(a,b,m/5),lado(d,c,m/5),n/5))
   asphalt.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),'#ffffff')
 }
 for(const [w,p]of v.firme)for(let i=1;i<p.length;i++)strip(asphalt,p[i-1],p[i],w,0,.045,'#ffffff')
 const [id,a,b]=v.vado,r=runs.get(id)
 for(let s=0;s<r.length;s+=1.5){
   const z=r.at(s)[1]
   if(z<a||z>b)continue
   strip(gravel,r.at(s),r.at(Math.min(r.length,s+1.5)),4,0,.03,'#d2cdc0')
 }
}
