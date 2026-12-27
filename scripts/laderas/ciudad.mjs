// La ciudad como la ve el juego, y las distancias que ha de respetar lo que se añade.
import data from '../../data/benicassim.json' with {type:'json'}
import plots from '../../data/plots.json' with {type:'json'}
import {survey} from '../../src/survey.js'
import {lotPlan} from '../../src/parcelasA/parcelas.js'
import {protectedLand} from '../../src/landReservations.js'
import {privatePools} from '../../src/privatePools.js'
import {trips} from '../../src/trips.js'
import {desertSigns} from '../../src/visits.js'
import {suspended,openCourt} from '../../src/civic.js'
import {segment} from '../../src/geo.js'
export {data,plots}
export const map={...data,street:survey(data)}
export const height=map.street.height,lots=lotPlan(map)
export const dentro=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[e,f]=p[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}
 return c
}
export const alBorde=(p,x,z)=>{let d=1e9;for(let i=0;i<p.length;i++)d=Math.min(d,segment(x,z,p[i],p[(i+1)%p.length]).d);return d}
// Distancia a la forma más cercana de una lista: cero dentro, `tope` si no hay ninguna.
export function reja(formas,tope=8,abierta=false){
 const L=24,malla=new Map()
 formas.forEach(p=>{
   const xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
   for(let i=Math.floor((Math.min(...xs)-tope)/L);i<=Math.floor((Math.max(...xs)+tope)/L);i++)
     for(let j=Math.floor((Math.min(...zs)-tope)/L);j<=Math.floor((Math.max(...zs)+tope)/L);j++){
       const k=i+','+j;if(!malla.has(k))malla.set(k,[]);malla.get(k).push(p)
     }
 })
 return (x,z)=>{
   let d=tope
   for(const p of malla.get(Math.floor(x/L)+','+Math.floor(z/L))??[]){
     if(!abierta&&p.length>2&&dentro(p,x,z))return 0
     if(p.length<2)d=Math.min(d,Math.hypot(p[0][0]-x,p[0][1]-z))
     else for(let i=abierta?1:0;i<p.length;i++)d=Math.min(d,segment(x,z,p[i],p[abierta?i-1:(i+1)%p.length]).d)
   }
   return d
 }
}
export const edificios=data.buildings.filter(b=>!suspended(b)&&!openCourt(b))
export const aCasa=reja(edificios.map(b=>b.p))
const piscinas=privatePools(map)
export const aguas=[...(piscinas.aros)]
export const aAgua=reja([...aguas,...[...piscinas.edges.values()].filter(q=>q.outer).map(q=>q.outer)])
export const aCierre=reja(lots.rows.map(r=>[r.a,r.b]),6,true)
// Cada puerta con el medio metro de fuera y los tres de dentro.
export const puertas=lots.rows.flatMap(r=>(r.entries??[]).map(e=>{
 const u=e.u,dentroD=plots[r.plot]&&dentro(plots[r.plot],...r.point(u,.8))?1:-1
 return {plot:r.plot,w:e.w??1.1,p:r.point(u),in:r.point(u,dentroD*3),r,u,s:dentroD}
}))
export const aPuerta=reja(puertas.flatMap(q=>[-.5,0,.5].map(k=>[q.r.point(q.u+k*q.w,-q.s*.6),q.r.point(q.u+k*q.w,q.s*2.4)])),6,true)
export const aCoche=reja(map.street.parked.map(c=>[c.p]))
export const aLlegada=reja(trips.flatMap(t=>[t.walk,t.point].filter(Boolean).map(p=>[p])))
const vias=data.roads.filter(r=>r.p?.length>1&&r.kind!=='raceway')
const anchos=[...new Set(vias.map(r=>Math.ceil((r.w+(r.walk?0:/motorway|trunk/.test(r.kind)?9:0))*2)/2))]
const porAncho=anchos.map(w=>[w,reja(vias.filter(r=>Math.ceil((r.w+(r.walk?0:/motorway|trunk/.test(r.kind)?9:0))*2)/2===w).map(r=>r.p),24,true)])
// Metros hasta el borde de la calzada, camino o arcén más cercano.
export const aCalle=(x,z)=>Math.min(...porAncho.map(([w,d])=>d(x,z)-w/2))
// Al otro lado de Ferrandis Salvador ya es paseo, arena y mar.
const avenida=[55378185,664892697].flatMap(id=>{const p=data.roads.find(r=>r.id===id).p;return p.slice(1).map((b,i)=>[p[i],b])})
export const enPlaya=(x,z)=>{
 let mejor=1e9,mar=false
 for(const [a,b] of avenida){const d=segment(x,z,a,b).d;if(d<mejor){mejor=d;const s=b[1]>=a[1]?1:-1;mar=s*((x-a[0])*(b[1]-a[1])-(z-a[1])*(b[0]-a[0]))>0}}
 return mar&&mejor<900
}
export const enAcera=(x,z,m)=>[[0,0],[m,0],[-m,0],[0,m],[0,-m]].some(([a,b])=>map.street.pavement([x+a,z+b])>0)
const reserva=protectedLand(map)
export const ajeno=(x,z)=>reserva(x,z)||desertSigns(x,z)
export const reservado=reja(lots.reserved.map(r=>r.p))
