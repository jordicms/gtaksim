// Desde la raíz: node scripts/fidelidad/tablas.mjs <lote> <casilla>…
// Escribe docs/fidelidad/viario-<lote>/{secciones,accesos,casillas}.csv a
// partir del plan. Común a B3 y siguientes.
import {readFileSync,writeFileSync} from 'node:fs'
import {survey} from '../../src/survey.js'
import {edge,outer,opening,rise} from '../../src/viario/curbs.js'
const lote=process.argv[2],casillas=process.argv.slice(3)

const map=JSON.parse(readFileSync('data/benicassim.json'))
const {viario,height,parked}=map.street=survey(map)
const b2=viario[lote],f=(n,d=2)=>n.toFixed(d)
const clave=([x,z])=>Math.floor(x/180)+','+Math.floor(z/180)
const name=id=>map.roads.find(r=>r.id===id).name.replaceAll('"','""')
const dir=process.env.FICHA?'docs/fidelidad/viario/'+process.env.FICHA+'/':`docs/fidelidad/viario-${lote}/`
const rows=['casilla_del_eje,via,nombre,parcela,lado,x_puerta,z_puerta,x_bordillo,z_bordillo,ancho_m,rebaje,cota_terreno_m,resalto_bordillo_m']
// Hay vados reconocibles desde la calle sin un portón identificado
// en la capa privada. Medimos el bordillo y dejamos la puerta en blanco.
const accesos=[...b2.gates]
for(const r of b2.runs.values())for(const {k,s,width,paint} of r.cuts){
 if(!paint||!k||accesos.some(g=>g.id===r.id&&g.k===k&&Math.abs(g.s-s)<.05))continue
 accesos.push({id:r.id,k,s,width,p:r.at(s,k*edge(r,s,k)),drop:true})
}
for(const g of accesos.sort((a,b)=>a.id-b.id||a.s-b.s)){
 const r=b2.runs.get(g.id)
 rows.push(['"'+clave(r.at(g.s))+'"',g.id,'"'+name(g.id)+'"',g.plot??'',g.k<0?'izquierda':'derecha',g.door?f(g.door[0]):'',g.door?f(g.door[1]):'',f(g.p[0]),f(g.p[1]),
   f(g.width),g.drop?'sí':'no',f(height(...g.p)),f(rise(r,g.s,g.k),3)].join(','))
}
writeFileSync(dir+'accesos.csv',rows.join('\n')+'\n')
const lotes=[['a',viario],...Object.entries(viario).filter(([,p])=>viario.lots.includes(p))]
const otros=id=>lotes.filter(([,l])=>l!==b2&&l.runs.has(id)).map(([n])=>n.toUpperCase()).join('+')
const sec=['via,nombre,sentido_unico,longitud_en_el_lote_m,calzada_m,calzada_cartografica_m,acera_izquierda_m,acera_derecha_m,tipo,tambien_en,bahias,pasos,bocas,vados,plazas,plazas_ocupadas']
for(const r of b2.runs.values()){
 const via=map.roads.find(t=>t.id===r.id)
 // Anchura de acera: mínimo y máximo a lo largo del tramo, descontando las bahías y sin contar bocas.
 const walk=k=>{
   let lo=99,hi=0
   // Sin los tramos donde la fachada llega a la calzada (trasdós 0).
   for(let s=1;s<r.length-1;s+=1){const o=outer(r,s,k);if(!o||opening(r,s,k))continue;const d=o-edge(r,s,k);lo=Math.min(lo,d);hi=Math.max(hi,d)}
   if(lo===99)return '0'
   return hi-lo<.05?f(lo):f(lo)+'–'+f(hi)
 }
 sec.push([r.id,'"'+name(r.id)+'"',via.one?'sí':'no',f(r.length,0),r.w,via.w,walk(-1),walk(1),r.kind,otros(r.id)||'—',
   '"'+r.bays.map(b=>(b.k<0?'izq':'der')+' '+f(b.lo,0)+'–'+f(b.hi,0)+' m · '+b.width+' m'+(b.inset<0?' · inicio a '+f(r.w/2+b.inset)+' m del eje':b.inset?' + '+b.inset+' m de ensanche':'')+(b.type==='libre'?' · libre al inicio':b.type==='existing'?' · sin plazas nuevas':b.type==='pmr'?' · PMR':b.type==='across'?' · batería':b.type==='angle'?' · oblicuo':b.type==='bus'?' · bus':b.type==='unpainted'?' · sin pintar':'')).join('; ')+'"',
   r.marks.length,r.openings.length,accesos.filter(g=>g.id===r.id).length,
   b2.slots.filter(s=>s.id===r.id).length,b2.slots.filter(s=>s.id===r.id&&s.occupied).length].join(','))
}
writeFileSync(dir+'secciones.csv',sec.join('\n')+'\n')
// Por casilla: metros de eje con sección de B2, pasos, plazas, coches y vías sin sección.
const cas=['casilla,m_con_seccion,vias_con_seccion,pasos,plazas,coches,vados,vias_rodadas_sin_seccion,m_sin_seccion,m_a_pie']
for(const k of casillas){
 let con=0,sin=0,pie=0;const ids=new Set(),libres=new Set()
 for(const r of map.roads){
   for(let i=1;i<r.p.length;i++){
     const a=r.p[i-1],b=r.p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(l/.5))
     for(let j=0;j<n;j++){
       const p=a.map((x,q)=>x+(b[q]-x)*(j+.5)/n)
       if(clave(p)!==k)continue
       if(r.walk)pie+=l/n
       else if(b2.runs.has(r.id)){con+=l/n;ids.add(r.id)}else{sin+=l/n;libres.add(r.id)}
     }
   }
 }
 cas.push(['"'+k+'"',f(con,0),ids.size,b2.marks.filter(m=>clave(m.p)===k).length,b2.slots.filter(s=>clave(s.p)===k).length,
   parked.filter(c=>c.lote===lote&&clave(c.p)===k).length,accesos.filter(g=>clave(b2.runs.get(g.id).at(g.s))===k).length,libres.size,f(sin,0),f(pie,0)].join(','))
}
if(process.env.FICHA){
 if(process.env.MDT){
   const {contraste}=await import('./lindes.mjs')
   contraste(map,b2,dir,process.env.MDT)
 }
 const objetos=['elemento,x,z,rumbo_rad,cota_base_m,detalle']
 for(const {kind,p,a,detail} of b2.sites){
   objetos.push([kind,...p.map(x=>f(x)),f(a,3),f(height(...p)+b2.pavement(...p),3),detail?.group??detail??''].join(','))
 }
 writeFileSync(dir+'mobiliario.csv',objetos.join('\n')+'\n')
}
writeFileSync(dir+'casillas.csv',cas.join('\n')+'\n')
console.log(accesos.length,'accesos',b2.runs.size,'secciones',b2.marks.length,'pasos',b2.slots.length,'plazas',parked.filter(c=>c.lote===lote).length,'coches')
console.log(cas.join('\n'))
