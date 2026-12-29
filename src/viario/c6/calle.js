import {dist,move,yaw} from '../../geo.js'
import {marcasLote} from '../marcas.js'
import {parkingLines} from '../parking.js'
import {roadArrow,roadStop,roadCycle} from '../markings.js'
import {dibujaGlorietas} from '../glorieta.js'
import {dibujaSendas,sendas,pisoSenda} from '../viaVerde.js'
import {edge,opening,rise} from '../curbs.js'
import {glorietas,compartida,pretiles} from './secciones.js'
import {medianas} from './medianas.js'

const subida=866472331,bajada=751103977,alto=839714414,tirado=772875471
const juan=1017019713,vuelta=71810126,barcelona=866472330,bau=24030582
const bisbe=[597036556,24030673,600436503]
const fuster=[subida,bajada,alto]
const claro={color:'#ded2ba',ink:'#b17762',step:4.7}
const acera={color:'#c58973',ink:'#f0dfc7',step:5.82}
const blanco='#fdfbef',amarillo='#efbb34'
const corta=(p,d)=>move(p[0],yaw(...p),d)
export function configura(plan){
 const {runs,footpaths}=plan
 pretiles(runs)
 compartida(runs.get(24883584))
 for(const r of runs.values()){
   if(![24883584,24883581,1122043821,24030819,329262092,24883526,222650001].includes(r.id))r.lit=true
   if(fuster.includes(r.id)||[juan,vuelta,751103984,751103976,tirado].includes(r.id))r.tiles=acera
   else if(bisbe.includes(r.id))r.tiles={color:'#95696a'}
   else if(r.id===barcelona)r.tiles={...claro,band:'#b5765f'}
   else r.tiles={color:'#cecbc4'}
   if(r.id===bajada)r.turn={node:[-643.9,-1135.5],only:bajada}
   if(r.id===329262088)r.stop=r.at(r.chain(-397.44))
 }
 // La prioridad se adquiere en la boca de la glorieta. Los nodos de
 // la cuña a Barcelona y los cuatro de Tirado no almacenan otra fila.
 // El último tramo de Juan Carlos I y el lateral meridional de
 // Vila-roig son una sola calle estrecha en curva entre dos cruces.
 plan.singleLane=[[71810126,1231576550]]
 plan.junctions=[
   [[-474.8,-1095.4],[-471.2,-1090.2],[-480.4,-1087.8],[-481.2,-1086.6]],
   [[-641.6,-1144.9],[-643.9,-1135.5]]
 ]
 const links=sendas(plan)
 const playa=footpaths.get(24034434)
 links.push({id:24034434,p:[corta(playa,5.14),corta([...playa].reverse(),5.33)],w:2.27})
 links.push({id:1122043819,p:footpaths.get(1122043819),w:1.55,arena:true})
 for(const id of [772875472,839714412,891004494]){
   const p=footpaths.get(id)
   links.push({id,p:[corta(p,1.78),corta([...p].reverse(),1.78)],w:3.64})
 }
 pisoSenda(plan,links)
}

export function elementos({run,add,row,place,sign}){
 const sub=run(subida),baj=run(bajada),o=run(alto),tir=run(tirado)
 const mar=run(bau),av=run(barcelona)
 // Juan Carlos I. El tejido a la derecha del paseo arranca a la
 // altura del merendero. El parque central se dibuja en medianas.js.
 add('pine',[-740.76,-1224.16],.5,9.12)
 for(const [x,z] of [[-742.94,-1212.89],[-736.15,-1201.65],[-732.6,-1188.27],[-731.2,-1175.1],
    [-744.8,-1139.5],[-755.1,-1132.1],[-768.74,-1127.1],[-780.2,-1124.7]])add('tree',[x,z],.41,'small')
 for(const [x,z] of [[-748.9,-1214.8],[-742.54,-1187.1],[-734.4,-1173.27],[-750.13,-1140.2],[-782.06,-1129.4]])add('lamp',[x,z],.41)
 for(const k of [-1,0,1])add('peg',[-742+k*1.04,-1162.84],0,'verde')
 for(const x of [-751.34,-750.05])add('peg',[x,-1210.59],.7,'amarillo')
 sign(run(24031178),-1254.4,-1.92,'priority',true)
 sign(o,-731.6,4.52,'closed',true)
 // Conde Bau 10, vista pública de noviembre de 2024: un poste de madera del tendido,
 // dos contenedores y dos macetones donde no se aparca. Sigue en ../c7/elementos.js.
 place(mar,-1255,3.95,'mast','madera')
 for(const z of [-1254.5,-1256.3])place(mar,z,2.752,'container','gray')
 for(const z of [-1252.1,-1257.1])place(mar,z,-2.95,'planter')
 row(run(vuelta),1,.47,'lamp',[-1235.3])
 row(run(vuelta),1,.178,'lamp',[-1256.5])
 // Dos filas de arbolado joven. Los claros corresponden a pasos y vados.
 row(sub,1,.51,'tree',[-509.6,-517.2,-524.1,-532.65,-540.4,-548.9,-556.7,-565.5,-574.1,-581.57,-590.2,-598.8,-607,-615.3,-623.4,-631.6],'small')
 row(baj,1,.51,'tree',[-718,-709.63,-701.16,-692.69,-684.22,-675.9,-667.65,-648.1,-637.26,-628.42,-619.7,-611.37,-603.35,-594.54,-585.76,-576.7,-568.5,-560.16,-551.21,-542.9,-534.57,-525.62,-516.86,-508.06],'small')
 row(o,1,.51,'tree',[-717.57,-709.44,-701.16,-692.3,-684.1,-675.6,-666.7,-659.2],'small')
 row(o,1,.44,'lamp',[-722.8,-688.74,-660.91])
 row(sub,1,.44,'lamp',[-634.33,-602.61,-571.73,-538.75,-506.78])
 row(baj,1,.42,'lamp',[-717,-683.15,-648.67,-615.2,-582.6,-550.6,-517.47,-491.2])
 for(const [r,x] of [[sub,-511.1],[baj,-712.5],[baj,-497.85],[o,-657.93]])place(r,x,4.48,'litter')
 for(const [r,x] of [[sub,-497.34],[o,-649.9],[o,-724.36],[baj,-732.12],[baj,-657.2],[baj,-504.81]])sign(r,x,4.26,'cross')
 sign(sub,-505.85,4.3,'parking')
 for(const [i,x] of [-513.3,-511.4,-509.4,-507.5].entries())place(baj,x,2.88,i===3?'recycle':'container')
 place(baj,-650.3,2.66,'container')
 for(const x of [-640.8,-639.4])place(baj,x,-2.61,'peg','amarillo')
 sign(baj,-638,-4.27,'straight')
 row(tir,-1,.45,'lamp',[-1210.6,-1183.4,-1156])
 place(tir,-1223.5,-2.15,'litter')
 for(const n of [-1218,-1157.4])sign(tir,n,2.33,'cross')
 row(run(24031178),-1,.36,'lamp',[-1221.7,-1252.7])
 row(run(24031176),1,.45,'lamp',[-444.4,-481.2,-516.71,-553.4,-588.4,-626.6,-650.3])
 row(run(24031176),-1,.55,'lamp',[-502.8,-636.66])
 // Plano inclinado de los laterales de Vila-roig.
 place(run(1231576550),-674.9,1.647,'lamp')
 place(run(1553629396),-1257.01,1.712,'lamp')
 // Barcelona. Aceras listadas, alcorques y bolardos de hormigón.
 for(const k of [-1,1]){
   row(av,k,.52,'lamp',k<0?[-1138.8,-1176.3,-1204.3,-1238.5]:[-1149.6,-1187.6,-1218.7,-1250.6])
   row(av,k,.68,'litter',k<0?[-1141,-1231.8]:[-1227.4])
   for(const z of [-1143.2,-1240.3])sign(av,z+2.34*k,k*3.92,'cross',k<0)
 }
 sign(av,-1205.3,-3.93,'noLeft',true)
 place(av,-1221.4,4.18,'container')
 for(const z of [-1215,-1218.4,-1224.4,-1230.54])place(av,z,3.98,'bollard','stone')
 row(av,-1,.53,'tree',[-1167,-1185,-1194,-1200.7,-1226.66,-1247,-1257],'plane')
 row(av,1,.53,'tree',[-1146.8,-1158.6,-1175.7,-1189.2,-1214.44,-1237.2],'plane')
 place(run(751103984),-1097,2.6,'lamp')
 place(run(751103976),-476.8,2.98,'tree','small')
 // De Barcelona a la explanada de las pistas, V12–V14.
 const [a,b,c]=bisbe.map(run)
 for(const [r,x] of [[a,-436],[a,-407.7],[a,-371.2],[b,-345.4],[b,-322.72],[c,-254.4]]){
   const d=edge(r,r.chain(x),-1)+.122
   place(r,x,-d,'lamp')
   if(r!==c)place(r,x+.77,-d,'bollard')
 }
 sign(c,-283,-3.82,'cross')
 sign(c,-236.6,-3.91,'cross')
 for(const x of [-258.3,-257.6])place(c,x,-3.11,'litter')
 const val=run(329262088)
 sign(val,-396,3.71,'stop')
 place(val,-389.1,2.79,'container')
 row(val,-1,.131,'lamp',[-344.4,-377.67])
 row(run(24030818),-1,.125,'lamp',[-1123.3,-1150.12,-1178.4])
 place(run(1122043821),-253.1,2.16,'bollard')
 // Conde Bau, estacionamiento de Espadilla y paso de las Villas.
 // Pasado el extremo del frente 3361 queda libre el itinerario
 // a 0,914 m del vallado, también al rodear el último pie de luz.
 row(mar,1,.23,'lamp',[-1088,-1119.3,-1146,-1175.2,-1207.72,-1245.84])
 sign(mar,-1181.36,2.05,'cross')
 sign(mar,-1139.6,-3.67,'parking')
 place(mar,-1158,2.93,'container')
 row(run(1122043820),1,.7,'tree',[-149.2,-156.3,-163.71,-171.2],'small')
}

export function dibuja(view){
 const {viario,strip,paint,paving,asphalt,gravel}=view
 const run=id=>viario.runs.get(id)
 if(!run(bajada))return
 marcasLote(view)
 dibujaGlorietas(glorietas,view)
 medianas(view)
 dibujaSendas(view)
 const line=(p,q,w=.114,c=blanco,h=.04)=>strip(paint,p,q,w,0,h,c)
 const flecha=roadArrow(line),stop=roadStop(line)
 function banda(r,s,t,d,w,c=blanco,h=.041,base=paint){
   const n=Math.max(1,Math.ceil(Math.abs(t-s)/1.82))
   for(let j=0;j<n;j++){
     const a=s+(t-s)*j/n,b=s+(t-s)*(j+1)/n
     strip(base,r.at(a,d),r.at(b,d),w,0,h,c,.013)
   }
 }
 const reserva=(r,x,t,k)=>{
   const a=r.chain(x),b=r.chain(t),d=k*(r.w/2+.1),u=k*(r.w/2+1.94)
   banda(r,a,b,d,.099,amarillo)
   banda(r,a,b,u,.099,amarillo)
   for(const j of [a,b])line(r.at(j,d),r.at(j,u),.099,amarillo)
   const n=Math.ceil(Math.abs(b-a)/3)
   for(let i=0;i<n;i++){
     const p=a+i*(b-a)/n,q=p+(b-a)/n
     line(r.at(p,d),r.at(q,u),.106,amarillo)
     line(r.at(p,u),r.at(q,d),.106,amarillo)
   }
 }
 // Juan Carlos I. El carril bici bordea el césped, no la isleta
 // de discos verdes del centro de la rotonda.
 const ciclo=roadCycle(line)
 const pista=viario.links.find(q=>q.id===390463584).p
 for(const i of [1,4,8]){
   const a=pista[i],b=pista[i+1]
   if(!a||!b)continue
   const dir=yaw(b,a),p=move(b,dir,dist(a,b)/2)
   ciclo(p,dir,.048)
   flecha(move(p,dir,1.81),dir,0,.49,.05)
 }
 for(const id of [juan,vuelta]){
   const r=run(id)
   const t=id===vuelta?r.chain(-1215):r.length
   banda(r,0,t,-3.39,3.54,'#eeeae8',.008,asphalt)
 }
 // En Juan Carlos I la banda pintada de la vía verde queda unida
 // al asfalto exterior de la curva.
 banda(run(vuelta),2,30,-5.24,2.4,'#eeeae8',.006,asphalt)
 // Las marcas estrechas del fondo no se ofertan a turismos (V39).
 const fondo=run(juan)
 for(let s=2.14;s<15.76;s+=1.24)line(fondo.at(s,3.21),fondo.at(s,5.02),.085,amarillo)
 banda(fondo,2.14,15.78,3.15,.095,amarillo)
 reserva(run(24031178),-1215.2,-1219.85,1)
 const v=run(vuelta)
 banda(v,v.chain(-1218.7),v.length,-4.18,4.11,'#aa967d',.014,gravel)
 // En los tres pasos de Fuster el jardín acaba en una isla a ras.
 for(const id of fuster){
   const r=run(id)
   for(const m of r.marks){
     banda(r,m.s-2.22,m.s+2.22,-3.59,.78,'#b76050',.028,paving)
   }
 }
 for(const [id,n] of [[tirado,-1210.55],[tirado,-1174],[bajada,-638],[bajada,-511.1],[alto,-673]]){
   const r=run(id),s=r.chain(n)
   flecha(r.at(s),r.angle(s),0,.93)
 }
 const tir=run(tirado)
 for(const k of [-1,1])banda(tir,3.45,tir.length-5.3,k*1.41,.108)
 const vl=run(24031176)
 banda(vl,vl.chain(-610),vl.chain(-617),2.73,.143,amarillo,.128)
 // Triángulo de la salida de Tirado.
 const p=tir.at(tir.length-4.9),a=tir.angle(tir.length)
 for(const k of [-1,1])line(move(p,a,-1.76),move(p,a,0,k*.73),.148)
 line(move(p,a,0,-.73),move(p,a,0,.73),.148)
 const av=run(751103984),n=av.chain(-1100.1)
 for(const k of [0,1])flecha(av.at(n),av.angle(n),k,.97)
 // Anillo pintado y ribete hasta las primeras bocas de Barcelona.
 for(const [id,k] of [[751103984,1],[751103976,1],[751103978,1]]){
   const r=run(id)
   for(let s=.12;s<r.length-.86;s+=.93){
     if(opening(r,s,k)||rise(r,s,k)<.103)continue
     const d=k*(edge(r,s,k)+.09)
     line(r.at(s,d),r.at(s+.94,d),.18,Math.round(s/.93)%2?'#343939':blanco,.127)
   }
 }
 for(const id of bisbe){
   const r=run(id)
   banda(r,2.4,r.length-2.4,1.52,.118)
   for(const b of r.bays){
     if(b.k<0)continue
     banda(r,b.lo,b.hi,1.52+b.width/2,b.width-.05,'#89ab8f',.018,asphalt)
   }
 }
 // Repintado de plazas oblicuas y la reserva PMR de la primera cebra.
 parkingLines({...view,viario:{runs:viario.runs,slots:viario.slots.filter(q=>q.blue||bisbe.includes(q.id))}})
 for(const id of [597036556,24030673]){
   const r=run(id)
   const s=r.chain(id===597036556?-413:-329.72)
   const p=r.at(s,2.66),a=r.angle(s)
   for(const [x,y,t,d,w] of [[.38,0,.43,0,.17],[.24,0,-.15,0,.14],[-.13,0,-.5,-.17],[-.13,0,-.49,.18],[.2,0,.04,.22],[.2,0,-.03,-.21]]){
     line(move(p,a,x,y),move(p,a,t,d),w,blanco,.049)
   }
 }
 const val=run(329262088),m=val.stop,g=val.angle(val.chain(m[0]))
 line(move(m,g,0,-1.54),move(m,g,0,1.54),.32)
 stop(move(m,g,-2.14),g,1.15)
 reserva(val,-361,-365.4,1)
 const ma=run(24030818),q=ma.at(ma.length-3.74),d=ma.angle(ma.length)
 for(const k of [-1,1])line(move(q,d,-1.36),move(q,d,0,k*.62),.13)
 line(move(q,d,0,-.62),move(q,d,0,.62),.13)
 const e=run(1122043820)
 for(const k of [-1,1])banda(e,4.9,e.length-1.6,k*1.72,.112,amarillo)
 const r=run(bau)
 reserva(r,-1128.44,-1134.9,-1)
 reserva(r,-1139.31,-1146,-1)
}
