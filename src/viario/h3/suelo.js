import {firmeSinAcera} from '../trazos.js'
import * as v from './secciones.js'

// Una banda de otro firme sobre la calzada, en piezas de un metro que siguen la curva
// y la rasante. En los cruces se corta donde empieza el ancho de la otra calle.
export function banda({viario,height},capa,[id,a,b,centro,ancho,color],h){
 const r=viario.runs.get(id)
 if(!r)return
 const en=(s,d)=>{const [x,z]=r.at(s,d);return [x,height(x,z)+h,z]}
 const hasta=Math.min(b,r.length),n=Math.max(1,Math.ceil(hasta-a)),m=Math.max(1,Math.round(ancho/1.2))
 const cerca=[...viario.runs].filter(([k])=>k!==id).map(([,q])=>q)
 const ajeno=(s,d)=>{const p=r.at(s,d);return cerca.some(q=>{const {s:u,d:e}=q.project(...p);return u>.05&&u<q.length-.05&&Math.abs(e)<q.w/2})}
 for(let i=0;i<n;i++)for(let k=0;k<m;k++){
   const [s,t]=[a+(hasta-a)*i/n,a+(hasta-a)*(i+1)/n],[p,q]=[centro-ancho/2+ancho*k/m,centro-ancho/2+ancho*(k+1)/m]
   if(ajeno((s+t)/2,(p+q)/2))continue
   capa.quad(en(s,p),en(t,p),en(t,q),en(s,q),color)
 }
}
export function dibuja(view){
 if(!view.viario.runs.size)return
 firmeSinAcera(view)
 for(const [id,a,b,w,c]of v.firmes)banda(view,view.gravel,[id,a,b,0,w,c],.03)
 for(const [id,a,b,d,w]of v.remiendos)banda(view,view.asphalt,[id,a,b,d,w,'#8b8b88'],.034)
 for(const p of v.parches)banda(view,view.gravel,[...p,'#a19d93'],.032)
}
