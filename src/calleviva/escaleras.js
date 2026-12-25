import {escaleras as datos} from './escalerasDatos.js'
import {HUELLA,TABICA,FONDO} from './peldanos.js'

// Escaleras y rampas de las puertas que quedan en alto. El mismo plan sirve para
// dibujarlas, para chocar con ellas y para no plantar encima.
const guardado=new WeakMap()
export function escaleras(map){
 // Nunca en los mapas pequeños de las pruebas.
 if(map.buildings?.[20861]?.p[0].join()!=='-1007.7,-242')return []
 if(guardado.has(map))return guardado.get(map)
 const filas=datos.split('\n').map(l=>{
   const [X,Z,G,M,Y,modo,k]=l.split(' ').map(Number),g=G/1e4,c=Math.cos(g),s=Math.sin(g),lado=Math.sign(M)
   const x=X/100,z=Z/100,m=Math.abs(M)/100,rampa=modo===9,n=rampa?0:k,largo=rampa?k/100:n*HUELLA
   // u corre a lo largo de la fachada y d sale de ella.
   const punto=(u,d)=>[x-s*lado*u+c*d,z+c*lado*u+s*d]
   const u0=modo===-1?-m-largo:-m,u1=modo===1?m+largo:m,D=rampa?largo:modo?FONDO:FONDO+largo
   return {x,z,y:Y/100,m,modo,n,rampa,largo,punto,p:[punto(u0,.1),punto(u1,.1),punto(u1,D),punto(u0,D)],medio:punto((u0+u1)/2,D/2)}
 })
 guardado.set(map,filas);return filas
}
// Quien anda sube uno o dos peldaños sin notarlo; solo se choca con las altas.
export const solidos=map=>escaleras(map).filter(t=>!t.rampa&&t.n>2).map(t=>({p:t.p,escalera:true}))

const LOSA='#ffffff',TABIQUE='#e4dac8',COSTADO='#f1ebe0',HIERRO='#34383a'
// Un cajón de piedra apoyado en su propio punto del terreno: tapa y las caras que se ven.
function cajon(s,t,u0,u1,d0,d1,y,height,frente=COSTADO){
 const en=(u,d,h)=>{const [x,z]=t.punto(u,d);return [x,h,z]}
 const pie=(u,d)=>Math.min(y-.05,height(...t.punto(u,d))-.3)
 const cara=(a,b,c,d,tono,w,h)=>{
   const k=.475,o=t.x*.13,q=[[o,0],[o+w*k,0],[o+w*k,h*k],[o,h*k]]
   s.tri(a,b,c,tono,[q[0],q[1],q[2]]);s.tri(a,c,d,tono,[q[0],q[2],q[3]])
 }
 const w=u1-u0,l=d1-d0
 cara(en(u0,d1,y),en(u1,d1,y),en(u1,d0,y),en(u0,d0,y),LOSA,w,l)
 const lados=[[u0,d1,u1,d1,w,frente],[u1,d1,u1,d0,l,frente],[u0,d0,u0,d1,l,frente]]
 for(const [a,b,c,d,m,tono]of lados){
   const A=pie(a,b),B=pie(c,d);cara(en(a,b,A),en(c,d,B),en(c,d,y),en(a,b,y),tono,m,y-(A+B)/2)
 }
}
export function escalera(s,t,height,hierro){
 const {m,n,y,modo}=t,en=(u,d,h)=>{const [x,z]=t.punto(u,d);return [x,h,z]}
 if(t.rampa){
   // Losa inclinada desde el umbral hasta la calle, con sus dos costados.
   const D=t.largo,k=.475,N=Math.max(1,Math.ceil(D/1.2)),q=d=>Math.max(...[-m,0,m].map(u=>height(...t.punto(u,d))))+.02
   const hs=Array.from({length:N+1},(_,j)=>Math.max(q(D*j/N),y+(q(D)-y)*j/N))
   for(let j=0;j<N;j++){
     const a=D*j/N+.05*(j===0),b=D*(j+1)/N,uv=[[0,b*k],[2*m*k,b*k],[2*m*k,a*k],[0,a*k]]
     const q=[en(-m,b,hs[j+1]),en(m,b,hs[j+1]),en(m,a,hs[j]),en(-m,a,hs[j])]
     s.tri(q[0],q[1],q[2],LOSA,[uv[0],uv[1],uv[2]]);s.tri(q[0],q[2],q[3],LOSA,[uv[0],uv[2],uv[3]])
     for(const [g,f]of [[m,1],[-m,-1]]){
       const A=en(g,f>0?b:a,hs[j+(f>0)]),B=en(g,f>0?a:b,hs[j+(f<0)]),baja=p=>[p[0],height(p[0],p[2])-.3,p[2]],C=baja(A),E=baja(B)
       s.tri(C,E,B,COSTADO,[[0,0],[.5,0],[.5,.2]]);s.tri(C,B,A,COSTADO,[[0,0],[.5,.2],[0,.2]])
     }
   }
   return
 }
 const suelo=(u,d)=>height(...t.punto(u,d))
 cajon(s,t,-m,m,0,FONDO,y,height)
 for(let i=1;i<=n;i++){
   const a=(i-1)*HUELLA,b=i*HUELLA,h=y-i*TABICA
   if(modo){const [p,q]=modo>0?[m+a,m+b]:[-m-b,-m-a];cajon(s,t,p,q,0,FONDO,h,height,TABIQUE)}
   else cajon(s,t,-m,m,FONDO+a,FONDO+b,h,height,TABIQUE)
 }
 // Barandilla de hierro donde se puede caer uno más de medio metro.
 const borde=modo?[[0,FONDO-.06]]:[[m-.06,0],[-m+.06,0]]
 if(!hierro||y-Math.min(suelo(m,FONDO),suelo(-m,FONDO))<.55)return
 const barra=(p,q,g)=>{const dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2],h=Math.hypot(dx,dz)
   hierro.block(HIERRO,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,Math.hypot(h,dy),g,g,Math.atan2(-dz,dx),0,Math.atan2(dy,h))}
 const corre=(ps)=>{
   for(const [i,p]of ps.entries()){
     hierro.block(HIERRO,p[0],p[1]+.45,p[2],.035,.9,.035)
     if(i)for(const h of [.9,.48])barra([ps[i-1][0],ps[i-1][1]+h,ps[i-1][2]],[p[0],p[1]+h,p[2]],h>.6?.045:.025)
   }
 }
 const pasos=[];for(let i=2;i<n;i+=3)pasos.push(i);if(n)pasos.push(n)
 if(modo){
   const d=borde[0][1],e=modo*m
   corre([en(-e+modo*.06,d,y),en(e,d,y),...pasos.map(i=>en(e+modo*(i-.5)*HUELLA,d,y-i*TABICA))])
   corre([en(-e+modo*.06,.12,y),en(-e+modo*.06,d,y)])
 }else for(const [u]of borde)corre([en(u,.12,y),en(u,FONDO-.04,y),...pasos.map(i=>en(u,FONDO+(i-.5)*HUELLA,y-i*TABICA))])
}
