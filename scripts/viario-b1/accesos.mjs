// Desde la raíz: node scripts/viario-b1/accesos.mjs
// Escribe docs/fidelidad/viario-b1/accesos.csv y secciones.csv a partir del plan.
import {readFileSync,writeFileSync} from 'node:fs'
import {survey} from '../../src/survey.js'
import {edge,outer,rise} from '../../src/viario/curbs.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const {viario,height}=map.street=survey(map)
const b1=viario.b1,f=(n,d=2)=>n.toFixed(d)
const clave=([x,z])=>Math.floor(x/180)+','+Math.floor(z/180)
const name=id=>map.roads.find(r=>r.id===id).name
const rows=['casilla,via,nombre,parcela,lado,x_puerta,z_puerta,x_bordillo,z_bordillo,ancho_m,rebaje,cota_terreno_m,resalto_bordillo_m']
for(const g of [...b1.gates].sort((a,b)=>a.id-b.id||a.s-b.s)){
 const r=b1.runs.get(g.id)
 rows.push(['"'+clave(g.door)+'"',g.id,'"'+name(g.id)+'"',g.plot??'',g.k<0?'izquierda':'derecha',f(g.door[0]),f(g.door[1]),f(g.p[0]),f(g.p[1]),
   f(g.width),g.drop?'sí':'no',f(height(...g.p)),f(rise(r,g.s,g.k),3)].join(','))
}
writeFileSync('docs/fidelidad/viario-b1/accesos.csv',rows.join('\n')+'\n')
const sec=['via,nombre,sentido_unico,longitud_en_b1_m,calzada_m,calzada_cartografica_m,acera_izquierda_m,acera_derecha_m,bahias,pasos,bocas,vados,plazas,plazas_ocupadas']
for(const r of b1.runs.values()){
 const via=map.roads.find(t=>t.id===r.id),m=r.length/2
 const walk=k=>{const o=k<0?r.left:r.right;return o?f(o-r.w/2):'0'}
 sec.push([r.id,'"'+via.name+'"',via.one?'sí':'no',f(r.length,0),r.w,via.w,walk(-1),walk(1),
   '"'+r.bays.map(b=>(b.k<0?'izq':'der')+' '+f(b.lo,0)+'–'+f(b.hi,0)+' m · '+b.width+' m'+(b.type==='existing'?' · sin plazas nuevas':'')).join('; ')+'"',
   r.marks.length,r.openings.length,b1.gates.filter(g=>g.id===r.id).length,
   b1.slots.filter(s=>s.id===r.id).length,b1.slots.filter(s=>s.id===r.id&&s.occupied).length].join(','))
}
writeFileSync('docs/fidelidad/viario-b1/secciones.csv',sec.join('\n')+'\n')
console.log(b1.gates.length,'accesos',b1.runs.size,'secciones',b1.marks.length,'pasos',b1.slots.length,'plazas')
