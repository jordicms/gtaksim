import {compartida,pretiles} from '../c6/secciones.js'
import {move,yaw,clamp} from '../../geo.js'
import {sendas,pisoSenda} from '../viaVerde.js'
import {muro} from './cierres.js'

export const barcelona=866472330,bau=24030582,baladres=24030906
export const lineaBaladres=-234.53
export const salida=498387451,radio=519116965,estelles=24031178
export const rambla=[[-343.92,-1411.24],[-341.52,-1410.91],[-340.06,-1410.26],[-338.33,-1410.52],[-337.2,-1410.66],[-332.4,-1411.12],[-324,-1410.4],
 [-300,-1408.6],[-271.7,-1406.43],[-253.36,-1403.9]]
const urbana={color:'#d7d0bc',ink:'#b16b59',step:4.7,band:'#b5765f'}
const gris={color:'#c3bdb3'}
const lados=(s,r)=>clamp(s/9,0,1)*clamp((r.length-s)/4.3,0,1)
export function configura(plan){
 const {runs,footpaths}=plan
 pretiles(runs)
 for(const id of [24883584,356914243])compartida(runs.get(id))
 for(const r of runs.values()){
   if(![24883584,24883526,24883527,24883597,356914243].includes(r.id))r.lit=true
   if(r.id===barcelona)r.tiles={...urbana,color:'#ded2ba',ink:'#b17762'}
   else if(r.id===1231576551)r.tiles={...urbana,step:5.82}
   else r.tiles=gris
 }
 plan.singleLane=[[519116966]]
 runs.get(estelles).blockedNode=muro
 const a=runs.get(barcelona),r=runs.get(salida),o=runs.get(radio)
 // En los cruces en cuña el eje topográfico lleva hasta el
 // vértice, varios metros más allá del centro del giro. Solo se usa
 // la tangente interior al girar, sin doblar a través del aparcamiento.
 const alto=runs.get(519116966),bajo=runs.get(24031212)
 alto.guide=(_,p,i)=>{
   const [x,z]=p[i],q=p[i+1],u=p[i-1]
   if(x===-498.4&&z===-1380.9&&q[1]>-1374&&q[0]<-498&&u[0]>-498)return [-494.6,-1376.66]
   if(x===-578.4&&q[1]<-1402)return [-574.61,-1399.57]
   if(x===-535&&q[1]<-1390&&u[0]>x)return [-532.43,-1389.36]
   return 0
 }
 bajo.guide=(_,p,i)=>{
   const [x,z]=p[i],q=p[i+1]
   if(x===-492&&z===-1375.8&&q[0]>x&&q[1]<z)return [-487.24,-1373.96]
   return 0
 }
 // El STOP solo afecta a los que salen a la avenida por Ràdio Castelló.
 o.stop=o.at(o.chain(-293.44))
 o.stopFromEnd=true
 a.divider=true
 a.guide=()=>a.w/4
 // En Baladres el carril izquierdo gira hacia el casco. La decisión
 // precede a la bifurcación y se conserva al elegir el siguiente enlace.
 r.turn={node:[-246.4,-1407.1],accept:(id,seed,next)=>id===barcelona&&(seed<.5)===(next[1]>-1407.1)}
 r.lane=(_,seed,e)=>{
   const s=r.project(...e.to.p).s
   return (seed<.5?-1:1)*1.48*clamp(s/9,0,1)
 }
 r.guide=(_,path,i,s)=>{
   const next=path.slice(i+1).find(p=>p[0]<-246.4||p[1]<-1407.12||p[1]>-1404)
   // Hacia el norte las tangentes de los carriles se cortan antes
   // del nudo. Conducir al eje prolongaría el giro hasta el otro andén.
   if(s>r.length-.01&&next&&next[1]<-1407.12)return [-244,-1408.45]
   return next?(next[1]>-1407.1?-1:1)*1.48*lados(s,r):0
 }
 for(const m of a.marks)if(m.p[1]<-1400)m.signal='avenue'
 // La cebra sigue la acera de Barcelona, en diagonal sobre Baladres.
 // Mantener la orientación de las barras paralela al tráfico de salida.
 const m=r.marks[0]
 Object.assign(m,{signal:'baladres',bars:m.a,a:a.angle(a.chain(-1407.1))-Math.PI/2,
   from:-m.enter+.52,far:m.leave+.72})
 r.cuts.push({s:m.s+1.93,k:-1,width:3.85})
 const links=sendas(plan)
 for(const id of [71810110,71810137,586081066,1282019304]){
   const p=footpaths.get(id)?.slice()
   if(!p)continue
   if(id===71810110||id===71810137){
     if(id===71810137)p[0]=move(p[0],yaw(...p),1.6)
     p[1]=move(p[1],yaw(...p),-1.6)
   }
   links.push({id,p,w:id===71810110||id===71810137?1.92:2.59,arena:id===586081066||id===1282019304})
 }
 pisoSenda(plan,[...links,{id:24883678,p:rambla,w:1.78,rambla:true}])
}
