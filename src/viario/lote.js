import {lotPlan} from '../parcelasA/parcelas.js'
import {corners} from './junctions.js'
import {sections} from './sections.js'
import {curbs,footHeight} from './curbs.js'
import {reservations,park} from './parking.js'
import {fixtures} from './sites.js'
import {pedestrianLines} from './peatones.js'
import {buildingIndex,clamp,dist} from '../geo.js'
import {contorno} from './glorieta.js'
import {tapias} from './tapias.js'
import {amuebla} from '../calleviva/muebles.js'
import {basuras,reparteBasuras} from './basuras.js'
import {resultado} from '../trazado/cinta.js'

// Maquinaria común de los lotes posteriores al A (B1, B2…). Cada lote
// aporta solo sus tablas. Ver ./b1 y ./b2.

// Abre el bordillo en cada encuentro. La vía pasante se abre entre las
// líneas de bordillo de la que llega. La que termina se detiene en el
// trasdós de la acera de la pasante, y así la esquina queda pavimentada
// una sola vez. `borde` y `fondo` son las funciones del lote A.
export const abreBocas=(perfiles,dentro)=>function(runs,map,borde,fondo){
 const tramos=[...runs.values()].filter(r=>perfiles.has(r.id))
 const lista=resultado(()=>calculaBocas(tramos,dentro,runs,map,borde,fondo))
 for(const [id,k,lo,hi] of lista)runs.get(id).openings.push({k,lo,hi})
}
function calculaBocas(tramos,dentro,runs,map,borde,fondo){
 const lista=[]
 const mitad=(via,s,k)=>via?borde(via,s,k):0
 // Los vértices del lote, una vez para todos sus tramos.
 const nudos=map.roads.flatMap(q=>{
   if(q.walk)return []
   const suyos=q.p.flatMap((v,i)=>dentro(...v)?[i]:[])
   return suyos.length?[[q,suyos]]:[]
 })
 for(const r of tramos){
  const xs=r.p.map(v=>v[0]),zs=r.p.map(v=>v[1]),x0=Math.min(...xs)-.31,x1=Math.max(...xs)+.31,z0=Math.min(...zs)-.31,z1=Math.max(...zs)+.31
  for(const [q,suyos] of nudos){
   if(q.id===r.id)continue
   const via=runs.get(q.id)
   suyos.forEach(i=>{
     const v=q.p[i]
     // A más de 0,3 m del tramo no hay encuentro.
     if(v[0]<x0||v[0]>x1||v[1]<z0||v[1]>z1)return
     const hit=r.project(...v)
     if(hit.d>.3)return
     const {s}=hit,final=s<.5||s>r.length-.5
     const lados=[q.p[i-1],q.p[i+1]].filter(Boolean)
     if(final){
       // Esta vía termina en q. Se abre a todo lo ancho.
       const u=via?.project(...v)
       let d=q.w/2+1.55
       if(u&&u.d<.3){
         const dentro=r.at(s<.5?Math.min(3,r.length):Math.max(r.length-3,0))
         const k=via.project(...dentro).offset<0?-1:1
         d=Math.max(fondo(via,u.s,k),borde(via,u.s,k))
       }
       lista.push(s<.5?[r.id,0,0,Math.min(d,r.length)]:[r.id,0,Math.max(0,r.length-d),r.length])
       return
     }
     for(const otro of lados){
       const lado=r.project(...otro)
       if(lado.d<.3&&lados.length<2)continue
       const k=lados.length>1?0:lado.offset<0?-1:1
       // Extensión de q a cada lado, medida sobre el eje de r.
       const a=q.p[Math.max(1,i)-1],b=q.p[Math.max(1,i)]
       const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(a[1]-b[1])/l,(b[0]-a[0])/l]
       const antes=r.at(Math.max(0,s-1)),despues=r.at(Math.min(r.length,s+1))
       const adelante=n[0]*(despues[0]-antes[0])+n[1]*(despues[1]-antes[1])>0
       const u=via?.project(...v).s??0
       const derecha=via?mitad(via,u,1):q.w/2,izquierda=via?mitad(via,u,-1):q.w/2
       const lo=s-(adelante?izquierda:derecha),hi=s+(adelante?derecha:izquierda)
       lista.push([r.id,k,Math.max(0,lo),Math.min(r.length,hi)])
       if(!k)break
     }
   })
  }
 }
 return lista
}

// Retira coches ya colocados que tapan accesos observados. Se quitan del
// final de la serie, sin repetirla: así el resto de la ciudad conserva
// su orden y su pintura.
export function despeja(puntos,obstacles,parked){
 const centro=o=>[0,1].map(j=>o.p.reduce((v,q)=>v+q[j],0)/o.p.length)
 for(const p of puntos){
   const coche=parked.findIndex(v=>dist(v.p,p)<.01)
   if(coche<0)continue
   parked.splice(coche,1)
   obstacles.splice(obstacles.findIndex(o=>o.parked&&dist(centro(o),p)<.01),1)
 }
}

// Distancia del eje a la tapia, interpolada en su tramo.
function hasta(filas,s,k){
 for(const [,lado,...q] of filas)if(lado===k&&s>=q[0]&&s<=q.at(-2)){
   let i=2
   while(i<q.length-2&&q[i]<s)i+=2
   return q[i-1]+(q[i+1]-q[i-1])*(s-q[i-2])/(q[i]-q[i-2]||1)
 }
}

// Un lote es un plan aparte con la misma forma que el de A. Así el plan
// de A conserva sus tramos, pasos, vados, plazas y recuentos. `aceras`
// fija el trasdós de la acera: [vía, lado, anchura] la mantiene constante
// detrás de las bahías y [vía, lado, función(s)] lo da punto a punto.
export function planLote(lote,nombre,map,setbacks,obstacles,parked){
 const plan=sections(map,lote)
 if(!plan.runs.size)return
 // [vía, lado, ancho]: carril bici pintado junto a la calzada, a su cota.
 for(const [id,k,width] of lote.cycles||[]){
   const r=plan.runs.get(id)
   if(r)r.cycle={k,width}
 }
 Object.assign(plan,curbs(plan,map,setbacks,lote))
 // Ninguna bahía atraviesa una boca. El bordillo vuelve a la calzada
 // a cada lado del encuentro y no se aparca delante de otra calle.
 for(const r of plan.runs.values()){
   const partes=[]
   for(const bay of r.bays){
     let tramos=[[bay.lo,bay.hi]]
     for(const o of r.openings){
       if(o.k&&o.k!==bay.k)continue
       tramos=tramos.flatMap(([lo,hi])=>o.hi+1<=lo||o.lo-1>=hi?[[lo,hi]]:[[lo,o.lo-1],[o.hi+1,hi]].filter(([u,v])=>v-u>4.5))
     }
     for(const [lo,hi] of tramos)partes.push({...bay,lo,hi})
   }
   r.bays=partes
 }
 for(const [id,lado,ancho] of lote.walks||[]){
   const r=plan.runs.get(id)
   if(!r)continue
   const fijo=lado<0?r.left:r.right,previo=r.back
   const otro=(s,k)=>previo?previo(s,k):k<0?r.left:r.right
   if(typeof ancho==='function'){
     r.back=(s,k)=>k===lado?ancho(r,s):otro(s,k)
     continue
   }
   // Mismo abocinado de 0,78 m que el bordillo de la bahía.
   r.back=(s,k)=>{
     if(k!==lado)return otro(s,k)
     let d=fijo
     for(const b of r.bays)if(b.k===k)d=Math.max(d,fijo+b.width*clamp(Math.min(s-b.lo+.78,b.hi+.78-s)/.78,0,1))
     return d
   }
 }
 // Las tapias se conocen por tramos: fuera de ellos vale la sección.
 for(const r of plan.runs.values()){
   const filas=(tapias[nombre]??[]).filter(f=>f[0]===r.id)
   if(filas.length)r.tapia=(s,k)=>hasta(filas,s,k)
 }
 // La isleta de cada glorieta es un sólido: no se cruza en coche ni a pie.
 plan.rings=lote.rings||[]
 for(const g of plan.rings)if(g.isla)obstacles.push({p:contorno(g),lote:nombre})
 plan.corners=lote.corners?corners(plan.runs,lote.corners):[]
 plan.sites=[]
 plan.pavement=footHeight(plan.runs,plan.corners)
 plan.inside=lote.inside
 plan.draw=lote.draw
 lote.configure?.(plan,map)
 // Mirar si cada volumen de la ciudad toca el lote es caro: se apunta.
 const toca=new Map(),cerca=o=>{
   let v=toca.get(o)
   if(v===undefined)toca.set(o,v=o.p.some(q=>plan.inside(...q)))
   return v
 }
 const reserved=reservations(map,obstacles,plan,lote.fronts??[],lote.inside,lote.inside&&cerca)
 const coches=parked.length,solidos=obstacles.length
 park(plan,map,parked,obstacles,reserved)
 // Las pruebas de A cuentan sus propios coches por la marca `viario`.
 for(const lista of [parked.slice(coches),obstacles.slice(solidos)])for(const o of lista){
   delete o.viario
   o.lote=nombre
 }
 if(lote.fittings||basuras[nombre]){
   // En las urbanizaciones las puertas y el paso entre farolas son estimados: ceden las farolas.
   if('fgh'.includes(nombre[0]))plan.cierres=lotPlan(map).rows
   const f=fixtures(plan,parked,obstacles,reserved,nombre)
   lote.fittings?.(f)
   amuebla(f.add,nombre)
   reparteBasuras(f.add,nombre)
   plan.sites=f.sites
   plan.stops=f.stops
 }
 // Isletas no circulares. El mismo contorno que se eleva en el dibujo.
 const islas=typeof lote.islands==='function'?lote.islands(plan):lote.islands??[]
 for(const p of islas)obstacles.push({p,lote:nombre})
 if(lote.pedestrians){
   // La fila de aparcamiento y los alcorques se conocen tras park().
   const fincas=plan.volumes?.(map.buildings)??map.buildings
   let indice
   const solid=(x,z,r)=>(indice??=buildingIndex([...fincas.filter(cerca),...obstacles.filter(cerca)]))(x,z,r)
   plan.walks=pedestrianLines(plan.runs,null,solid)
 }
 // Las funciones del plan siguen vivas, y con ellas lo apuntado.
 toca.clear()
 return plan
}
