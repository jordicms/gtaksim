import {dist,move,yaw} from '../../geo.js'
import {marcasLote} from '../marcas.js'
import {parkingLines} from '../parking.js'
import {roadArrow,roadStop,roadCycle} from '../markings.js'
import {dibujaSendas} from '../viaVerde.js'
import {barcelona,baladres,bau,salida,lineaBaladres,radio,rambla} from './calle.js'
import {cierres} from './cierres.js'
import {edge,rise} from '../curbs.js'

const blanco='#f5f2e7',amarillo='#efbd3e'
export function dibuja(view){
 const {viario:b,strip,paint,paving,gravel}=view
 const run=id=>b.runs.get(id)
 if(!run(barcelona))return
 marcasLote(view)
 cierres(view)
 dibujaSendas({...view,viario:{links:b.links.filter(q=>!q.rambla)}})
 const line=(p,q,w=.112,c=blanco,h=.043)=>strip(paint,p,q,w,0,h,c)
 const stop=roadStop(line),bici=roadCycle(line),flecha=roadArrow(line)
 const banda=(r,a,t,d,w,c=blanco,h=.041,base=paint)=>{
   const n=Math.max(1,Math.ceil(Math.abs(t-a)/2.17))
   for(let j=0;j<n;j++)strip(base,r.at(a+(t-a)*j/n,d),r.at(a+(t-a)*(j+1)/n,d),w,0,h,c,.013)
 }
 const reserva=(r,a,t,k,w)=>{
   const d=k*(r.w/2+.088),m=d+k*(w-.2)
   for(const e of [d,m])banda(r,a,t,e,.115,amarillo)
   for(const s of [a,t])line(r.at(s,d),r.at(s,m),.115,amarillo)
   const n=Math.ceil(Math.abs(t-a)/3.43)
   for(let j=0;j<n;j++){
     const x=a+(t-a)*j/n,y=a+(t-a)*(j+1)/n
     line(r.at(x,d),r.at(y,m),.12,amarillo)
     line(r.at(x,m),r.at(y,d),.12,amarillo)
   }
 }
 // Camí de Vila-roig. Paso ciclista diferenciado del de peatones.
 const cami=run(443035435),s=cami.chain(-716.2)
 for(const j of [-1,1])for(const k of [-2,-1,0,1,2]){
   const u=s+j*1.17
   line(cami.at(u-.22,k*1.03),cami.at(u+.22,k*1.03),.45,blanco,.059)
 }
 const pista=b.links.find(q=>q.id===390463584).p
 for(const i of [1,3]){
   const a=pista[i],t=pista[i+1]
   if(!t)continue
   const dir=yaw(a,t),p=move(a,dir,dist(a,t)*.5)
   bici(p,dir,.044)
 }
 // El firme de grava permanece en Micalet, fuera del recinto deportivo.
 const mi=run(24883597)
 banda(mi,0,mi.length-3.66,0,mi.w,'#c6baaa',.024,gravel)
 const sd=run(356914243)
 banda(sd,0,sd.length-3.37,0,sd.w,'#c8c0b3',.023,gravel)
 // En la Rambla el material verde sigue la inflexión de la bocacalle.
 for(let i=1;i<rambla.length;i++){
   const p=rambla[i-1],q=rambla[i],d=dist(p,q),a=yaw(p,q),n=Math.ceil(d/2.6)
   for(let j=0;j<n;j++){
     const u=move(p,a,d*j/n),v=move(p,a,d*(j+1)/n)
     strip(gravel,u,v,3.83,0,.012,'#bfae92',.023)
     strip(paving,u,v,1.78,0,.026,'#82997c',.012)
   }
 }
 const ra=run(radio)
 banda(ra,4.14,18.55,0,.109)
 const st=ra.chain(-293.44)
 line(ra.at(st,-2.62),ra.at(st,.06),.295)
 stop(ra.at(st+2.01,-1.34),ra.angle(st)+Math.PI,.97)
 banda(ra,5.01,18.33,-2.69,.122,amarillo)
 // Conde Bau 10: bordillo de no aparcar (vista pública de noviembre de 2024).
 const cb=run(24030582)
 banda(cb,cb.chain(-1267),cb.chain(-1281),-3.42,.13,amarillo)
 // Secuencia de línea continua, discontinuidades y detenciones de V24–32.
 const a=run(barcelona),r=run(salida)
 for(const [x,z] of [[-1260,-1302],[-1353,-1380]]){
   for(let i=a.chain(x);i+2.35<a.chain(z);i+=6.29)banda(a,i,i+2.35,0,.113)
 }
 for(const [x,z] of [[-1302,-1341.69],[-1345.6,-1347],[-1380,-1403.6],[-1410.33,-1417.53],[-1421,-1440]]){
   banda(a,a.chain(x),a.chain(z),0,.113)
 }
 for(const [z,k] of [[-1398.78,1],[-1422.29,-1]]){
   const u=a.chain(z)
   line(a.at(u),a.at(u,k*3.23),.34)
   flecha(a.at(u-5.8*k,k*1.66),a.angle(u)+(k<0?Math.PI:0))
 }
 reserva(a,a.chain(-1370.24),a.chain(-1379.69),-1,2.18)
 const alto=r.chain(lineaBaladres)
 line(r.at(alto,-2.98),r.at(alto,2.98),.34)
 banda(r,1,alto,0,.116)
 // Las plazas junto al paseo llevan un cuadrado azul y zonas compartidas
 // con bandas blancas de transferencia. La calzada no se pinta de azul.
 const mar=run(baladres),c=run(bau)
 for(const k of [-1,1])reserva(c,c.chain(-1382.12),c.chain(-1395.16),k,1.9)
 const azules=b.slots.filter(q=>q.blue)
 parkingLines({...view,viario:{runs:b.runs,slots:azules.map(q=>({...q,width:1.63,step:1.67}))}})
 for(const {s,step,width} of azules){
   const d=-mar.w/2-.06,m=d-width+.14
   for(const t of [-1.56,0,1.56])line(mar.at(s+t-.44,d),mar.at(s+t+.44,d),.11)
   const u=s+step/2
   for(const t of [-.67,.67])line(mar.at(u+t,d),mar.at(u+t,m),.114)
   for(const t of [-.51,0,.51])line(mar.at(u+t-.25,d),mar.at(u+t+.25,m),.14)
 }
 if(azules.length){
   const t=azules[0].s-azules[0].step/2
   line(mar.at(t,-1.9),mar.at(t,-3.9))
 }
 banda(mar,7,mar.length-5,1.81,.086,amarillo)
 // Bordillo amarillo del vado entre las dos filas, junto al número 9.
 const nou=run(24030904),u0=nou.chain(-162.9),u1=nou.chain(-168.9)
 for(let j=0;j<4;j++){
   const s=u0+(u1-u0)*j/4,t=u0+(u1-u0)*(j+1)/4,q=v=>nou.at(v,-edge(nou,v,-1)-.09)
   line(q(s),q(t),.16,amarillo,Math.max(rise(nou,s,-1),rise(nou,t,-1))+.012)
 }
}
