import {offset} from '../../../ratlla.js'
import {OBRA as O} from '../ferrandis/obra.js'

// Lo que cuatro villas llevan delante de la fachada, según la foto del Catastro:
// porche levantado con su escalera y sus barandillas, faldones de toldo y
// persianas enrolladas. Los jardines están cerrados: nadie pisa el porche.
// Marco de cada cara: x hacia el mar, z hacia el sur, en su centro.
const {PI,sin,cos,hypot,atan2,round,max}=Math
const marco=(a,b)=>{const L=hypot(b[0]-a[0],b[1]-a[1]);return {q:[(a[0]+b[0])/2,(a[1]+b[1])/2,atan2(-(a[0]-b[0])/L,(b[1]-a[1])/L)],L}}
const punto=(o,q,x,z,y)=>{const [X,Z]=offset(q,x,z);return [X,o.height(q[0],q[1])+y,Z]}

// Barandilla de barras entre dos puntos [x,z,y] del marco.
function reja(o,q,A,B,c,{alto=.92,paso=.12,r=.009,ligera}={}){
 const P=(f,y)=>punto(o,q,A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,A[2]+(B[2]-A[2])*f+y),n=max(2,round(hypot(B[0]-A[0],B[1]-A[1])/(ligera?paso*1.5:paso))),l=ligera?3:5
 o.tubo([P(0,alto),P(1,alto)],.024,O.metal,c,ligera?4:6)
 o.tubo([P(0,.1),P(1,.1)],.014,O.metal,c,4)
 for(let i=0;i<=n;i++){const e=i%n===0;o.tubo([P(i/n,e?0:.1),P(i/n,alto)],e?.02:r,O.metal,c,l,false)}
}
// Porche levantado `h` con escalera centrada en `z` y `n` peldaños.
function porche(o,q,L,{h,hondo=2.6,z,ancho,n,muro,losa,peldano,hierro,postes=[]},small){
 const t=h/n
 o.caja(q,O.liso,muro,.03-hondo/2,0,h/2-.32,hondo+.06,h+.6,L-.04,{sin:'bt'})
 o.caja(q,O.gres,losa,.03-hondo/2,0,h-.02,hondo+.12,.05,L+.02,{bisel:.012})
 for(let i=1;i<n;i++){
   const y=h-i*t,x=.06+i*.3
   o.caja(q,O.liso,muro,x/2+.02,z,y/2-.15,x,y+.26,ancho-.05,{sin:'tob'})
   o.caja(q,O.granito,peldano,x-.15+.03,z,y-.02,.34,.045,ancho,{bisel:.012})
 }
 const a=z-ancho/2,b=z+ancho/2,cortes=[-L/2+.12,...postes,L/2-.12]
 for(const [u,v] of [[-L/2+.12,a],[b,L/2-.12]]){
   const m=[u,...cortes.filter(k=>k>u+.3&&k<v-.3),v]
   for(let i=1;i<m.length;i++)reja(o,q,[0,m[i-1],h],[0,m[i],h],hierro,{ligera:small})
 }
 for(const k of [a+.05,b-.05])reja(o,q,[.02,k,h],[(n-1)*.3+.02,k,t],hierro,{ligera:small,paso:.15})
}
// Toldo recogido: rollo bajo el dintel y faldón con ondas.
function faldon(o,q,z0,z1,y,{tela,ribete,cae=.3,x=.08},small){
 const n=max(3,round((z1-z0)/.3)),m=small?2:5
 o.tubo([punto(o,q,x,z0,y),punto(o,q,x,z1,y)],.065,O.lona,tela,small?5:8)
 for(let i=0;i<n*m;i++){
   const f=k=>{const e=k/(n*m);return [z0+(z1-z0)*e,y-cae+.07*(1-sin(PI*((k%m)/m)))]}
   const [u,yu]=f(i),[v,yv]=f(i+1)
   const w=(i+1)%m?yv:y-cae+.07
   o.cara([punto(o,q,x+.03,v,w),punto(o,q,x+.03,u,yu),punto(o,q,x+.04,u,y),punto(o,q,x+.04,v,y)],O.lona,tela)
   o.cara([punto(o,q,x+.034,v,w-.025),punto(o,q,x+.034,u,yu-.025),punto(o,q,x+.034,u,yu),punto(o,q,x+.034,v,w)],O.lona,ribete)
 }
}
// Persiana alicantina a medio bajar, con el rollo abajo y su cordón.
function esterilla(o,q,z0,z1,y,cae,c,small){
 const n=small?0:round(cae/.05),x=-.06
 o.caja(q,O.madera,c,x,(z0+z1)/2,y-cae/2,.012,cae,z1-z0)
 for(let i=0;i<n;i++)o.caja(q,O.madera,i%2?c:'#4b8f6e',x+.012,(z0+z1)/2,y-(i+.5)*cae/n,.014,.036,z1-z0,{sin:'btns'})
 o.tubo([punto(o,q,x+.02,z0,y-cae),punto(o,q,x+.02,z1,y-cae)],.055,O.madera,'#336f53',small?5:8)
 o.tubo([punto(o,q,x+.05,(z0+z1)/2,y-cae),punto(o,q,x+.05,(z0+z1)/2,y-cae-.75)],.008,O.liso,'#e8e2d2',3)
}
const TURQUESA='#2fa397',VERDE='#3f8463'
const CASAS=[
 // CP 1664, Méndez Vigo: seis peldaños de gres y hierro negro.
 {z:-1558.9,hacer(o,small){
   const {q,L}=marco([-53.9,-1563.4],[-55.1,-1554.4])
   porche(o,q,L,{h:.68,z:1.75,ancho:2.3,n:5,muro:'#dfae8e',losa:'#b98a6c',peldano:'#c9bfae',hierro:'#24282a',postes:[0]},small)
   for(const y of [3.92,7.62])for(const k of [-1,1])faldon(o,q,k*2.25-1.95,k*2.25+1.95,y,{tela:'#2f9c93',ribete:'#e6efe8',cae:.3},small)
   for(const [x,z,c] of [[1.75,3.25,'#a85d3c'],[1.05,.25,'#c8cdca'],[1.05,-1.7,'#c8cdca']])maceta(o,q,x,z,c,small)
 }},
 // CP 1666: porche turquesa, tres peldaños claros.
 {z:-1523.6,hacer(o,small){
   const {q,L}=marco([-58.9,-1528.9],[-58.9,-1518.3])
   porche(o,q,L,{h:.5,z:0,ancho:2.5,n:4,muro:'#d9b27a',losa:'#c9a37c',peldano:'#e6dcc6',hierro:TURQUESA,postes:[-1.72,1.72]},small)
   for(const y of [3.02,6.32])for(const k of [-1,0,1])faldon(o,q,k*3.44-1.62,k*3.44+1.62,y,{tela:'#2b8d84',ribete:'#e9efe9',cae:.24},small)
 }},
 // CP 1671, Villa Amparo: faldones verdes en las dos galerías.
 {z:-1453.4,hacer(o,small){
   const {q,L}=marco([-59.9,-1460.3],[-59.3,-1446.5]),v=(L-.3)/3
   for(const y of [3.2,6.62])for(const k of [-1,0,1])faldon(o,q,k*v-v/2+.1,k*v+v/2-.1,y,{tela:'#2c8f83',ribete:'#d9e8df',cae:.36},small)
 }},
 // CP 1651: persianas verdes arriba, toldos crudos abajo y gradas de piedra.
 {z:-1342,hacer(o,small){
   const P=[[-64.1,-1346],[-61.9,-1346.1],[-59.9,-1343.7],[-59.9,-1340.4],[-62.2,-1338],[-64.3,-1338]],q=[-61,-1342,0]
   for(let i=1;i<P.length-2;i++){
     const m=marco(P[i],P[i+1]),h=m.L/2-.36
     if(i===2){esterilla(o,m.q,-h,-.06,6.75,.62,VERDE,small);esterilla(o,m.q,.06,h,6.75,.62,VERDE,small)}
     else esterilla(o,m.q,-h,h,6.75,.78,VERDE,small)
     const f=(z,y)=>punto(o,m.q,.12,z,y)
     o.tubo([f(-h-.1,3.22),f(h+.1,3.22)],.1,O.lona,'#cdbd9c',small?6:9)
   }
   // Cuatro gradas que siguen el mirador, de dentro afuera.
   const C=[-62.6,-1342.05],aro=d=>P.slice(1,5).map(([x,z])=>{const u=x-C[0],v=z-C[1],l=hypot(u,v);return [x+u/l*d,z+v/l*d]})
   const base=o.height(q[0],q[1]),alto=.52,n=4
   for(let i=0;i<n;i++){
     const y=base+alto*(n-i)/n,A=aro(.12+i*.34),B=aro(i?.12+(i-1)*.34:-1.5)
     for(let j=0;j<A.length-1;j++){
       const a=A[j],b=A[j+1],c=B[j+1],d=B[j]
       o.cara([[b[0],y,b[1]],[a[0],y,a[1]],[d[0],y,d[1]],[c[0],y,c[1]]],O.granito,'#d3ccbd')
       o.cara([[b[0],y-alto/n-.02,b[1]],[a[0],y-alto/n-.02,a[1]],[a[0],y,a[1]],[b[0],y,b[1]]],O.granito,'#b9b2a4',undefined,[.75,.75,1,1])
     }
   }
   for(const z of [-3.3,3.3])maceta(o,q,1.1,z,'#b5673f',small,1.25)
 }}
]
function maceta(o,q,x,z,c,small,k=1){
 const [X0,Z0]=offset(q,x,z),pie=o.height(X0,Z0)-o.height(q[0],q[1])
 const P=y=>punto(o,q,x,z,pie+y*k),n=small?6:12
 o.tubo([P(0),P(.02),P(.3),P(.36),P(.37)],[.11,.13,.19,.21,.17].map(r=>r*k),O.liso,c,n)
 // Mata de hojas en arco.
 const h=small?7:16
 for(let i=0;i<h;i++){
   const a=i*2.4,l=(.38+.12*sin(i*5))*k,p=(f,s)=>{const r=l*f,w=s*.05*k*(1-f)*(f?1:.6),X=cos(a)*r-sin(a)*w,Z=sin(a)*r+cos(a)*w;return punto(o,q,x+X,z+Z,(.36+.5*f-.42*f*f)*k+pie)}
   o.cara([p(0,-1),p(0,1),p(.55,1),p(.55,-1)],O.liso,i%2?'#4d7a35':'#3d6a2e');o.cara([p(.55,-1),p(.55,1),p(1,0),p(1,0)],O.liso,'#5b8a3f')
 }
}
export function* villas({obra,small,z0,z1}){
 for(const c of CASAS)if(c.z>=z0&&c.z<z1){c.hacer(obra(c.z),small);yield}
}
