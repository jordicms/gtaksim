import {Cuerpo,M} from './materia.js'

// Sant Tomàs de Villanueva. x va hacia el sur a lo largo de la fachada y z sale
// por la puerta, hacia Sant Tomàs. La planta es la del Catastro; el reparto de
// fachada, crucero, cúpula y torre, el de las fotos públicas del templo. Las
// alturas se han sacado de esas fotos con la planta como medida.
const {PI,sin,cos,hypot}=Math
const barro='#b38c74',barroClaro='#bd9a84',barroOscuro='#a67c66',almagre='#a56e58',almagreBajo='#935d4c',piedra='#a9a7a0',clara='#c9c5ba',teja='#b08468',azul='#2f5285',blanco='#dcd8c8',bronce='#5f6458',forja='#23272a'
export const frente=12.45
// Se dibuja por partes: cada `yield` deja seguir al juego.
export function* templo(small){
 const o=new Cuerpo(),fino=!small,boca=small?1:3
 const F=o.pano(0,frente,0),S=o.pano(8,0,PI/2),N=o.pano(-8,0,-PI/2)
 const caja=(x0,x1,y0,y1,z0,z1,t,c,q)=>o.bulto(o.pano(0,0,0),x0,x1,y0,y1,z0,z1,t,c,q)
 // Ventana con marco hundido, vidriera y reja. Se ve encendida de noche.
 const vidriera=(P,u,y0,y1,w,d,luz=.5)=>{
   o.rect(P,u-w/2,u+w/2,y0,y1,d,M.vidrio,'#4a5560',undefined,luz)
   for(let i=1;i<4;i++)o.bulto(P,u-w/2+i*w/4-.018,u-w/2+i*w/4+.018,y0,y1,d,d+.035,M.hierro,forja,'st')
   for(let i=1;i<5;i++)o.bulto(P,u-w/2,u+w/2,y0+i*(y1-y0)/5-.015,y0+i*(y1-y0)/5+.015,d,d+.03,M.hierro,forja,'id')
 }

 // Portada -----------------------------------------------------------------
 o.foco=.3
 // La esquina norte es la torre, que sube desde el suelo.
 o.muro(F,-8.2,8.2,1.5,9.3,0,M.ladrillo,barro,[{u:0,w:2.1,y0:1.5,y1:4.2}],.6)
 o.foco=.24
 o.muro(F,-4,8.05,9.25,13.05,-.1,M.ladrillo,barroClaro,[{u:0,w:1.7,y0:10.15,y1:12.35}],.5)
 vidriera(F,0,10.15,12.35,1.7,-.5,.7)
 // Vueltas de la fachada, que es algo más ancha que las naves.
 for(const [P,u0,u1] of [[o.pano(8.2,0,PI/2),-frente,-frente+1.15],[o.pano(-8.2,0,-PI/2),frente-1.15,frente]]){
   o.rect(P,u0,u1,-1.4,9.3,0,M.ladrillo,barro)
 }
 o.rect(o.pano(8.05,0,PI/2),-frente+.1,-frente+1.15,9.25,13.05,0,M.ladrillo,barroClaro)
 o.rect(o.pano(0,frente-1.15,PI),-8.2,4,6,13,0,M.ladrillo,barroOscuro)
 // Zócalo de piedra gris, partido por la portada.
 o.foco=.42
 const zoco=[[0,-1.4],[.13,-1.4],[.13,1.32],[.2,1.36],[.2,1.5],[.04,1.56],[0,1.56]]
 for(const P of [[[1.95,frente],[8.2,frente],[8.2,frente-1.15]],[[-8.2,frente-4.2],[-8.2,frente],[-1.95,frente]]])o.moldura(P,zoco,M.sillar,piedra)
 yield
 // Pilastras pareadas en los dos cuerpos.
 for(const s of [-1,1])for(const c of [2.72,4.62]){
   const u=s*c
   o.foco=.42;o.bulto(F,u-.5,u+.5,-1.4,1.4,0,.3,M.sillar,piedra);o.bulto(F,u-.46,u+.46,1.4,1.62,0,.27,M.sillar,clara)
   o.foco=.33;o.bulto(F,u-.39,u+.39,1.62,6.72,0,.17,M.ladrillo,barroClaro,'st')
   o.bulto(F,u-.5,u-.39,1.62,6.72,0,.08,M.ladrillo,barro,'std');o.bulto(F,u+.39,u+.5,1.62,6.72,0,.08,M.ladrillo,barro,'sti')
   o.foco=.28;[[.42,.21,6.72,6.8],[.4,.19,6.8,6.95],[.46,.25,6.95,7.05],[.53,.32,7.05,7.2]].forEach(([w,d,a,b])=>o.bulto(F,u-w,u+w,a,b,0,d,M.ladrillo,barroOscuro))
   o.bulto(F,u-.42,u+.42,7.2,8.42,0,.2,M.ladrillo,barroClaro,'t')
   o.foco=.2;o.bulto(F,u-.31,u+.31,9.6,12.62,-.1,.06,M.ladrillo,barroClaro,'s');o.bulto(F,u-.36,u+.36,9.3,9.6,-.1,.1,M.ladrillo,barroClaro)
   ;[[.35,.1,12.62,12.72],[.4,.15,12.72,12.86]].forEach(([w,d,a,b])=>o.bulto(F,u-w,u+w,a,b,-.1,d,M.ladrillo,barroOscuro))
 }
 // Recuadros rehundidos: se marcan con un listel.
 const recuadro=(P,a,b,y0,y1,d,c=barroOscuro)=>{for(const [u0,u1,v0,v1] of [[a,b,y1-.07,y1],[a,b,y0,y0+.07],[a,a+.07,y0,y1],[b-.07,b,y0,y1]])o.bulto(P,u0,u1,v0,v1,d,d+.04,M.ladrillo,c)}
 if(fino){
   o.foco=.3
   recuadro(F,-2.1,2.1,1.6,6.55,0);for(const s of [-1,1]){recuadro(F,s*3.67-.36,s*3.67+.36,1.9,6.55,0);recuadro(F,s*3.67-.45,s*3.67+.45,9.7,12.5,-.1);recuadro(F,s*1.75-.5,s*1.75+.5,9.7,12.5,-.1)}
 }
 yield
 // Entablamento con dentículos y cornisa que da la vuelta a las dos esquinas.
 const vuelta=[[-8.2,frente-4.2],[-8.2,frente],[8.2,frente],[8.2,frente-1.15]]
 o.foco=.22
 o.moldura(vuelta,[[.02,7.2],[.1,7.2],[.1,7.45],[.15,7.45],[.15,7.68],[.21,7.72],[.21,7.8],[.03,7.8]],M.ladrillo,barroClaro)
 o.moldura(vuelta,[[0,8.42],[.12,8.42],[.12,8.5],[.2,8.72],[.26,8.72],[.5,8.8],[.5,8.93],[.62,9.05],[.62,9.16],[-.12,9.3]],M.ladrillo,barroOscuro)
 if(fino)for(let u=-8.1;u<8.15;u+=.21)o.bulto(F,u,u+.115,8.52,8.71,.1,.23,M.ladrillo,barroClaro,'t')
 // Cornisa de arriba, frontón y remates planos de los lados.
 o.foco=.15
 const alta=[[-3.9,frente-.1],[8.05,frente-.1],[8.05,frente-1.15]]
 o.moldura(alta,[[0,12.86],[.1,12.86],[.13,12.98],[.3,13.06],[.3,13.16],[.42,13.26],[.42,13.36],[-.3,13.44]],M.ladrillo,barroOscuro)
 const base=13.4,alto=1.75,A=5.35
 o.cara([F(-A,base,-.12),F(A,base,-.12),F(0,base+alto,-.12),F(0,base+alto,-.12)],M.ladrillo,barroClaro,[[-A,base],[A,base],[0,base+alto],[0,base+alto]])
 o.cara([F(A,base,-1.2),F(-A,base,-1.2),F(0,base+alto,-1.2),F(0,base+alto,-1.2)],M.ladrillo,barroOscuro,[[-A,base],[A,base],[0,base+alto],[0,base+alto]])
 for(const s of [-1,1])for(const [d0,d1,h0,h1] of [[-1.2,.22,0,.14],[-1.2,.34,.14,.3],[-1.2,.12,-.1,0]]){
   const p=(k,h,d)=>F(s*A*(1.03-k*1.03),base+alto*k+h,d),q=(P,l)=>o.cara(s>0?P:[P[1],P[0],P[3],P[2]],M.ladrillo,barroOscuro,undefined,l)
   q([p(1,h0,d1),p(0,h0,d1),p(0,h1,d1),p(1,h1,d1)]);q([p(1,h1,d1),p(0,h1,d1),p(0,h1,d0),p(1,h1,d0)]);q([p(1,h0,d0),p(0,h0,d0),p(0,h0,d1),p(1,h0,d1)],[.5,.5,.6,.6])
 }
 for(const s of [-1,1]){const p=(k,h,d)=>F(s*3.9*(1-k),base+.2+1.2*k+h,d),P=[p(1,0,-.06),p(0,0,-.06),p(0,.08,-.06),p(1,.08,-.06)];o.cara(s>0?P:[P[1],P[0],P[3],P[2]],M.ladrillo,barroOscuro)}
 o.bulto(F,5.2,8.05,13.4,13.75,-1.05,-.12,M.ladrillo,barroClaro);o.bulto(F,5.15,8.12,13.75,13.85,-1.12,-.04,M.ladrillo,barroOscuro)
 // Ventana de la portada: guarnición de ladrillo y su cornisita.
 o.foco=.2
 for(const [a,b,c,d,e] of [[-1.18,-.85,10,12.55,.05],[.85,1.18,10,12.55,.05],[-1.18,1.18,12.35,12.6,.07],[-1.35,1.35,12.66,12.74,.2],[-1.25,1.25,12.6,12.66,.12],[-1.3,1.3,9.98,10.15,.12]])o.bulto(F,a,b,c,d,-.1,e,M.ladrillo,barroOscuro)

 yield
 // Puerta de piedra con frontón curvo.
 o.foco=.5
 for(const s of [-1,1]){
   const P=(a,b,y0,y1,d,c=clara)=>o.bulto(F,Math.min(s*a,s*b),Math.max(s*a,s*b),y0,y1,0,d,M.sillar,c)
   P(1.05,1.26,-.6,4.4,.2);P(1.26,1.95,-.6,.62,.42);P(1.3,1.9,.62,.74,.38);P(1.34,1.86,.74,4.12,.3);P(1.26,1.95,4.12,4.24,.36);P(1.22,1.98,4.24,4.42,.42)
   o.bulto(F,s>0?1.05:-1.12,s>0?1.12:-1.05,0,4.2,-.45,.02,M.sillar,piedra,'s')
 }
 o.bulto(F,-1.26,1.26,4.2,4.42,-.3,.2,M.sillar,clara);o.bulto(F,-1.95,1.95,4.42,5.18,0,.34,M.sillar,clara);o.bulto(F,-1.2,1.2,4.56,5.04,.34,.37,M.sillar,piedra)
 o.bulto(F,-2.05,2.05,5.18,5.3,0,.46,M.sillar,clara);o.bulto(F,-2.16,2.16,5.3,5.44,0,.58,M.sillar,clara)
 const n=fino?18:10,B=2.1,R=(B*B+.82*.82)/(2*.82),cy=5.44+.82-R,ang=Math.asin(B/R),arco=(i,r,d)=>{const a=-ang+2*ang*i/n;return F(r*sin(a),cy+r*cos(a),d)}
 for(let i=0;i<n;i++){
   const uv=undefined
   o.cara([F(R*sin(-ang+2*ang*i/n),5.44,.14),F(R*sin(-ang+2*ang*(i+1)/n),5.44,.14),arco(i+1,R,.14),arco(i,R,.14)],M.sillar,piedra)
   for(const [r0,r1,d] of [[R-.16,R,.44],[R,R+.13,.58]]){
     o.cara([arco(i,r0,d),arco(i+1,r0,d),arco(i+1,r1,d),arco(i,r1,d)],M.sillar,clara,uv);o.cara([arco(i,r1,d),arco(i+1,r1,d),arco(i+1,r1,-.1),arco(i,r1,-.1)],M.sillar,clara);o.cara([arco(i,r0,0),arco(i+1,r0,0),arco(i+1,r0,d),arco(i,r0,d)],M.sillar,clara,undefined,[.5,.5,.7,.7])
   }
 }
 // Hojas de bronce verdoso; las dos portezuelas están abiertas.
 o.foco=.35
 for(const s of [-1,1]){
   const u0=s>0?.02:-1.05,u1=s>0?1.05:-.02,m=s>0?.22:-.86,w=.64
   o.rect(F,u0,m,0,4.2,-.42,M.madera,bronce);o.rect(F,m+w,u1,0,4.2,-.42,M.madera,bronce);o.rect(F,m,m+w,2.28,4.2,-.42,M.madera,bronce)
   o.rect(F,m,m+w,0,2.28,-.445,M.liso,'#0f0c0a',undefined,0);o.bulto(F,m-.05,m,0,2.33,-.42,-.38,M.madera,'#4c5148');o.bulto(F,m+w,m+w+.05,0,2.33,-.42,-.38,M.madera,'#4c5148');o.bulto(F,m,m+w,2.28,2.33,-.42,-.38,M.madera,'#4c5148')
   for(const y of [2.6,3.4])recuadroPuerta(o,F,u0+.1,u1-.1,y,y+.66)
 }
 o.bulto(F,-1.05,1.05,-.6,.03,-.95,.55,M.sillar,piedra)
 // Tablón de avisos, placa azul y lápida, como en la foto.
 o.bulto(F,3.3,4.06,2.05,2.95,0,.09,M.madera,'#5d3526');o.rect(F,3.38,3.98,2.13,2.87,.095,M.liso,'#b9cdd0')
 o.bulto(F,-5.9,-5.42,3.0,3.5,0,.03,M.liso,'#6f9cc0');o.bulto(F,-5.86,-5.46,1.9,2.75,0,.04,M.sillar,clara)

 yield
 // Torre -------------------------------------------------------------------
 const T0=-8.2,T1=-4,cx=(T0+T1)/2,cz=frente-2.1,h=2.1
 o.foco=.05
 o.rect(o.pano(T0,0,-PI/2),cz-h,frente-1.15,-1.4,13,0,M.almagre,almagre);o.rect(o.pano(T1,0,PI/2),-frente,-cz+h,6,13,0,M.almagre,almagre);o.rect(o.pano(0,cz-h,PI),-T1,-T0,6,13,0,M.almagre,almagre)
 const planta=r=>[[cx-r,cz+r],[cx+r,cz+r],[cx+r,cz-r],[cx-r,cz-r]],cinta=(r,p,c=barroOscuro,t=M.ladrillo)=>o.moldura(planta(r),p,t,c,true)
 o.foco=.16
 o.rect(F,T0,T1,9.25,13.05,-.02,M.ladrillo,barroClaro)
 o.rect(o.pano(T0,0,-PI/2),frente-1.15,frente,9.2,13.05,-.001,M.ladrillo,barroClaro)
 cinta(h,[[0,12.86],[.1,12.86],[.13,12.98],[.3,13.06],[.3,13.16],[.42,13.26],[.42,13.36],[-.15,13.44]])
 if(fino)o.bulto(o.pano(T0,0,-PI/2),cz-.25,cz+.25,7.2,8.1,-.1,.02,M.liso,'#1d1a18')
 yield
 // Campanario: antepecho, cuatro arcos y cornisa.
 const k=1.94,caras4=[[0,k,0],[k,0,PI/2],[0,-k,PI],[-k,0,-PI/2]].map(([x,z,a])=>o.pano(cx+x,cz+z,a))
 for(const P of caras4){
   o.foco=.2;o.rect(P,-k,k,13.4,14.5,0,M.ladrillo,barroClaro);if(fino)recuadro(P,-1.25,1.25,13.65,14.3,0)
   o.muro(P,-k,k,14.68,18.5,0,M.ladrillo,barroClaro,[{u:0,w:1.3,y0:14.9,y1:17.25,arco:true}],.55)
   for(const s of [-1,1]){
     o.bulto(P,s>0?1.45:-1.85,s>0?1.85:-1.45,14.68,17.95,0,.09,M.ladrillo,barroClaro,'s')
     o.bulto(P,s>0?.65:-1.45,s>0?1.45:-.65,16.52,16.64,0,.07,M.ladrillo,barroOscuro)
     if(fino)recuadro(P,s>0?.5:-1.3,s>0?1.3:-.5,17.2,17.75,0)
   }
   o.bulto(P,-.13,.13,17.2,17.75,0,.12,M.ladrillo,barroOscuro)
 }
 o.foco=.2;cinta(k,[[0,14.42],[.08,14.42],[.2,14.52],[.2,14.62],[0,14.7]]);cinta(k,[[0,17.95],[.08,17.95],[.08,18.12],[.03,18.12],[.03,18.3],[.12,18.34],[.3,18.46],[.3,18.56],[.44,18.66],[.44,18.78],[-.2,18.8]])
 // Suelo y techo del cuerpo de campanas, y la campana con su yugo.
 caja(cx-k,cx+k,14.6,14.88,cz-k,cz+k,M.liso,'#6d5647');caja(cx-k+.1,cx+k-.1,18.2,18.4,cz-k+.1,cz+k-.1,M.liso,'#4e3d33')
 o.foco=.1
 const perfil=[[.02,16.75],[.2,16.72],[.27,16.55],[.3,16.2],[.38,15.88],[.5,15.7],[.47,15.68]];o.torno(perfil,cx,cz,fino?20:10,M.hierro,'#6b5d3c')
 caja(cx-.42,cx+.42,16.7,17.12,cz-.12,cz+.12,M.madera,'#4a3527');caja(cx-1.75,cx+1.75,16.82,16.92,cz-.05,cz+.05,M.hierro,forja)
 yield
 // Tejadillo azul de faldones curvos, linterna y veleta.
 o.foco=.1
 const falda=t=>[2.33*(1-t)**1.75+.17,18.78+1.85*t]
 for(let q=0;q<4;q++){
   const a=q*PI/2,m=small?4:8
   for(let i=0;i<m;i++){
     const [r0,y0]=falda(i/m),[r1,y1]=falda((i+1)/m),P=(u,r,y)=>[cx+cos(a)*u+sin(a)*r,y,cz-sin(a)*u+cos(a)*r]
     o.cara([P(-r0,r0,y0),P(r0,r0,y0),P(r1,r1,y1),P(-r1,r1,y1)],M.vidriada,azul,[[-r0,y0*1.35],[r0,y0*1.35],[r1,y1*1.35],[-r1,y1*1.35]])
   }
   const lomo=Array.from({length:7},(_,i)=>{const [r,y]=falda(i/6);return [cx+r*(cos(a)+sin(a)),y+.03,cz+r*(cos(a)-sin(a))]});o.tubo(lomo,.07,M.liso,blanco,6)
   // Boca de tejas claras en el alero.
   const P=(u,r,y)=>[cx+cos(a)*u+sin(a)*r,y,cz-sin(a)*u+cos(a)*r];o.faldon([P(-2.5,2.5,18.78),P(2.5,2.5,18.78),P(2.2,2.2,18.95),P(-2.2,2.2,18.95)],'#c9a98a',boca,M.vidriada)
 }
 o.torno([[.34,20.55],[.34,20.7],[.22,20.74],[.24,21.15],[.36,21.25],[.36,21.33],[.16,21.55],[.1,21.85],[.02,21.95]],cx,cz,fino?12:8,M.ladrillo,barroClaro)
 o.torno([[.02,21.9],[.13,22.02],[.13,22.1],[.02,22.24]],cx,cz,8,M.hierro,forja)
 caja(cx-.02,cx+.02,22.2,23.3,cz-.02,cz+.02,M.hierro,forja);caja(cx-.24,cx+.24,22.86,22.9,cz-.02,cz+.02,M.hierro,forja)

 yield
 // Naves -------------------------------------------------------------------
 o.foco=.07
 const zb=-12.35,zt0=-1.4,zt1=-7.9,alero=[[0,-.42],[.08,-.42],[.08,-.3],[.17,-.22],[.17,-.12],[.3,0]],a11=11.1
 const corona=(P,y,c=barroOscuro)=>o.moldura(P,alero.map(([d,v])=>[d,y+v]),M.ladrillo,c)
 const pie=(P)=>o.moldura(P,[[0,-1.4],[.05,-1.4],[.05,1.1],[0,1.16]],M.almagre,almagreBajo)
 // Pared con almagre entre dos z, mirando al sur (s=1) o al norte.
 const lado=(s,x,z0,z1,y0,y1,huecos=[],g=.4)=>o.muro(o.pano(s*x,0,s*PI/2),s>0?-z1:z0,s>0?-z0:z1,y0,y1,0,M.almagre,almagre,huecos.map(q=>({...q,u:-s*q.z})),g)
 for(const s of [-1,1]){
   const zf=s<0?cz-h:frente-1.15,P=o.pano(s*8,0,s*PI/2),W=o.pano(s*4.6,0,s*PI/2),al=(x,y,z)=>[s*x,y,z],par=(a,b)=>s>0?[a,b]:[b,a]
   lado(s,8,zt0,zf,-1.4,6.7);lado(s,4.6,zt0,zf,7.8,10.75,[4.8,7.9,1.9].filter(z=>z<zf-1).map(z=>({z,w:1.05,y0:8.9,y1:10.05})),.3)
   for(const z of [4.8,7.9,1.9])if(z<zf-1)vidriera(W,-s*z,8.9,10.05,1.05,-.28,.35)
   corona(par([s*8,zf],[s*8,zt0]),6.75);corona(par([s*4.6,frente-1.15],[s*4.6,zt0]),10.85)
   o.faldon([...par(al(8.34,6.72,zf),al(8.34,6.72,zt0)),...par(al(4.6,8.6,zf),al(4.6,8.6,zt0)).reverse()],teja,boca)
   o.faldon([...par(al(4.98,10.85,frente-1.1),al(4.98,10.85,zt0-2)),...par(al(0,12.7,frente-1.1),al(0,12.7,zt0-2)).reverse()],teja,boca)
   yield
   // Contrafuertes con su albardilla de teja.
   for(const z of [6.35,3.35,.2]){
     const y=x=>10.35-(x-4.6)*.55,g=.36
     for(const q of [-1,1]){const V=(x,yy)=>[s*x,yy,z+q*g],R=[V(4.6,6),V(8.02,6),V(8.02,y(8.02)),V(4.6,y(4.6))];o.cara(q*s>0?R:[R[1],R[0],R[3],R[2]],M.almagre,almagre,[[4.6,6],[8,6],[8,y(8)],[4.6,y(4.6)]])}
     o.rect(o.pano(s*8.02,0,s*PI/2),-s*z-g,-s*z+g,6,y(8.02),0,M.ladrillo,barroClaro);o.rect(P,-s*z-g,-s*z+g,-1.4,6.4,.06,M.almagre,almagre)
     o.faldon([...par(al(8.2,y(8.2)+.05,z+g+.08),al(8.2,y(8.2)+.05,z-g-.08)),...par(al(4.6,y(4.6)+.05,z+g+.08),al(4.6,y(4.6)+.05,z-g-.08)).reverse()],teja,boca)
   }
   yield
   // Crucero: brazo ancho, alto y con ventana.
   lado(s,8.08,zt1,zt0,-1.4,a11,[{z:(zt0+zt1)/2,w:1.4,y0:7.5,y1:9.7}]);vidriera(o.pano(s*8.08,0,s*PI/2),-s*(zt0+zt1)/2,7.5,9.7,1.4,-.38,.5)
   o.rect(o.pano(0,zt0,0),s>0?4.6:-8.08,s>0?8.08:-4.6,6,a11,0,M.almagre,almagre);o.rect(o.pano(0,zt1,PI),s>0?-8.08:4.6,s>0?-4.6:8.08,-1.4,a11,0,M.almagre,almagre)
   corona(s>0?[[4.6,zt0],[8.08,zt0],[8.08,zt1],[4.9,zt1]]:[[-4.9,zt1],[-8.08,zt1],[-8.08,zt0],[-4.6,zt0]],a11)
   const E=.32,q0=[s*(8.08+E),a11,zt0+E],q1=[s*(8.08+E),a11,zt1-E],cu=[s*5.1,12.95,(zt0+zt1)/2],me=[0,12.95,(zt0+zt1)/2]
   o.faldon([...par(q0,q1),cu],teja,boca);o.faldon(s>0?[[0,a11,zt0+E],q0,cu,me]:[q0,[0,a11,zt0+E],me,cu],teja,boca);o.faldon(s>0?[q1,[0,a11,zt1-E],me,cu]:[[0,a11,zt1-E],q1,cu,me],teja,boca)
   // Cabecera y las dos sacristías bajas.
   lado(s,4.9,zb,zt1,-1.4,a11);corona(par([s*4.9,zt1],[s*4.9,zb]),a11)
   const zs=-11.3
   lado(s,8,zs,zt1,-1.4,3.35,[{z:-9.6,w:.9,y0:1.55,y1:2.6}],.25);vidriera(o.pano(s*8,0,s*PI/2),s*9.6,1.55,2.6,.9,-.24,.25)
   o.rect(o.pano(0,zs,PI),s>0?-8:4.9,s>0?-4.9:8,-1.4,3.35,0,M.almagre,almagre);corona(s>0?[[8,zt1],[8,zs],[4.9,zs]]:[[-4.9,zs],[-8,zs],[-8,zt1]],3.4)
   o.faldon([...par(al(8.3,3.4,zt1),al(8.3,3.4,zs-.3)),...par(al(4.9,4.75,zt1),al(4.9,4.75,zs-.3)).reverse()],teja,boca)
   pie(s>0?[[8,frente-1.15],[8,zt0],[8.08,zt0],[8.08,zt1],[8,zt1],[8,zs],[4.9,zs],[4.9,zb],[0,zb]]:[[0,zb],[-4.9,zb],[-4.9,zs],[-8,zs],[-8,zt1],[-8.08,zt1],[-8.08,zt0],[-8,zt0],[-8,zf]])
 }
 yield
 // Testero, con su ventana de guarnición de ladrillo.
 const Z=o.pano(0,zb,PI)
 o.muro(Z,-4.9,4.9,-1.4,a11,0,M.almagre,almagre,[{u:0,w:1.3,y0:7.1,y1:9.5,arco:false}],.4);vidriera(Z,0,7.1,9.5,1.3,-.38,.5)
 for(const [a,b,c,d] of [[-.9,-.65,6.95,9.7],[.65,.9,6.95,9.7],[-.9,.9,9.5,9.8],[-.9,.9,6.85,7.1]])o.bulto(Z,a,b,c,d,0,.05,M.ladrillo,barroOscuro)
 corona([[4.9,zb],[-4.9,zb]],a11)
 {const E=.32,a=[4.9+E,a11,zb-E],b=[-4.9-E,a11,zb-E],c=[0,12.8,-8.6];o.faldon([a,b,c],teja,boca);o.faldon([[4.9+E,a11,zt1],a,c,[0,12.8,-7]],teja,boca);o.faldon([b,[-4.9-E,a11,zt1],[0,12.8,-7],c],teja,boca)}

 yield
 // Cúpula: tambor bajo de ladrillo con ojos de buey y casquete vidriado.
 const dz=(zt0+zt1)/2,L=fino?56:28,Rt=4.45
 o.foco=.1
 o.torno([[Rt,11.4],[Rt,13.65],[Rt+.12,13.7],[Rt+.12,13.85],[Rt+.3,13.98],[Rt+.3,14.1],[Rt+.46,14.2],[Rt+.46,14.32],[Rt+.1,14.36]],0,dz,L,M.ladrillo,barroClaro)
 for(let i=0;i<8;i++){
   const a=(i+.5)*PI/4,P=o.pano(sin(a)*Rt,dz+cos(a)*Rt,a),g=fino?16:10
   for(let j=0;j<g;j++){const p=2*PI*j/g,q=2*PI*(j+1)/g,e=(r,t,d)=>P(r*cos(t),13.12+r*sin(t),d);o.cara([e(0,p,.05),e(.36,p,.05),e(.36,q,.05),e(0,q,.05)],M.vidrio,'#39434c',undefined,undefined,.4);o.cara([e(.36,p,.1),e(.5,p,.1),e(.5,q,.1),e(.36,q,.1)],M.ladrillo,barroOscuro);o.cara([e(.5,p,.1),e(.5,p,-.1),e(.5,q,-.1),e(.5,q,.1)],M.ladrillo,barroOscuro)}
   const q=i*PI/4;o.bulto(o.pano(sin(q)*Rt,dz+cos(q)*Rt,q),-.3,.3,11.4,13.65,0,.12,M.ladrillo,barro)
 }
 yield
 const Rc=4.72,Hc=4.15,y0=14.32,C=(u,v)=>{const a=-u*2*PI,e=v*PI/2*.965;return [Rc*cos(e)*cos(a),y0+Hc*sin(e),dz+Rc*cos(e)*sin(a)]}
 o.curva(C,L,fino?14:7,M.vidriada,azul,(u,v)=>[u*2*PI*Rc,v*6.9],p=>[p[0],p[1]-y0+.5,p[2]-dz])
 for(let i=0;i<8;i++)o.tubo(Array.from({length:fino?12:7},(_,j,t=j/(fino?11:6))=>{const p=C(i/8,t);return [p[0]*1.005,p[1]+.03,dz+(p[2]-dz)*1.005]}),.1,M.liso,blanco,6)
 o.torno([[.62,18.36],[.62,18.5],[.4,18.56],[.36,18.95],[.5,19.05],[.5,19.14],[.2,19.3],[.12,19.55],[.02,19.6]],0,dz,fino?14:8,M.liso,blanco)
 caja(-.035,.035,19.55,21.1,dz-.035,dz+.035,M.hierro,forja);caja(-.035,.035,20.5,20.57,dz-.38,dz+.38,M.hierro,forja)
 return o
}
function recuadroPuerta(o,F,a,b,y0,y1){for(const [u0,u1,v0,v1] of [[a,b,y1-.05,y1],[a,b,y0,y0+.05],[a,a+.05,y0,y1],[b-.05,b,y0,y1]])o.bulto(F,u0,u1,v0,v1,-.42,-.39,M.madera,'#747a6b')}
