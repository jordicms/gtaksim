// Villa Elisa. Casa blanca con arquería de medio punto sobre columnas de
// piedra rosada, mirador curvo en el centro y dos torres con arquillos. Ocupa
// las huellas catastrales BU 3805–3809, que son las que chocan en el juego.
export function elisa({b,cyl,put,T,stone,glass,sky}){
 const cal='#faf7ef',sombra='#e6e0d2',ocre='#c29a5c',marmol='#b98f7d',madera='#7a5238',persiana='#e9e5da',hierro='#35524b'
 // Paño con arcos calados: x0…x0+n·paso, de y0 a y1, arranque en `spring`.
 function arcos(x0,n,paso,r,spring,y1,z,fondo,y0=spring){
   const s=new T.Shape(),w=n*paso
   s.moveTo(x0,y0)
   for(let j=0;j<n;j++){
     const c=x0+(j+.5)*paso
     s.lineTo(c-r,y0)
     if(spring>y0)s.lineTo(c-r,spring)
     s.absarc(c,spring,r,Math.PI,0,true)
     s.lineTo(c+r,y0)
   }
   s.lineTo(x0+w,y0);s.lineTo(x0+w,y1);s.lineTo(x0,y1);s.closePath()
   put(new T.ExtrudeGeometry(s,{depth:fondo,bevelEnabled:false,curveSegments:10}),cal,0,0,z-fondo)
 }
 // Antepecho calado: dos fajas y rombos ocres.
 function celosia(x,y,z,w,a=0){
   const at=(u,c,h,v,l,d,rz=0)=>b(c,x+u*Math.cos(a),y+v,z-u*Math.sin(a),l,h,d,a,0,rz)
   at(0,cal,.17,.085,w,.24);at(0,ocre,.13,.91,w+.04,.3)
   const n=Math.max(1,Math.round(w/.62))
   for(let i=0;i<n;i++){
     const u=((i+.5)/n-.5)*w
     for(const s of [-1,1])at(u,sombra,.075,.51,.82,.11,s*.83)
     at(u,cal,.23,.51,.23,.13,Math.PI/4)
   }
   for(const s of [-1,1])at(s*w/2,cal,.84,.42,.2,.26)
 }
 function ventana(x,y,z,w,h,visera=true){
   b(sombra,x,y,z,w+.2,h+.2,.12);b(persiana,x,y,z+.06,w,h,.06)
   for(let j=1;j<h/.19;j++)b('#cfcabd',x,y-h/2+j*.19,z+.095,w,.022,.012)
   b(cal,x,y-h/2-.13,z+.09,w+.36,.12,.32)
   if(visera){
     b(ocre,x,y+h/2+.32,z+.23,w+.7,.13,.55)
     for(const s of [-1,1])b(madera,x+s*(w/2+.12),y+h/2+.17,z+.18,.13,.2,.36)
   }
 }
 const ovalo=(x,y,z)=>{
   for(const [c,r,d]of [[ocre,.36,.1],[glass,.27,.17]]){
     const g=new T.CylinderGeometry(r,r,d,18);g.rotateX(Math.PI/2);g.scale(1,1.45,1);put(g,c,x,y,z)
   }
 }
 // Planta baja, porche y sus nueve arcos.
 b(cal,0,2.08,-2.75,24.6,4.16,18.3)
 b(stone,0,.17,8.35,25.2,.34,4)
 const z0=10.02,paso=2.7,x0=-4.5*paso
 arcos(x0,9,paso,1.13,2.72,4.06,z0,.42)
 for(let j=0;j<=9;j++){
   const x=x0+j*paso
   cyl(marmol,x,1.5,z0-.21,.15,2.3,.135,10)
   b(sombra,x,.42,z0-.21,.42,.24,.42);b(sombra,x,2.68,z0-.21,.46,.16,.44)
 }
 for(const s of [-1,1]){
   b(cal,s*12.3,3.4,8.2,.4,1.32,3.5);b(cal,s*12.3,1.5,6.7,.4,2.9,.7)
 }
 b(cal,0,4.19,8.25,25.3,.3,4.05);b(ocre,0,4.1,10.28,25.36,.13,.12)
 for(let j=-4;j<=4;j++)if(Math.abs(j)!==3&&j)ventana(j*paso,1.95,6.43,1.02,1.66,false)
 for(const s of [-1,1]){ovalo(s*1.95,2.32,6.46);for(const i of [-3,3])b(hierro,i*paso,1.6,6.46,1.5,2.5,.1)}
 // Puerta de medio punto.
 b(ocre,0,1.42,6.45,2.36,2.5,.13);cyl(ocre,0,2.6,6.45,1.18,.13,1.18,24,0,Math.PI/2)
 b(madera,0,1.42,6.53,2.02,2.46,.08);cyl(madera,0,2.6,6.53,1.01,.08,1.01,24,0,Math.PI/2)
 for(const x of [-.5,0,.5])b('#5c3d2a',x,1.52,6.59,.04,2.6,.03)
 celosia(0,4.34,10.1,24.9)
 for(const s of [-1,1])celosia(s*12.4,4.34,8.3,3.4,Math.PI/2)
 // Planta alta: cuerpo central retirado y torres en los extremos.
 b(cal,0,6.35,-3.35,24.6,4.3,17.1)
 b(ocre,0,8.42,-3.35,24.9,.16,17.4);b(cal,0,8.83,5.02,12.6,.7,.3);b(ocre,0,9.23,5.02,12.7,.12,.42)
 for(const s of [-1,1])b(cal,s*12.12,8.83,-5.5,.3,.7,12.7)
 b(cal,0,8.83,-11.72,24.5,.7,.3)
 for(const x of [-5.6,-2,2,5.6]){cyl(ocre,x,9.42,5.02,.13,.28,.2,10);cyl(ocre,x,9.7,5.02,.23,.3,.1,10)}
 // Mirador curvo.
 const c=2.35,r=5.35
 {
   const g=new T.CylinderGeometry(r,r,3.02,30,1,false,-1.02,2.04);put(g,cal,0,5.85,c)
   const h=new T.CylinderGeometry(r+.3,r+.3,.16,30,1,false,-1.05,2.1);put(h,ocre,0,7.38,c)
   const k=new T.CylinderGeometry(r+.22,r+.22,.14,30,1,false,-1.05,2.1);put(k,cal,0,7.52,c)
 }
 for(let i=-3;i<=3;i++){
   const a=i*.285,x=Math.sin(a),z=Math.cos(a)
   celosia(x*(r+.1),7.58,c+z*(r+.1),1.49,a)
   if(Math.abs(i)<3){
     b(sombra,x*(r+.01),5.72,c+z*(r+.01),1.36,1.78,.1,a)
     b(i%2?persiana:sky,x*(r+.05),5.72,c+z*(r+.05),1.2,1.62,.1,a)
     if(i%2===0)b(persiana,x*(r+.09),6.2,c+z*(r+.09),1.2,.66,.08,a)
   }
 }
 for(const s of [-1,1]){
   const x=s*9.2,z=2.05
   b(cal,x,6.9,z,6.2,5.4,6.4)
   ventana(x,5.72,5.27,1.6,1.5);ovalo(x,7.75,5.28)
   ventana(x,5.72,5.27,1.6,1.5)
   b(ocre,x,9.62,z,6.42,.2,6.62)
   // Logia con tres arquillos en cada cara.
   b(sombra,x,9.75,z,6.1,.12,6.3)
   for(const k of [-1,1])for(const m of [-1,1])b(cal,x+k*2.72,10.86,z+m*2.82,.76,2.3,.76)
   const paño=(rot,dist,ancho)=>{
     const s3=new T.Shape(),p=ancho/3,rr=p/2-.12
     s3.moveTo(-ancho/2,.95)
     for(let j=0;j<3;j++){const u=-ancho/2+(j+.5)*p;s3.lineTo(u-rr,.95);s3.absarc(u,.95,rr,Math.PI,0,true);s3.lineTo(u+rr,.95)}
     s3.lineTo(ancho/2,.95);s3.lineTo(ancho/2,2.3);s3.lineTo(-ancho/2,2.3);s3.closePath()
     const g=new T.ExtrudeGeometry(s3,{depth:.3,bevelEnabled:false,curveSegments:8});g.translate(0,0,dist-.3)
     put(g,cal,x,9.71,z,rot)
     for(const j of [-.5,.5]){
       const u=j*p,v=dist-.15
       cyl(ocre,x+u*Math.cos(rot)+v*Math.sin(rot),10.2,z-u*Math.sin(rot)+v*Math.cos(rot),.1,.98,.09,8)
     }
     const w=dist-.15
     b(cal,x+w*Math.sin(rot),9.98,z+w*Math.cos(rot),ancho,.5,.2,rot)
   }
   for(const k of [0,2])paño(k*Math.PI/2,3.2,4.7)
   for(const k of [1,3])paño(k*Math.PI/2,3.1,4.9)
   b(ocre,x,12.05,z,6.5,.16,6.7);b(cal,x,12.36,z,6.2,.5,6.4);b(ocre,x,12.66,z,6.4,.13,6.6)
 }
 for(let i=0;i<4;i++)b(stone,0,.06+i*.09,11.62-i*.36,7,.12+i*.02,.46)
}
