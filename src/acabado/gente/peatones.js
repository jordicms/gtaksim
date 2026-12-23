import {postura,resuelve,raizDe,andar,zancada,sube,mezcla,junta} from './figura.js'
import {persona,dado} from './elenco.js'

// Quién es cada vecino y qué hace. Lee las posiciones de la simulación y no
// escribe en ella. El paso sale de lo que la persona avanza de verdad.
const {sin,cos,sqrt,min,max,abs,PI,hypot,floor}=Math
const vuelta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI
const P=postura(),raiz=new Float64Array(12)
const CERCA=11,MEDIO=30

export function oficio(w){
 const r=dado(floor((w.seed??.5)*9973)+7),a=r(),b=r()
 return w.type==='avatar'?'pasea':w.type==='local'?'charla':w.type==='diner'?'mesa':a<.17?'movil':a<.3?'bolsillo':b<.5?'mira':'pasea'
}
export function peatones(lote,{camera,suelo,nivel,small}){
 const fichas=new WeakMap(),pies=[]
 let marco=0
 function ficha(w){
   let f=fichas.get(w)
   if(!f){
     const hace=oficio(w),seed=w.seed??.5
     f={q:w.q||persona(seed,{hace:hace==='movil'?'movil':null,...w.type==='diner'&&{sin:true}}),hace,fase:seed*7%1,x:w.p[0],z:w.p[1],v:0,f:0,a:w.a,t:seed*60,nivel:2}
     fichas.set(w,f)
   }
   return f
 }
 // Cono de la cámara, algo más ancho que la pantalla.
 let cx,cy,cz,dx,dz,lado
 function empieza(){
   const e=camera.matrixWorld.elements;cx=e[12];cy=e[13];cz=e[14];dx=-e[8];dz=-e[10]
   const l=hypot(dx,dz);lado=l<.45?-2:cos(min(1.5,Math.atan(Math.tan(camera.fov*PI/360)*camera.aspect)+.12));dx/=l||1;dz/=l||1
   marco++
 }
 const aCamara=(x,z)=>hypot(x-cx,z-cz)
 const seVe=(x,z)=>{const a=x-cx,b=z-cz,d=hypot(a,b);return d<3.5||(a*dx+b*dz+1.2)/d>lado}
 function elige(f,d){
   // Holgura para que nadie cambie de versión a cada paso.
   const h=f.nivel===0?1.12:1,m=f.nivel<=1?1.08:1
   return f.nivel=!small&&d<CERCA*h?0:d<(small?9:MEDIO)*m?1:2
 }
 function dibuja(f,x,y,z,a,visto,d,oculto){
   d=hypot(d=aCamara(x,z),cy-y-1);const {q}=f,n=oculto?-1:elige(f,d),sombra=!small&&d<34?(d<9?1:2):-1
   if((!visto||n<0)&&sombra<0)return false
   const fila=lote.fila();if(fila<0)return false
   resuelve(q.e,q.S,P,lote.matrices,fila*256,raizDe(raiz,x,y,z,a,q.alto))
   for(const [nombre,k] of q.piezas){
     if(n===2&&/gafas/.test(nombre))continue
     lote.pieza(fila,nombre,k,visto?n:-1,/gafas|movil/.test(nombre)?-1:sombra)
   }
   return true
 }
 function brazoMovil(q,t){
   // Antebrazo delante del pecho y la vista en la pantalla.
   const A=P.brazos[1];A.adelante=.42;A.separa=.10;A.codo=1.72+.03*sin(t*.9);A.dentro=.52;A.vuelta=-.75;A.muneca=-.10
   P.cuello[0]+=.16;P.cabeza[0]+=.30;P.cabeza[1]=-.10
 }
 function gestos(f,t,q){
   // Quieto: el peso pasa de una pierna a otra y la mirada se mueve.
   const m=q.modo,s=f.t,k=sube(-.25,.25,sin(t*.21+s))*2-1
   m.peso=.026*k;m.giro=.16*sin(t*.13+s*1.7);m.mira[0]=.05*sin(t*.31+s)+.04;m.mira[1]=.55*sin(t*.23+s*2.1)*sube(-.2,.6,sin(t*.11+s));m.mira[2]=.03*sin(t*.37+s)
 }
 function conversa(f,t,k=1){
   // Quien habla mueve una mano; quien escucha asiente.
   const s=f.t,habla=sube(-.1,.3,sin(t*.33+s)),A=P.brazos[f.q.semilla<.5?1:0]
   A.adelante=mezcla(A.adelante,.30+.10*sin(t*2.1+s),habla*k);A.codo=mezcla(A.codo,1.35+.28*sin(t*2.7+s*3),habla*k);A.dentro=mezcla(A.dentro,.15+.25*sin(t*1.3+s),habla*k);A.vuelta=mezcla(A.vuelta,1.1,habla*k)
   P.cabeza[0]+=.05*sin(t*2.4+s)*(1-habla*.6);P.cabeza[1]+=.10*sin(t*.7+s)
 }
 // De pie o andando, según avance.
 function enPie(w,s,dt,d,jugador){
   const f=ficha(w),{q}=f,[x,z]=w.p,t=s.t
   let paso=hypot(x-f.x,z-f.z);if(paso>2.5||!dt)paso=0
   f.x=x;f.z=z
   const real=dt?paso/dt:f.v,v=f.v+=(min(real,9)-f.v)*min(1,dt*7)
   const quiere=v>.12?1:0;f.f+=(quiere-f.f)*min(1,dt*(quiere?6:4.5))
   const va=max(v,.45)/q.alto
   f.fase=(f.fase+paso/(2*zancada(va,q.e)*q.alto))%1
   if(dt)f.a+=vuelta(w.a-f.a)*min(1,dt*9);else f.a=w.a
   const visto=jugador===2||seVe(x,z);if(!visto&&d>34)return
   gestos(f,t,q)
   const lejosDe=aCamara(x,z)>60&&!jugador
   andar(q.e,P,f.fase,va,sube(0,1,f.f),q.modo)
   // Respirar, sin parar nunca.
   P.pecho[0]+=.010*sin(t*1.7+f.t);P.brazos[0].separa+=.006*sin(t*1.7+f.t);P.brazos[1].separa+=.006*sin(t*1.7+f.t)
   const baile=!jugador&&(w.type==='party'||!w.type&&s.rhythm.party&&s.event.startsWith('Verbena')),susto=w.flinch||0
   if(!lejosDe){
     if(f.hace==='movil'&&v<2.4&&!susto&&!baile)brazoMovil(q,t)
     else if(f.hace==='charla'&&f.f<.5)conversa(f,t)
     else if(f.hace==='bolsillo'&&v<2.2){const A=P.brazos[0];A.adelante=mezcla(A.adelante,-.10,.8);A.separa=.24;A.codo=.86;A.dentro=.95;A.vuelta=.15}
     else if(f.hace==='mira'&&v<2.4)P.cabeza[1]+=.42*sin(t*.4+f.t)*sube(.2,.8,sin(t*.17+f.t*1.3))
     if(q.bolsa==='x_tote'){const A=P.brazos[1];A.adelante*=.35;A.codo=.12;A.separa=.13}
   }
   if(baile)danza(q,t*1.0+f.t,f)
   if(susto){
     // Se echa atrás y levanta las manos.
     P.vientre[0]-=.10*susto;P.pecho[0]-=.22*susto;P.cabeza[0]+=.12*susto
     for(const A of P.brazos){A.fijo=null;A.adelante=mezcla(A.adelante,.95,susto);A.separa=mezcla(A.separa,.42,susto);A.codo=mezcla(A.codo,1.75,susto);A.dentro=mezcla(A.dentro,-.1,susto)}
   }
   const y=nivel(x,z)+(w.type==='beach'?0:suelo(w.p))
   if(dibuja(f,x,y,z,f.a,visto,d,jugador===2)&&visto&&d<48)pies.push(x,y,z,f.a,q.alto,1)
 }
 function danza(q,t,f){
   const b=t*2*PI*.95,c=.5+.5*sin(b);P.y-=.035*c;P.x+=.035*sin(b*.5);P.pelvis[2]+=.08*sin(b*.5);P.pecho[2]-=.06*sin(b*.5);P.pecho[1]+=.14*sin(b*.5);P.cabeza[0]+=.06*c
   for(let k=0;k<2;k++){const A=P.brazos[k],w=sin(b*.5+k*PI);A.adelante=.55+.35*w;A.separa=.38+.12*w;A.codo=1.55-.35*w;A.dentro=.1}
 }
 // Sentado: caderas en el asiento, pies en el suelo y cuatro maneras de estar.
 function sentado(w,s,dt,d,asiento){
   const f=ficha(w),{q}=f,[x,z]=w.p,t=s.t,visto=seVe(x,z)
   if(!visto&&d>28)return
   const e=q.e,k=f.t,alto=q.alto,{piso,cadera,mesa,taburete,borde}=asiento
   const modo=f.pose??=floor(dado(floor(w.seed*7919)+3)()*4)
   const res=.008*sin(t*1.6+k),g=sin(t*.19+k)
   const h=cadera/alto,tob=e.tobillo,atras=modo===1?.16:modo===3?-.02:.05
   P.x=.012*g;P.y=h;P.z=.02
   P.pelvis[0]=-atras*.9;P.pelvis[1]=.05*g;P.pelvis[2]=0
   const inc=modo===0?.26:modo===2?.30:modo===3?.12:-.05
   P.vientre[0]=inc*.6+res;P.vientre[1]=.05*g;P.vientre[2]=.02*g
   P.pecho[0]=inc*.55+.06;P.pecho[1]=.10*sin(t*.23+k);P.pecho[2]=.02*sin(t*.17+k)
   const total=-atras*.9+inc*1.15+.06
   P.cuello[0]=-total*.4+.05;P.cuello[1]=.12*sin(t*.27+k);P.cuello[2]=0
   P.cabeza[0]=-total*.45+.04+.05*sin(t*.5+k);P.cabeza[1]=.26*sin(t*.27+k)+.05*sin(t*1.1+k);P.cabeza[2]=.05*sin(t*.33+k)
   for(let i=0;i<2;i++){
     const l=i?1:-1,A=P.pies[i];A.dedos=0;A.rodilla=[l*.12,1,-.35]
     // Rodillas en ángulo recto; en taburete, los pies en el travesaño.
     const adelanta=modo===1?.56+.06*i:modo===3&&i?.30:.43
     A.x=l*(modo===2?.12:.095);A.z=-adelanta+(modo===0&&!i?.10:0);A.y=tob+(taburete?.26:0)/alto;A.punta=modo===3&&i?-.42:modo===1?.10:0
     if(A.punta<0)A.y+=.055;A.abre=.16
     if(taburete){A.z=-.30;A.punta=-.18}
     const B=P.brazos[i];B.palma=null;B.dorso=null;B.muneca=.05;B.vuelta=.5
     // Manos en la mesa, en el muslo o con el vaso.
     const m=[l*(modo===2?.10:.15),(mesa+.045)/alto,-(borde+.10)/alto],r=[l*.105,h+.105,-.25]
     const enMesa=modo===0||modo===2||modo===3&&i===(w.seed<.5?1:0)
     B.fijo=(B.punto??=[0,0,0]);for(let c=0;c<3;c++)B.fijo[c]=enMesa?m[c]:r[c]
     B.codoHacia=[l*.75,-1,.35]
   }
   // De vez en cuando bebe o acompaña lo que dice con la mano.
   const i=w.seed<.5?1:0,B=P.brazos[i],l=i?1:-1,ciclo=(t*.071+k*.37)%1,bebe=sube(.02,.09,ciclo)*(1-sube(.17,.25,ciclo)),habla=sube(.1,.4,sin(t*.41+k*2))*(1-bebe)
   if(habla>0){B.fijo[0]=mezcla(B.fijo[0],l*(.17+.05*sin(t*2.3+k)),habla);B.fijo[1]=mezcla(B.fijo[1],h+.33+.05*sin(t*3.1+k),habla);B.fijo[2]=mezcla(B.fijo[2],-.36+.03*sin(t*1.9+k),habla);B.vuelta=mezcla(.5,1.2,habla)}
   if(bebe>0){B.fijo[0]=mezcla(B.fijo[0],l*.05,bebe);B.fijo[1]=mezcla(B.fijo[1],h+.555,bebe);B.fijo[2]=mezcla(B.fijo[2],-.235,bebe);B.codoHacia[0]=l*1.2;P.cabeza[0]-=.10*bebe}
   dibuja(f,x,piso,z,w.a,visto,d)
 }
 return {empieza,enPie,sentado,pies,ficha,seVe}
}
