import * as T from 'three'
import {segment,buildingIndex,dist} from '../../geo.js'
import {lotsOf} from '../../viario/lots.js'
import {edge,opening,outer} from '../../viario/curbs.js'
import {bayWidth} from '../../town.js'
import {stalls,tables} from '../../shopStands.js'
import {zona} from '../piloto/zona.js'

// Medidas de la calle para dibujar el suelo: qué hay en cada punto, a cuánto
// queda el bordillo y hacia dónde corre la acera. Todo sale de los mismos ejes
// que usa el juego; aquí no se mueve nada.
export const tramo={x0:-1012,x1:-866,z0:-541,z1:23}
const enTramo=([x,z],m=0)=>x>tramo.x0-m&&x<tramo.x1+m&&z>tramo.z0-m&&z<tramo.z1+m
const enZona=(x,z)=>x>zona.x0-zona.margen&&x<zona.x1+zona.margen&&z>zona.z0-zona.margen&&z<zona.z1+zona.margen
// Centro del cruce sur, donde se pisan los trazados de cuatro calles: todo asfalto.
export const cruceSur=[[-897.7,-513.3],[-895.7,-511.3],[-890.9,-509.4],[-879,-512.8],[-879.8,-515.0],[-880.7,-517.0],[-881.6,-519.1],[-882.7,-519.3],[-888.4,-518.0],[-888.8,-518.4],[-890.2,-520.1],[-890.9,-520.2]]

// Un sector fuera de la zona, o que solo roza su margen a 60 m de la calle, no
// necesita saber nada de ella.
export function toca(geometry){
 if(!geometry.boundingBox)geometry.computeBoundingBox()
 const {min,max}=geometry.boundingBox,m=zona.margen
 return max.x>zona.x0+14&&min.x<zona.x1+m&&max.z>zona.z0-m&&min.z<zona.z1+m
}
export function ejesDe({viario,town}){
 const lista=[],medidos=[]
 for(const lot of lotsOf(viario))for(const r of lot.runs.values()){
   if(r.deck||!r.p.some(p=>enZona(...p)))continue
   lista.push({id:r.id,tomas:r.kind==='tomas',p:r.p,w:r.w,largo:r.length,suma:lista.length*37.3,
     proyectar:(x,z)=>r.project(x,z),en:(s,d)=>r.at(s,d),
     borde:(s,k)=>edge(r,s,k),fuera:(s,k)=>outer(r,s,k),abierto:(s,k)=>opening(r,s,k)})
   medidos.push(r)
 }
 // Lo que aún dibuja la calle sin medir: el tramo sur de Sant Tomàs y otras.
 for(const {r,a,b,l,kind} of town?.streets||[]){
   const m=[(a[0]+b[0])/2,(a[1]+b[1])/2]
   if(!enZona(...m)||medidos.some(q=>q.id===r.id&&q.project(...m).d<.5))continue
   const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,paso=kind==='tomas'?3.31:2.2
   const borde=(s,k)=>r.w/2+bayWidth(r,m[1],k)
   lista.push({id:r.id,tomas:kind==='tomas',ras:true,p:[a,b],w:r.w,largo:l,suma:lista.length*37.3,
     proyectar(x,z){const h=segment(x,z,a,b);return {...h,s:h.t*l,offset:(x-h.x)*-v+(z-h.z)*u}},
     en:(s,d)=>[a[0]+u*s-v*d,a[1]+v*s+u*d],
     borde,fuera:(s,k)=>borde(s,k)+paso,abierto:()=>false})
 }
 // Casillas de 10 m con los ejes que pasan cerca.
 const casillas=new Map()
 lista.cerca=(x,z)=>{
   const i=Math.floor(x/10),j=Math.floor(z/10),k=i*4096+j
   if(!casillas.has(k)){
     const c=[i*10+5,j*10+5]
     // Solo los ejes que pueden ser el más próximo a algún punto de la casilla.
     const d=lista.map(e=>e.p.reduce((m,p,n)=>n?Math.min(m,segment(...c,e.p[n-1],p).d):m,1e9)),tope=Math.min(26,Math.min(...d)+21)
     casillas.set(k,lista.filter((_,n)=>d[n]<tope))
   }
   return casillas.get(k)
 }
 return lista
}

const lineal=c=>new T.Color(c).toArray()
const igual=(c,q)=>Math.abs(c[0]-q[0])+Math.abs(c[1]-q[1])+Math.abs(c[2]-q[2])<.004
const discos=['#c27b68','#f4e3cb'].map(lineal),lomos=['#f3f0de','#dedcd0'].map(lineal),caras=['#8f918c'].map(lineal)
export const tipos={losa:1,banda:2,disco:3,bordillo:4,cara:5,calzada:6}
export function tipoDe(c){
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
export const paso=327,junta=292
export function orientar(geometry,ejes,calzada=false){
 const {position:p,color,index}={...geometry.attributes,index:geometry.index},n=index?index.count:p.count
 const calle=new Float32Array(p.count*4),borde=new Float32Array(p.count*2)
 const v=i=>index?index.getX(i):i
 for(let i=0;i<n;i+=3){
   const q=[v(i),v(i+1),v(i+2)]
   let cx=0,cz=0
   for(const j of q){cx+=p.getX(j)/3;cz+=p.getZ(j)/3}
   if(!enZona(cx,cz))continue
   let mejor,menor=1e9
   for(const e of ejes.cerca(cx,cz)){
     const h=e.proyectar(cx,cz),k=h.offset<0?-1:1,m=calzada?h.d-e.w/2:h.d-e.borde(h.s,k)
     // En la acera manda el bordillo más próximo que queda delante.
     const peso=(calzada||m>-.4?Math.max(m,0):6-m)+(Math.abs(h.offset)<h.d-.05?3:0)-(e.tomas?.6:0)
     if(peso<menor){menor=peso;mejor={e,k,h}}
   }
   const c=[color.getX(q[0]),color.getY(q[0]),color.getZ(q[0])]
   const tipo=calzada?tipos.calzada:tipoDe(c)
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
     let s=x,d=z
     if(mejor){
       const {e,k,h}=mejor,g=e.proyectar(x,z)
       // Más allá del final del eje se sigue en línea recta.
       const a=e.en(h.s,0),t=(x-a[0])*Math.cos(rumbo)+(z-a[1])*Math.sin(rumbo)
       const recta=-(x-a[0])*Math.sin(rumbo)+(z-a[1])*Math.cos(rumbo),dentro=Math.abs(g.d-Math.abs(g.offset))<.03
       const largo=(dentro?g.s:h.s+t)+e.suma,ancho=dentro?g.offset:recta
       if(calzada){
         const lado=q=>!e.tomas||e.abierto(h.s,q)?99:e.borde(dentro?g.s:h.s,q)
         calle.set([largo,lado(-1),tipo,rumbo],j*4);borde.set([ancho,lado(1)],j*2)
         continue
       }
       s=largo*k;d=Math.abs(ancho)*(ancho*k<0?-1:1)-e.borde(dentro?g.s:h.s,k)
       calle.set([s,d,tipo,k<0?rumbo+Math.PI:rumbo],j*4)
     }else calle.set(calzada?[s,99,tipo,0]:[s,d,tipo,0],j*4)
     if(calzada)borde.set([99,99],j*2)
     else if(tipo===tipos.disco)borde.set([x-p.getX(q[0]),z-p.getZ(q[0])],j*2)
     else borde.set([9,9],j*2)
   }
   if(cuadro&&!calzada&&tipo!==tipos.losa){
     const [a,b,c,d]=cuadro,lado=(m,o)=>Math.hypot(p.getX(m)-p.getX(o),p.getY(m)-p.getY(o),p.getZ(m)-p.getZ(o))
     const ab=lado(a,b),bc=lado(b,c),l=Math.min(ab,bc),primero=ab<bc?[a,d]:[a,b],segundo=ab<bc?[b,c]:[c,d]
     for(const j of primero)borde.set([0,l],j*2)
     for(const j of segundo)borde.set([l,0],j*2)
   }
   if(cuadro)i+=3
 }
 const largo=new Float32Array(p.count),resto=new Int16Array(p.count*4),corto=v=>Math.round(Math.max(-99,Math.min(99,v))*paso)
 for(let i=0;i<p.count;i++){
   largo[i]=calle[i*4];resto[i*4]=corto(calle[i*4+1]);resto[i*4+1]=corto(borde[i*2]);resto[i*4+2]=corto(borde[i*2+1])
   resto[i*4+3]=Math.round((calle[i*4+2]*16+calle[i*4+3]+8)*junta)
 }
 geometry.setAttribute('calle',new T.BufferAttribute(largo,1))
 const b=new T.BufferAttribute(resto,4);geometry.setAttribute('borde',b)
}

// Lo que hay entre el fondo de la acera y las casas, que era tierra lisa: un
// firme que baja sin escalón desde la acera hasta la cota donde ya se pisaba.
export function rellenos(ejes,tapado,height){
 const pos=[],color=[],c=new T.Color('#ddd3c1')
 const invade=(x,z)=>ejes.cerca(x,z).some(e=>{if(e.tomas)return false;const h=e.proyectar(x,z);return h.d<e.borde(h.s,h.offset<0?-1:1)+.1})
 for(const e of ejes)if(e.tomas)for(const k of [-1,1]){
   const n=Math.max(1,Math.round(e.largo/1.6)),filas=[]
   for(let i=0;i<=n;i++){
     const s=e.largo*i/n,f=e.fuera(s,k),en=d=>e.en(s,k*d)
     let D=0
     if(!e.abierto(s,k)&&f>e.w/2+.5)for(let d=f-.3;d<f+13;d+=.3){
       const [x,z]=en(d)
       if(invade(x,z))break
       if(tapado(x,z,0)){D=d+.2;break}
     }
     if(D<f+.1){filas.push(null);continue}
     const y=(d,q)=>{const [x,z]=en(d);return [x,height(x,z)+q,z]}
     const a=y(f-.08,-.006),m=Math.min(D,f+.75),b=y(m,-.034),z=y(D,-.034)
     filas.push([a,b,z])
   }
   for(let i=1;i<=n;i++){
     const a=filas[i-1],b=filas[i]
     if(!a||!b)continue
     for(const j of [0,1]){
       const q=[a[j],b[j],b[j+1],a[j+1]]
       for(const t of [0,1,2,0,2,3]){pos.push(...q[t]);color.push(c.r,c.g,c.b)}
     }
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
// A, calzada (128 en el bordillo, 0 a cuatro metros de él, 255 en el cruce sur).
export function lamina(map,ejes,arboles,small){
 const {x0,x1,z0,z1}=tramo,q=small?1.3:1.6,w=Math.round((x1-x0)*q),h=Math.round((z1-z0)*q)
 const lienzo=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#000';g.fillRect(0,0,w,h);g.setTransform(q,0,0,q,-x0*q,-z0*q);g.globalCompositeOperation='lighten';g.lineJoin=g.lineCap='round';return g}
 const a=lienzo(),b=lienzo()
 const trazo=(g,p,cierra)=>{g.beginPath();for(const [x,z] of p)g.lineTo(x,z);if(cierra)g.closePath()}
 const cerca=map.buildings.filter(e=>e.p.some(p=>enTramo(p,4)))
 for(let i=0;i<6;i++){
   a.strokeStyle=`rgb(${Math.round(255*((i+1)/6)**1.4)},0,0)`;a.lineWidth=2*(1.9*(1-i/6)+.12)
   for(const e of cerca){trazo(a,e.p,true);a.stroke()}
 }
 a.fillStyle='#f00';for(const e of cerca){trazo(a,e.p,true);a.fill()}
 const nube=(x,z,r,canal,fuerza)=>{
   const g=a.createRadialGradient(x,z,0,x,z,r),c=v=>canal==='g'?`rgb(0,${Math.round(v*255)},0)`:`rgb(0,0,${Math.round(v*255)})`
   g.addColorStop(0,c(fuerza));g.addColorStop(.45,c(fuerza*.7));g.addColorStop(1,c(0));a.fillStyle=g;a.fillRect(x-r,z-r,2*r,2*r)
 }
 for(const t of [...tables(map,map.storefronts||[]),...stalls]){
   const m=[0,1].map(i=>t.p.reduce((s,v)=>s+v[i],0)/t.p.length)
   if(enTramo(m))nube(...m,Math.min(4,1+dist(t.p[0],t.p[2])*.7),'g',.85)
 }
 for(const {type,p} of map.street?.town?.fixtures||[])if(enTramo(p)&&(type==='bench'||type==='lamp'))nube(...p,type==='bench'?1.9:.9,'g',type==='bench'?.8:.65)
 for(const [x,z] of arboles){nube(x,z,3.4,'b',1);nube(x,z,1.7,'g',.6)}
 for(const d of [4,3.3,2.6,1.9,1.2,.6,.2,-.1,-.34,-.6,-1]){
   const v=Math.round(255*(.5-d/8));b.strokeStyle=`rgb(${v},0,0)`
   for(const e of ejes){
     const ancho=2*(Math.max(e.borde(e.largo/2,1),e.borde(e.largo/2,-1))+d)
     if(ancho>.2){b.lineWidth=ancho;b.lineCap='butt';trazo(b,e.p);b.stroke()}
   }
 }
 b.fillStyle='#f00';b.strokeStyle='#b80000';b.lineWidth=2.6;trazo(b,cruceSur,true);b.stroke();b.fill()
 // Restos de banda sobre la acera de la rotonda.
 b.fillStyle='#b80000';trazo(b,[[-881,-511.4],[-876.6,-511.4],[-877.2,-514.6],[-878.1,-517.8],[-879.6,-521],[-883,-521]],true);b.fill()
 // Bordillo que cruza la boca de la calle que sale hacia el sur.
 b.lineWidth=1.5;b.lineCap='butt';trazo(b,[[-883.2,-522.4],[-875.6,-528.5]]);b.stroke()
 const u=a.getImageData(0,0,w,h).data,v=b.getImageData(0,0,w,h).data
 for(let i=0;i<v.length;i+=4)u[i+3]=v[i]
 const t=new T.DataTexture(new Uint8Array(u.buffer),w,h)
 t.minFilter=t.magFilter=T.LinearFilter;t.name='Suelo · usos';t.needsUpdate=true
 return {textura:t,marco:new T.Vector4(x0,z0,1/(x1-x0),1/(z1-z0))}
}
export const edificios=map=>buildingIndex(map.buildings.filter(b=>b.p.some(p=>enTramo(p,30))))
