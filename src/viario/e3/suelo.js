import {marcasLote} from '../marcas.js'
import {plazaAzul} from '../isletas.js'
import {trazos,firmeSinAcera,plataforma,adoquin} from '../trazos.js'
import {dibujaGlorietas} from '../glorieta.js'
import {gris} from '../e1/suelo.js'
import {senda,pista,ferro,severo,puntaOeste,gimeno,gimenoHotel,llegaEste,saleEste,gimenoMar,jaumeNorte,jaumeSur,
 norteBaja,norteSube,surSube,surBaja,entrada,salida,callejon,losa,losaSur,almenara,ramales,glorietas} from './secciones.js'

const verde='#86a08c',blanco='#f4f1e4'
// Aparcamientos públicos junto a Gimeno Tomás: [Z, borde oeste, borde este].
const aparcamientos=[
 [[1607,-650,-622],[1612,-652,-604],[1620,-644,-574],[1628,-624,-559],[1636,-605,-558],[1644,-597,-561],[1651,-581,-565]],
 [[1622,-556,-537],[1627,-556,-508],[1640,-556,-511],[1652,-555,-513],[1665,-552,-516],[1675,-522,-518.5]]
]
export function dibuja(view){
 const {viario:v,strip,paint,asphalt,height}=view
 if(!v.runs.get(gimeno))return
 marcasLote(view)
 firmeSinAcera(view)
 for(const filas of aparcamientos)plataforma(filas,asphalt,height,'#f0f0ee',.008)
 dibujaGlorietas(glorietas,view)
 const {run,linea,marca,barra,rumbo,alto,ceda,treinta,zigzag,cebreado}=trazos(view)
 // Bandas verdes con su borde discontinuo a los lados de la glorieta.
 for(const [id,a,b,d,e] of [[norteBaja,1668,1684,2.6,5],[surBaja,1712,1728.5,2.8,5.6]]){
   const r=run(id),[lo,hi]=[r.chain(a),r.chain(b)].sort((x,y)=>x-y)
   strip(paint,r.at(lo,(d+e)/2),r.at(hi,(d+e)/2),e-d,0,.03,verde)
   for(let s=lo;s<hi-.6;s+=1.7)for(const k of [d,e])strip(paint,r.at(s,k),r.at(s+.9,k),.16,0,.04,blanco)
 }
 // Isletas pintadas entre los dos ramales de cada lado.
 const cuna=(p,q,n0,n1,c=verde)=>{
   const a=run(p),b=run(q)
   for(let i=0;i<8;i++){
     const n=n0+(n1-n0)*i/8,m=n0+(n1-n0)*(i+1)/8
     const [u,w]=[a.at(a.chain(n),-2),a.at(a.chain(m),-2)],[y,t]=[b.at(b.chain(n),-2),b.at(b.chain(m),-2)]
     const en=(x,h)=>[x[0],height(...x)+h,x[1]]
     if(u[0]<y[0]&&w[0]<t[0]){
       paint.quad(en(u,.03),en(w,.03),en(t,.03),en(y,.03),c)
       strip(paint,u,w,.14,0,.041,blanco);strip(paint,y,t,.14,0,.041,blanco)
     }
   }
 }
 cuna(norteBaja,norteSube,1674,1686);cuna(surBaja,surSube,1711,1717)
 // Cuñas de asfalto entre los ramales de poniente y de levante.
 const en=([x,z],h=.008)=>[x,height(x,z)+h,z]
 const isleta=p=>{
   const c=[0,1].map(k=>p.reduce((s,q)=>s+q[k],0)/p.length),dentro=p.map(q=>q.map((v,k)=>c[k]+(v-c[k])*.62))
   for(let i=1;i<p.length-1;i++){
     asphalt.tri(en(p[0]),en(p[i]),en(p[i+1]),'#ffffff');paint.tri(en(dentro[0],.03),en(dentro[i],.03),en(dentro[i+1],.03),verde)
   }
   dentro.forEach((q,i)=>strip(paint,q,dentro[(i+1)%p.length],.13,0,.041,blanco))
 }
 isleta([[-477,1693.6],[-469,1694.4],[-471,1699.8]]);isleta([[-452.8,1698.6],[-444.5,1701.7],[-445,1703.7],[-453.6,1704.3]])
 for(const id of [entrada,llegaEste,norteBaja,surSube]){
   const r=run(id),z=glorietas[0].c
   let s=r.length;while(Math.hypot(r.at(s)[0]-z[0],r.at(s)[1]-z[1])<13)s-=.25
   ceda(id,r.at(s)[r.axis],-1.7,1.7)
 }
 // Gran Avinguda.
 marca(jaumeNorte,0,{trazo:2,paso:5});for(const d of [-.13,.13])marca(jaumeSur,d-.4,{w:.1,a:1799,b:1736})
 for(const [z,d] of [[1757,-2.3],[1786,-2.3],[1747,1.9]])rumbo(jaumeSur,z,d,0,d<0)
 // Gimeno Tomás: eje, flechas y detención ante la glorieta.
 marca(gimenoHotel,0,{a:-600,b:-515,trazo:2,paso:5.5});for(const d of [-.13,.13])marca(gimenoHotel,d,{w:.1,a:-513,b:-488})
 for(const x of [-503,-491])for(const k of [-1,1])rumbo(gimenoHotel,x,k*1.9,0,k<0)
 barra(gimenoHotel,-487,.3,3.7,.36)
 // Ante el hotel, tras la cebra: plaza azul, cuña rayada, otra azul y dos en cordón.
 {
   const h=run(gimenoHotel),c=x=>h.chain(x),orilla=1.88
   for(const x of [-555.9,-562.4])plazaAzul(linea,h.at,c(x),2.88,1.9)
   for(const x of [-553.6,-558.2,-560.1,-564.7,-570.2])linea(h.at(c(x),orilla),h.at(c(x),3.85),.12,'#f4f1e4')
   marca(gimenoHotel,orilla,{a:-570.2,b:-553.6,trazo:1.1,paso:1.9})
   for(const [a,b] of [[-558.4,-559.2],[-559.1,-559.9]])linea(h.at(c(a),orilla+.15),h.at(c(b),3.8),.5,'#f4f1e4')
 }
 marca(llegaEste,-1.75,{a:-444,b:-407,trazo:1.6,paso:2.8})
 for(const x of [-300,-350])for(const d of [-1,1.9])rumbo(gimenoMar,x,d)
 marca(gimenoMar,.5,{a:-240,b:-377,trazo:2,paso:5.5})
 cebreado(gimenoMar,-379,-398,s=>-3.4,s=>-1.9,{paso:2.2,sesgo:.8})
 // Calles estrechas.
 treinta(severo,1618,.2);rumbo(puntaOeste,-752,0);barra(puntaOeste,-748,-2,2,.36)
 rumbo(almenara,1737,-.1);rumbo(callejon,1632,-.35);zigzag(callejon,1622,1628,1.4,2.7)
 adoquin(view,run(losa),1645,1682,-2.6,4.2,'#d2cec2');adoquin(view,run(losaSur),1684,1709,-2.6,4.2,'#d2cec2')
 for(const id of [senda,pista])gris(view,v.footpaths.get(id)||[],id===senda?2.6:3,id===senda)
 plazas(view)
}

// Plazas pintadas de los dos aparcamientos públicos.
function plazas({strip,paint}){
 const c='#ece8da'
 const peine=(x,z,ux,uz,n,l)=>{
   for(let i=0;i<=n;i++){
     const p=[x+ux*2.5*i,z+uz*2.5*i]
     strip(paint,p,[p[0]-uz*l,p[1]+ux*l],.1,0,.03,c)
   }
 }
 peine(-618,1620.5,.95,.31,16,4.8);peine(-616,1629.5,.95,.31,14,4.8)
 for(const [x,z,n] of [[-548,1628,13],[-550.5,1639,13],[-552.5,1650,13]])peine(x,z,.975,.21,n,4.8)
}
