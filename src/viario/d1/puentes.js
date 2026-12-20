import {box} from '../../art.js'
import {nacional,ferrocarril,cotaN,cotaCV} from './rasante.js'

// Tableros por encima de la plataforma inferior. Mismas abscisas,
// anchuras y cotas que en niveles.js. La baranda verde es la del
// ferrocarril. En la variante el pretil es de hormigón macizo.
export function puentes({asphalt,paint,batch}){
 for(const [p,cota,tren] of [[nacional,cotaN,false],[ferrocarril,cotaCV,true]]){
   const {at,semi:w,l,angle}=p,m=l/2,g=Math.atan(cota(1)-cota(0))
   const q=(s,d,h)=>{const [x,z]=at(s,d);return [x,cota(s)+h,z]}
   const banda=(layer,a,b,u,v,h,c)=>layer.quad(q(a,u,h),q(b,u,h),q(b,v,h),q(a,v,h),c)
   const pieza=(s,d,h,len,b,alto,c,pendiente=g)=>{
     const [x,y,z]=q(s,d,h)
     batch.add(box,c,x,y,z,b,alto,len,-angle,pendiente)
   }
   const metal='#b7b9b5',verde='#347567',cemento='#aba99f',marfil='#fffdf2'
   banda(asphalt,-m,m,-w,w,.021,'#ffffff')
   pieza(0,0,-.213,l,2*w,.423,cemento)
   for(let d=-w+.72;d<w-.3;d+=1.46)pieza(0,d,-.603,l-.49,.48,.41,'#8e8d85')
   for(const k of [-1,1]){
     const d=k*(w-.2)
     pieza(0,d,.16,l,.45,.36,cemento)
     if(tren){
       for(const y of [.52,.83,1.52])pieza(0,d,y,l,.083,.061,verde)
       for(let i=0;i<=26;i++)pieza((i/26-.5)*l,d,.93,.079,.084,1.3,verde,0)
       for(let i=0;i<130;i++)pieza(((i+.5)/130-.5)*l,d,1.11,.021,.027,.69,'#598677',0)
       pieza(0,k*(w-.56),.67,l,.14,.29,metal)
       for(const s of [-16.55,13.71])if(k<0){
         pieza(s,d,3.8,.14,.14,7.77,'#8d9292',0)
         pieza(s,d+.75,7.69,.13,1.68,.092,metal,0)
         pieza(s,d+1.53,7.62,.36,.78,.17,metal,0)
       }
     }else{
       pieza(0,d,.53,l,.28,.81,'#bdbbb2')
       pieza(0,d,.95,l,.315,.08,'#dedcd0')
     }
   }
   const linea=(s,d)=>tren?d:d-.13-.49*(s+m)/l
   for(const d of tren?[-3.3,3.3]:[-3.58,7.02]){
     const y=(s,u)=>q(s,linea(s,d)+u,.042)
     paint.quad(y(-m,-.07),y(m,-.07),y(m,.07),y(-m,.07),marfil)
   }
   const eje=(a,b,d,f)=>{
     const y=(s,k)=>q(s,linea(s,d)+k*f,.045)
     paint.quad(y(a,-1),y(b,-1),y(b,1),y(a,1),marfil)
   }
   if(!tren)eje(-m,m,0,.066)
   for(let s=-m+.18;s<m;s+=tren?6.2:3.26)eje(s,Math.min(m,s+(tren?2.45:1.75)),tren?0:3.5,tren?.06:.135)
   if(!tren){
     // Estribos en las dos bocas con el zócalo de hormigón claro.
     for(const [u,k] of [[-7.35,-1],[9.96,1]]){
       pieza(u+k*.68,0,-3.39,1.31,2*w+2.42,5.61,'#989688',0)
       pieza(u+k*.51,0,-5.43,1.07,2*w+2.59,1.34,'#c7c4b8',0)
       pieza(u+k*.64,0,-.86,1.29,2*w+1.05,.51,'#85857d',0)
     }
   }else{
     // El eje del tren corta el tablero en oblicuo. Los dos
     // estribos se alinean con los raíles y no con el asfalto.
     for(const k of [-1,1]){
       const z=595.35-k*10.74
       batch.add(box,cemento,-1578.18+(z-595.35)*.04+11.79*k,41.25,z,1.18,8.48,15.87,.04)
     }
   }
 }
}
