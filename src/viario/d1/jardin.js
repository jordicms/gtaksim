import {box} from '../../art.js'
import {dist,move,yaw} from '../../geo.js'
import {centro,elipse,jardin,cierva,mediana,este} from './islas.js'

// Isletas del enlace y orla de bordillo del jardín central. V26–36.
// Se escalona la elipse para hacer visible el talud desde el vehículo.
export function glorieta({height,paving,strip,plants,batch}){
 const punto=([x,z],h)=>[x,height(x,z)+h,z]
 for(const p of [jardin,este,mediana,...cierva]){
   const medio=[0,1].map(k=>p.reduce((a,q)=>a+q[k],0)/p.length)
   const central=p===jardin,gris=cierva.includes(p),tonalidad=gris?'#b4b1a3':'#82994b'
   for(let i=0;i<p.length;i++){
     const a=p[i],b=p[(i+1)%p.length]
     const borde=gris?'#e7be40':i%2&&central?'#6a7470':'#e6e1d4'
     paving.quad(punto(a,.006),punto(b,.006),punto(b,.149),punto(a,.149),borde)
     strip(paving,a,b,.286,0,.15,borde,.018)
     if(!central){
       paving.tri(punto(medio,gris?.129:.23),punto(a,.14),punto(b,.14),tonalidad)
       continue
     }
     let u=a,v=b,h=.14
     for(const [f,y] of [[.91,.198],[.57,.988],[.27,1.21]]){
       const x=elipse(i*Math.PI/22,f),z=elipse((i+1)*Math.PI/22,f)
       paving.quad(punto(u,h),punto(v,h),punto(z,y),punto(x,y),tonalidad)
       u=x;v=z;h=y
     }
     paving.tri(punto(centro,1.29),punto(u,h),punto(v,h),tonalidad)
   }
 }
 const talla=(p,h,w,v,b,t=0,c='#91704e',rx=0)=>batch.add(box,c,...punto(p,h),w,v,b,-t,rx)
 talla(centro,1.41,1.64,.37,1.48,.5,'#c7c1af')
 talla(centro,5.17,.23,7.53,.21,.53,'#79614c')
 for(const k of [-1,1]){
   const t=k>0?1.32:1.32+Math.PI
   talla(move(centro,t,1.54),7.89,.15,.23,3.04,t)
   talla(move(centro,t,3.01),7.57,.17,.77,.17,t)
   talla(move(centro,t,2.77),7.22,.16,.15,.59,t)
 }
 // Detalle del seto recortado al pie de la pieza. Cada trazo
 // corresponde a un frente blanco sobre follaje, paralelo al arco.
 const letras={
   B:['110','101','110','101','110'],E:['111','100','110','100','111'],
   N:['101','111','111','111','101'],I:['1','1','1','1','1'],
   C:['111','100','100','100','111'],A:['010','101','111','101','101'],
   S:['111','100','111','001','111'],M:['10001','11011','10101','10001','10001']
 }
 const letra='BENICASSIM',arc=u=>[-1046.19+u,586.83-.184*u-.061*(u-3.05)**2]
 for(let j=0;j<20;j++){
   const p=arc(j*.521),q=arc((j+1)*.521)
   batch.add(plants.Seto,'#4e7239',...punto(p,.913),.76,.73,.77,-yaw(p,q))
 }
 let x=0
 for(const c of letra){
   const filas=letras[c]
   for(let i=0;i<filas.length;i++)for(let j=0;j<filas[i].length;j++)if(filas[i][j]==='1'){
     const p=arc(x+j*.248),a=yaw(p,arc(x+(j+1)*.248))
     talla(move(p,a,0,.498),1.348-i*.203,.19,.218,.243,a,'#f8f3df',0)
   }
   x+=.248*(filas[0].length+1)
 }
 for(const [a,b] of [[[-1029.2,519.72],[-1033.35,548.35]],[[-1026.06,524.56],[-1024.23,553.67]]]){
   const t=yaw(a,b)
   for(let d=0;d<dist(a,b);d+=1.17){
     batch.add(plants.Seto,'#6a8742',...punto(move(a,t,d),.52),.92,.76,1.24,-t)
   }
 }
}
