import {pedrera,termal,bolsa,puente,bifurca,enlace,costa} from './trazas.js'

// Tangencias entre carriles. El nudo del grafo cae casi en el
// vértice de dos ángulos agudos. Empezar el giro antes de alcanzarlo,
// sin trasladar el anclaje de las vías ni crear atajos para el GPS.
export function giros(runs){
 const guia=(ids,fn)=>{
   for(const id of ids){
     const r=runs.get(id),anterior=r.guide
     r.guide=(sentido,p,i,s)=>fn(p[i][0],p[i-1][0],p[i+1][0],p,i)??anterior?.(sentido,p,i,s)??0
   }
 }
 guia([pedrera,586081336],(x,a,b)=>{
   if(x===-104.9&&b===-95.8&&a===-98.5)return [-101.07,-1859.48]
   if(x===-104.9&&a===-95.8&&b===-98.5)return [-103.52,-1861.54]
 })
 guia([termal,bolsa],(x,a,b)=>{
   if(x===46.1&&a===41.18&&b>46.1)return [46.49,-1840.43]
 })
 guia([71810132,termal,puente,586081337],(x,a,b,p,i)=>{
   if(x===15.7&&a===10.9&&b<15.7)return [13.05,-1792.94]
   if(x===15.7&&a===20.5&&b===10.9)return [17.41,-1797.57]
   if(x===10.9&&p[i-2]?.[0]===20.5)return [11.77,-1798.27]
   if(x===9.6&&a===10.9)return [10.26,-1799.36]
 })
 guia([bifurca,costa[0]],(x,a,b,p,i)=>{
   if(x===-9.84&&b===-11.8&&p[i+2]?.[0]===.2)return [-10.54,-1757.04]
   if(x===-11.8&&a===-9.84&&b===.2)return [-6.78,-1751.59]
 })
}

// Los dos pares de ramales separados no se usan como glorietas.
// V13–16. El tráfico que baja de Orpesa ya ha tenido su desvío al
// puente. El GPS del jugador conserva todos los giros permitidos.
export function trafico(plan){
 const r=id=>plan.runs.get(id)
 for(const id of [1499723753,519121768,71810141,586081337])r(id).walkSide=1
 r(bolsa).walkSide=0
 r(costa[0]).hold=11.97
 r(costa[0]).turn={node:[-11.8,-1748.6],accept:id=>id===839714417}
 r(bifurca).turn={node:[-11.8,-1748.6],accept:id=>id===839714417}
 r(enlace).turn={node:[3.9,-1776.7],accept:id=>id===puente}
 r(71810141).turn={node:[9.6,-1797.3],tangent:[8.99,-1795.96],accept:id=>id===71810132}
 r(586081337).turn={node:[-3.9,-1808.6],tangent:[-3.13,-1809.98],accept:id=>id===pedrera}
 r(pedrera).turn={node:[-3.9,-1808.6],tangent:[-4.45,-1807.02],accept:id=>id===71810141}
 r(71810132).turn={node:[15.7,-1793.9],tangent:[12.27,-1793.13],accept:id=>id===puente}
 r(termal).hold=9.81
 r(termal).turn={node:[15.7,-1793.9],tangent:[15.74,-1796.34],accept:()=>true}
 r(puente).turn={node:[15.7,-1793.9],tangent:[17.06,-1794.08],accept:(id,z)=>id===termal||z>.7}
 r(71810132).lane=f=>f?1.54:1.75
 r(puente).lane=()=>1.76
 r(costa[0]).lane=()=>1.39
 r(bifurca).lane=()=>1.35
 plan.dividers=[[9.6,-1797.3]]
 plan.singleLane=[[71810132]]
 r(pedrera).turnout=e=>e.from.p[0]<=-124.2
}
