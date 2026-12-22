// Tablas de lo aplicado en D3, calculadas con el plan del juego.
// Desde la raíz: node scripts/viario-d3/tablas.mjs
// Escribe docs/fidelidad/viario/d3/aplicado/{casillas,secciones,mobiliario,
// rasantes,empalmes,llegadas}.csv
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {linkAirport} from '../../src/airfield.js'
import {survey} from '../../src/survey.js'
import {simulation} from '../../src/sim.js'
import {dist,move,yaw} from '../../src/geo.js'
import {edge,outer} from '../../src/viario/curbs.js'
import {enD3} from '../../src/viario/d3/secciones.js'

const dir='docs/fidelidad/viario/d3/aplicado/'
mkdirSync(dir,{recursive:true})
const map=JSON.parse(readFileSync('data/benicassim.json'))
linkAirport(map)
const {viario,height,parked}=map.street=survey(map),lote=viario.d3,s=simulation(map)
const via=id=>map.roads.find(r=>r.id===id)
const f=(n,d=2)=>n.toFixed(d),guarda=(n,filas)=>writeFileSync(dir+n+'.csv',filas.join('\n')+'\n')
const celda=(x,z)=>Math.floor(x/180)+','+Math.floor(z/180)
// Vías que ya dibuja otro módulo: torres.js, survey.js y corte.js. Los tres
// ramales del cruce de la Corte se cuentan como en viario-cierre-b.
const previas=new Set([23946286,664892729,441628273,23995838,586081282,586081284,1149735879])

const casillas=new Map(['-5,2','-4,2','-3,2','-2,2','-1,2','0,2'].map(c=>[c,{m:0,vias:new Set(),previa:0,sin:0,sinVias:new Set(),pie:0,pasos:0,plazas:0,coches:0}]))
for(const r of map.roads)for(let i=1;i<r.p.length;i++){
 const [a,b]=[r.p[i-1],r.p[i]],l=dist(a,b),n=Math.max(1,Math.ceil(l))
 for(let j=0;j<n;j++){
   const p=a.map((x,k)=>x+(b[k]-x)*(j+.5)/n)
   if(!enD3(...p))continue
   const c=casillas.get(celda(...p))
   if(r.walk)c.pie+=l/n
   else if(lote.runs.has(r.id)){c.m+=l/n;c.vias.add(r.id)}
   else if(previas.has(r.id))c.previa+=l/n
   else{c.sin+=l/n;c.sinVias.add(r.id+' '+(r.name||''))}
 }
}
for(const m of lote.marks)casillas.get(celda(...m.p)).pasos++
for(const t of lote.slots)casillas.get(celda(...t.p)).plazas++
for(const c of parked)if(c.lote==='d3')casillas.get(celda(...c.p)).coches++
guarda('casillas',['casilla,m_con_seccion,vias_con_seccion,m_seccion_previa,m_sin_seccion,vias_sin_seccion,m_a_pie,pasos,plazas,coches',
 ...[...casillas].map(([k,c])=>[`"${k}"`,f(c.m,0),c.vias.size,f(c.previa,0),f(c.sin,0),`"${[...c.sinVias].join(' · ')}"`,f(c.pie,0),c.pasos,c.plazas,c.coches].join())])
for(const [k,c] of casillas)console.log(k,f(c.m,0),'m,',f(c.previa,0),'de otro módulo,',f(c.sin,0),'sin sección:',[...c.sinVias].join(' · ')||'ninguna','· pasos',c.pasos,'plazas',c.plazas,'coches',c.coches)

const acera=(r,k)=>{
 const v=[]
 for(let t=2;t<r.length-2;t+=2)v.push(Math.max(0,outer(r,t,k)-edge(r,t,k)))
 if(!v.length)return ''
 const [a,b]=[Math.min(...v),Math.max(...v)]
 return b-a<.06?f(b):f(a)+'–'+f(b)
}
guarda('secciones',['via,nombre,sentido_unico,longitud_en_el_lote_m,calzada_m,calzada_cartografica_m,acera_izquierda_m,acera_derecha_m,tipo,bahias,plazas,plazas_ocupadas',
 ...[...lote.runs.values()].map(r=>{
   const o=via(r.id),plazas=lote.slots.filter(t=>t.id===r.id)
   const ocupadas=plazas.filter(t=>parked.some(c=>c.lote==='d3'&&dist(c.p,t.p)<.6)).length
   return [r.id,`"${o.name||''}"`,o.one?'sí':'no',f(r.length,0),f(r.w),f(o.w,1),acera(r,-1),acera(r,1),r.kind,
     `"${r.bays.map(b=>(b.k<0?'izq ':'der ')+f(b.lo,0)+'–'+f(b.hi,0)+' m · '+f(b.width)+' m · '+b.type).join('; ')}"`,plazas.length,ocupadas].join()
 })])
guarda('mobiliario',['elemento,x,z,rumbo_rad,cota_base_m,detalle',
 ...lote.sites.map(t=>[t.kind,f(t.p[0]),f(t.p[1]),f(t.a,3),f(height(...t.p),3),JSON.stringify(t.detail??'').replaceAll('"','')].join())])

let peor=[0],salto=0
const filas=[]
for(const r of lote.runs.values()){
 let g=0,en,q=0,enq,j=0
 for(let t=0;t<r.length-.5;t+=.5){const u=r.at(t),v=2*Math.abs(height(...u)-height(...r.at(t+.5)));if(v>g){g=v;en=u}}
 for(let t=0;t<r.length-.1;t+=.1)j=Math.max(j,Math.abs(height(...r.at(t))-height(...r.at(t+.1))))
 for(let t=0;t<r.length;t+=1){const u=r.at(t),v=Math.abs(height(...r.at(t,-r.w/2))-height(...r.at(t,r.w/2)))/r.w;if(v>q){q=v;enq=u}}
 if(g>peor[0])peor=[g,r.id]
 salto=Math.max(salto,j)
 filas.push([r.id,f(r.length,1),f(height(...r.at(0))),f(height(...r.at(r.length))),f(g*100),...(en??[0,0]).map(n=>f(n)),f(q*100),...(enq??[0,0]).map(n=>f(n)),f(j*100)].join())
}
guarda('rasantes',['eje,metros,h0_m,h1_m,max_longitudinal_pc,x_long,z_long,max_transversal_pc,x_trans,z_trans,mayor_salto_0_1m_cm',...filas])
console.log('pendiente máxima',f(peor[0]*100,1),'% en',peor[1],'· mayor salto en 10 cm',f(salto*100,1),'cm')

// Cruces del lote y sus bordes: cota continua y paso libre para el coche.
const nodos=new Map()
for(const r of map.roads)if(!r.walk)for(const p of r.p)if(enD3(...p)){
 const k=p.map(n=>n.toFixed(2)).join()
 const e=nodos.get(k)||nodos.set(k,{p,ids:new Set()}).get(k)
 e.ids.add(r.id)
}
const cruces=[...nodos.values()].filter(e=>e.ids.size>1).map(e=>({...e,tipo:'cruce'}))
for(const r of lote.runs.values())for(const [t,o] of [[0,.02],[r.length,r.length-.02]]){
 const p=r.at(t);if(p.some(n=>Math.abs(n/180-Math.round(n/180))<1e-6))cruces.push({p,ids:new Set([r.id]),tipo:'borde',a:r.angle(o)})
}
let malos=0
guarda('empalmes',['tipo,ejes,x,z,cota_m,salto_5cm_cm,paso_libre',...cruces.map(e=>{
 const h=height(...e.p);let j=0
 for(let i=0;i<8;i++)j=Math.max(j,Math.abs(height(...move(e.p,i*Math.PI/4,.05))-h))
 const libre=+s.safe(e.p,.85);if(!libre||j>.025)malos++
 return [e.tipo,'"'+[...e.ids].join(' ')+'"',f(e.p[0]),f(e.p[1]),f(h,3),f(j*100,1),libre].join()
})])
console.log(cruces.length,'cruces y bordes,',malos,'con salto u ocupados')

const locales=JSON.parse(readFileSync('data/locales.json')).filter(l=>enD3(...l.p))
guarda('llegadas',['local,x_coche,z_coche,coche_libre,x_pie,z_pie,pie_libre',...locales.map(l=>{
 const c=l.point??[NaN,NaN],w=l.walk??[NaN,NaN]
 return [l.id,...c.map(n=>f(n)),+s.safe(c,1.35),...w.map(n=>f(n)),+s.walkable(w,.3)].join()
})])
console.log(locales.length,'locales:',locales.map(l=>l.id+' '+[l.point&&s.safe(l.point,1.35),l.walk&&s.walkable(l.walk,.3)]).join(' · '))
console.log('aparcados',parked.filter(c=>c.lote==='d3').length,'de',lote.slots.length,'plazas ·',lote.marks.length,'pasos ·',lote.sites.length,'elementos')
