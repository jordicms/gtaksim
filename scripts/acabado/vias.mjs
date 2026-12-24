// Las vías por las que se anda en una calle con acabado, en tramos rectos, y los
// límites de lo que se mira. Las fichas sin fachadas (la plaza de la iglesia, el
// Ajuntament) miran desde todo lo que cruza su marco, también a pie.
import {readFileSync} from 'node:fs'
export function vias(calle){
 const m=calle.fachadas?.mirar,{nombre='',x0=-1e9,x1=1e9,z0=-1e9,z1=1e9}=m??calle.marco
 const tramos=JSON.parse(readFileSync('data/benicassim.json')).roads.filter(r=>(!m||!r.walk)&&(r.name||'').includes(m?nombre:'')).flatMap(r=>r.p.slice(1).map((q,i)=>[r.p[i],q]))
   .filter(([a,b])=>Math.min(a[0],b[0])<x1&&Math.max(a[0],b[0])>x0&&Math.min(a[1],b[1])<z1&&Math.max(a[1],b[1])>z0)
 return {tramos,dentro:(x,z,d=0)=>x>x0-d&&x<x1+d&&z>z0-d&&z<z1+d,entera:!m}
}
