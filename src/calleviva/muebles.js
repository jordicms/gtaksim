import {box,tube,ball} from '../art.js'
import {mobiliario as datos} from './mobiliarioDatos.js'

// Piezas que la calle no tenía. `medida` es la huella con la que se choca.
export const medida={espejo:[.12,.12],buzon:[.34,1.06],poste:[.24,.24]}
// El sitio de cada una sale medido; aquí solo se pone lo que sigue cabiendo.
export function amuebla(add,lote){
 for(const [kind,x,z,a,detail]of datos[lote]??[])add(kind,[x,z],a,detail)
}
const acero='#858f91',madera='#7a624a',cable='#2b2d2e'
// `part` pone una forma a u metros de lado, v de alto y d de largo de la pieza.
export function mueble(kind,{part,post,batch,height,p,y,a,detail}){
 if(kind==='espejo'){
   // Mira a la salida que no ve: disco convexo con visera y aro rojo.
   post(acero,2.3,.045)
   part(tube,'#b7282c',0,2.62,-.05,.44,.05,.44,0,Math.PI/2)
   part(ball,'#c8d6dc',0,2.62,-.065,.37,.37,.07)
   part(box,'#b7282c',0,3.05,-.13,.5,.03,.22)
 }else if(kind==='buzon'){
   // Doce casillas en dos patas, con la cara hacia la calzada.
   const k=detail??1
   for(const d of [-.42,.42])post('#5c6366',.72,.03,0,d)
   part(box,'#6f7a74',0,1.12,0,.3,.82,1)
   part(box,'#4d5652',0,1.55,0,.36,.05,1.06)
   for(let i=0;i<4;i++)for(let j=0;j<3;j++){
     part(box,'#a9b2ab',-k*.156,.86+j*.255,(i-1.5)*.245,.012,.225,.22)
     part(box,'#2f3633',-k*.165,.92+j*.255,(i-1.5)*.245,.008,.022,.15)
   }
 }else if(kind==='poste'){
   const hormigon=detail==='hormigon'||detail?.[2]==='hormigon',hilos=hormigon?[0]:[-.45,.45]
   if(hormigon)post('#a9a59b',Array.isArray(detail)?7.6:7.3,Array.isArray(detail)?.12:.085)
   else{
     post(madera,7.6,.115)
     part(box,'#5d4a38',0,7.15,0,1.1,.1,.1)
     for(const u of [-.45,0,.45])part(tube,'#d9d6c9',u,7.27,0,.035,.14,.035)
   }
   if(!Array.isArray(detail))return
   // El cable cuelga hasta el poste siguiente, en cuatro tramos por hilo.
   const [X,Z]=detail,Y=height(X,Z),dx=X-p[0],dz=Z-p[1],l=Math.hypot(dx,dz),g=Math.atan2(-dz,dx),flecha=l*.016,s=[-dz/l,dx/l]
   for(const u of hilos){
     const en=t=>[p[0]+dx*t+s[0]*u,y+(Y-y)*t+7.32-4*flecha*t*(1-t),p[1]+dz*t+s[1]*u]
     for(let i=0;i<4;i++){
       const m=en(i/4),n=en((i+1)/4),h=l/4
       batch.add(box,cable,(m[0]+n[0])/2,(m[1]+n[1])/2,(m[2]+n[2])/2,Math.hypot(h,n[1]-m[1]),.018,.018,g,0,Math.atan2(n[1]-m[1],h))
     }
   }
 }
}
