import * as THREE from 'three'
import {box,tube,cone,ball,seto,label} from '../art.js'
import {dibujaGlorietas} from '../viario/glorieta.js'
import {move} from '../geo.js'
import {centro} from '../viario/d1/islas.js'
import {plantador} from '../viario/carretera/plantas.js'

// Lo que se reconoce de siete rotondas, visto en la calle (noviembre de 2024 y agosto de 2021):
// la llave de acero oxidado de la entrada del centro, el monumento al Día de las Paellas y, en
// Jaume I, el árbol de mosaico, el bloque de árboles recortados y el jardín de Carles Sarthou.
// Alturas sacadas de comparar con la distancia a la cámara (±15 %).
const {cos,sin,PI}=Math
const oxido=['#6e4a38','#5c3d2f','#7d5642']
// El paletón mira al sureste: rumbo de sus dientes en planta.
const T=.28

function llave({batch,height}){
 const [cx,cz]=centro,y0=height(cx,cz)+1.24
 // u, a lo largo del paletón; h, alto; c, tono; g, giro en el plano de la pieza.
 const pieza=(u,h,w,v,b,c=0,g=0,s=box)=>batch.add(s,oxido[c]??c,cx+u*cos(T),y0+h,cz+u*sin(T),w,v,b,-T,0,g)
 // Aro clavado en el césped, con dos resaltes.
 const n=12,R=1.08
 for(let i=0;i<n;i++){const a=(i+.5)*2*PI/n;pieza(R*cos(a),1.02+R*sin(a),.62,.4,.52,i%2,a+PI/2)}
 for(const k of [-1,1])pieza(k*1.25,1.25,.5,.72,.62,1)
 pieza(0,2.42,.86,.5,.62,1)
 // Tija y punta.
 pieza(0,5.75,.58,6.3,.46,0);pieza(.2,5.9,.14,5.9,.5,2)
 pieza(0,8.95,.7,.24,.56,1);pieza(0,9.62,.2,1.35,.2,1,0,cone)
 // Paletón: bloque hueco, brazo de abajo y gancho de arriba.
 pieza(1.02,6.1,1.5,2,.52,0);pieza(1.05,6.15,.62,1,.56,'#34251e');pieza(1.72,6.1,.2,2.15,.58,2)
 pieza(2.3,5.12,1.5,.3,.4,1);pieza(3.02,5.38,.24,.72,.4,1)
 for(let i=0;i<6;i++){const a=PI*(1-(i+.5)/6);pieza(2.32+.62*cos(a),7.05+.62*sin(a),.38,.26,.4,1,a+PI/2)}
 for(const t of [.6,2.5,3.9,5.6]){const [x,z]=move(centro,t,0,2.6);batch.add(box,'#d9d8d0',x,height(x,z)+1.36,z,.4,.26,.3,-t)}
}

const isla=[-1287.6,3593.4],paella=[-1290.6,3589.9],G=.507,MURO=2.3,LARGO=9.4,CORRO=5.1
// a, a lo largo del muro; d, hacia quien lo lee.
const en=(a,d)=>[paella[0]+a*cos(G)+d*sin(G),paella[1]-a*sin(G)+d*cos(G)]
const corro=Array.from({length:9},(_,i)=>{const a=(i+.5)*PI/9;return {p:en(CORRO*cos(a),MURO-CORRO*.92*sin(a)-.2),g:Math.atan2(.92*cos(a),sin(a))}})
function paellas(v){
 const {batch,height,gravel,scene,lights}=v,planta=plantador(v)
 const suelo=(x,z)=>height(x,z)+.13+.3*(1-(Math.hypot(x-isla[0],z-isla[1])/25.3)**2)
 const pon=(s,c,[x,z],y,w,h,d,g=G,rx=0,rz=0)=>batch.add(s,c,x,suelo(x,z)+y,z,w,h,d,g,rx,rz)
 // La grava acaba en un círculo de tierra con hierba rala.
 const n=32,rad=[0,6,12,17.5],q=(i,r)=>{const [x,z]=move(isla,i*2*PI/n,r);return [x,suelo(x,z)+.03,z]}
 for(let i=0;i<n;i++)for(let j=1;j<rad.length;j++)gravel.quad(q(i,rad[j-1]),q(i+1,rad[j-1]),q(i+1,rad[j]),q(i,rad[j]),(i*5+j*3)%7<2?'#a3a06f':'#b09a7c')
 // Piso de ladrillo, muro con el rótulo, dos machones y sus verjas abiertas.
 const alza=([x,z])=>[x,suelo(x,z)+.06,z],m=corro.length
 for(let i=1;i<m;i++)gravel.tri(alza(en(0,MURO)),alza(corro[i-1].p),alza(corro[i].p),'#8d6655')
 pon(box,'#93604a',en(0,MURO),.42,LARGO,1.1,.42);pon(box,'#b98a70',en(0,MURO),1,LARGO+.1,.08,.5)
 for(const [t,a,w] of [['Benicàssim',-2.5,3.6],['Dia de les Paelles',2,4.6]]){
   const [x,z]=en(a,MURO+.235);label(scene,t,x,suelo(x,z)+.55,z,G,w,.6,'#5d5148','#d8d0c0')
 }
 for(const k of [-1,1]){
   pon(box,'#9a644d',en(k*(LARGO/2+.3),MURO),.95,.62,2.15,.62);pon(box,'#c2b7a3',en(k*(LARGO/2+.3),MURO),2.06,.74,.1,.74)
   for(let i=0;i<5;i++)pon(box,'#6b7370',en(k*(LARGO/2+.75+i*.3),MURO+.1+i*.12),.95,.07,1.8,.07)
   for(const y of [.2,1.7])pon(box,'#6b7370',en(k*(LARGO/2+1.35),MURO+.34),y,1.35,.07,.05,G-k*.38)
 }
 for(const {p,g} of corro){pon(box,'#a26f58',p,.34,1.78,.8,.4,G-g);pon(box,'#c09279',p,.76,1.8,.07,.48,G-g)}
 // La paella, de hierro, sobre su trípode.
 for(let i=0;i<3;i++){const a=i*2*PI/3;pon(tube,'#3b3a38',en(.95*cos(a),.95*sin(a)),1,.07,2,.07)}
 pon(tube,'#2d2d2c',en(0,0),2.08,1.5,.16,1.5);pon(tube,'#383836',en(0,0),2.24,1.68,.2,1.68);pon(tube,'#1f1f1f',en(0,0),2.35,1.6,.03,1.6)
 for(const k of [-1,1])pon(box,'#4a4946',en(k*1.8,0),2.3,.26,.07,.6)
 // Farolas de tres globos.
 for(const [a,d] of [[-5.6,1.2],[5.6,1.2],[-3.4,-4.6],[3.4,-4.6]]){
   const p=en(a,d)
   pon(tube,'#22282a',p,2,.07,4,.07);pon(tube,'#22282a',p,.35,.16,.7,.16);pon(box,'#22282a',p,3.7,1.2,.07,.07)
   for(const k of [-1,0,1]){const g=[p[0]+k*.58*cos(G),p[1]-k*.58*sin(G)];pon(ball,'#f0ece0',g,k?3.95:4.25,.2,.23,.2)}
   lights?.push([p[0],suelo(...p)+4,p[1]])
 }
 for(const [a,d,h] of [[-6.8,-1.6,2.7],[6.9,-1.4,2.6],[1.5,-7,2.4]])planta('palmera',...en(a,d),h)
 planta('mata',...en(-1.4,-6.6),2.5,.4,.2);planta('mata',...en(.2,-7.4),2,.9,.2)
}

// Gimeno Tomás con Jaume I: tronco y copa redonda cubiertos de mosaico.
const mosaico=[-461.4,1699.4]
function arbol({batch,height}){
 const [x,z]=mosaico,y=height(x,z)+.13
 batch.add(ball,'#a39c8d',x,y+.2,z,.78,.42,.78);batch.add(cone,'#aaa294',x,y+.85,z,.62,1.5,.62)
 batch.add(tube,'#b0a897',x,y+1.35,z,.27,2,.27);batch.add(ball,'#c2b9a4',x,y+3,z,1.05,1.05,1.05)
 const color=['#d47f2e','#55784f','#3f6d86','#e8e2d2','#c2542f','#6c9a8d'],n=54
 for(let i=0;i<n;i++){
   const v=1-2*(i+.5)/n,a=i*2.39996,r=Math.sqrt(1-v*v),k=1.04
   batch.add(box,color[(i*5+(i>>2))%6],x+k*r*sin(a),y+3+k*v,z+k*r*cos(a),.36,.3,.05,a,-Math.asin(v))
 }
}
// Jaume I, 210: copas unidas y recortadas en un prisma, a dos metros del suelo.
const bloque=[-412.3,1020.2],B=1.64
const troncos=[-4.6,-1.6,1.6,4.6].flatMap((a,i)=>[-4.6,-1.5,1.5,4.6].map((b,j)=>[bloque[0]+(a+.4*sin(j*2+i))*cos(B)+b*sin(B),bloque[1]-(a+.4*sin(j*2+i))*sin(B)+b*cos(B)]))
function copas({batch,height}){
 const y=height(...bloque)+.13,l=12.2/4
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const a=(i-1.5)*l,b=(j-1.5)*l
   batch.add(seto,(i+j)%2?'#4a6d35':'#456631',bloque[0]+a*cos(B)+b*sin(B),y+4.1,bloque[1]-a*sin(B)+b*cos(B),l+.02,4.2+.06*((i*3+j)%3),l+.02,B)
 }
 troncos.forEach(([x,z],i)=>batch.add(tube,'#85776a',x,y+1.1,z,.13,2.5,.13,0,.13*sin(i*1.9),.13*cos(i*2.7)))
}
// Carles Sarthou: franja de grava entre dos de césped y, a los lados, árboles cercados de seto.
const sarthou=[-469.3,-611.7],RS=14.6
function jardinSarthou(v){
 const {batch,gravel,height}=v,[cx,cz]=sarthou,planta=plantador(v),en=(a,b,y)=>[cx+a,height(cx+a,cz+b)+y,cz+b]
 const franja=(p,q,y,color,tope)=>{for(let i=0;i<4;i++){
   const [a,c]=[p+(q-p)*i/4,p+(q-p)*(i+1)/4],[m,n]=[a,c].map(w=>Math.min(tope,Math.sqrt(RS*RS-w*w)))
   for(let j=0;j<4;j++){const f=t=>[-1+j/2,-.5+j/2][t];gravel.quad(en(a,m*f(0),y),en(c,n*f(0),y),en(c,n*f(1),y),en(a,m*f(1),y),color)}
 }}
 franja(-5.8,-2,.165,'#64963f',99);franja(2,4.1,.165,'#64963f',99);franja(-2,2,.155,'#64963f',99);franja(-2,2,.2,'#a68a78',11.4)
 const pon=(a,b,l,g)=>batch.add(seto,'#4c7038',...en(a,b,.5),l,.75,.8,g)
 for(const [w,k] of [[-6.3,-1],[4.6,1]]){
   const h=Math.sqrt((RS-.5)**2-w*w),m=Math.round(2*h/2.4)
   for(let i=0;i<m;i++)pon(w,-h+2*h*(i+.5)/m,2*h/m+.05,PI/2)
   // El borde redondo, de una punta a otra de la cuerda.
   const t0=Math.acos(Math.abs(w)/(RS-.5)),s=Math.round(2*t0*RS/2.3)
   for(let i=0;i<s;i++){const t=-t0+2*t0*(i+.5)/s;pon(k*(RS-.5)*cos(t),(RS-.5)*sin(t),2*t0*RS/s+.1,PI/2-k*t)}
   for(const [a,b,l] of k<0?[[-9.4,-7.4,5],[-11.4,-1.8,5.4],[-9,3.2,5],[-10,8,4.6],[-8.2,.2,4.4]]:[[7.6,-9,4.8],[10.4,-4.4,5.2],[8.2,.8,5],[11,4.6,5],[7.4,8.4,4.6]])planta('olivo',cx+a,cz+b,l,a+b,.2)
   for(const j of [-1,1])planta('cipres',cx+w-k*.2,cz+j*(h-.7),2.5,0,.1)
 }
}

// Barca de madera varada en la rotonda de Mohíno con Ribalta: sitio y rumbo de la foto aérea,
// alturas de la foto de la calle. La proa mira al noroeste.
const barca=[-397.8,3153],RB=Math.atan2(-.18,-.98)
// [avance, media manga en la borda, media manga en el fondo, alto de la borda, alto del fondo]
const cuadernas=[[-3.3,.86,.42,1.62,.55],[-1.9,1.12,.6,1.5,.42],[0,1.2,.62,1.5,.4],[1.6,1,.42,1.62,.42],[2.8,.5,.16,1.86,.55],[3.5,.07,.04,2.08,.95]]
const casco=(()=>{
 const p=[],cara=(...q)=>{
   const [a,b,c]=q.map(v=>new THREE.Vector3(...v)),n=b.clone().sub(a).cross(c.clone().sub(a)),m=a.clone().add(b).add(c).divideScalar(3).sub(new THREE.Vector3(0,1.05,0))
   for(const v of n.dot(m)<0?[a,c,b]:[a,b,c])p.push(v.x,v.y,v.z)
 }
 const pared=(a,b,c,d)=>{cara(a,b,c);cara(a,c,d)},anillo=([s,w,f,y,h])=>[[s,y,-w],[s,(y+h)/2,-(w*.62+f*.38)],[s,h,-f],[s,h,f],[s,(y+h)/2,w*.62+f*.38],[s,y,w]]
 const r=cuadernas.map(anillo)
 for(let i=1;i<r.length;i++)for(let j=0;j<6;j++){const k=(j+1)%6;pared(r[i-1][j],r[i][j],r[i][k],r[i-1][k])}
 for(const a of [r[0],r.at(-1)])for(let j=2;j<6;j++)cara(a[0],a[j-1],a[j])
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(p.length/3*2),2));g.computeVertexNormals();return g
})()
function varada({batch,height}){
 const [x,z]=barca,y=height(x,z)+.42,c=cos(RB),s=sin(RB)
 const pon=(g,color,a,h,d,w,v,b,ry=0,rz=0)=>batch.add(g,color,x+a*c+d*s,y+h,z-a*s+d*c,w,v,b,RB+ry,0,rz)
 pon(casco,'#8a6344',0,0,0,1,1,1)
 // Regala roja, quilla, puntales, caseta clara y candelero.
 for(let i=1;i<cuadernas.length;i++)for(const k of [-1,1]){
   const [a,b]=[cuadernas[i-1],cuadernas[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),h=b[3]-a[3]
   pon(box,'#9c3b34',(a[0]+b[0])/2,(a[3]+b[3])/2,k*(a[1]+b[1])/2,Math.hypot(l,h)+.05,.17,.1,-k*Math.atan2(b[1]-a[1],b[0]-a[0]),Math.atan2(h,l))
 }
 pon(box,'#5f4634',.1,.36,0,6,.2,.14)
 for(const a of [-1.8,1.5])pon(box,'#6b5a47',a,.12,0,.28,.62,2)
 pon(box,'#d9d6cc',-.9,2,0,1.5,1.05,1.3);pon(box,'#c5c1b5',-.9,2.56,0,1.7,.08,1.5)
 for(const a of [.6,1.5,2.3])for(const k of [-1,1])pon(tube,'#cfd1cf',a,2,k*(a>2?.62:a>1?.92:1.08),.04,.72,.04)
}

// Rotonda junto al hotel del camino de la costa: corona roja, hierba y un olivo grande.
export const hotel={c:[-1080.6,3649.6],isla:15.1,gorjal:15.1,fuera:21.7,bordillo:'bicolor',orla:1.5,orlaColor:'#b8705a',relleno:'#7d8f55',loma:.7,
 plantas:[['olivo',-1080.2,3648.8,4.4,.4],['olivo',-1086.5,3645.5,2.6,1.7],['mata',-1075,3655,1.2,0],['mata',-1084,3657,1,1],['mata',-1073.5,3645,1.1,2]]}
// Junto a una rotonda, los pinos de barrio sorteados caían en las isletas de entrada: en las
// fotos de la calle ahí no hay ninguno.
export const juntoRotonda=(viario,x,z)=>[hotel,...(viario?.lots||[]).flatMap(l=>l.rings||[])].some(r=>r.isla&&Math.hypot(x-r.c[0],z-r.c[1])<r.fuera+14)

const rect=([x,z],g,w,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+i*w/2*cos(g)+j*d/2*sin(g),z-i*w/2*sin(g)+j*d/2*cos(g)])
export const solidosRotondas=()=>[
 rect(centro,-T,3,1),rect(en(0,MURO),G,LARGO+1.2,.6),rect(en(0,0),G,2.4,2.4),
 ...corro.map(({p,g})=>rect(p,G-g,1.8,.45)),
 rect(barca,RB,7,2.4),rect(hotel.plantas[0].slice(1,3),0,.6,.6),
 rect(mosaico,0,1.1,1.1),...troncos.map(p=>rect(p,0,.34,.34))
]
export function dibujaRotondas(v){llave(v);paellas(v);arbol(v);copas(v);jardinSarthou(v);varada(v);dibujaGlorietas([hotel],v)}
