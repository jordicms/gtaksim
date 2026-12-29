import {Batch,tube} from '../../art.js'
import {random} from '../../geo.js'
import {vista,obraLarga,cortes} from '../carretera/vista.js'
import {franja} from '../carretera/calzada.js'
import {linea,paralela} from '../carretera/marcas.js'
import {bionda,barrera,barandilla} from '../carretera/barreras.js'
import {tablero} from '../carretera/tablero.js'
import {marco,enPaso,pisoDe,aletas} from '../carretera/marco.js'
import {pasoSuperior} from '../carretera/pasoSuperior.js'
import {hito} from '../carretera/senales.js'
import {tramo} from '../d1/rasante.js'
import {eje,cota,seccion as c} from './trazas.js'
import {cotaAP,pasos,superiores,obraAP,vano,filasPilares,RP} from './nivel.js'
import {biondas} from './defensas.js'
import {dibujaVallas} from './vallado.js'

const L=eje.length,luces=pasos.filter(p=>p.luz),arena='#c0ab8b',zahorra='#b9ad97',cemento='#b5b1a5'
// Estaciones entre las que la mediana queda abierta: los dos puentes de vigas.
const hueco=p=>{const s=[-1,1].flatMap(g=>[-3.4,3.4].map(d=>eje.project(...enPaso(p.paso,g*p.ancho/2,d)).s));return [Math.min(...s)-.2,Math.max(...s)+.2]}
const huecos=luces.map(hueco)
const enteros=(()=>{const r=[];let a=0;for(const [x,y] of [...huecos].sort((a,b)=>a[0]-b[0])){r.push([a,x]);a=y}r.push([a,L]);return r})()
// Los dos bordes de tierra: llanos hasta la bionda y luego caen con el talud.
function arcenes(v){
 for(const k of [-1,1])for(const [a,b] of cortes(0,L,8).slice(1).map((b,i,l)=>[i?l[i-1]:0,b])){
   const q=(s,d,y)=>v.en(eje.at(s,k*d),y)
   if(luces.some(p=>Math.min(Math.abs(p.s-a),Math.abs(p.s-b))<p.ancho*.75))continue
   v.gravel.quad(q(a,13.5,-.004),q(b,13.5,-.004),q(b,14.5,-.03),q(a,14.5,-.03),zahorra)
   v.gravel.quad(q(a,14.5,-.03),q(b,14.5,-.03),q(b,15.3,-.42),q(a,15.3,-.42),arena)
 }
}
// Adelfas en manchas, con claros. Las manchas son estimadas: en la ortofoto se ve
// que las hay en casi toda la mediana, no dónde empieza cada una.
function mediana(v){
 for(const [a,b] of enteros)franja(v,v.gravel,eje,{desde:a,hasta:b,de:-3.75,a:3.75,y:-.004,color:arena,paso:8,ancho:8})
 const az=random(7043)
 for(let s=30;s<L-30;){
   const fin=s+18+az()*70
   for(;s<fin&&s<L-30;s+=2.1+az()*1.3){
     const d=(az()<.5?-1:1)*(.5+az()*.9)
     if(!huecos.some(([a,b])=>s>a-6&&s<b+6)&&!superiores.concat([{s0:6926}]).some(p=>Math.abs(s-p.s0)<9))v.planta('adelfa',...eje.at(s,d),1.1+az()*.7,az()*6)
   }
   s+=10+az()*55
 }
}
// Puente de vigas: un tablero por calzada, con el hueco de la mediana a cielo abierto.
function puenteDoble(v,abajo,p){
 const w=p.ancho/2,q=p.paso,semi=5.75,suelo=pisoDe(q,abajo.height)
 for(const k of [-1,1]){
   const a=q.at(-q.l/2,k*8.95),b=q.at(q.l/2,k*8.95),t=tramo(...a,...b,semi,-w,w,q.portal)
   const sube=s=>cota(eje.project(...t.at(s,0)).s)
   tablero(abajo,{paso:t,cota:sube,canto:1.1,vuelo:.1,suelo,pilas:[]})
   const recto=[-1,1].map(j=>enPaso(q,j*(w+1.4),k*8.95).slice(0,2)),s0=eje.project(...recto[0]).s,s1=eje.project(...recto[1]).s
   for(const d of [3.52,14.42])barrera(v,eje,{desde:Math.min(s0,s1),hasta:Math.max(s0,s1),d:k*d,alto:.85,recto:true,color:'#dcdad2',modulo:9})
   barandilla(v,eje,{desde:Math.min(s0,s1),hasta:Math.max(s0,s1),d:k*14.5,alto:.75,base:.82,tubos:[.1,.75],balaustres:.5,paso:2.4})
   // Vigas a la vista bajo la losa.
   const bajo=([x,z],b)=>[x,cota(eje.project(x,z).s)-b,z]
   for(const u of [-4.4,-2.2,0,2.2,4.4])abajo.barra(bajo(enPaso(q,-w,k*8.95+u),1.27),bajo(enPaso(q,w,k*8.95+u),1.27),.5,.34,'#a09c91')
 }
 // Filas de pilares redondos con su dintel.
 for(const fila of filasPilares(p)){
   const y=([x,z])=>cota(eje.project(x,z).s)-1.44
   for(const [x,z] of fila){const s=suelo(x,z)-.3,h=y([x,z])-.6-s;abajo.batch.add(tube,cemento,x,s+h/2,z,RP,h,RP)}
   const [a,b]=[fila[0],fila.at(-1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l*.85,t=(b[1]-a[1])/l*.85
   abajo.barra([a[0]-u,y(a)-.32,a[1]-t],[b[0]+u,y(b)-.32,b[1]+t],.95,.64,'#cbc7ba')
 }
 // Frentes de estribo donde no hay tablero encima: la mediana y las dos orillas.
 for(const g of [-w,w])for(const [a,b] of [[-p.fondo-1.2,-14.7],[-3.3,3.3],[14.7,p.fondo+1.2]]){
   const e=(d,y)=>{const [x,z]=enPaso(q,g,d);return [x,y(x,z),z]},piso=(x,z)=>suelo(x,z)-.4,alto=(x,z)=>q.tapa(x,z)+.05
   v.obra.quad(e(a,piso),e(b,piso),e(b,alto),e(a,alto),cemento)
 }
 aletas(abajo,q,{bajo:p.bajo,pie:p.aleta,suelo:(x,z)=>p.piso(p.bajo.project(x,z).s)})
}
function hitos(menudo){
 // Hitos de arista cada 50 m. En los puntos vistos no hay paneles de destino.
 for(let s=25;s<L;s+=50)for(const k of [-1,1])if(!pasos.some(p=>Math.abs(p.s-s)<p.ancho/2+2))hito(menudo,eje.at(s,k*13.95),eje.angle(s)+(k<0?Math.PI:0))
}
export function dibuja(base){
 if(!base.viario.runs.size)return
 const larga=obraLarga(),menudo=new Batch(base.scene,90)
 const alto=(x,z)=>{const y=cotaAP(x,z);return y||base.height(x,z)}
 const arriba=vista(base,alto,larga),abajo=vista(base,base.height,larga)
 const fino=vista({...base,batch:menudo},alto,larga),suelto=vista({...base,batch:menudo},base.height,larga)
 for(const k of [-1,1]){
   const [de,a]=k<0?[-c.asfalto,-c.mediana]:[c.mediana,c.asfalto]
   franja(arriba,arriba.asphalt,eje,{de,a,y:.006,paso:8,ancho:10})
   for(const [d,w] of [[c.interior,.15],[c.exterior,.2]])franja(arriba,arriba.paint,eje,{de:k*d-w/2,a:k*d+w/2,y:.041,paso:8,color:'#f7f5ea'})
   linea(arriba,paralela(eje,k*c.discontinua,0,L,8),{ancho:.13,trazo:5,hueco:12})
 }
 arcenes(arriba);mediana(fino)
 for(const {eje:e,desde,hasta,d,mira,larga:l} of biondas)bionda(l?arriba:abajo,e,{desde,hasta,d,mira,...(l?{paso:8,postes:8}:{})})
 for(const p of pasos){
   if(p.luz)puenteDoble(arriba,abajo,p)
   else marco(abajo,p.paso,{suelo:base.height,alto:p.alto,bajo:p.bajo,pie:p.pie,aleta:p.aleta,semi:c.semi})
 }
 // Piso de los caminos de abajo y de sus rampas: allí no se dibuja el terreno. Va un
 // palmo por debajo de la calzada de cada uno.
 for(const p of pasos)for(const [e,w] of [[p.bajo,p.semi],...p.otras.map(r=>[r.eje,r.semi])]){
   const m=typeof w==='function'?w:()=>w
   franja(abajo,abajo.gravel,e,{de:s=>-m(s)-.05,a:s=>m(s)+.05,y:-.09,color:'#b3a68f',paso:2.5,tope:s=>m(s)-.25})
 }
 const plataforma=p=>(x,z)=>p.y(p.eje.project(x,z).s)
 for(const p of superiores){
   const r=base.viario.runs.get(p.id)
   if(r)pasoSuperior(base,larga,{paso:p.paso,cota:p.cota,plataforma:plataforma(p),portal:p.portal,semi:p.semi,vano,pilas:[-16.4,0,16.4]})
 }
 dibujaVallas(suelto)
 hitos(fino)
 menudo.flush();larga.cierra(base)
}
