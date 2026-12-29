import {box} from '../../art.js'
import {dist,yaw} from '../../geo.js'
import {outer} from '../curbs.js'

// Avinguda de la Mediterrània: valla azul de la vía, sobre un murete bajo, detrás de
// la acera oeste. Se ve en tres fotos públicas (Z −150, 20 y 140); entre ellas sigue
// la acera. Se corta en el edificio de la estación y en el camino de Z 153.
const avenida=24883037,tramos=[[147,16],[-52,-190]]
const filas=runs=>{
 const r=runs.get(avenida)
 return r?tramos.map(([a,b])=>{
   const [i,f]=[r.chain(a),r.chain(b)].sort((x,y)=>x-y),n=Math.round((f-i)/3)
   return Array.from({length:n+1},(_,j)=>{const s=i+(f-i)*j/n;return r.at(s,-outer(r,s,-1)-.2)})
 }):[]
}
export const vallaVia=({runs})=>filas(runs).flatMap(p=>p.slice(1).map((q,i)=>{
 const a=p[i],l=dist(a,q),u=(q[0]-a[0])/l*.12,v=(q[1]-a[1])/l*.12
 return [[a[0]-v,a[1]+u],[q[0]-v,q[1]+u],[q[0]+v,q[1]-u],[a[0]+v,a[1]-u]]
}))
export function dibujaValla({viario,height,batch}){
 if(!batch)return
 for(const p of filas(viario.runs))for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],g=yaw(a,b),l=dist(a,b),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,y=height(x,z)
   const t=Math.atan2(height(...b)-height(...a),l)
   batch.add(box,'#c3bcae',x,y+.08,z,.22,.88,l+.02,-g,t)
   for(const h of [.78,1.12,1.46])batch.add(box,'#3f6b96',x,y+h,z,.05,.07,l+.02,-g,t)
   batch.add(box,'#3a638b',a[0],height(...a)+.98,a[1],.07,1.06,.07,-g)
 }
}
