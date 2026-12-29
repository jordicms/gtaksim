import * as T from 'three'
import {segment,buildingIndex,dist} from '../../geo.js'
import {lotsOf} from '../../viario/lots.js'
import {edge,opening,outer} from '../../viario/curbs.js'
import {pintada} from '../../viario/mediana.js'
import {bayWidth} from '../../town.js'
import {stalls,tables} from '../../shopStands.js'
import {margen,falta,rozan} from '../piloto/zona.js'
import {Ventana} from '../piloto/ventana.js'
import {calles} from '../calles/indice.js'
import {pavements,laneHalf,bahia} from '../../castello.js'

// Medidas de las calles para dibujar el suelo: qué hay en cada punto, a cuánto
// queda el bordillo y hacia dónde corre la acera. Todo sale de los mismos ejes
// que usa el juego; aquí no se mueve nada.
export const enPunto=(calle,x,z,m=0)=>!!calle.suelo&&falta(x,z,calle.suelo.tramo)<m
export const enTramo=(calle,p,m=0)=>enPunto(calle,p[0],p[1],m)
// Las casas con alguna esquina a menos de `m` metros del tramo. Las cajas se
// calculan una vez: mirar todas las esquinas de la ciudad por cada calle pesaba.
const cajas=new WeakMap()
export function casasEn(map,calle,m){
 const {buildings:l}=map
 let c=cajas.get(l)
 if(c?.length!==l.length*4){
   c=new Float64Array(l.length*4)
   l.forEach(({p},i)=>c.set([0,1].flatMap(q=>[Math.min(...p.map(v=>v[q])),Math.max(...p.map(v=>v[q]))]),i*4))
   cajas.set(l,c)
 }
 if(!calle.suelo)return []
 const {x0,x1,z0,z1}=calle.suelo.tramo
 return l.filter((b,i)=>c[i*4+1]>x0-m&&c[i*4]<x1+m&&c[i*4+3]>z0-m&&c[i*4+2]<z1+m&&b.p.some(p=>enPunto(calle,p[0],p[1],m)))
}
const alcance=c=>c.suelo?.alcance??{x0:c.marco.x0-margen,x1:c.marco.x1+margen,z0:c.marco.z0-margen,z1:c.marco.z1+margen}
// Un sector fuera de todas las calles no necesita saber nada de ellas.
export function toca(geometry){
 if(!geometry.boundingBox)geometry.computeBoundingBox()
 const {min,max}=geometry.boundingBox
 return calles.some(c=>{const q=alcance(c);return max.x>q.x0&&min.x<q.x1&&max.z>q.z0&&min.z<q.z1})
}
// `dueno` es la calle registrada a la que pertenece cada eje, si la hay.
export function ejesDe({viario,town,castello}){
 const lista=[],medidos=new Set(),puestos=new Set()
 const lotes=lotsOf(viario).flatMap(l=>[...l.runs.values()])
 // Por la clase de vía o, si los datos la parten en varias, por su número.
 const de=(kind,id,...ps)=>calles.find(c=>(c.suelo?.kind===kind||c.suelo?.vias?.includes(id))&&ps.some(p=>enTramo(c,p)))
 // Una calle detrás de otra: así registrar una nueva no cambia el dibujo de las anteriores.
 for(const calle of calles){
   const enZona=(x,z)=>falta(x,z,calle.marco)<margen
   for(const r of lotes){
     if(r.deck||medidos.has(r)||!r.p.some(p=>enZona(...p)))continue
     const dueno=de(r.kind,r.id,...r.p),solo=dueno?.suelo.soloAceras
     lista.push({id:r.id,dueno,p:r.p,w:r.w,largo:r.length,suma:lista.length*37.3,
       proyectar:(x,z)=>r.project(x,z),en:(s,d)=>r.at(s,d),
       borde:(s,k)=>edge(r,s,k),fuera:(s,k)=>outer(r,s,k),
       // `soloAceras`: donde los datos no traen acera no hay ni bordillo ni relleno,
       // como en una bifurcación o contra una mediana.
       abierto:(s,k)=>opening(r,s,k)||!!solo&&outer(r,s,k)<=r.w/2+.5||pintada(r,s,k)})
     medidos.add(r)
   }
   // Lo que aún dibuja la calle sin medir: el tramo sur de Sant Tomàs y otras.
   for(const t of town?.streets||[]){
     const {r,a,b,l,kind}=t,m=[(a[0]+b[0])/2,(a[1]+b[1])/2]
     if(puestos.has(t)||!enZona(...m)||lotes.some(q=>q.id===r.id&&medidos.has(q)&&q.project(...m).d<.5))continue
     puestos.add(t)
     const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,dueno=de(kind,r.id,m),paso=dueno?.suelo.acera??2.2
     const borde=(s,k)=>r.w/2+bayWidth(r,m[1],k)
     lista.push({id:r.id,dueno,ras:true,p:[a,b],w:r.w,largo:l,suma:lista.length*37.3,
       proyectar(x,z){const h=segment(x,z,a,b);return {...h,s:h.t*l,offset:(x-h.x)*-v+(z-h.z)*u}},
       en:(s,d)=>[a[0]+u*s-v*d,a[1]+v*s+u*d],
       borde,fuera:(s,k)=>borde(s,k)+paso,abierto:()=>false})
   }
   // La avenida de Castelló va por su plano: un eje por manzana, con el
   // aparcamiento de los tramos anchos dentro de la calzada.
   for(const fila of castello?pavements:[]){
     const [a,b]=fila,medio=castello.at((a+b)/2)
     if(puestos.has(fila)||!enZona(...medio))continue
     puestos.add(fila)
     lista.push(ejeCastello(castello,fila,de('castello',null,medio),lista.length*37.3))
   }
   // Vías que el juego pinta de corrido y sin medir: su eje lo trae la ficha.
   for(const {id,p,w,acera=0,sinRigola=false} of calle.suelo?.ejes??[])
     lista.push(ejeSeguido(p,{id,dueno:calle,w,suma:lista.length*37.3,borde:()=>w/2,fuera:()=>w/2+acera,abierto:()=>sinRigola}))
 }
 // Casillas de 10 m con los ejes que pasan cerca.
 const casillas=new Map(),caja=lista.map(e=>[0,1].map(i=>[Math.min(...e.p.map(p=>p[i])),Math.max(...e.p.map(p=>p[i]))]))
 // De cien en cien metros, los que pueden tocar alguna de sus casillas.
 const trozos=new Map(),trozo=(i,j)=>{
   const k=i*4096+j
   if(!trozos.has(k))trozos.set(k,lista.map((_,n)=>n).filter(n=>[i*100,j*100].every((v,q)=>caja[n][q][0]-26<=v+100&&caja[n][q][1]+26>=v)))
   return trozos.get(k)
 }
 // Los que pasan a menos de `d` metros de un punto.
 lista.aMenos=(x,z,d)=>lista.filter((e,n)=>caja[n].every(([a,b],q)=>(q?z:x)>a-d&&(q?z:x)<b+d)&&e.p.some((p,i)=>i&&segment(x,z,e.p[i-1],p).d<d))
 lista.cerca=(x,z)=>{
   const i=Math.floor(x/10),j=Math.floor(z/10),k=i*4096+j
   if(!casillas.has(k)){
     const c=[i*10+5,j*10+5]
     // Solo los ejes que pueden ser el más próximo a algún punto de la casilla.
     const suyos=trozo(Math.floor(i/10),Math.floor(j/10)),d=suyos.map(n=>{const e=lista[n];return caja[n].some(([a,b],q)=>c[q]<a-26||c[q]>b+26)?1e9:e.p.reduce((m,p,n)=>n?Math.min(m,segment(...c,e.p[n-1],p).d):m,1e9)}),tope=Math.min(26,Math.min(...d)+21)
     casillas.set(k,suyos.filter((_,n)=>d[n]<tope).map(n=>lista[n]))
   }
   return casillas.get(k)
 }
 return lista
}

function ejeCastello(plan,[a,b,izquierda,derecha],dueno,suma){
 const p=[plan.at(a),...plan.axis.filter(([,z])=>z>a+.1&&z<b-.1),plan.at(b)].map(q=>q.slice(0,2)),media=laneHalf((a+b)/2)
 const borde=(s,k)=>media+bahia(Math.max(a,Math.min(b,a+s)),k)
 return ejeSeguido(p,{id:'castello-'+a,dueno,w:media*2,suma,borde,fuera:(s,k)=>Math.max(borde(s,k)+.3,k>0?izquierda:derecha),abierto:(s,k)=>!(k>0?izquierda:derecha)})
}
// Un eje quebrado de punta a punta, para que el dibujo no se corte en cada codo.
function ejeSeguido(p,datos){
 const largos=[0]
 for(let i=1;i<p.length;i++)largos.push(largos[i-1]+dist(p[i-1],p[i]))
 const largo=largos.at(-1)
 const de=s=>{let i=1;while(i<p.length-1&&largos[i]<s)i++;const l=largos[i]-largos[i-1];return {i,t:(s-largos[i-1])/l,u:(p[i][0]-p[i-1][0])/l,v:(p[i][1]-p[i-1][1])/l,l}}
 return {ras:true,p,largo,...datos,
   proyectar(x,z){
     let mejor
     for(let i=1;i<p.length;i++){const h=segment(x,z,p[i-1],p[i]);if(!mejor||h.d<mejor.d-1e-6)mejor={...h,i}}
     const {i,t}=mejor,l=largos[i]-largos[i-1],u=(p[i][0]-p[i-1][0])/l,v=(p[i][1]-p[i-1][1])/l
     return {...mejor,s:largos[i-1]+t*l,offset:(x-mejor.x)*-v+(z-mejor.z)*u}
   },
   en(s,d){const {i,t,u,v,l}=de(s);return [p[i-1][0]+u*t*l-v*d,p[i-1][1]+v*t*l+u*d]}}
}

const lineal=c=>new T.Color(c).toArray()
const igual=(c,q)=>Math.abs(c[0]-q[0])+Math.abs(c[1]-q[1])+Math.abs(c[2]-q[2])<.004
const discos=['#c27b68','#f4e3cb'].map(lineal),lomos=['#f3f0de','#dedcd0',...calles.flatMap(c=>c.suelo?.bordillos??[])].map(lineal),caras=['#8f918c'].map(lineal)
// Calzadas de adoquín en espiga y cintas enrasadas de las calles que las tienen.
const adoquines=calles.flatMap(c=>c.suelo?.adoquin??[]).map(lineal),cintas=calles.flatMap(c=>c.suelo?.cintas??[]).map(lineal),llanos=calles.flatMap(c=>c.suelo?.llano??[])
export const tipos={losa:1,banda:2,disco:3,bordillo:4,cara:5,calzada:6,adoquin:7,cinta:8}
// Despiece de la acera: 9, la losa de 40 cm de Sant Tomàs. Va en `borde`, que en
// las losas solo lleva detrás el ancho de la acera.
// 13 a 16 son de losetas de un palmo: gris con paños rojizos (Jaume I), paños
// rosas largos (Jaume I sur), crema recuadrada en granate (avinguda de Barcelona)
// y crema con una cinta roja a lo largo (casco alto). 17, rosa lisa (el Clot).
export const despieces={tomas:9,grande:10,rojiza:11,rosa:12,panos:13,largos:14,recuadros:15,cinta:16,rosada:17,pastilla:18}
const dibujada=l=>despieces[l]>11
export function tipoDe(c){
 if(adoquines.some(q=>igual(c,q)))return tipos.adoquin
 if(cintas.some(q=>igual(c,q)))return tipos.cinta
 if(discos.some(q=>igual(c,q)))return tipos.disco
 if(lomos.some(q=>igual(c,q)))return tipos.bordillo
 if(caras.some(q=>igual(c,q)))return tipos.cara
 return c[0]>1.75*c[1]?tipos.banda:tipos.losa
}
// Añade a cada vértice su sitio en la calle:
//   calle · metros a lo largo, metros desde el bordillo, tipo de pieza y rumbo
//   borde · distancia a los dos lados de la pieza, o al centro si es un disco
// En la calzada, borde lleva la distancia al eje y el bordillo de la derecha.
// Se guardan en 12 bytes: `calle` son los metros a lo largo y `borde` lo demás en
// tramos de 3 mm, con el tipo y el rumbo juntos. El sombreado los deshace.
export const paso=327,junta=230
export function orientar(...a){const g=orientando(...a);while(!g.next().done);}
// Por pasos, para hacerlo al acercarse sin que se note.
export function* orientando(geometry,ejes,calzada=false){
 if(!geometry.boundingBox)geometry.computeBoundingBox()
 const {min,max}=geometry.boundingBox,juntas=calles.filter(({marco:m})=>max.x>m.x0-margen&&min.x<m.x1+margen&&max.z>m.z0-margen&&min.z<m.z1+margen),marcos=juntas.map(c=>c.marco),campo=!calzada&&juntas.some(c=>c.suelo?.campo)
 const {position:p,color,index}={...geometry.attributes,index:geometry.index},n=index?index.count:p.count
 const calle=new Float32Array(p.count*4),borde=new Float32Array(p.count*2)
 const v=i=>index?index.getX(i):i
 // En el campo (`suelo.campo`) lo que no es calzada se queda como estaba: un camino de tierra no lleva losas.
 const deCampo=(x,z)=>juntas.every(c=>c.suelo?.campo||falta(x,z,c.marco)>=margen)
 for(let i=0,vuelta=1;i<n;i+=3){
   if(!(vuelta++%60))yield
   const q=[v(i),v(i+1),v(i+2)]
   let cx=0,cz=0
   for(const j of q){cx+=p.getX(j)/3;cz+=p.getZ(j)/3}
   if(!marcos.some(m=>falta(cx,cz,m)<margen)||campo&&deCampo(cx,cz))continue
   const c=[color.getX(q[0]),color.getY(q[0]),color.getZ(q[0])]
   // El adoquín también es calzada, aunque vaya con las aceras: si no, en un
   // cruce se lo quedaba la acera de la calle de al lado.
   const rodado=calzada||adoquines.some(a=>igual(c,a))
   let mejor,menor=1e9
   for(const e of ejes.cerca(cx,cz)){
     const h=e.proyectar(cx,cz),k=h.offset<0?-1:1,m=rodado?h.d-e.w/2:h.d-e.borde(h.s,k)
     // En la acera manda el bordillo más próximo que queda delante. El asfalto que cruza una
     // calle de adoquín sigue siendo asfalto.
     const peso=(rodado||m>-.4?Math.max(m,0):6-m)+(Math.abs(h.offset)<h.d-.05?3:0)-(e.dueno?.suelo.manda??0)+(calzada&&e.dueno?.suelo.adoquin?.001:0)
     if(peso<menor){menor=peso;mejor={e,k,h}}
   }
   const suelo=mejor?.e.dueno?.suelo;let tipo=calzada?suelo?.adoquin?tipos.adoquin:tipos.calzada:tipoDe(c)
   // La acera rosa trae sus franjas y sus círculos en la propia losa: las tiras
   // sueltas de antes se marcan para no dibujarlas encima.
   // `llano`: una plaza donde la baldosa va lisa, sin franjas, mande la calle que mande.
   const llano=llanos.some(l=>cx>l.x0&&cx<l.x1&&cz>l.z0&&cz<l.z1)
   if(llano&&(tipo===tipos.banda||tipo===tipos.disco))tipo=tipos.losa
   const rosa=llano||dibujada(suelo?.losa),sobra=dibujada(suelo?.losa)&&(tipo===tipos.banda||tipo===tipos.disco)
   const fondo=llano?-1:rosa&&mejor?mejor.e.fuera(mejor.h.s,mejor.k)-mejor.e.borde(mejor.h.s,mejor.k):9
   // Donde la ficha no trae el ancho de la acera, la loseta se dibuja igual.
   const visto=!llano&&despieces[suelo?.losa]>12?Math.max(fondo,1.6):fondo
   // La espiga sigue de lado a lado y de un tramo al siguiente.
   if(tipo===tipos.adoquin&&!calzada&&mejor)mejor.k=1
   // Las cuatro esquinas de una tira: ABC ACD.
   const igualA=(a,b)=>a===b||p.getX(a)===p.getX(b)&&p.getZ(a)===p.getZ(b)&&p.getY(a)===p.getY(b)
   let cuadro
   if(tipo!==tipos.disco){
     if(i+5<n&&igualA(v(i+3),q[0])&&igualA(v(i+4),q[2]))cuadro=[q[0],q[1],q[2],v(i+5)]
   }
   const grupo=cuadro?[...q,v(i+3),v(i+4),v(i+5)]:q
   let rumbo=0
   if(mejor){
     const {e,h}=mejor,a=e.en(h.s-.2,0),b=e.en(h.s+.2,0)
     rumbo=Math.atan2(b[1]-a[1],b[0]-a[0])
   }
   for(const j of grupo){
     const x=p.getX(j),z=p.getZ(j)
     // Sin calle cerca, la loseta va a escuadra con el mapa. Lo ancho se guarda corto:
     // se cuenta desde una junta próxima, que si no se queda en el tope y sale estirada.
     let s=x,d=z-40*Math.floor(cz/40)+20
     if(mejor){
       const {e,k,h}=mejor,g=e.proyectar(x,z)
       // Más allá del final del eje se sigue en línea recta.
       const a=e.en(h.s,0),t=(x-a[0])*Math.cos(rumbo)+(z-a[1])*Math.sin(rumbo)
       const recta=-(x-a[0])*Math.sin(rumbo)+(z-a[1])*Math.cos(rumbo),dentro=Math.abs(g.d-Math.abs(g.offset))<.03
       const largo=(dentro?g.s:h.s+t)+e.suma,ancho=dentro?g.offset:recta
       if(calzada){
         const lado=q=>!e.dueno||e.abierto(h.s,q)?99:e.borde(dentro?g.s:h.s,q)
         calle.set([largo,lado(-1),tipo,rumbo],j*4);borde.set([ancho,lado(1)],j*2)
         continue
       }
       s=largo*k;d=Math.abs(ancho)*(ancho*k<0?-1:1)-e.borde(dentro?g.s:h.s,k)
       calle.set([s,d,tipo,k<0?rumbo+Math.PI:rumbo],j*4)
     }else calle.set(calzada?[s,99,tipo,0]:[s,d,tipo,0],j*4)
     // Lejos del eje y lejos del bordillo: ni rodadas ni rigola.
     if(calzada)borde.set([60,99],j*2)
     else if(sobra)borde.set([-50,-50],j*2)
     else if(tipo===tipos.disco)borde.set([x-p.getX(q[0]),z-p.getZ(q[0])],j*2)
     else if(tipo===tipos.adoquin)borde.set([suelo?.franjas??0,mejor?mejor.e.borde(mejor.h.s,1):2],j*2)
     else borde.set([tipo===tipos.losa?llano?despieces.rosa:despieces[suelo?.losa]??9:9,visto],j*2)
   }
   if(cuadro&&!calzada&&!sobra&&tipo!==tipos.losa&&tipo!==tipos.adoquin){
     const [a,b,c,d]=cuadro,lado=(m,o)=>Math.hypot(p.getX(m)-p.getX(o),p.getY(m)-p.getY(o),p.getZ(m)-p.getZ(o))
     const ab=lado(a,b),bc=lado(b,c),l=Math.min(ab,bc),primero=ab<bc?[a,d]:[a,b],segundo=ab<bc?[b,c]:[c,d]
     for(const j of primero)borde.set([0,l],j*2)
     for(const j of segundo)borde.set([l,0],j*2)
   }
   if(cuadro)i+=3
 }
 const largo=new Float32Array(p.count),resto=new Int16Array(p.count*4),corto=v=>Math.round(Math.max(-99,Math.min(99,v))*paso)
 for(let i=0;i<p.count;i++){
   if(i%3000===0)yield
   largo[i]=calle[i*4];resto[i*4]=corto(calle[i*4+1]);resto[i*4+1]=corto(borde[i*2]);resto[i*4+2]=corto(borde[i*2+1])
   resto[i*4+3]=Math.round((calle[i*4+2]*16+calle[i*4+3]+8)*junta)
 }
 geometry.setAttribute('calle',new T.BufferAttribute(largo,1))
 const b=new T.BufferAttribute(resto,4);geometry.setAttribute('borde',b)
}

// Lo que hay entre el fondo de la acera y las casas, que era tierra lisa: un
// firme que baja sin escalón desde la acera hasta la cota donde ya se pisaba.
// `hondo` lo acorta en las calles con jardines: solo llega a la casa que esté a
// esos metros, y no pavimenta lo que hay detrás de una valla.
export function rellenos(...a){const g=rellenando(...a);for(;;){const r=g.next();if(r.done)return r.value}}
// Lo mismo por pasos cortos, para levantarlo en marcha.
export function* rellenando(ejes,calle,tapado,height){
 // `relleno`: hasta cuántos metros de la acera. Donde hay jardines, pocos o nada.
 const pos=[],color=[],{suelo={}}=calle,hondo=suelo.hondo??suelo.relleno??13,tonos=new Map(),tinta=q=>{if(!tonos.has(q))tonos.set(q,new T.Color(q));return tonos.get(q)}
 const invade=(x,z)=>ejes.cerca(x,z).some(e=>{if(e.dueno===calle)return false;const h=e.proyectar(x,z);return h.d<e.borde(h.s,h.offset<0?-1:1)+.1})
 const deOtra=(x,z)=>ejes.cerca(x,z).some(e=>{if(!e.dueno||e.dueno===calle)return false;const h=e.proyectar(x,z),k=h.offset<0?-1:1;return Math.abs(h.offset)>h.d-.05&&h.d<e.fuera(h.s,k)})
 for(const e of ejes)if(e.dueno===calle)for(const k of [-1,1]){
   const n=Math.max(1,Math.round(e.largo/1.6)),filas=[]
   for(let i=0;i<=n;i++){
     if(i%8===7)yield
     // Donde los datos no traen acera, y la ficha dice su ancho, se pone entera.
     const s=e.largo*i/n,sin=suelo.vias&&!suelo.soloAceras&&e.fuera(s,k)<=e.w/2+.5,f=sin?e.w/2+.05:e.fuera(s,k),en=d=>e.en(s,k*d)
     let D=0
     if(sin||!e.abierto(s,k)&&f>e.w/2+.5)for(let d=f-.3;d<f+hondo;d+=.3){
       const [x,z]=en(d)
       if(invade(x,z))break
       if(tapado(x,z,0)){D=d+.2;break}
       // Sin casa delante, hasta la acera de la calle que cruza.
       if(sin&&(d<f+suelo.acera||deOtra(x,z)))D=d
     }
     if(D<f+.1){filas.push(null);continue}
     const y=(d,q)=>{const [x,z]=en(d);return [x,height(x,z)+q,z]}
     const a=y(f-.08,sin?.004:-.006),m=Math.min(D,f+.75),b=y(m,sin?.02:-.034),z=y(D,sin?.02:-.034)
     filas.push([a,b,z])
   }
   for(let i=1;i<=n;i++){
     const a=filas[i-1],b=filas[i]
     if(!a||!b)continue
     for(const j of [0,1]){
       const q=[a[j],b[j],b[j+1],a[j+1]]
       const c=tinta(suelo.tonoEn?.((q[0][0]+q[2][0])/2,(q[0][2]+q[2][2])/2)??suelo.tono??'#ddd3c1')
       for(const t of [0,1,2,0,2,3]){pos.push(...q[t]);color.push(c.r,c.g,c.b)}
     }
   }
 }
 // Explanadas que los datos dejan en tierra: un paño a ras, partido para que
 // siga la pendiente.
 for(const {p,tono,alto=.03} of suelo.explanadas??[]){
   const c=tinta(tono??suelo.tono??'#ddd3c1'),v=p.map(([x,z])=>new T.Vector2(x,z))
   let hasta=pos.length+900
   const pon=function*(a,b,d,n){
     const m=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],l=[[a,b],[b,d],[d,a]].map(([p,q])=>Math.hypot(p[0]-q[0],p[1]-q[1])),i=l.indexOf(Math.max(...l))
     if(n&&l[i]>2.2){const [p,q,r]=[[a,b,d],[b,d,a],[d,a,b]][i],h=m(p,q);yield* pon(p,h,r,n-1);yield* pon(h,q,r,n-1);return}
     if(pos.length>hasta){hasta=pos.length+900;yield}
     for(const [x,z] of [a,b,d]){pos.push(x,height(x,z)+alto,z);color.push(c.r,c.g,c.b)}
   }
   for(const t of T.ShapeUtils.triangulateShape(v,[])){
     const q=t.map(i=>p[i]),giro=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])
     yield* pon(...giro>0?[q[0],q[2],q[1]]:q,14)
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(color,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(pos.length/3*2,2))
 g.setAttribute('normal',new T.Float32BufferAttribute(pos.map((_,i)=>i%3===1?1:0),3))
 g.name='Acera hasta las casas'
 return g
}

// Lámina de usos: R, pie de las casas · G, manchas · B, árboles y hojas ·
// A, calzada (128 en el bordillo, 0 a cuatro metros de él, 255 en los cruces).
// Por encima de 138 las bandas y bordillos que la cruzan no se dibujan.
// `tierra` de la ficha, [x0,x1,lado]: tramos de su eje que dan a un solar abierto.
// Con `sinSolera`, junto a una calzada sin acera sigue la tierra de siempre: solo
// se pavimenta el lado que la tiene.
export function orillas(e,d){
 const out=[],n=Math.max(1,Math.ceil(e.largo/6))
 for(const k of [-1,1]){
   let tira=[]
   const cierra=()=>{if(tira.length>1)out.push([...tira.map(s=>e.en(s,0)),...tira.reverse().map(s=>e.en(s,k*(e.borde(s,k)+d)))]);tira=[]}
   for(let i=0;i<=n;i++){const s=e.largo*i/n;if(e.fuera(s,k)>e.w/2+.5)tira.push(s);else cierra()}
   cierra()
 }
 return out
}
// La calzada con el ancho de cada lado: un aparcamiento en una acera no puede
// comerse la tierra de la otra.
export function franja(e,d){
 const n=Math.max(1,Math.ceil(e.largo/2)),lado=k=>Array.from({length:n+1},(_,i)=>e.en(e.largo*i/n,k*(e.borde(e.largo*i/n,k)+d)))
 return [...lado(-1),...lado(1).reverse()]
}
// Las calles que cortan a otra en su calzada, y la calzada de cada una. Se miden
// una vez: la lámina se rehace por losas al andar.
const pistas=new WeakMap(),cruces=new WeakMap()
const pista=e=>pistas.get(e)??pistas.set(e,franja(e,.1)).get(e)
export function cruzados(e,proximos){
 let suyos=cruces.get(e);if(!suyos)cruces.set(e,suyos=new Map())
 return proximos.filter(f=>{
   if(f===e||f.id===e.id||lotes(f)<=lotes(e))return false
   if(!suyos.has(f))suyos.set(f,pisa(e,f)||pisa(f,e))
   return suyos.get(f)
 })
}
const orden=new WeakMap();let cuenta=0
const lotes=e=>orden.get(e)??orden.set(e,++cuenta).get(e)
// ¿Entra el eje de `f` en la calzada de `e` cruzándola, y no a su lado?
function pisa(e,f){
 for(let i=1;i<f.p.length;i++){
   const a=f.p[i-1],b=f.p[i],l=dist(a,b),n=Math.max(1,Math.ceil(l/1.5))
   for(let j=0;j<=n;j++){
     const x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n,h=e.proyectar(x,z)
     if(h.d>e.borde(h.s,h.offset<0?-1:1)-.3)continue
     const p=e.en(Math.max(0,h.s-.3),0),q=e.en(Math.min(e.largo,h.s+.3),0),m=dist(p,q)||1
     if(Math.abs((b[0]-a[0])*(q[1]-p[1])-(b[1]-a[1])*(q[0]-p[0]))/(l*m)>.4)return true
   }
 }
 return false
}
export function lamina(map,ejes,small){
 // El borde de una calle sale igual para todas sus losas: se guarda el de las últimas.
 const hechos=new Map(),guarda=(f,n)=>(e,d)=>{
   let m=hechos.get(e)
   if(!m){if(hechos.size>=60)hechos.delete(hechos.keys().next().value);hechos.set(e,m=new Map())}
   const k=n+d
   if(!m.has(k))m.set(k,f(e,d))
   return m.get(k)
 },orillasDe=guarda(orillas,'o'),franjaDe=guarda(franja,'f')
 // En el móvil, losas de la mitad: cada una que entra cuesta la cuarta parte.
 const q=small?1.3:1.6,lado=small?20:40,w=lado*q,cosas=new Map()
 for(const calle of calles)if(calle.suelo){
   const dentro=(p,m)=>enTramo(calle,p,m),{fixtures}=(map.street||map.inland)?.town||{fixtures:[]},medio=p=>[0,1].map(i=>p.reduce((s,v)=>s+v[i],0)/p.length)
   const caja=p=>[Math.min(...p.map(v=>v[0])),Math.max(...p.map(v=>v[0])),Math.min(...p.map(v=>v[1])),Math.max(...p.map(v=>v[1]))]
   cosas.set(calle,{casas:casasEn(map,calle,4).map(e=>({p:e.p,c:caja(e.p)})),
     nubes:[...[...tables(map,map.storefronts||[]),...stalls].map(t=>[medio(t.p),Math.min(4,1+dist(t.p[0],t.p[2])*.7),'g',.85]).filter(([m])=>dentro(m)),
       ...fixtures.filter(f=>dentro(f.p)&&(f.type==='bench'||f.type==='lamp')).map(({type,p})=>[p,type==='bench'?1.9:.9,'g',type==='bench'?.8:.65]),
       ...fixtures.filter(f=>f.type==='tree'&&dentro(f.p,4)).flatMap(({p})=>[[p,3.4,'b',1],[p,1.7,'g',.6]])]})
 }
 // Dos dibujos, uno al lado del otro: leerlos de una vez cuesta la mitad.
 const c=document.createElement('canvas');c.width=2*w;c.height=w
 const a=c.getContext('2d',{willReadFrequently:true}),b=a,trazo=(g,p,cierra)=>{g.beginPath();for(const [x,z] of p)g.lineTo(x,z);if(cierra)g.closePath()}
 // El lienzo apunta los trazos y no pinta hasta que se lee: leer un punto entre
 // paso y paso hace que cada uno pague lo suyo.
 const pinta=()=>a.getImageData(0,0,1,1)
 return new Ventana({paso:1/q,puntos:w,losas:small?17:11,nombre:'Suelo · usos',guarda:small?400:160,*llenar(datos,x,z){
   const suyas=rozan(x,z,lado,0,c=>c.suelo?.tramo)
   if(!suyas.length)return false
   const roza=([x0,x1,z0,z1],m)=>x0<x+lado+m&&x1>x-m&&z0<z+lado+m&&z1>z-m
   a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.fillStyle='#000';a.fillRect(0,0,2*w,w);a.globalCompositeOperation='lighten';a.lineJoin=a.lineCap='round'
   for(const calle of suyas){
     const {tramo:{x0,x1,z0,z1},cruces=[],limpiar}=calle.suelo,{casas,nubes}=cosas.get(calle),cerca=casas.filter(e=>roza(e.c,3))
     const marco=(g,z0,z1,en=w)=>{g.save();g.beginPath();g.rect(en,0,w,w);g.clip();g.setTransform(q,0,0,q,en-x*q,-z*q);g.beginPath();g.rect(x0,z0,x1-x0,z1-z0);g.clip()}
     marco(a,z0,z1,0)
     for(let i=0;i<6;i++){
       a.strokeStyle=`rgb(${Math.round(255*((i+1)/6)**1.4)},0,0)`;a.lineWidth=2*(1.9*(1-i/6)+.12)
       for(const e of cerca){trazo(a,e.p,true);a.stroke()}
     }
     a.fillStyle='#f00';for(const e of cerca){trazo(a,e.p,true);a.fill()}
     for(const [[u,v],r,canal,fuerza] of nubes){
       if(!roza([u,u,v,v],r))continue
       const g=a.createRadialGradient(u,v,0,u,v,r),c=v=>canal==='g'?`rgb(0,${Math.round(v*255)},0)`:`rgb(0,0,${Math.round(v*255)})`
       g.addColorStop(0,c(fuerza));g.addColorStop(.45,c(fuerza*.7));g.addColorStop(1,c(0));a.fillStyle=g;a.fillRect(u-r,v-r,2*r,2*r)
     }
     a.restore();pinta();yield
     const proximos=ejes.aMenos(x+lado/2,z+lado/2,lado*.71+16)
     const calzadas=(z0,z1,ds)=>{
       if(z1<=z0)return
       marco(b,z0,z1)
       for(const d of ds){
         const v=Math.round(255*(.5-d/8));b.strokeStyle=`rgb(${v},0,0)`
         for(const e of proximos){
           if(d>.2&&calle.suelo.sinSolera){for(const p of orillasDe(e,d)){trazo(b,p,true);b.fillStyle=b.strokeStyle;b.fill()}continue}
           if(calle.suelo.sinSolera){trazo(b,franjaDe(e,d),true);b.fillStyle=b.strokeStyle;b.fill();continue}
           const ancho=2*(Math.max(e.borde(e.largo/2,1),e.borde(e.largo/2,-1))+d)
           if(ancho>.2){b.lineWidth=ancho;b.lineCap='butt';trazo(b,e.p);b.stroke()}
         }
       }
       b.restore()
     }
     const corte=Math.max(z0,Math.min(z1,limpiar?.z1??z0)),fuera=[4,3.3,2.6,1.9,1.2,.6,.2,-.1]
     calzadas(corte,z1,fuera);calzadas(z0,corte,[...fuera,-.34,-.6,-1])
     pinta();yield
     const {tierra=[]}=calle.suelo
     if(tierra.length){
       // Solares sin valla: junto a la acera sigue habiendo tierra, no solera.
       marco(b,z0,z1);b.globalCompositeOperation='source-over';b.fillStyle='#1a0000'
       for(const [u0,u1,k] of tierra)for(const e of proximos)if(e.dueno===calle){
         const n=Math.max(2,Math.ceil(e.largo/3)),l=Array.from({length:n+1},(_,i)=>e.largo*i/n).filter(s=>{const [u]=e.en(s,0);return u>u0&&u<u1})
         if(l.length>1){trazo(b,[...l.map(s=>e.en(s,k*(e.fuera(s,k)+.1))),...l.reverse().map(s=>e.en(s,k*(e.fuera(s,k)+7)))],true);b.fill()}
       }
       b.restore()
     }
     marco(b,z0,z1)
     b.fillStyle='#f00';b.strokeStyle='#b80000';b.lineWidth=2.6
     for(const p of cruces){trazo(b,p,true);b.stroke();b.fill()}
     b.fillStyle='#b80000';for(const p of limpiar?.areas??[]){trazo(b,p,true);b.fill()}
     // Con .92 se quitan además las marcas viales: rayas de borde que cruzaban una boca.
     b.fillStyle='#eb0000';for(const p of limpiar?.pintura??[]){trazo(b,p,true);b.fill()}
     // La rigola de una calle no cruza la calzada de otra: se quita donde se pisan.
     b.fillStyle='#cc0000'
     for(const e of proximos)for(const f of cruzados(e,proximos)){b.save();trazo(b,pista(e),true);b.clip();trazo(b,pista(f),true);b.fill();b.restore()}
     b.lineCap='butt';for(const {p,ancho} of limpiar?.lineas??[]){b.lineWidth=ancho;trazo(b,p);b.stroke()}
     // Entre .76 y .82 solo se quita la rigola; la acera no se entera.
     b.strokeStyle='#cc0000';b.lineWidth=1.5;for(const p of limpiar?.rigolas??[]){trazo(b,p);b.stroke()}
     b.restore();pinta();yield
   }
   const {data:u}=a.getImageData(0,0,2*w,w)
   for(let j=0;j<w;j++)for(let i=0;i<w;i++){
     const n=(j*w+i)*4,m=(j*2*w+i)*4
     datos[n]=u[m];datos[n+1]=u[m+1];datos[n+2]=u[m+2];datos[n+3]=u[m+4*w]
   }
 }})
}
export const edificios=(map,calle)=>buildingIndex(casasEn(map,calle,30))
