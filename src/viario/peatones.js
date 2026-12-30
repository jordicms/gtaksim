import {clamp,dist,move,yaw} from '../geo.js'
import {centre as turningCentre} from '../corte.js'
import {lotPoint} from './sections.js'
import {edge,opening,outer} from './curbs.js'
import {responde} from '../trazado/cinta.js'

// People on a one-way street can use either footway. Preserve the same
// side across changes in parking depth. A street with no footway is shared.
export function pedestrianLines(runs,torreon,blocked,closures){
 const lines=[],cerrado=closures&&responde(()=>closures)
 for(const r of runs.values())for(const k of [-1,1]){
   if(r.walkSide!=null&&k!==r.walkSide)continue
   if(r.kind==='lot'||r.kind==='aisle'&&k<0||r.kind==='peris'&&k<0||r.id===223025593||r.kind==='head'&&k<0)continue
   let strip=[]
   function finish(){
     if(strip.length>6)lines.push(strip)
     strip=[]
   }
   for(let s=1.5;s<r.length-1.5;s+=1.46){
     if(opening(r,s,k)||r.kind==='alameda'&&s>r.length-5.3){finish();continue}
     const d=edge(r,s,k),outside=outer(r,s,k)
     let width=d
     if(outside){
       // A continuous pedestrian line, even in front of empty bays.
       for(const b of r.bays)if(b.k===k)width=Math.max(width,r.w/2+(b.inset||0)+b.width)
       width+=clamp((outside-width)*.65,.42,2.1)
       // Between the plane trees and the municipal pool hedge.
       if(k<0&&r.kind==='high'&&s>136&&s<204)width=5.26
     }else width=r.kind==='alameda'?1.2:d-(r.walkSide?.32:.49)
     // Un cierre medido puede entrar en la banda inferida. El peatón
     // se acerca al eje hasta librarlo. En una calle sin acera comparte
     // la calzada. Si no cabe, el itinerario se corta.
     if(closures){
       while(width>.3&&cerrado(...r.at(s,k*width),.46))width-=.1
       if(cerrado(...r.at(s,k*width),.46)){finish();continue}
     }
     strip.push(r.at(s,k*width))
   }
   finish()
 }
 // Keep pedestrians on the mapped bridge, timber walk and beach links
 // when the player is by the sea, and on the central path at la Corte.
 for(const path of torreon?.paths??[])lines.push(path.p)
 if(runs.has(1075174454))lines.push([lotPoint(-13.3,0),lotPoint(16,0)])
 if(!blocked)return lines
 // Do this once with the local spatial index. Walkers still check for a
 // moved car as they step. Never pick an isolated spawn between two pits.
 const clear=[]
 let a,d,angle,n
 // Los cuatro pasos que hay desde el punto `i` hasta el siguiente.
 const libre=responde(()=>(x,z,i)=>{
   for(let step=0;step<4;step++){
     const p=move(a,angle,d*(i+step/4)/n)
     // Three foot links in the source end on the motor ring itself.
     // End the walk above the approach instead of spawning in traffic.
     if(p[1]>142&&dist(p,turningCentre)<6.94||blocked(...p,.39))return false
   }
   return true
 })
 for(const line of lines){
   let part=[]
   function finish(){
     if(part.length>=7)clear.push(part)
     part=[]
   }
   for(let j=1;j<line.length;j++){
     const b=line[j]
     a=line[j-1];d=dist(a,b);angle=yaw(a,b)
     n=Math.max(1,Math.ceil(d/1.49))
     for(let i=0;i<n;i++){
       const q=move(a,angle,d*i/n)
       if(libre(q[0],q[1],i))part.push(q)
       else finish()
     }
   }
   finish()
 }
 return clear
}
