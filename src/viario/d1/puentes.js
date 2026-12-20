import {box} from '../../art.js'
import {nacional,ferrocarril,cotaN,cotaCV,defensasBajas} from './rasante.js'

// Tableros por encima de la plataforma inferior. Mismas abscisas,
// anchuras y cotas que en niveles.js. La baranda verde es la del
// ferrocarril. En la variante el pretil es de hormigón macizo.
export function puentes({asphalt,paint,batch,height}){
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
     pieza(0,d,.16,l,tren?.337:.45,.36,cemento)
     if(tren){
       for(const y of [.52,.83,1.52])pieza(0,d,y,l,.083,.061,verde)
       for(let i=0;i<=26;i++)pieza((i/26-.5)*l,d,.93,.079,.084,1.3,verde,0)
       for(let i=0;i<130;i++)pieza(((i+.5)/130-.5)*l,d,1.11,.021,.027,.69,'#598677',0)
       pieza(0,k*(w-.3),.67,l,.14,.29,metal)
       // Bastidor de malla sobre los barrotes. El brazo de las farolas
       // asoma desde el lado sur de la CV hacia el centro de la vía.
       for(const y of [1.71,1.9,2.09,2.28])pieza(0,d,y,l,.018,.02,verde)
       for(let j=0;j<=16;j++)pieza((j/16-.5)*l,d,1.89,.044,.047,.8,verde,0)
       for(const s of [-16.55,13.71])if(k>0){
         pieza(s,d,3.8,.14,.14,7.77,'#8d9292',0)
         pieza(s,d-.75,7.69,.13,1.68,.092,metal,0)
         pieza(s,d-1.53,7.62,.36,.78,.17,metal,0)
       }
     }else{
       pieza(0,d,.53,l,.28,.81,'#bdbbb2')
       pieza(0,d,.95,l,.315,.08,'#dedcd0')
       // V22, V29–30. Juntas entre módulos y reflectantes ámbar.
       for(let i=1;i<13;i++){
         const t=(i/13-.5)*l
         pieza(t,d,.496,.035,.329,.984,'#898b82',0)
         if(i%2)pieza(t+.38,d-k*.146,.758,.126,.025,.077,'#e5a749',0)
       }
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
   if(!tren)for(let s=-m+.18;s<m;s+=3.26)eje(s,Math.min(m,s+1.75),3.5,.135)
   else eje(-m,m,0,.043)
   // Las cuatro esquinas de cada apoyo siguen el tablero, incluso en
   // el corte oblicuo sobre las vías. La cara clara nace a ras de suelo.
   for(const muro of p.estribos){
     if(!tren){
       const a=p.s(...muro[0]),b=p.s(...muro[3]),largo=Math.abs(a-b)
       pieza((a+b)/2,0,-2.2,largo,p.ancho*2,3.58,'#b3afa2')
       pieza((a+b)/2,0,-5.15,largo,p.ancho*2,2.32,'#d7d2c4')
       continue
     }
     const cara=muro.map(([x,z])=>[x,cota(p.s(x,z))-.41,z])
     const base=muro.map(([x,z])=>[x,37,z])
     paint.quad(...cara,cemento)
     const punto=k=>[muro[k][0],cara[k][1]-6.32,muro[k][1]]
     for(let i=0;i<4;i++){
       const j=(i+1)%4
       paint.quad(base[i],base[j],punto(j),punto(i),'#ebe9dc')
       paint.quad(punto(i),punto(j),cara[j],cara[i],'#c0b9a6')
     }
   }
   // Las aletas de hormigón prolongan cada boca hasta el talud.
   if(!tren)for(const d of [-p.ancho,p.ancho])for(const k of [-1,1]){
     const t=k<0?p.desde:p.hasta,u=k*(m-.3)
     for(let j=t+k*1.1;k*(u-j)>0;j+=k*2.66)
       pieza(j,d,-3.06,.029,.059,5.2,'#9b9485',0)
   }
   // V29–30. Defensa por delante de cada zócalo, con sus pies en
   // la calzada inferior y sin obstáculo proyectado en la superior.
   if(!tren)for(const t of defensasBajas){
     if(t>0){
       // El lado sur tiene barrera baja de hormigón en lugar de chapa.
       const [x,z]=at(t,0)
       batch.add(box,'#c8beaa',x,height(x,z)+.344,z,p.ancho*2,.815,.142,-angle)
       for(let j=-2;j<=2;j++){
         const [x,z]=at(t-.076,3.17*j)
         batch.add(box,'#ffb637',x,height(x,z)+.47,z,.11,.08,.019,-angle)
       }
       continue
     }
     const suelo=d=>height(...at(t,d))
     for(let i=0;i<=6;i++){
       const d=p.ancho*(i/3-1),[x,z]=at(t,d),y=suelo(d)
       batch.add(box,'#878b86',x,y+.38,z,.087,.79,.095,-angle)
     }
     const [x,z]=at(t,0)
     batch.add(box,metal,x,suelo(0)+.667,z,p.ancho*2,.29,.142,-angle)
   }
 }
}
