// node scripts/parcelas-a/franjas-b3.mjs > /tmp/franjas-b3.csv
// Comparación en planta, en la normal de cada sección. No se modifican
// el bordillo ni la linde para que las dos fuentes se ajusten por fuerza.
import data from '../../data/benicassim.json' with {type:'json'}
import {survey} from '../../src/survey.js'
import {edge,outer,opening} from '../../src/viario/curbs.js'
import {partyWalls} from '../../src/partyWalls.js'
import {lotPlan} from '../../src/parcelasA/parcelas.js'
import {limitesB3} from '../../src/parcelasB3/cierres.js'
import {localIndex} from '../retranqueos.mjs'

const {viario,height}=survey(data)
const grid=localIndex(),ids=new Set(limitesB3.map(o=>o.id))
for(const o of lotPlan(data).obstacles)if(ids.has(o.lot))grid.register(o.p,o,8)
for(const {yard,p}of partyWalls(data).runs)grid.register(p,{p,lot:'medianera-'+yard,part:'divisoria'},8)

// Parámetro del primer corte del segmento a..b con el contorno del sólido.
// En los quiebros también sirve si el cambio de normal altera la escala.
function first(p,[x,z],dx,dz){
 let t=1
 for(let i=0;i<p.length;i++){
   const [u,v]=p[i],[r,s]=p[(i+1)%p.length]
   const det=dx*(s-v)-dz*(r-u)
   if(Math.abs(det)<1e-10)continue
   const j=((u-x)*dz-(v-z)*dx)/det
   if(j<0||j>1)continue
   const h=((u-x)*(s-v)-(v-z)*(r-u))/det
   if(h>=0&&h<t)t=h
 }
 return t
}

console.log('via,lado,cierre,parte,s_m,ancho_seccion_m,hasta_cierre_m,diferencia_m,X_cierre,Z_cierre,Y_suelo,X_trasdos,Z_trasdos')
const round=n=>+n.toFixed(3)
for(const r of viario.b3.runs.values())for(const k of [-1,1]){
 const found=new Map()
 for(let i=0;i<=r.length*20;i++){
   const s=i/20,begin=edge(r,s,k),end=outer(r,s,k),width=end-begin
   if(width<=0||opening(r,s,k))continue
   const a=r.at(s,begin*k),b=r.at(s,end*k),dx=b[0]-a[0],dz=b[1]-a[1]
   if(Math.hypot(dx,dz)>8)throw Error('Franja fuera de índice en '+r.id)
   let t=1,hit
   for(const o of grid.at(...a)){
     const q=first(o.p,a,dx,dz)
     if(q<t){t=q;hit=o}
   }
   if(!hit)continue
   const {lot,part}=hit,delta=width*(1-t)
   if(delta<.001||found.get(lot)?.delta>=delta)continue
   const p=[a[0]+t*dx,a[1]+t*dz]
   found.set(lot,{part,delta,values:[s,width,width*t,delta,...p,height(...p),...b]})
 }
 for(const [lot,{part,values}]of found)console.log([r.id,k,lot,part,...values.map(round)].join(','))
}
