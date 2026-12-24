// Las vías por las que se anda en una calle con acabado, en tramos rectos, y los
// límites de lo que se mira. Las fichas sin fachadas (la plaza de la iglesia, el
// Ajuntament) miran desde todo lo que cruza su marco, también a pie. Con `apie`
// en `mirar` cuentan además los paseos peatonales, recortados a sus límites.
import {readFileSync} from 'node:fs'
function recorta([a,b],x0,x1,z0,z1){
 let t0=0,t1=1
 for(const [p,d,min,max] of [[a[0],b[0]-a[0],x0,x1],[a[1],b[1]-a[1],z0,z1]]){
   if(!d)continue
   const u=(min-p)/d,v=(max-p)/d;t0=Math.max(t0,Math.min(u,v));t1=Math.min(t1,Math.max(u,v))
 }
 const en=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
 return [en(t0),en(t1)]
}
export function vias(calle){
 const m=calle.fachadas?.mirar,{nombre='',x0=-1e9,x1=1e9,z0=-1e9,z1=1e9}=m??calle.marco
 const tramos=JSON.parse(readFileSync('data/benicassim.json')).roads.filter(r=>(!m||!r.walk||m.apie&&r.kind==='pedestrian')&&(r.name||'').includes(m?nombre:'')).flatMap(r=>r.p.slice(1).map((q,i)=>[r.p[i],q]))
   .filter(([a,b])=>Math.min(a[0],b[0])<x1&&Math.max(a[0],b[0])>x0&&Math.min(a[1],b[1])<z1&&Math.max(a[1],b[1])>z0)
   .map(t=>m?.apie?recorta(t,x0,x1,z0,z1):t)
 return {tramos,dentro:(x,z,d=0)=>x>x0-d&&x<x1+d&&z>z0-d&&z<z1+d,entera:!m}
}
