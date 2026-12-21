import {move} from '../../geo.js'
import {pisoEscala,escala} from './escalera.js'

// V109–114. La divisoria de Montemolino gira al pasar junto a la
// escalera. Los dos ramales comparten una tangente y el mismo nudo.
export const subida=1150499669,bajada=33181252
const nudo=[-1612.34,606.3]
export function ejeMontemolino(id,p){
 if(id===subida)return [p[0],[-1615.57,616.04],[-1612.07,614.46],
   [-1610.48,612.08],[-1610.83,609.23],nudo]
 if(id===bajada)return [nudo,[-1613.43,604.18],[-1613.64,601.98],...p.slice(1)]
}

export function montemolino(plan){
 const u=plan.runs.get(subida),v=plan.runs.get(bajada)
 // La unión de las dos vías solo sirve al acceso peatonal. Conservar
 // todos los cortes exteriores, incluido el arranque en la casilla vecina.
 for(const r of [u,v]){
   const p=plan.paths.get(r.id).slice()
   p[r===u?p.length-1:0]=nudo
   plan.paths.set(r.id,p)
   r.lane=r.guide=()=>1.49
 }
 // La llegada norte se separa del borde exterior al abrirse la Y.
 // Conservar la holgura de la carrocería junto al andén occidental.
 const horquilla=v.chain(596.7)
 const desvio=(ida,s)=>!ida&&s>=horquilla-.01?1.31:1.49
 v.lane=(ida,seed,e)=>desvio(ida,v.project(...e.from.p).s)
 v.guide=(ida,p,i,s)=>desvio(ida,s)
 plan.footpaths.set(40511663,escala)
 const suelo=plan.pavement
 plan.pavement=(x,z)=>pisoEscala(x,z)||suelo(x,z)
 const m=v.marks[0]
 u.cuts.push({k:1,s:u.length-2.67,width:3.74},{s:0,width:.62,joined:true})
 // Las dos aceras terminan en la boca de la bifurcación.
 // No iniciar un paseo ambiental en el carril del lado norte.
 // La cebra y el andén hasta la escalera tienen sus propias trazas.
 v.walkSide=0
 v.cuts.push({k:1,s:7.92,width:1.04},{k:-1,s:6.71,width:7.04})
 // La longitud medida sobre el cruce diagonal excede el ancho
 // transversal de la calzada. Los andenes quedan fuera de la pintura.
 // El peatón acaba de salir cuando su cuerpo entero está detrás
 // del bordillo. Los cantos están a −3,78 y +5,06 m sobre el paso.
 Object.assign(m,{a:.49,from:4.96,far:6.14,kerb:[-4.18,5.75]})
 // Las dos franjas extremas se recortan en los bordillos, que
 // divergen al girar. Las seis centrales tienen la longitud habitual.
 m.strokes=Array.from({length:8},(_,i)=>{
   const p=move(m.p,m.a,0,-3.02+i)
   const a=i===0?-1.38:-1.56,b=i===7?.53:1.56
   return [move(p,.085,(a+b)/2,-.237),move(p,.085,(a+b)/2,.237),b-a]
 })
 plan.footpaths.set(1549104320,[m.p,[-1607.68,607.72],escala[0]])
 plan.footpaths.set(1549104319,[escala.at(-1),[-1598.75,610.24],[-1594.7,612.1]])
 // El coche llega mirando hacia la escalera y gira antes del vado.
 // La prolongación recta haría saltar al peatón del andén al carril.
 // Verificar la holgura en la sección real y solo para tráfico guiado.
 m.misses=(car,p,margen)=>{
   if(car.e?.r?.via!==u||car.from!==car.e.from||car.recover||car.reroute||car.pass||car.diversion)return false
   const acera=u.walkProjection(...p)
   if(!acera||acera.offset<u.w/2+.24)return false
   const coche=u.project(...car.p)
   return coche.offset>0&&acera.offset-Math.max(car.offset,coche.offset)>margen
 }
 const resguardo=7.34
 // El giro desde el norte necesita la boca entera. Un coche a la
 // espera no cabe entre la cebra y la horquilla. Reservar la Y antes
 // de franquear el paso y medir hasta el mismo punto que al ceder.
 u.queue=(car,node,state)=>{
   if(car.from!==car.e.from||node.p[0]!==-1612.1||node.p[1]!==596.7)return
   const distance=u.length-u.project(...car.p).s+m.s-resguardo
   const blocked=state?.crossers?.some(w=>w.mark===m&&w.crossing&&Number.isFinite(m.approach(car,[w.p])))
   return {distance,blocked}
 }
 // El sentido de las franjas oblicuas no es la tangente de la
 // calzada. Se frena por la distancia recorrida en cada brazo, sin
 // medir en línea recta a través del talud o de la esquina de la finca.
 m.approach=(car,peatones)=>{
   const via=car.e?.r?.via
   if(via!==u&&via!==v)return Infinity
   const dir=car.from===car.e.from?1:-1
   const resto=via===u?u.length-u.project(...car.p).s:-v.project(...car.p).s
   const distancia=dir*(resto+m.s)
   if(distancia<4.4||distancia>28)return Infinity
   const c=Math.cos(m.a),r=Math.sin(m.a)
   const cruza=peatones.some(([x,z])=>{
     const dx=x-m.p[0],dz=z-m.p[1],d=dx*c+dz*r
     return Math.abs(dz*c-dx*r)<2.2&&d>m.kerb[0]&&d<m.kerb[1]
   })
   // El morro del que sube desde el sur queda antes de la
   // prolongación del vado oriental, no delante del desembarco.
   return cruza?Math.max(0,distancia-(dir>0?resguardo:6.42)):Infinity
 }
}
