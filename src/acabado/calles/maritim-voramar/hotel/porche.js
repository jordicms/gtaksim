import {M} from '../../esglesia/materia.js'
import {C,barra,viga,torneado,balaustrada,rampa,lamas,cristal,toldo} from './piezas.js'

// La parte baja del sur: comedor con dos tejados, mirador del bar, porche de
// entrada con sus dos escaleras y pérgola de vigas sobre la terraza. Las cotas y
// los pasos son los de src/voramarSteps.js: aquí no cambia por dónde se anda.
const {PI,cos,sin,round,max}=Math
const piedra='#d3bfa2'
export function* porche(o,verde,fino,{stairs,front,edge,deck}){
 const F0=o.pano(0,0,0),caja=(x0,x1,y0,y1,z0,z1,t=M.liso,c=C.crema,quita='')=>barra(o,F0,x0,x1,y0,y1,z0,z1,t,c,quita)
 // ---- Comedor, dos plantas.
 const X0=-2.46,X1=6.87,Z=15.32,sur=o.pano(0,Z,0),mar=o.pano(X1,0,PI/2),oeste=o.pano(X0,0,-PI/2)
 o.foco=.12
 const bajo=[-.6,2.2,5].map(u=>({u,w:2.1,y0:.85,y1:2.75})),alto=[-.6,2.2,5].map(u=>({u,w:1.3,y0:4.75,y1:6}))
 o.muro(sur,X0,X1,-.8,3.3,0,M.liso,C.crema,bajo,.16);o.muro(sur,X0,X1,3.3,6.5,0,M.liso,C.claro,alto,.16)
 bajo.forEach(({u,w,y0,y1})=>{cristal(o,sur,u-w/2,u+w/2,y0,y1,-.12,fino,{luz:.8,hojas:3,barrote:1,c:C.oscuro});barra(o,sur,u-w/2-.1,u+w/2+.1,y0-.08,y0,0,.12,M.liso,C.claro)})
 alto.forEach(({u,w,y0,y1},i)=>{cristal(o,sur,u-w/2,u+w/2,y0,y1,-.12,fino,{luz:i===1?.6:0});for(const s of [-1,1])lamas(o,sur,s<0?u-w/2-.6:u+w/2+.02,s<0?u-w/2-.02:u+w/2+.6,y0,y1,.05,fino)})
 const arriba=[-3.1,-6.3,-9.5,-12.7].map(u=>({u,w:2.2,y0:4.15,y1:5.75}))
 o.muro(mar,-Z,-1.375,3,6.5,0,M.liso,C.claro,arriba,.16);o.rect(oeste,9.262,Z,-.8,6.5,0,M.liso,C.claro);o.rect(mar,-Z,-13.9,-.8,3,0,M.liso,C.crema)
 arriba.forEach(({u,w,y0,y1},i)=>{cristal(o,mar,u-w/2,u+w/2,y0,y1,-.12,fino,{luz:i%2?.7:0,hojas:3,c:C.oscuro});toldo(o,mar,u-w/2-.08,u+w/2+.08,y1-.55,y1+.15,.03,.85)})
 // Tejado a cuatro aguas de teja parda, y el faldón corrido de abajo.
 const A=[-3.15,6.5,15.98],B=[7.55,6.5,15.98],D=[7.55,6.5,2.4],E=[-3.15,6.5,2.4],R=[2.2,8.05,10.6],S=[2.2,8.05,5.6],b=fino?1:0
 o.foco=.06
 o.faldon([A,B,R,R],C.teja,b);o.faldon([B,D,S,R],C.teja,b);o.faldon([E,A,R,S],C.teja,b);o.faldon([D,E,S,S],C.teja)
 for(const [p,q] of [[A,R],[B,R],[D,S],[E,S],[R,S]])viga(o,[p[0],p[1]+.05,p[2]],[q[0],q[1]+.05,q[2]],.24,.14,M.liso,'#7d6353')
 o.cara([[A[0],6.42,A[2]],[E[0],6.42,E[2]],[D[0],6.42,D[2]],[B[0],6.42,B[2]]],M.madera,C.viga,undefined,[.5,.5,.5,.5]);for(const [p,q] of [[A,B],[B,D],[E,A]])viga(o,[p[0],6.4,p[2]],[q[0],6.4,q[2]],.06,.17,M.liso,C.oscuro)
 o.faldon([[X0,3.62,16.75],[7.5,3.62,16.75],[7.5,4.5,15.3],[X0,4.5,15.3]],C.teja,b);viga(o,[X0,3.55,16.75],[7.5,3.55,16.75],.06,.15,M.liso,C.oscuro)
 yield
 // ---- Mirador del bar sobre la terraza de levante.
 const BX=8.55,bar=o.pano(BX,0,PI/2),H=[0,1,2,3].map(i=>({u:-13.9+1.55+i*3,w:2.5,y0:.75,y1:2.55}))
 o.foco=.14
 o.muro(bar,-13.9,-1.6,-.8,3.12,0,M.liso,C.crema,H,.14)
 for(const {u,w,y0,y1} of H){cristal(o,bar,u-w/2,u+w/2,y0,y1,-.1,fino,{luz:.85,hojas:3,c:C.oscuro});toldo(o,bar,u-w/2-.12,u+w/2+.12,y1-.25,y1+.3,.03,.9)}
 for(const [z,a] of [[13.9,0],[1.6,PI]])o.rect(o.pano(0,z,a),a?-BX:X1,a?-X1:BX,-.8,3.12,0,M.liso,C.crema)
 o.cara([[X1,3.12,13.9],[BX,3.12,13.9],[BX,3.12,1.6],[X1,3.12,1.6]],M.liso,C.barro);barra(o,bar,-13.9,-1.6,3.02,3.2,0,.12,M.liso,C.claro);balaustrada(o,bar,-13.8,-1.7,3.2,-.16,fino)
 // Pérgola de vigas de madera, abierta, con la lona recogida entre pares.
 o.foco=.05
 const vieja='#8d6c50',poste=(x,z)=>caja(x-.09,x+.09,-.4,3.05,z-.09,z+.09,M.madera,vieja,'st')
 for(let j=0;j<=5;j++)poste(-2.816+j*3.049,19.387)
 for(let j=0;j<=4;j++)poste(12.37,2.023+j*3.398)
 const larga=(A,B,w=.12,h=.24)=>viga(o,A,B,w,h,M.madera,vieja)
 larga([-3.1,3.16,19.387],[12.75,3.16,19.387],.14,.28);larga([-3.1,3.16,17.1],[12.75,3.16,17.1]);larga([12.37,3.16,1.5],[12.37,3.16,19.7],.14,.28)
 for(let x=-2.8;x<12.7;x+=1.525)larga([x,3.36,15.6],[x,3.36,19.75],.09,.17)
 for(let z=1.9;z<15.4;z+=1.5)larga([8.6,3.36,z],[12.75,3.36,z],.09,.17)
 for(let i=0;i<5;i++){const z=2.05+i*3,q=[0,.33,.66,1].map(f=>[8.8+3.8*f,3.27-.16*sin(f*PI)]);for(let k=0;k<3;k++)o.cara([[q[k][0],q[k][1],z+1.2],[q[k+1][0],q[k+1][1],z+1.2],[q[k+1][0],q[k+1][1],z],[q[k][0],q[k][1],z]],M.liso,'#f1e8d2')}
 for(let i=0;i<9;i++){const x=-2.72+i*1.525,q=[0,.33,.66,1].map(f=>[15.9+3.4*f,3.27-.14*sin(f*PI)]);if(i%3!==2)for(let k=0;k<3;k++)o.cara([[x,q[k][1],q[k][0]],[x,q[k+1][1],q[k+1][0]],[x+1.35,q[k+1][1],q[k+1][0]],[x+1.35,q[k][1],q[k][0]]],M.liso,'#f1e8d2')}
 // La tabla donde va el nombre de la terraza.
 caja(-3.05,12.69,3.2,4.0,19.59,19.74,M.madera,C.viga)
 yield
 // ---- Porche: tarima de gres, fondo con la puerta y tejado sobre columnas.
 o.foco=.1
 const fondo=o.pano(0,12.05,0),gres='#c79d7d'
 caja(-16.073,-5.911,-.6,deck-.05,11.8,edge,M.liso,C.crema,'t');caja(-8.826,-5.911,-.6,deck-.05,edge,17.733,M.liso,C.crema,'t')
 caja(-16.12,-5.86,deck-.05,deck,11.8,edge+.03,M.liso,gres);caja(-8.87,-5.86,deck-.05,deck,edge,17.78,M.liso,gres)
 o.foco=.22
 // Volumen bajo que cierra el porche por detrás.
 const T=4.55,P=[{u:-10.75,w:1.15,y0:deck+.75,y1:deck+2.3},{u:-8.48,w:1.75,y0:deck,y1:deck+2.42},{u:-6.65,w:1,y0:deck+.75,y1:deck+2.3}]
 o.muro(fondo,-11.9,X0,-.6,T,0,M.liso,C.claro,P,.2)
 P.forEach(({u,w,y0,y1},i)=>cristal(o,fondo,u-w/2,u+w/2,y0,y1,-.15,fino,{luz:.9,hojas:i===1?4:2,barrote:i===1?4:3,c:i===1?'#efe9dc':C.oscuro}))
 for(const s of [-1,1])o.bulto(fondo,-8.48+s*.96-.07,-8.48+s*.96+.07,deck,deck+2.55,0,.07,M.liso,C.crema);o.bulto(fondo,-9.52,-7.44,deck+2.45,deck+2.62,0,.09,M.liso,C.crema)
 o.cara([[-11.9,T,12.05],[X0,T,12.05],[X0,T,9.26],[-11.9,T,9.26]],M.liso,C.barro);o.rect(o.pano(-11.9,0,-PI/2),9.26,12.05,-.6,T,0,M.liso,C.crema)
 // Tapia del rincón con el sol de cerámica.
 caja(-16.07,-11.9,-.6,3.95,11.78,12.05);caja(-16.15,-11.82,3.95,4.06,11.7,12.13,M.liso,C.claro)
 const u=-13.98,y=deck+1.42,k=1.05,n=24,p=(r,a)=>[u+r*sin(a),y+r*cos(a)],disco=(r0,r1,c,d,f=()=>1)=>{for(let i=0;i<n;i++){const e=i/n*2*PI,g=(i+1)/n*2*PI,Q=[p(r0,e),p(r1*f(i),e),p(r1*f(i+1),g),p(r0,g)];o.cara(Q.map(([a,h])=>fondo(a,h,d)),M.liso,c)}}
 barra(o,fondo,u-k-.09,u+k+.09,y-k-.09,y+k+.09,0,.03,M.liso,'#8d7358');o.rect(fondo,u-k,u+k,y-k,y+k,.035,M.liso,'#dcc9a5')
 disco(.38,.92,'#a87f58',.04,i=>i%2?.62:1);disco(.93,.99,'#7f6b52',.04);disco(0,.36,'#b98a5a',.045);disco(.37,.41,'#7f6b52',.047)
 // Tejado del porche.
 o.faldon([[-12,4.32,15.35],[-4.9,4.32,15.35],[-4.9,5.05,11.9],[-12,5.05,11.9]],C.teja,b);viga(o,[-12,4.24,15.35],[-4.9,4.24,15.35],.07,.17,M.liso,C.oscuro)
 o.cara([[-12,4.24,15.33],[-12,4.9,11.95],[-4.9,4.9,11.95],[-4.9,4.24,15.33]],M.madera,'#8a684e',undefined,[.5,.5,.5,.5])
 for(const x of [-12,-4.9])o.cara([[x,4.24,15.33],[x,4.36,15.33],[x,5.05,11.9],[x,4.9,11.9]],M.liso,C.oscuro)
 for(let i=0;i<3;i++){const x=-10.729+2.251*i,z=14.995;caja(x-.1,x+.1,deck,4.14,z-.1,z+.1,M.liso,C.blanco,'st');caja(x-.15,x+.15,4,4.14,z-.15,z+.15,M.liso,C.claro);caja(x-.14,x+.14,deck,deck+.14,z-.14,z+.14,M.liso,C.claro)}
 viga(o,[-11.4,4.18,14.995],[-5.2,4.18,14.995],.16,.16,M.madera,vieja)
 // Escaleras: peldaños de piedra clara entre dos rampas de balaustres.
 for(const {x,w,rise} of stairs){
   const N=8,run=front-edge
   for(let j=1;j<=N;j++){const a=rise(j),z=front-(j-.5)*run/N;caja(x-w/2,x+w/2,-.5,a-.045,z-run/N/2,z+run/N/2,M.liso,'#bfa88a','t');caja(x-w/2,x+w/2,a-.045,a,z-run/N/2,z+run/N/2+.04,M.liso,piedra)}
   for(const s of [-1,1]){
     const X=x+s*w*.448,A=[X,rise(0)+.12,front-.1],B=[X,deck,edge+.1]
     o.cara([[X-.1,-.5,front],[X-.1,-.5,edge],[X-.1,deck,edge],[X-.1,rise(0)+.1,front]],M.liso,C.crema);o.cara([[X+.1,-.5,edge],[X+.1,-.5,front],[X+.1,rise(0)+.1,front],[X+.1,deck,edge]],M.liso,C.crema)
     rampa(o,A,B,fino)
     // Pilarote de arranque con su maceta.
     const g=rise(0);caja(X-.2,X+.2,-.5,g+1.12,front-.22,front+.18,M.liso,C.claro);caja(X-.26,X+.26,g+1.12,g+1.21,front-.28,front+.24,M.liso,C.claro)
     torneado(o,X,g+1.21,front-.02,[[.09,0],[.06,.05],[.17,.2],[.2,.26],[.03,.26]],fino?10:6,'#d8c7a8');verde.push({en:[X,g+1.4,front-.02],ancho:.2,alto:.3,tono:'#c8705f'})
   }
 }
 yield
 // Antepechos de la tarima: a la calle, a la terraza y entre las escaleras.
 const O=o.pano(-16.0,0,-PI/2),L=o.pano(-5.96,0,PI/2)
 balaustrada(o,O,12.2,15.75,deck,0,fino,{pilas:true})
 balaustrada(o,L,-17.65,-12.2,deck,0,fino,{pilas:true});balaustrada(o,o.pano(0,17.7,0),-8.65,-6.15,deck,0,fino)
 balaustrada(o,o.pano(-8.8,0,-PI/2),15.95,17.55,deck,0,fino)
 // El hueco redondo de la palmera.
 for(let i=0;i<8;i++){
   const e=i/8*PI,g=(i+1)/8*PI,c=(e+g)/2,X=-12.795+cos(c)*1.24,Z0=14.68+sin(c)*1.24,G=o.pano(X,Z0,PI/2-c),w=1.24*sin(PI/16)+.02
   o.bulto(G,-w,w,-.5,deck,-.12,.12,M.liso,C.crema);balaustrada(o,G,-w,w,deck,0,fino,{paso:.25})
 }
 for(let i=0;i<5;i++)verde.push({en:[-12.8+.7*cos(i*1.26),deck-.1,14.7+.55*sin(i*1.26)],ancho:.4,alto:.6})
 // Jardín delantero, tras la balaustrada blanca de la calle.
 const J=o.pano(-14.97,0,-PI/2)
 balaustrada(o,J,2.95,9.5,.02,0,fino,{pilas:true});caja(-14.75,-9.9,-.4,.42,2.6,11.75,M.liso,C.crema,'t');o.cara([[-14.75,.4,11.75],[-9.9,.4,11.75],[-9.9,.4,2.6],[-14.75,.4,2.6]],M.liso,'#8b7355')
 for(let i=0;i<16;i++){const x=-14.2+(i%3)*1.45,z=3.2+i*.52;verde.push({en:[x,.38,z],ancho:.75+.25*sin(i*2.1),alto:.7+.35*max(0,sin(i*1.7)),tono:i%4===1?'#d8a0a8':undefined})}
 // Macizos ante la planta baja, donde ya había adelfas.
 for(const z of [-6.032,-11.854,-18.518]){
   const G=o.pano(-12.95,0,-PI/2);balaustrada(o,G,z-1.33,z+1.33,.1,0,fino,{pilas:true})
   for(let i=0;i<3;i++)verde.push({en:[-12.35,.12,z+(i-1)*.85],ancho:.6,alto:1.15+.2*sin(i*3+z),tono:i===1?'#e0a7ad':undefined})
 }
}
