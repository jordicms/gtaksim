// Vista desde una vía del mapa, para las listas de vistas de foto.mjs.
import {readFileSync} from 'node:fs'
const vias=new Map(JSON.parse(readFileSync('data/benicassim.json','utf8')).roads.map(r=>[r.id,r.p]))
// Desde un punto de una vía (0 a 1) hacia uno de sus extremos, un poco a un lado.
export const calle=(id,t,hacia=1,lado=2.4,hora=700,alto=3)=>{
 const p=hacia>0?vias.get(id):[...vias.get(id)].reverse(),l=[0]
 for(let i=1;i<p.length;i++)l.push(l[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))
 const en=s=>{let i=1;while(i<p.length-1&&l[i]<s)i++;const u=(s-l[i-1])/(l[i]-l[i-1]||1);return [0,1].map(k=>p[i-1][k]+(p[i][k]-p[i-1][k])*u)}
 const s=l.at(-1)*(hacia>0?t:1-t),a=en(s),b=en(s+30),L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/L*lado,(b[0]-a[0])/L*lado]
 return [...a.map((v,k)=>+(v+n[k]).toFixed(1)),...b.map(v=>+v.toFixed(1)),hora,74,1.7,alto]
}
