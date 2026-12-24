import {M} from '../../esglesia/materia.js'
import {C,barra,torneado,balaustrada,tubos,lamas,cristal,celosia,firma,letrasHotel} from './piezas.js'

// El edificio, en el marco del hotel: x hacia el mar, z hacia el sur. Volúmenes
// y plantas del Catastro; dibujo de las cuatro caras según las fotos públicas.
const {PI,round,sin,hypot}=Math,H=3.234
const N=-24.49,MEDIO=-11.24,SUR=1.34,CALLE=-9.33,MAR=6.345
export function* edificio(o,verde,fino){
 const calle=o.pano(CALLE,0,-PI/2),mar=o.pano(MAR,0,PI/2),norte=o.pano(0,N,PI)
 const noche=(i,k)=>[.0,.75,.0,.5,.0,.9,.35][(i*5+k*3)%7],fondo=fino?C.sombra:'#bfb192'
 const techo=(x0,x1,z0,z1,y,c='#b98f74')=>o.cara([[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],M.liso,c)
 // ---- Calle: ocho habitaciones por planta entre pilares azulados.
 const paso=(SUR-N)/8,eje=i=>N+paso*i,centro=i=>eje(i)+paso/2
 o.foco=.05
 o.muro(calle,N,SUR,-.8,H,0,M.liso,fondo,[...Array(8)].map((_,i)=>({u:centro(i),w:1.75,y0:.8,y1:2.6})),.16)
 for(let i=0;i<8;i++){const u=centro(i);o.rect(calle,u-.875,u+.875,.8,2.6,-.16,M.liso,C.cerco);for(const s of [-1,1])lamas(o,calle,u+(s<0?-.86:.01),u+(s<0?-.01:.86),.82,2.58,-.08,fino,C.oscuro);barra(o,calle,u-1,u+1,.72,.8,0,.1,M.liso,C.claro)}
 o.bulto(calle,N,SUR,-.8,.42,0,.05,M.sillar,'#d5c9ad')
 for(let k=1;k<4;k++){
   const y=k*H,i0=k===3?4:0,u0=k===3?MEDIO:N,alto=k===2?9.7:y+H
   const huecos=[];for(let i=i0;i<8;i++)huecos.push({u:centro(i)+(i===i0&&k===3?.15:0),w:2.05,y0:y+.16,y1:y+2.45})
   o.muro(calle,u0,SUR,y,alto,0,M.liso,fondo,huecos,.14)
   if(k===2)o.muro(calle,MEDIO,SUR,9.7,3*H,0,M.liso,fondo,[],.1)
   huecos.forEach(({u,w,y0,y1},j)=>{
     // Media puerta de cristal y la otra media con la hoja de lamas echada.
     const s=(j+k)%2?1:-1,a=u-w/2,b=u+w/2
     cristal(o,calle,s>0?a:u,s>0?u:b,y0,y1,-.12,fino,{luz:noche(j,k),hojas:1,visillo:j%3===1?0:.5});lamas(o,calle,s>0?u:a,s>0?b:u,y0,y1,-.06,fino,C.oscuro)
     for(const [e,f] of [[a-.05,a],[b,b+.05]])o.bulto(calle,e,f,y0,y1+.05,0,.03,M.liso,C.cerco);o.bulto(calle,a-.05,b+.05,y1,y1+.05,0,.03,M.liso,C.cerco)
   })
 }
 yield
 for(let i=0;i<=8;i++)o.bulto(calle,i?eje(i)-.19:N,i<8?eje(i)+.19:SUR,-.8,i<4?9.62:12.93,0,.34,M.liso,C.azul,'st')
 // Losas voladas, con su canto claro y una ménsula en cada pilar.
 const losa=(y,u0,u1,d=1.47)=>{barra(o,calle,u0,u1,y-.1,y+.14,0,d,M.liso,C.losa);for(let i=0;i<=8;i++)if(eje(i)>u0-.3){const u=Math.min(Math.max(eje(i),u0+.14),u1-.14);o.cara([calle(u-.13,y-.42,.3),calle(u+.13,y-.42,.3),calle(u+.13,y-.2,1.3),calle(u-.13,y-.2,1.3)],M.liso,C.azul,undefined,[.6,.6,.7,.7]);for(const s of [-.13,.13])o.cara([calle(u+s,y-.42,.3),calle(u+s,y-.2,1.3),calle(u+s,y-.1,1.3),calle(u+s,y-.1,.3)],M.liso,C.azul,undefined,[.8,.8,.7,.7])}}
 losa(H,N,SUR);losa(2*H,N,SUR);losa(3*H,N,SUR);losa(4*H,MEDIO,SUR)
 // El muro norte tapa el costado de los balcones.
 barra(o,calle,N,N+.22,H-.1,3*H+.14,0,1.49,M.liso,C.crema)
 o.bulto(calle,N,N+.4,-.8,H-.1,1.05,1.45,M.liso,C.azul,'st');o.cara([calle(N+.4,-.8,1.05),calle(N,-.8,1.05),calle(N,H,1.05),calle(N+.4,H,1.05)],M.liso,C.azul)
 const r=n=>{const v=sin(n*78.23+3.1)*43758.5;return v-Math.floor(v)}
 for(let k=1;k<4;k++){
   const y=k*H+.14,u0=k===3?MEDIO:N+.22
   tubos(o,calle,u0,SUR,y,1.38,fino)
   const l=[calle(SUR-.02,0,.5),calle(SUR-.02,0,1.38)];for(const h of [.12,1])o.tubo(l.map(p=>[p[0],y+h,p[2]]),.028,M.liso,C.tubo,4)
   for(let i=k===3?4:0;i<8;i++){
     if(r(i+k*9)<.16)continue
     // Jardineras con geranios, por dentro de los tubos.
     const u=centro(i)+(r(i*3+k)-.5)*.7,w=1.2+r(i+k*5)*.9
     o.bulto(calle,u-w/2,u+w/2,y+.16,y+.4,1.12,1.34,M.liso,'#d6cbb8')
     verde.push({en:calle(u,y+.36,1.26),ancho:.34,alto:.4+.2*r(i*7+k),largo:w*.58})
     if(fino)for(let j=0;j<9;j++){const a=u+(r(j+i*11+k)-.5)*w,h=y+.52+.24*r(j*3+i+k*2),e=1.4+.08*r(j+k*17),g=.035+.02*r(j*5+i);o.cara([calle(a-g,h-g,e),calle(a+g,h-g*.6,e+.02),calle(a+g*.8,h+g,e-.01),calle(a-g,h+g*.8,e-.02)],M.liso,['#c92f3d','#d6506e','#e0766a'][(i+j)%3])}
   }
   // Mamparas entre terrazas, de vidrio esmerilado con la esquina caída.
   for(let i=k===3?6:2;i<8;i+=2){const u=eje(i),P=[[y,.34],[y,1.3],[y+1.25,1.3],[y+1.62,1.05],[y+1.72,.34]].map(([h,d])=>calle(u,h,d));o.cara([P[0],P[1],P[2],P[2]],M.liso,'#c3d1d8');o.cara([P[0],P[2],P[3],P[4]],M.liso,'#c3d1d8')}
 }
 yield
 // ---- Costado norte: paño liso con el rótulo, una ventanilla y los balcones.
 o.foco=.12
 for(let k=1;k<3;k++){
   const y=k*H,alto=k===2?9.7:y+H
   o.muro(norte,-MAR,2.35,y,alto,0,M.liso,C.crema,[{u:1.55,w:.62,y0:y+1.1,y1:y+2.3}],.14)
   cristal(o,norte,1.24,1.86,y+1.1,y+2.3,-.12,fino,{hojas:1,c:C.postigo})
   o.muro(norte,2.35,-CALLE,y,alto,0,M.liso,C.crema,[{u:3.5,w:2.3,y0:y+.14,y1:y+2.95}],1.15)
   const D=o.pano(0,N+1.15,PI);cristal(o,D,2.5,3.6,y+.14,y+2.4,.03,fino,{luz:k%2?.6:0,hojas:1,visillo:.4});lamas(o,D,3.6,4.62,y+.14,y+2.4,.07,fino);o.rect(D,2.35,4.65,y+2.4,y+2.95,.03,M.liso,fondo)
   barra(o,norte,2.35,4.65,y-.06,y+.14,-1.15,.32,M.liso,C.losa);tubos(o,norte,2.38,4.62,y+.14,.26,fino);barra(o,norte,2.3,4.7,y+2.95,y+3.08,-1.15,.3,M.liso,C.losa)
 }
 // Planta baja, bajo las carpas.
 o.foco=.04
 const bajos=[-4.4,-1,2.6,6.4].map(u=>({u,w:2.1,y0:.02,y1:2.45}))
 o.muro(norte,-MAR,-CALLE,-.8,H,-.12,M.liso,C.crema,bajos,.25)
 bajos.forEach(({u,w},i)=>cristal(o,norte,u-w/2,u+w/2,.02,2.45,-.32,fino,{luz:.7,hojas:3,barrote:2}))
 o.bulto(norte,-MAR,-CALLE,H-.14,H+.02,-.13,.02,M.liso,C.crema);o.foco=.12
 o.bulto(norte,-6.05,-5.75,-.8,9.6,0,.05,M.liso,C.azul,'st');o.bulto(norte,-5.75,2.3,9.3,9.42,0,.05,M.liso,C.azul);o.bulto(norte,4.7,10.8,9.3,9.42,0,.05,M.liso,C.azul)
 o.tubo([norte(-5.62,-.1,.1),norte(-5.62,9.5,.1)],.05,M.liso,'#c9ccc8',6)
 o.foco=.45;letrasHotel(o,norte,-2.51,7.87,.72,.0,'#b9ad92');letrasHotel(o,norte,-2.55,7.9,.72,.04,C.blanco);firma(o,norte,-2.55,7.25,3.9,.06,.035,C.tinta,fino)
 // Las carpas de la terraza: cuatro picos de lona cruda.
 o.foco=.1
 for(let i=0;i<4;i++){
   const x=4.3-i*3.5,q=[[x-1.72,-28.9],[x+1.72,-28.9],[x+1.72,-24.75],[x-1.72,-24.75]],p=[x,3.75,-26.8]
   q.forEach(([a,b],j)=>{const [c,d]=q[(j+1)%4],m=(s,t)=>[a+(p[0]-a)*t*.99+(c-a)*(1-t)*s,2.5+1.25*t**1.7,b+(p[2]-b)*t*.99+(d-b)*(1-t)*s]
     for(let e=0;e<4;e++)o.cara([m(0,e/4),m(1,e/4),m(1,(e+1)/4),m(0,(e+1)/4)],M.liso,j%2?'#ece4cf':'#f3ecd9')
     o.cara([[a,2.3,b],[c,2.3,d],[c,2.5,d],[a,2.5,b]],M.liso,'#f3ecd9')
     if(j<2)o.tubo([[a,-.3,b],[a,2.45,b]],.03,M.liso,'#e8e4da',6)})
 }
 yield
 // ---- Mar: galerías corridas con balaustrada, un cuarto por tramo.
 const largo=(SUR+.12-N)/8
 for(let k=0;k<4;k++){
   const y=k*H,n=k===3?4:8,z=i=>SUR+.12-largo*i,u=i=>-z(i),fin=k===3?-MEDIO:-N,alto=k===2?9.7:y+H,D=1.64
   o.foco=.06
   const hab=[...Array(n)].map((_,i)=>({u:(u(i)+u(i+1))/2-(i===n-1&&k===3?.1:0),w:2.35,y0:y+.14,y1:y+2.52}))
   o.muro(mar,u(0),fin,k?y:-.8,alto,0,M.liso,fondo,hab,.14)
   if(k===2)o.rect(mar,u(0),-MEDIO,9.7,3*H,0,M.liso,fondo)
   hab.forEach(({u:c,w,y0,y1},i)=>{
     const a=c-w/2,s=(i+k)%2
     cristal(o,mar,a+(s?0:.62),a+w-(s?.62:0),y0,y1,-.1,fino,{luz:noche(i+2,k),visillo:i%3?.3:0});lamas(o,mar,s?a+w-.62:a,s?a+w:a+.62,y0,y1,.04,fino)
     // La otra hoja, abierta contra el muro.
     lamas(o,mar,s?a-.36:a+w+.02,s?a-.02:a+w+.36,y0,y1,.05,fino)
     // Hamacas de tela entre el muro y el pilar, como en las fotos.
     if(r(i*13+k*7)>.42){const t=['#f2ede0','#efe6d2','#d9b9a8'][(i+k)%3],A=mar(c+w*.3,y+1.8,.05),B=mar(c+1.3,y+1.65,D-.2),q=f=>[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f-3*f*(1-f),A[2]+(B[2]-A[2])*f],L=hypot(B[0]-A[0],B[2]-A[2]),X=-(B[2]-A[2])/L,Z=(B[0]-A[0])/L,g=f=>.05+.3*sin(PI*f);for(let j=0;j<8;j++){const e=j/8,f=(j+1)/8,p=q(e),m=q(f);o.cara([[p[0]-X*g(e),p[1]+g(e)*.5,p[2]-Z*g(e)],[m[0]-X*g(f),m[1]+g(f)*.5,m[2]-Z*g(f)],m,p],M.liso,t);o.cara([p,m,[m[0]+X*g(f),m[1]+g(f)*.5,m[2]+Z*g(f)],[p[0]+X*g(e),p[1]+g(e)*.5,p[2]+Z*g(e)]],M.liso,t)}}
   })
   if(k)barra(o,mar,u(0),fin,y-.1,y+.14,0,1.92,M.liso,C.claro);else{o.bulto(mar,u(0),fin,-.8,.14,0,1.92,M.liso,C.claro);}
   if(k)barra(o,mar,u(0),fin,y-.4,y-.1,D-.16,D+.16,M.liso,C.crema,'t')
   for(let i=0;i<=n;i++){
     const c=i===n?fin-.18:Math.max(u(i),u(0)+.18)
     barra(o,mar,c-.17,c+.17,y+.14,y+H-.1,D-.17,D+.17,M.liso,C.crema,'st')
     barra(o,mar,c-.23,c+.23,y+H-.58,y+H-.42,D-.23,D+.23,M.liso,C.claro);barra(o,mar,c-.21,c+.21,y+.14,y+1.1,D-.21,D+.21,M.liso,C.claro,'s')
     if(i<n)balaustrada(o,mar,c+.2,(i+1===n?fin-.18:u(i+1))-.2,y+.14,D,fino)
     // El tramo del costado, entre el muro y el pilar de la punta.
     if(i===n||i===0){const lado=o.pano(0,i?-fin:-u(0),i?PI:0),e=x=>i?-x:x,a=e(MAR+.05),b=e(MAR+D-.2);balaustrada(o,lado,Math.min(a,b),Math.max(a,b),y+.14,-.18,fino)}
   }
   yield
 }
 // Aleros de la última planta de cada cuerpo, con chapa gris encima.
 for(const [u0,u1,y] of [[-MEDIO,-N,3*H],[-SUR-.12,-MEDIO,4*H]]){barra(o,mar,u0,u1,y-.1,y+.05,0,2.12,M.liso,C.claro);barra(o,mar,u0,u1,y-.4,y-.1,1.48,1.8,M.liso,C.crema,'t');o.cara([mar(u0,y+.07,2.16),mar(u1,y+.07,2.16),mar(u1,y+.42,.05),mar(u0,y+.42,.05)],M.liso,'#8b8d8c')}
 // ---- Azoteas. La baja lleva el antepecho de óculos por tres lados.
 o.foco=.05
 techo(CALLE,MAR,N,MEDIO,9.72);techo(CALLE,MAR,MEDIO,SUR,12.95)
 o.rect(o.pano(0,MEDIO,PI),-MAR,-CALLE,9.7,13.1,0,M.liso,C.crema)
 celosia(o,norte,-MAR,-CALLE,9.7,0,fino);celosia(o,calle,N,MEDIO,9.76,.02,fino);celosia(o,mar,-MEDIO,-N,9.7,.02,fino)
 tubos(o,calle,N+.05,N+1.6,3*H+.14,1.4,fino);{const l=[calle(N+.05,0,.1),calle(N+.05,0,1.4)];for(const h of [.5,1])o.tubo(l.map(p=>[p[0],3*H+.14+h,p[2]]),.028,M.liso,C.tubo,4)}
 for(const [F,a,b] of [[mar,-SUR,-MEDIO],[calle,MEDIO,SUR],[o.pano(0,MEDIO,PI),-MAR,-CALLE]])barra(o,F,a,b,12.95,13.3,-.2,.03,M.liso,C.crema)
 // Placas solares y sus depósitos, que asoman hacia el mar.
 for(let i=0;i<3;i++){const z=-9.6+i*2.5;o.cara([[5.6,13.25,z+1.1],[5.6,13.25,z-1.1],[3.7,14.5,z-1.1],[3.7,14.5,z+1.1]],M.vidrio,'#27323f');o.tubo([[3.6,14.6,z-1],[3.6,14.6,z+1]],.24,M.liso,'#e9e7de',fino?10:6);for(const s of [-.9,.9])o.tubo([[3.7,12.95,z+s],[3.7,14.45,z+s]],.03,M.liso,'#8f9494',4)}
 // Cinco banderas hacia la calle.
 const banderas=[['#2f8a4a','#f4f4ef','#c23b34'],['#2f4d8f','#f4f4ef','#c23b34'],['#f4f4ef','#3f9a4d','#c23b34'],['#c23b34','#e8b93a','#c23b34'],['#2b4a94','#2b4a94','#2b4a94']]
 banderas.forEach((c,i)=>{const z=-22.6+i*1.35,x=CALLE+.35;o.tubo([[x,9.75,z],[x,14.6,z]],.032,M.liso,'#f2f2ec',5)
   // Cuelgan casi quietas, con tres pliegues.
   c.forEach((v,j)=>{const p=(s,h)=>[x+.05*sin(s*9+i),h-s*.55,z-.03-s*.62],h=i===3;for(let t=0;t<3;t++){const s0=h?t/3:(j+t/3)/3,s1=h?(t+1)/3:(j+(t+1)/3)/3,y1=14.5-(h?j*.24:0),y0=y1-(h?.24:.72);o.cara([p(s0,y0),p(s1,y0),p(s1,y1),p(s0,y1)],M.liso,v)}})})
 yield
 // ---- Cuerpo de poniente, macizo, con ventanas de postigos y la firma.
 const X0=-9.82,X1=-2.46,Z1=9.262,oeste=o.pano(X0,0,-PI/2),sur=o.pano(0,Z1,0)
 for(let k=0;k<4;k++){
   const y=k?k*H:-.8,b=k*H,alto=k===3?13:b+H,w=k?.8:1.15,V=[{u:3.1,w,y0:b+.95,y1:b+2.35},{u:6.9,w,y0:b+.95,y1:b+2.35}]
   o.foco=.08
   o.muro(oeste,SUR,Z1,y,alto,0,M.liso,C.crema,V,.16)
   for(const {u,y0,y1} of V){cristal(o,oeste,u-w/2,u+w/2,y0,y1,-.13,fino,{hojas:k?1:2,luz:noche(round(u),k)});if(k)lamas(o,oeste,u,u+w/2,y0,y1,-.05,fino,C.oscuro);barra(o,oeste,u-w/2-.08,u+w/2+.08,y0-.07,y0,0,.08,M.liso,C.claro)}
   const S=k?[-7.75,-4.75].map(u=>({u,w:1.25,y0:b+.95,y1:b+2.45})):[]
   o.foco=.16
   o.muro(sur,X0,X1,y,alto,0,M.liso,C.claro,S,.14)
   S.forEach(({u,w,y0,y1},i)=>{cristal(o,sur,u-w/2,u+w/2,y0,y1,-.11,fino,{luz:noche(i+k,k)});for(const s of [-1,1])lamas(o,sur,s<0?u-w/2-.62:u+w/2+.02,s<0?u-w/2-.02:u+w/2+.62,y0-.02,y1+.02,.06,fino,C.oscuro);if(i===k%2)lamas(o,sur,u-w/2,u,y0,y1,-.04,fino,C.oscuro);barra(o,sur,u-.75,u+.75,y0-.09,y0-.02,0,.09,M.liso,C.claro);o.bulto(sur,u-.7,u+.7,y1+.06,y1+.12,0,.07,M.liso,C.sombra)})
 }
 o.rect(o.pano(X1,0,PI/2),-Z1,-SUR,6,13,0,M.liso,C.crema);o.rect(o.pano(0,SUR,PI),-X0-.5,-X0,-.8,13,0,M.liso,C.crema);techo(X0,X1,SUR,Z1,12.98)
 for(const [F,a,b] of [[oeste,SUR,Z1],[sur,X0,X1],[o.pano(X1,0,PI/2),-Z1,-SUR]]){barra(o,F,a,b,12.98,13.36,-.2,.0,M.liso,C.crema);barra(o,F,a-.06,b+.06,13.36,13.46,-.24,.07,M.liso,C.claro);o.bulto(F,a,b,12.62,12.7,0,.05,M.liso,C.azul)}
 o.foco=.35;firma(o,sur,-6.25,9.35,5.4,.07,.028,C.oscuro,fino);firma(o,oeste,5,3.05,2.6,.06,.018,C.oscuro,fino)
 o.foco=.05
 const caja=(x0,x1,y0,y1,z0,z1,c=C.crema)=>{for(const [F,a,b] of [[o.pano(0,z1,0),x0,x1],[o.pano(0,z0,PI),-x1,-x0],[o.pano(x1,0,PI/2),-z1,-z0],[o.pano(x0,0,-PI/2),z0,z1]])o.rect(F,a,b,y0,y1,0,M.liso,c);techo(x0,x1,z0,z1,y1,c)}
 caja(-9.3,-2.47,12.9,15.3,-1.28,1.8);caja(-9.38,-2.39,15.3,15.42,-1.36,1.88,C.claro);caja(-8.4,-4.1,13,13.85,3.9,8.1,C.claro)
 // Chimenea blanca con su tejadillo, y los tres tubos del patio del sur.
 {const z=.3,x=-8.7,a=.6,b=.42,q=[[-1,-1],[1,-1],[1,1],[-1,1]];q.forEach(([i,j],n)=>{const [k,l]=q[(n+1)%4];o.cara([[x+k*a,15.3,z+l*a],[x+i*a,15.3,z+j*a],[x+i*b,17.4,z+j*b],[x+k*b,17.4,z+l*b]],M.liso,C.claro)});caja(x-.52,x+.52,17.4,17.52,z-.52,z+.52,C.sombra)}
 for(let i=0;i<3;i++)torneado(o,-1.75+i*.58,6.6,1.375+.3,[[.21,0],[.21,7.1],[.25,7.12],[.25,7.3],[.04,7.42]],fino?12:7,'#ece8da')
 o.tubo([[-3.2,15.4,0],[-3.2,18.4,0]],.02,M.liso,'#777d80',4);if(fino)for(const h of [17.4,17.8,18.2])o.tubo([[-3.7,h,0],[-2.7,h,0]],.012,M.liso,'#777d80',3)
 // Trasera del cuerpo alto, por encima de los tejados.
 const patio=o.pano(0,SUR+.035,0)
 for(const k of [2,3]){const b=k*H,V=[1.4,4.2].map(u=>({u,w:1.15,y0:b+1.25,y1:b+2.5}));o.muro(patio,X1,MAR,b-.1,k===3?13.3:b+H-.1,0,M.liso,C.crema,V,.14);V.forEach(({u,w,y0,y1},i)=>{cristal(o,patio,u-w/2,u+w/2,y0,y1,-.11,fino,{luz:noche(i,k)});lamas(o,patio,u-w/2-.58,u-w/2-.02,y0,y1,.05,fino);lamas(o,patio,u+w/2+.02,u+w/2+.58,y0,y1,.05,fino)})}
}
