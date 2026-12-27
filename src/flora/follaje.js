import * as T from 'three'
import {random} from '../geo.js'
import {texture} from '../art.js'
import {lamina,hojas,reloj} from './lamina.js'
import shoots from '../../assets/shoots.json' with {type:'json'}

// Copas de pino, ciprés, olivo, mata y buganvilla. Cada lámina es un puñado de
// ramillas con hueco alrededor, no una rama sola, y la luz sale del centro de la
// copa: así unas pocas láminas hacen volumen en vez de parecer recortes.
const {cos,sin,PI,min,max,sqrt,hypot}=Math
const TAU=2*PI,V=(x,y,z)=>new T.Vector3(x,y,z),lerp=(a,b,t)=>a+(b-a)*t

// Tono, viveza y luz de la hoja; largo y ancho sobre una lámina de 512.
const hoja={
 Pino:{h:[80,22],s:[21,11],l:[14,19],largo:[34,26]},
 Olivo:{h:[82,26],s:[12,8],l:[21,20],largo:[25,17],ancho:.19},
 Cipres:{h:[92,26],s:[22,10],l:[15,18],largo:[15,13],ancho:.36},
 Seto:{h:[80,26],s:[26,13],l:[18,23],largo:[19,13],ancho:.5}
}
hoja.Flor=hoja.Seto
const verde=(q,r,luz)=>`hsl(${(q.h[0]+q.h[1]*r()).toFixed(1)} ${(q.s[0]+q.s[1]*r()).toFixed(1)}% ${(q.l[0]*luz+q.l[1]*r()*luz+3).toFixed(1)}%)`

function hojita(c,x,y,a,l,g){
 const u=cos(a)*l,v=sin(a)*l,n=l*g
 c.beginPath();c.moveTo(x,y)
 c.quadraticCurveTo(x+u*.42-sin(a)*n,y+v*.42+cos(a)*n,x+u,y+v)
 c.quadraticCurveTo(x+u*.42+sin(a)*n,y+v*.42-cos(a)*n,x,y);c.fill()
}
// Una ramilla terminal: el penacho de agujas del pino o un brote con sus hojas.
function brote(c,tipo,r,x,y,a,luz,k=1){
 const q=hoja[tipo],largo=()=>(q.largo[0]+q.largo[1]*r())*k
 if(tipo==='Pino'){
   for(let i=0;i<30;i++){
     const b=a+(r()+r()-1)*1.75,l=largo(),s=l*.32*r()
     c.strokeStyle=verde(q,r,luz);c.lineWidth=(1.5+1.3*r())*max(.6,k)
     c.beginPath();c.moveTo(x-cos(a)*s,y-sin(a)*s);c.lineTo(x+cos(b)*l,y+sin(b)*l);c.stroke()
   }
   return
 }
 const n=tipo==='Olivo'?13:tipo==='Cipres'?15:10,l=(tipo==='Cipres'?44:52)*k,abre=tipo==='Cipres'?.42:tipo==='Olivo'?.62:.95
 c.strokeStyle=tipo==='Olivo'?'#8b8068':'#5f5a3c';c.lineWidth=1.8*k
 c.beginPath();c.moveTo(x,y);c.lineTo(x+cos(a)*l*.9,y+sin(a)*l*.9);c.stroke()
 for(let i=0;i<n;i++){
   const t=i/(n-1),s=i%2?1:-1,b=a+s*abre*(1-.6*t)*(.7+.6*r())
   // El olivo enseña el envés plateado en una de cada cuatro hojas.
   const envés=tipo==='Olivo'&&r()<.26
   c.fillStyle=envés?`hsl(${88+14*r()} 9% ${43+13*r()}%)`:verde(q,r,luz*(.86+.26*t))
   hojita(c,x+cos(a)*l*t*.86,y+sin(a)*l*t*.86,b,largo()*(1-.22*t),q.ancho*(.85+.3*r()))
 }
}
// Puñado: ramillas repartidas en un óvalo de borde roto. Primero las de dentro,
// oscuras; encima, las que dan al sol.
export function ramo(c,w,h,tipo){
 const r=random(5081+tipo.length*97),k=w/512,ciprés=tipo==='Cipres',flor=tipo==='Flor'
 c.lineCap='round';c.clearRect(0,0,w,h)
 const cx=w/2,base=h*.985
 const pie=(x,y,g)=>{c.strokeStyle=tipo==='Olivo'?'#7d725e':'#5b4f3b';c.lineWidth=g*k;c.beginPath();c.moveTo(cx,base);c.quadraticCurveTo(cx+(x-cx)*.3,lerp(base,y,.6),x,y);c.stroke()}
 const puestos=[],capas=ciprés?[44,40,34]:tipo==='Pino'?[26,36,36]:[40,42,40]
 for(const [j,n] of capas.entries())for(let i=0;i<n;i++){
   const a=i*2.39996+j*1.1+r()*.5,d=sqrt((i+.5)/n)*(1-.05*j)*(.84+.32*r())
   // Algún brote falta: por ahí se ve lo de detrás.
   if(j&&r()<.17)continue
   const borde=1+.11*sin(a*3+1.7)+.08*sin(a*5+tipo.length)
   const x=cx+cos(a)*d*borde*w*(ciprés?.27:.37),y=h*(ciprés?.53:.5)+sin(a)*d*borde*h*(ciprés?.39:.36)
   const fuera=Math.atan2(y-h*.62,x-cx)
   const rumbo=ciprés?-PI/2+(x-cx)/w*1.3+(r()-.5)*.5:lerp(fuera,-PI/2,.25)+(r()-.5)*.9
   puestos.push([j,x,y,ciprés||Math.abs(fuera)<PI*.8?rumbo:fuera+(r()-.5)*.8])
 }
 for(const [j,x,y] of puestos)if(!j&&r()<.45)pie(x,y,2+3*r())
 for(const [j,x,y,a] of puestos)brote(c,tipo,r,x,y,a,[.62,.92,1.2][j]*(1.12-.24*y/h),k*(ciprés?1.06:1))
 if(flor)for(let i=0;i<54;i++){
   const a=i*2.39996,d=sqrt((i+.5)/54)*.38,x=cx+cos(a)*d*w+(r()-.5)*24*k,y=h*.47+sin(a)*d*h
   for(let q=0;q<7;q++){
     const u=x+(r()-.5)*34*k,v=y+(r()-.5)*30*k,b=r()*TAU
     c.fillStyle=`hsl(${326+20*r()} ${52+18*r()}% ${38+24*r()}%)`
     for(let m=0;m<3;m++)hojita(c,u,v,b+m*2.09,(10+5*r())*k,.62)
   }
 }
}
export const mapaRamo=(tipo,lado=512)=>{const t=lamina((c,w,h)=>ramo(c,w,h,tipo),lado,lado,{tipo,lado});t.name='Ramo · '+tipo;return t}

// Malla con normales propias. `tono` oscurece lo hondo de la copa.
export class Malla{
 p=[];n=[];uv=[];c=[]
 punto(p,n,u,v,c){this.p.push(p.x,p.y,p.z);this.n.push(n.x,n.y,n.z);this.uv.push(u,v);typeof c==='number'?this.c.push(c,c,c):this.c.push(c.r,c.g,c.b)}
 cara(e,n,c){for(const i of [0,1,2,0,2,3])this.punto(e[i],n[i],i===1||i===2?1:0,i>1?1:0,c[i])}
 geometria(nombre){
   const g=new T.BufferGeometry()
   for(const [k,v,s] of [['position',this.p,3],['normal',this.n,3],['uv',this.uv,2],['color',this.c,3]])g.setAttribute(k,new T.Float32BufferAttribute(v,s))
   g.name=nombre;return g
 }
}
// La luz de una copa: hacia fuera desde su centro, algo levantada.
export function luzDeCopa(centro,radios){
 const n=V(0,0,0)
 return (p,racimo)=>{
   n.copy(p).sub(centro);n.x/=radios.x**2;n.y/=radios.y**2;n.z/=radios.z**2
   if(n.lengthSq()<1e-9)n.set(0,1,0)
   n.normalize()
   if(racimo)n.multiplyScalar(.62).add(racimo).normalize()
   n.y+=.18;return n.clone().normalize()
 }
}
// Una lámina con el pie en `o`, que sale hacia `alza` y mira a un lado al azar.
export function ponLamina(m,o,alza,w,l,luz,tono,r,racimo){
 const lado=V(r()-.5,(r()-.5)*.8,r()-.5).cross(alza).normalize(),e=[]
 for(const [u,v] of [[-1,0],[1,0],[1,1],[-1,1]])e.push(o.clone().addScaledVector(lado,u*w).addScaledVector(alza,v*l))
 m.cara(e,e.map(p=>luz(p,racimo)),e.map((p,i)=>tono*(i>1?1.1:.86)))
}
// Rama redonda entre puntos, con la luz lisa.
export function ramal(m,puntos,radios,color,lados=6){
 const aros=puntos.map((o,i)=>{
   const eje=puntos[min(i+1,puntos.length-1)].clone().sub(puntos[max(0,i-1)]).normalize()
   const a=V(1,0,.31).cross(eje).normalize(),b=a.clone().cross(eje)
   return Array.from({length:lados+1},(_,j)=>{const t=j/lados*TAU,n=a.clone().multiplyScalar(cos(t)).addScaledVector(b,sin(t));return [o.clone().addScaledVector(n,radios[i]*(1+.1*sin(3*t+i))),n,j/lados*2,o.y]})
 })
 const c=new T.Color(color)
 for(let i=1;i<aros.length;i++)for(let j=0;j<lados;j++)for(const [u,v] of [[i-1,j],[i,j],[i,j+1],[i-1,j],[i,j+1],[i-1,j+1]])m.punto(...aros[u][v],c)
}

function nube(m,centros,r,{n,talla,ancho=.5,aplasta=.7,luz,tono,hondo=.35}){
 for(const [o,rad] of centros){
   const giro=r()*TAU
   for(let i=0;i<n;i++){
     const y=1-2*(i+.5)/n,a=giro+i*2.39996,s=sqrt(1-y*y)
     const fuera=V(cos(a)*s,y*aplasta,sin(a)*s),alza=fuera.clone().add(V((r()-.5)*.9,.25+.4*r(),(r()-.5)*.9)).normalize()
     const l=rad*talla*(.86+.3*r()),p=o.clone().addScaledVector(fuera,rad*.72).addScaledVector(alza,-l*.55)
     ponLamina(m,p,alza,l*ancho*(.9+.25*r()),l,luz,tono(p,y)*lerp(1-hondo,1,(y+1)/2)*(.88+.24*r()),r,fuera)
   }
 }
}

// Mismas cajas que las copas anteriores: todo lo plantado conserva su talla.
export function copa(tipo){
 const r=random(75),m=new Malla()
 if(tipo==='Cipres'){
   // Llama apretada: las láminas suben pegadas al eje y se cierran en la punta.
   const luz=luzDeCopa(V(0,2.6,0),V(.8,5.5,.8)),n=130
   for(let i=0;i<n;i++){
     const t=(i+.5)/n,a=i*2.39996,y=.45+4.75*t,R=(.62+.16*sin(PI*min(1,t*1.5)))*sqrt(max(.02,1-t**2.4))
     const f=.45+.45*r(),alza=V(cos(a)*.24*(1-t),1,sin(a)*.24*(1-t)).normalize()
     const l=lerp(1.35,.92,t)*(.9+.2*r()),w=lerp(.5,.27,t**1.6)*(.92+.2*r())
     ponLamina(m,V(cos(a)*R*f,y-.1,sin(a)*R*f),alza,w,l,luz,(.6+.45*f)*(.8+.25*t)*(.9+.2*r()),r,V(cos(a),.1,sin(a)))
   }
 }else if(tipo==='Olivo'){
   const centros=shoots.Olivo.filter((_,i)=>i%2===0).map(([x,y,z,s])=>[V(x,y,z),.74*s])
   nube(m,centros,r,{n:9,talla:1.42,aplasta:.8,luz:luzDeCopa(V(0,2.35,0),V(2.4,1.2,2.4)),tono:p=>.72+.3*min(1,max(0,(hypot(p.x,p.z)/2.4+(p.y-1.8)/1.5)/1.5))})
 }else{
   // Mata: trece láminas alrededor de un centro, repartidas y no apiladas.
   const luz=luzDeCopa(V(0,-.3,0),V(1,.8,1))
   for(let i=0;i<13;i++){
     const y=.96-1.5*(i+.5)/13,a=i*2.39996+.4,s=sqrt(1-y*y),fuera=V(cos(a)*s,y*.7,sin(a)*s)
     const alza=fuera.clone().multiplyScalar(.75).add(V((r()-.5)*.5,.62,(r()-.5)*.5)).normalize(),l=1.02+.2*r()
     const p=V(0,-.2,0).addScaledVector(fuera,.46).addScaledVector(alza,-l*.47)
     p.y=max(p.y,-.86)
     ponLamina(m,p,alza,.56+.12*r(),l,luz,lerp(.72,1.06,(y+.6)/1.56)*(.92+.16*r()),r,fuera)
   }
 }
 return m.geometria(tipo+'.Copa')
}

const viento=`float faseH=position.x*2.+position.z+position.y+sitio.x*.31+sitio.z*.14;
 float soplo=uv.y*uv.y/max(.88,talla*.52);
 transformed.x+=.037*soplo*sin(faseH+reloj*1.6);transformed.z+=.025*soplo*cos(faseH*.53+reloj*2.1);`
export function materialDeCopa(tipo){
 const m=hojas(new T.MeshLambertMaterial({map:mapaRamo(tipo),vertexColors:true,side:T.DoubleSide,alphaTest:.4}),'copa',viento,{fleco:.3})
 m.name='Copa · '+tipo;m.userData.breeze=reloj
 return m
}

// Corteza agrietada en gris pardo; el color de cada especie va en los vértices.
let corteza
export function materialDeTronco(){
 if(corteza)return corteza
 const map=texture((c,w,h)=>{
   const r=random(612);c.fillStyle='#b9b0a4';c.fillRect(0,0,w,h)
   for(let i=0;i<520;i++){
     let x=r()*w,y=r()*h;const l=14+r()*46
     c.strokeStyle=r()<.6?`rgba(45,36,29,${.16+r()*.4})`:`rgba(240,230,214,${.1+r()*.3})`;c.lineWidth=.8+r()*2.4
     c.beginPath();c.moveTo(x,y);for(let j=0;j<4;j++){x+=(r()-.5)*6;y+=l/4;c.lineTo(x,y)}c.stroke()
   }
 },128,256)
 corteza=new T.MeshLambertMaterial({map,vertexColors:true});corteza.name='Corteza';corteza.userData.sharedBlock=true
 return corteza
}
const conMadera=g=>{Object.defineProperty(g.userData,'finishMaterial',{enumerable:true,configurable:true,get:materialDeTronco});return g}

// El olivo: tronco corto y retorcido que se abre en tres.
export function troncoOlivo(){
 const m=new Malla(),r=random(41),cruz=V(.05,.92,-.04)
 ramal(m,[V(0,-.12,0),V(.03,.12,.02),V(-.06,.52,.05),cruz],[.4,.29,.25,.24],'#857a6a',9)
 for(let i=0;i<4;i++){
   const a=i*1.62+.5,fin=V(cos(a)*1.25,2.3+.25*r(),sin(a)*1.25)
   ramal(m,[cruz.clone().add(V(0,-.12,0)),V(cos(a+.35)*.42,1.42,sin(a+.35)*.42),fin],[.17,.125,.05],'#7d7263',6)
   for(const s of [-.7,.7])ramal(m,[V(cos(a+.2)*.62,1.65,sin(a+.2)*.62),V(cos(a+s)*1.65,2.35+.4*r(),sin(a+s)*1.65)],[.075,.022],'#766c5d',4)
 }
 return conMadera(m.geometria('Olivo'))
}
export function troncoCipres(){
 const m=new Malla()
 ramal(m,[V(0,-.06,0),V(.01,.5,0),V(0,3.6,0)],[.17,.12,.05],'#7b6a5a',7)
 return conMadera(m.geometria('Cipres'))
}

// Pino de copa abierta: tronco algo vencido, nueve brazos y nubes de agujas.
export function pino(copaPino){
 const m=new Malla(),f=new Malla(),r=random(561),polar=(a,d,y)=>V(cos(a)*d,y,sin(a)*d)
 const cruz=V(.037,.42,-.029)
 ramal(m,[V(0,-.071,0),V(.004,.06,-.012),V(.015,.227,-.038),cruz],[.034,.026,.023,.019],'#8d7a69',7)
 const nubes=[]
 for(let j=0;j<9;j++){
   const a=j*2.4,d=j===8?.047:.205+r()*.16,h=.99-d*.51+r()*.058,fin=polar(a,d,h),codo=polar(a-.135,d*.54,h-.231)
   ramal(m,[cruz.clone().add(V(0,-.01,0)),codo,fin],[.0125,.0085,.003],'#93765f',5)
   for(let l=0;l<2;l++)nubes.push([polar(a+(l?.32:-.3),d+(l?.042:-.054),h+(l?-.014:.037)),.132+r()*.05])
 }
 nube(f,nubes,r,{n:12,talla:1.2,ancho:.54,aplasta:.55,luz:luzDeCopa(V(.02,.78,0),V(.5,.32,.5)),tono:p=>.74+.3*min(1,max(0,(p.y-.66)/.38)),hondo:.42})
 const g=conMadera(m.geometria('Pino')),hojasPino=f.geometria('Pino.Copa')
 hojasPino.userData.finishMaterial=copaPino.userData.finishMaterial
 g.userData.crown=hojasPino
 return g
}

// Eucalipto del paseo sur: tronco grueso y claro que se abre abajo, copa alta con
// claros y ramillas que cuelgan. Mide 1 de alto, como el pino.
export function eucalipto(copaOlivo){
 const m=new Malla(),f=new Malla(),r=random(947),racimos=[]
 const cruz=V(.03,.21,-.02),luz=luzDeCopa(V(.02,.6,0),V(.32,.5,.32))
 ramal(m,[V(0,-.05,0),V(.002,.02,0),V(.014,.11,-.012),cruz],[.05,.037,.031,.031],'#a79a88',9)
 const brazos=[[.4,.2,.78],[2,.24,.63],[3.5,.17,.87],[4.7,.23,.7],[1.2,.05,.95]]
 for(const [a,d,alto] of brazos){
   const codo=V(cos(a)*d*.4,.3+alto*.2,sin(a)*d*.4),fin=V(cos(a)*d,alto,sin(a)*d)
   ramal(m,[cruz.clone().add(V(0,-.02,0)),codo,fin],[.022,.015,.005],'#a5937e',6)
   racimos.push([fin,.1+.03*r()])
   for(let l=0;l<4;l++){
     const b=a+(l-1.5)*.85+r()*.3,o=codo.clone().lerp(fin,.25+.22*l),e=.09+.1*r(),q=o.clone().add(V(cos(b)*e,.02+.09*r(),sin(b)*e))
     ramal(m,[o,o.clone().lerp(q,.6).add(V(0,.025,0)),q],[.008,.005,.002],'#93806c',4)
     racimos.push([q,.07+.045*r()])
   }
 }
 const claro=p=>.6+.34*min(1,max(0,(p.y-.35)/.5))
 for(const [o,rad] of racimos){
   for(let i=0;i<7;i++){
     const y=1-2*(i+.5)/7,a=i*2.39996+o.x*40,s=sqrt(1-y*y),fuera=V(cos(a)*s,y*.9,sin(a)*s)
     const alza=fuera.clone().add(V((r()-.5)*.8,y>.2?.3:-.6,(r()-.5)*.8)).normalize(),l=rad*1.6*(.85+.4*r())
     ponLamina(f,o.clone().addScaledVector(fuera,rad*.65).addScaledVector(alza,-l*.5),alza,l*(.45+.12*r()),l,luz,claro(o)*lerp(.72,1,(y+1)/2)*(.9+.22*r()),r,fuera)
   }
   // Las ramillas que cuelgan, largas y estrechas, por debajo de cada racimo.
   for(let i=0;i<4;i++){
     const a=r()*TAU,q=V(cos(a),0,sin(a)),l=rad*(1.5+.9*r())
     ponLamina(f,o.clone().addScaledVector(q,rad*(.35+.6*r())).add(V(0,-rad*.1,0)),V(q.x*.16,-1,q.z*.16).normalize(),l*.24,l,luz,claro(o)*(.72+.22*r()),r,q)
   }
 }
 const g=conMadera(m.geometria('Eucalipto')),c=f.geometria('Eucalipto.Copa')
 c.userData.finishMaterial=copaOlivo.userData.finishMaterial
 g.userData.crown=c
 return g
}

// Silueta de lejos: la misma copa, dibujada ramilla a ramilla en su celda.
export function siluetas(){
 const map=texture((c,w)=>{
   const lado=w/2
   for(const [cel,tipo] of ['Pino','Cipres','Olivo','Seto'].entries()){
     const r=random(18231+cel*7),x0=lado*(cel%2),y0=lado*(cel>>1)
     c.save();c.beginPath();c.rect(x0+4,y0+4,lado-8,lado-8);c.clip();c.translate(x0,y0);c.lineCap='round'
     const u=lado/512,raya=(x,y,X,Y,g,t)=>{c.strokeStyle=t;c.lineWidth=g*u;c.beginPath();c.moveTo(x*u,y*u);c.lineTo(X*u,Y*u);c.stroke()}
     const nubes=[]
     if(tipo==='Pino'){
       raya(256,512,262,300,17,'#75675a')
       for(let j=0;j<13;j++){const t=j/6-1,x=256+t*150,y=112+r()*70+t*t*44;raya(262,306,x,y,7,'#7a6554');nubes.push([x,y,74,46])}
       nubes.push([256,86,96,48])
     }else if(tipo==='Olivo'){
       raya(256,512,250,360,24,'#776d5f')
       for(let j=0;j<15;j++){const t=j/7-1,x=256+t*158,y=118+r()*150+t*t*30;raya(252,372,x,y,8,'#776d5f');nubes.push([x,y,76,62])}
     }else if(tipo==='Cipres')for(let j=0;j<22;j++){const t=j/21;nubes.push([256+(r()-.5)*(70-52*t),440-368*t,lerp(74,24,t**1.7),44])}
     else for(let j=0;j<17;j++)nubes.push([88+336*r(),150+240*r(),82,70])
     nubes.sort((a,b)=>b[1]-a[1])
     for(const capa of [0,1,2])for(const [x,y,a,b] of nubes)for(let i=0;i<(tipo==='Pino'?13:15);i++){
       const t=r()*TAU,d=sqrt(r())*(1-.12*capa),X=x+cos(t)*a*d,Y=y+sin(t)*b*d-capa*b*.16
       const rumbo=tipo==='Cipres'?-PI/2+(X-256)/90*.5+(r()-.5)*.5:Math.atan2(Y-y-b*.6,X-x)+(r()-.5)*.8
       brote(c,tipo,r,X*u,Y*u,rumbo,[.58,.84,1.04][capa]*(1-.24*(Y-y)/b),u*.5)
     }
     c.restore()
   }
 },1024)
 map.wrapS=map.wrapT=T.ClampToEdgeWrapping
 return map
}
