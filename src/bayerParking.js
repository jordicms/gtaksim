import {footprint,offset} from './ratlla.js'
import {dist} from './geo.js'

// PNOA MA 2024, between Plaça de l'Estació and Pont de Ferro.
// X follows the old railway. The two aisles converge near Mar.
// A single row replaces the two back-to-back rows where the lot narrows.
const near=[[-193,-141,21],[-127,-115,5],[-105,-84,8],[-71,-46,10],[-36,19,21],[30,47,7]]
const south=[[-193,-141,21],[-128,-84,17],[-71,-46,10],[-36,-24,5]]
const longitudinal=[[-186,-143,8],[-126,-115,2],[-103,-86,3],[-69,-45,4],[-34,-7,5],[2,13,2],[31,47,3]]
const reserve=new Set(['0:-193:3','0:-71:9','0:-36:14','1:-193:0','2:-193:1'])

// Dos visitas llegan a pie a este cordón: la plaza de al lado queda libre, no la siguiente.
const llegadas=[[-856.85,-370.1],[-853.07,-333.87]]

// Eje de la franja de césped entre el cordón y la primera fila en batería. Pasada la
// última plaza se arrima al paseo: el carril del aparcamiento pasa a medio metro.
export const levante=x=>x>50?15.75:15.75+.0198*x

export function carPark(sites,obstacles,parked){
 const bays=[],filled=[],rows=[]
 const origin=sites.paseo
 function line(level,segments,base,slope,depth,density){
   const parallel=level===4,dir=Math.atan(slope)
   for(const [a,b,n] of segments){
     const u=(a+b)*.5,p=offset(origin,u,base+slope*u)
     p[2]-=dir
     const span=(b-a)/Math.cos(dir),step=span/n
     const section={p,span,step,n,depth,level}
     rows.push(section)
     for(let i=0;i<n;i++){
       const q=offset(p,step*(i+.5)-span*.5,0)
       const key=level+':'+a+':'+i
       const code=Math.abs((level+1)*89+(i+1)*181+a*17)
       const accessible=reserve.has(key)
       const idle=accessible||((code*code*13+37*code+level*5)%109)>=density
       bays.push({q,step,depth,level,accessible,key})
       if(idle||mapCrossing(q)||llegadas.some(p=>dist(q,p)<2.8))continue
       const back=(code%3===0)!==(level===1)
       q[2]+=(parallel?Math.PI*.5:0)+(back?Math.PI:0)
       const vehicle={p:q.slice(0,2),a:-q[2],seed:((code*47+11)%107)/107,v:0,parked:true,perez:true}
       parked.push(vehicle)
       obstacles.push({p:footprint(q,1.91,4.52),parked:true,bayer:'parking'})
       filled.push(vehicle)
     }
   }
 }
 // Keep both ends of each zebra visible from a turning car.
 const paths=[[-132.5,21.4],[-133.1,35.9],[-41.1,23.2],[-41.1,37.7],[16.9,11.1]]
 function mapCrossing(p){
   return paths.some(([x,z])=>dist(p,offset(origin,x,z))<4.53)
 }
 line(0,near,18.632,.01972,4.74,46)
 line(1,south,28.647,.01972,4.691,32)
 line(2,south,33.338,.01972,4.691,29)
 line(3,[[-21,19,15],[30,47,7]],30.44,.0046,4.82,46)
 // En las fotos de 2024 el cordón junto al paseo está casi lleno.
 line(4,longitudinal,14.205,.01985,2.053,74)
 return {rows,bays,filled}
}
