import {buildingIndex,dist,move,rect,roza} from '../geo.js'
import {trips} from '../trips.js'
import {venues} from '../venues.js'
import {approachTomas,tomasDoors} from '../santTomas.js'
import {footprint} from '../ratlla.js'
import {quedaLibre} from '../calleviva/libres.js'
import {arrimado,cierraElPaso} from '../calleviva/estrechos.js'
import {trafficModel} from '../vehicles.js'
import {correCoche,dejoCoche} from './corridos.js'
import {edge} from './curbs.js'
import {inA,lotPoint,lotAngle} from './sections.js'
import {responde} from '../trazado/cinta.js'

// Protect the prescribed arrivals, entrances and the full pedestrian sweep,
// including the long crossing across the two carriageways of Peris.
// `local`: si un volumen toca el lote, cuando quien llama ya lo tiene apuntado.
export function reservations(map,obstacles,plan,fronts,inside=inA,local=o=>o.p.some(q=>inside(...q))){
 const inA=inside
 // Street and shop arrival pins are *derived* from the obstacle index.
 // Feeding those pins back into the index changes the next bake.
 const arrivals=trips.filter(t=>!t.street&&!t.shop&&t.walk&&inA(...t.walk)).map(t=>({p:rect(...t.walk,1.02,1.02)}))
 // These prescribed approaches (including Femavi) predate the trip
 // directory. Use the fixed door frames, not a previous generated pin.
 for(const id of Object.keys(tomasDoors)){
   const p=approachTomas(id)
   if(inA(...p))arrivals.push({p:rect(...p,1.02,1.02)})
 }
 // Indoor visits have their own door coordinates, independent of trips.
 for(const {door} of venues)if(inA(...door))arrivals.push({p:rect(...door,2.46,2.46)})
 const walks=plan.marks.map(m=>[move(m.p,m.a,0,-m.from),move(m.p,m.a,0,m.far)])
 const driveways=plan.gates.map(g=>[g.door,plan.runs.get(g.id).at(g.s),g.width/2])
 const pasos=[...walks.map(([a,b])=>({a,b,w:1.66,extra:0})),...driveways.map(([a,b,w])=>({a,b,w,extra:.16}))]
 const ocupado=responde(()=>{
   const solid=buildingIndex([...map.buildings.filter(local),...obstacles.filter(local),...fronts,...arrivals])
   return (x,z,r)=>{
     if(!inA(x,z)||solid(x,z,r))return true
     for(let i=0;i<pasos.length;i++){const o=pasos[i];if(roza(x,z,o.a,o.b,r+o.w+o.extra))return true}
     return false
   }
 })
 return (p,r)=>ocupado(p[0],p[1],r)
}

export function park(plan,map,parked,obstacles,reserved){
 const slots=[]
 // Los puntos fijos donde aparece el coche del jugador quedan libres.
 const llegadas=trips.filter(t=>!t.street&&!t.shop&&t.point).map(t=>t.point)
 function record(slot,compact,libre=false,visto=false){
   const {p,a,id,k,s,row=0}=slot
   // A gate added at the station must not reshuffle the cars at the beach.
   // El que se corre ante una puerta conserva su modelo y su pintura.
   const i=10000+Math.round((slot.de??s)*10+row*100)+k*291
   slot.occupied=visto||!slot.blue&&!libre&&(i*47+id)%13<7
   slots.push(slot)
   if(!slot.occupied)return
   const seed=((i*43+11)%97)/97*(compact?.47:.98)
   const [l,w]=trafficModel(seed).size
   parked.push({p,a,v:0,parked:true,viario:true,seed})
   obstacles.push({p:footprint([...p,-a],2*w,2*l),parked:true,viario:'parking'})
 }
 // Si en `sitio` se puede aparcar.
 let sitio
 const vale=responde(()=>()=>{
   const {r,k,s,en,p,a,oblique,across,visto,fila}=sitio
   if(map.crossings.some(q=>Math.abs(p[0]-q[0])<4.5&&dist(p,q)<4.5))return false
   const along=oblique?1.52:2.17
   if([p,move(p,a,along),move(p,a,-along)].some(q=>reserved(q,.98)))return false
   if(quedaLibre(r.id,k,s)||visto&&cierraElPaso(fila))return false
   if(visto&&llegadas.some(q=>dist(p,q)<5&&roza(...q,move(p,a,2.1),move(p,a,-2.1),2.35)))return false
   const hueco=oblique?2.89:across?2.3:5.31
   if(dejoCoche(...fila.slice(0,2),hueco)||parked.some(v=>Math.abs(p[0]-v.p[0])<hueco&&dist(p,v.p)<hueco))return false
   return !r.cuts.some(c=>c.k===k&&Math.abs(c.s-en)<c.width/2+2.55)
 })
 for(const r of plan.runs.values())for(const {lo,hi,width,k,type,inset=0} of r.bays){
   if(type==='existing'||type==='bus'||r.id===23911143)continue
   // 'across': batería a 90°, medida en lotes posteriores.
   const oblique=type==='angle',across=type==='across',step=oblique?3.08:across?2.5:5.86
   const start=lo+(r.kind==='tirant'?10.9:0)
   const end=hi-(r.id===97410879?9.12:0)
   // 'visto': fila contada en la ortofoto, coche a coche. Salen todos, aunque el
   // tramo anotado sea el del coche y no el de una plaza entera.
   const visto=type==='visto',n=visto?Math.max(1,Math.round((end-start)/5.3)):Math.floor((end-start)/step)
   const cada=visto?Math.max(5.36,(end-start)/n):(end-start)/n
   for(let j=0;j<n;j++){
     const de=(start+end)/2+(j-(n-1)/2)*cada
     // The front corner of a car exiting the square sweeps the opposite
     // kerb at Querol. Leave a gap facing the mouth of that arm.
     if(r.id===24011190&&Math.abs(de-r.chain(-41.3))<3.49)continue
     if(r.id===169409381&&de>89&&de<96)continue // recycling, north of the bus stop
     if(r.id===467794289&&k<0&&de>52)continue
     const linea=r.w/2+inset+width,fila=r.at(de,k*(linea-width/2))
     const corre=correCoche(...fila.slice(0,2)),s=de+corre
     // La fila va recta por el punto más estrecho. Donde así no cabe otro coche, este se
     // arrima a su bordillo.
     const orilla=visto&&arrimado(fila)?Math.min(linea+.6,Math.max(linea,Math.min(...[-2.4,-1.2,0,1.2,2.4].map(t=>edge(r,Math.min(r.length,Math.max(0,s+t)),k))))):linea
     const d=k*(orilla-width/2),p=r.at(s,d),axis=r.angle(s)
     const reverse=!map.roads.find(o=>o.id===r.id).one&&k<0
     const angle=oblique?(reverse?1:k)*.977:across?(reverse?-k:k)*Math.PI/2:0
     const a=axis+(reverse?Math.PI:0)+angle
     sitio={r,k,s:de,en:s,p,a,oblique,across,visto,fila}
     if(!vale(p[0],p[1]))continue
     // A space must be usable even if it is empty in this session.
     record({id:r.id,p,a,s,k,...(corre?{de}:{}),axis,angle,width,step:(end-start)/n,...(type==='pmr'?{blue:true}:{})},oblique||across||width<1.98,type==='libre',visto)
   }
 }
 // Public car park, not the private supermarket forecourt. The blue
 // reserve occupies the eastern end of the outer southern row.
 if(plan.runs.has(1075174454)){
   for(const [v,start,count,step,blue] of [[-13.98,-10.65,10,2.4],[-4.18,-13.35,11,2.41],
     [4.18,-13.35,11,2.41],[13.98,-19.7,10,2.4],[13.98,4.3,2,3.37,true]]){
     const angle=Math.sign(v)*(Math.abs(v)>8?1:-1)*Math.PI/2,a=lotAngle+angle
     for(let j=0;j<count;j++){
       const s=start+(j+.5)*step,p=lotPoint(s,v)
       if([p,move(p,a,1.48),move(p,a,-1.48)].some(q=>reserved(q,.96)))continue
       record({id:1075174454,p,s,a,k:Math.sign(v),axis:lotAngle,angle,width:4.71,step,blue,row:v},true)
     }
   }
 }
 plan.slots=slots
}

export function parkingLines({viario,strip,paint,asphalt,paving}){
 if(viario.runs.has(1075174454)){
   const band=(layer,u,t,v,w,y,c)=>strip(layer,lotPoint(u,v),lotPoint(t,v),w,0,y,c)
   // Divide the broad apron into narrow strips to follow the local slope.
   for(let j=0;j<8;j++){
     const x=-20.13+j*4.235
     band(asphalt,x,x+4.245,0,32.62,.002,'#efefed')
   }
   band(paving,-13.8,16.24,0,3.16,.083,'#e1e2d6')
   band(paving,-13.8,16.24,0,1.67,.09,'#c27c72')
   for(const k of [-1,1])band(paving,-13.8,16.24,k*1.52,.12,.099,'#fdfbf4')
 }
 for(const {p,axis,angle,width,id,s,step,blue,row} of viario.slots){
   if(blue){
     strip(paint,move(p,axis,-step/2),move(p,axis,step/2),width,0,.022,'#5089b8')
     const q=(u,d)=>move(p,axis-Math.PI/2,u,d)
     const mark=(a,b,w=.094)=>strip(paint,a,b,w,0,.041,'#f8f6e8')
     const arc=i=>move(q(-.17,-.16),.69+i*.31,.51)
     for(let i=3;i<19;i++)mark(arc(i),arc(i+1))
     mark(q(.72,-.18),q(-.09,-.065))
     mark(q(.8,-.25),q(.79,-.08),.185)
     mark(q(.3,-.13),q(.3,.36))
     mark(q(-.08,-.09),q(-.08,.41))
     mark(q(-.08,.38),q(-.53,.61))
   }
   if(!angle)continue
   // Las tres primeras plazas de la estación son de la policía local.
   const policia=id===586081313&&row===undefined&&s<31.5
   if(policia)reserva(strip,paint,p)
   const dx=Math.abs(width/2/Math.tan(angle)),sign=Math.sign(angle)
   for(const k of [-1,1]){
     const shift=k*step/2
     if(k>0&&viario.slots.some(v=>v.id===id&&v.row===row&&Math.abs(v.s-s-step)<.02))continue
     const a=move(p,axis,shift-dx,-sign*(width/2-.06))
     const b=move(p,axis,shift+dx,sign*(width/2-.06))
     strip(paint,a,b,.101,0,.033,policia?'#dcb03f':'#fffbed')
   }
 }
}

// POLICIA en amarillo, a la boca de la plaza y de cara a la calzada.
const trazos={P:[[0,0],[0,1],[1,1],[1,.5],[0,.5]],O:[[0,0],[0,1],[1,1],[1,0],[0,0]],L:[[0,1],[0,0],[1,0]],
 I:[[.5,0],[.5,1]],C:[[1,1],[0,1],[0,0],[1,0]],A:[[0,0],[.5,1],[1,0],[.8,.4],[.2,.4]]}
function reserva(strip,paint,[x,z]){
 [...'POLICIA'].forEach((l,i)=>{
   const q=([u,v])=>[x-1.72+v*.8,z-1.98+i*.31+u*.21],g=trazos[l]
   for(let j=1;j<g.length;j++)strip(paint,q(g[j-1]),q(g[j]),.08,0,.045,'#dcb03f')
 })
}
