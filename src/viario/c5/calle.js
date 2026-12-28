import {move,yaw} from '../../geo.js'
import {sendas,pisoSenda,dibujaSendas} from '../viaVerde.js'
import {roadStop} from '../markings.js'
import {marcasLote} from '../marcas.js'
import {edge,opening,rise} from '../curbs.js'
import {pinar,corona} from './isla.js'

const gran=866472329,sur=343272066,barcelona=625615133,bau=24030582
const vell=24030683,sirera=329262084,patio=329262086,serra=600436503,mar=694118969
const crema={color:'#f0dfc6',ink:'#b26456',step:4.7}
const rojo='#95696a',blanco='#fffdf2',ocre='#f1c12d'

// En las dos bajadas se enlaza con la plataforma ya existente de
// villas.js, a 5,27 m de su eje. La senda termina al encontrar la acera.
function enlaces(map){
 return map.roads.filter(t=>[24030626,24030674,24034433].includes(t.id)).map(t=>{
   const p=t.p.map(q=>[...q])
   const arena=t.id===24030626,bisbe=t.id===24030674
   const recorta=(i,j,d)=>p[i]=move(p[i],yaw(p[i],p[j]),d)
   if(bisbe)recorta(0,1,5.36)
   else recorta(0,1,5.15)
   if(!bisbe&&!arena)recorta(p.length-1,p.length-2,5.36)
   return {id:t.id,p,arena,bisbe,w:arena?1.87:bisbe?7.1:2.72}
 })
}

export function configura(plan,map){
 const {runs}=plan
 for(const r of runs.values()){
   if([gran,sur,barcelona,vell,sirera,mar,bau,serra].includes(r.id))r.lit=true
   if([gran,sur,barcelona].includes(r.id)){
     r.tiles=crema
     r.divider=true
     r.guide=()=>r.w/4
   }
   if([serra,mar].includes(r.id))r.tiles={color:rojo}
   if([sirera,bau,vell].includes(r.id))r.tiles={color:'#d2ceca'}
   if(r.id===sirera){
     r.stop=r.at(r.chain(-473.7))
     r.turn={node:[-477.9,-930],only:gran,tangent:move(r.stop,r.angle(r.length),2.29,.19)}
   }
   if(r.id===patio||r.id===mar)r.lane=()=>0
 }
 pisoSenda(plan,[...enlaces(map),...sendas(plan)])
}

export function elementos(f){
 const {run,row,sign,place,add}=f
 const a=run(gran),b=run(barcelona),c=run(bau),v=run(vell),m=run(sirera)
 if(!a||!b)return
 pinar(f)
 // Jaume I, refugio de bus, alineaciones visibles por el cerramiento.
 row(a,-1,.49,'lamp',[-950,-985.6,-1007])
 row(a,1,.46,'lamp',[-945,-981.5])
 row(run(sur),1,.48,'lamp',[-917])
 sign(a,-969,3.98,'cross')
 // Maceta blanca con yuca al pie del paso de tierra (noviembre de 2024).
 place(c,-906.6,-2.1,'planter','yuca')
 sign(a,-972.8,-3.98,'cross',true)
 sign(a,-1012.2,3.97,'cross')
 place(a,-1010.2,4.76,'litter')
 sign(a,-1006.3,6.03,'bus')
 place(a,-937.2,4.51,'recycle')
 row(b,-1,.54,'lamp',[-920,-956,-988,-1019])
 row(b,1,.44,'litter',[-970.2,-1012])
 for(const z of [-972,-1014.4]){
   sign(b,z,3.93,'cross')
   sign(b,z-3.85,-3.92,'cross',true)
 }
 for(const z of [-981,-984.3,-987.6,-990.9])place(b,z,4.12,'bollard','stone')
 for(const [k,filas] of [[-1,[-915,-928,-940,-952,-964,-982,-992,-1001]],[1,[-927,-944,-959,-965,-981.4,-997,-1006]]]){
   for(const z of filas)place(b,z,k*4.86,'pine',6.82+Math.sin(z)*.86)
 }
 // El solar de Mas de Sirera conserva los claros entre grupos de coches.
 row(m,1,.34,'peg',[-393,-396.2,-399.4,-402.6,-405.8,-409,-412.2,-415.4,
   -418.6,-421.8,-427,-430.2,-433.4,-436.6,-439.8,-443,-446.2,-449.4,-452.6,-458.2,-461.4,-464.6,-467.8],'verde')
 sign(m,-472.9,2.1,'stopNoLeft')
 sign(m,-472.85,-1.97,'closed',true)
 row(m,1,.49,'lamp',[-424,-455])
 place(m,-425,2.18,'litter')
 for(const [x,z,h] of [[-239,-922,7.2],[-260,-919.6,8.2],[-294,-910,8.6],[-322,-907.1,7.1],[-344,-904,7.8]])add('pine',[x,z],z,h)
 // El eje de la puerta de Finca Los Pinos debe quedar libre.
 row(v,1,.54,'lamp',[-1062.4,-1038,-999,-967.8,-940,-915])
 sign(v,-966.4,2.41,'cross')
 place(v,-951.7,3.04,'recycle')
 row(c,1,.46,'lamp',[-917,-951,-986,-1020,-1053])
 for(const z of [-909,-1010.4,-1059.8])sign(c,z,2.18,'cross')
 sign(c,-1057.2,2.48,'noLeft')
 place(c,-1016.7,2.81,'container')
 place(c,-1018.6,2.87,'container')
 row(run(serra),-1,.24,'lamp',[-186])
 place(run(mar),-119,-3.06,'lamp')
 for(const n of [-119.6,-118.4])place(run(mar),n,-2.86,'bollard')
}

export function dibuja(view){
 marcasLote(view)
 const {viario,paint,paving,gravel,strip}=view
 const run=id=>viario.runs.get(id)
 if(!run(gran))return
 corona(view)
 const line=(p,q,w=.12,color=blanco,h=.041)=>strip(paint,p,q,w,0,h,color)
 function banda(r,s,t,d,w,color=blanco,h=.041,layer=paint){
   const n=Math.max(1,Math.ceil(Math.abs(t-s)/2.4))
   for(let j=0;j<n;j++){
     const a=s+(t-s)*j/n,b=s+(t-s)*(j+1)/n
     strip(layer,r.at(a,d),r.at(b,d),w,0,h,color,.006)
   }
 }
 const ejes=(r,d,desde,hasta)=>{
   let s=desde
   for(const m of [...r.marks].sort((a,b)=>a.s-b.s)){
     if(m.s<desde||m.s>hasta)continue
     if(m.s-s>2.27)banda(r,s,m.s-2.27,d,.12)
     s=m.s+2.27
   }
   if(hasta>s)banda(r,s,hasta,d,.12)
 }
 const a=run(gran),b=run(barcelona),u=run(sur)
 for(const d of [-.135,.135]){
   ejes(u,d,0,u.length-4.1)
   ejes(a,d,4.5,a.length)
 }
 for(const [r,s,t] of [[u,u.length-4.1,u.length],[a,0,4.5]]){
   banda(r,s,t,.135,.12)
   for(let j=s;j<t;j+=2.11)banda(r,j,Math.min(j+1.04,t),-.135,.12)
 }
 for(const q of a.bays)if(q.type==='bus'){
   const n=7,step=(q.hi-q.lo)/n
   for(let j=0;j<n;j++){
     const s=q.lo+j*step
     line(a.at(s,j%2?3.43:5.21),a.at(s+step,j%2?5.21:3.43),.14,ocre)
   }
 }
 ejes(b,0,0,b.chain(-989))
 for(let s=b.chain(-990);s<b.length-2;s+=5.84){
   if(b.marks.every(m=>Math.abs(s+1-m.s)>3.4))line(b.at(s),b.at(s+2),.12)
 }
 for(let s=0;s<b.length-1;s+=1.09)for(const k of [-1,1]){
   if(opening(b,s,k)||rise(b,s,k)<.103)continue
   const d=k*(edge(b,s,k)+.09)
   line(b.at(s,d),b.at(s+1.09,d),.18,Math.round(s/1.09)%2?'#38393b':blanco,.126)
 }
 // El extremo tupido de Mas de Sirera no tiene acera pavimentada.
 const m=run(sirera)
 banda(m,3,m.length-4,-1.52,.11,ocre)
 const ang=m.angle(m.chain(m.stop[0]))
 line(move(m.stop,ang,0,-1.62),move(m.stop,ang,0,1.63),.36)
 roadStop(line)(move(m.stop,ang,-2.14),ang,1.16)
 for(const id of [vell,patio]){
   const r=run(id)
   for(const k of id===vell?[-1]:[-1,1]){
     for(let s=.2;s<r.length-1;s+=1.32){
       const w=id===vell?(r.at(s)[1]< -943?5.02:2.28):Math.max(1.09,edge(r,s,k)-r.w/2)
       if(!opening(r,s,k))banda(r,s,Math.min(s+1.34,r.length),k*(r.w/2+w/2),w,id===vell?'#8d857a':'#b7a283',.009,gravel)
     }
   }
 }
 const v=run(serra),r=run(mar)
 banda(v,v.chain(-204),v.length-4.9,v.w/2,.116)
 banda(v,0,v.chain(-206),v.w/2,.105)
 banda(v,v.chain(-206),v.length-5.3,-4.1,1.26,'#d7cfc4',.03,paving)
 for(const k of [-1,1])banda(r,0,r.length-4.9,k*r.w/2,.124)
 banda(r,0,r.length-4.9,0,.25,'#b3aea2',.023,paving)
 for(let s=0;s<r.length-5;s+=.53)line(r.at(s,-.117),r.at(s,.117),.022,'#625f5c',.033)
 // Figuras blancas en ambas bandas de paso, no son carriles bici.
 for(const k of [-1,1])for(const s of [7,29.4]){
   const p=r.at(s,k*2.9),a=r.angle(s)+(k<0?Math.PI:0)
   const part=(x,y,u,t,w=.086)=>line(move(p,a,x,y),move(p,a,u,t),w,blanco,.044)
   part(.38,0,.44,0,.16);part(.27,0,-.16,0,.136)
   part(-.13,0,-.49,-.18);part(-.13,0,-.49,.18)
   part(.18,0,.05,.22);part(.18,0,-.02,-.22)
 }
 dibujaSendas(view)
}
