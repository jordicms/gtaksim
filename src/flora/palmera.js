import * as T from 'three'
import {random} from '../geo.js'
import {texture} from '../art.js'
import {lamina,hojas} from './lamina.js'

// La palmera del juego. Hay tres, como en Benicàssim: la canaria, de tronco grueso
// y copa cerrada; la datilera, más alta y fina, y la de abanico de la playa, de copa
// pequeña y redonda, que aprovecha la lámina de las otras. Tronco y copa van aparte: el
// tronco mide 1 de alto y se estira; la copa va en metros desde su base.
const {cos,sin,PI,min,max,sqrt}=Math
const V=(x,y,z)=>new T.Vector3(x,y,z),lerp=(a,b,t)=>a+(b-a)*t
// `palmas` por nivel de detalle; `alza` y `baja` son la inclinación de la más
// joven y de la más vieja, y `cae`, lo que se vence cada una hasta la punta.
export const clases={
 canaria:{radio:.3,palmas:[62,28,15],largo:3.35,ancho:1,alza:1.46,baja:-.72,cae:1.45,secas:12},
 datilera:{radio:.2,palmas:[44,22,13],largo:3.1,ancho:.92,alza:1.42,baja:-.6,cae:1.25,secas:7},
 abanico:{radio:.18,palmas:[34,19,11],largo:.92,ancho:.8,alza:1.4,baja:-.75,cae:.7,secas:12}
}
export const especies=Object.keys(clases)

// Una palma vista de plano: nervio claro y folíolos largos que se inclinan
// hacia la punta, con huecos entre ellos.
function dibujaPalma(c,w,h){
 const r=random(7741),y0=h/2,n=62
 c.clearRect(0,0,w,h);c.lineCap='round'
 for(let i=0;i<n;i++){
   const f=i/n,x=w*(.035+.93*f),l=h*.485*min(1,.3+f*4.2)*sqrt(max(0,1-f**2.7))
   for(const s of [-1,1])for(let k=0;k<(i%3?1:2);k++){
     const a=lerp(1.02,.5,f)+(r()-.5)*.24,m=l*(.82+r()*.2)*(k?.86:1),g=w*(.0036+.0011*r())
     const u=min(w-2,x+cos(a)*m*1.25),v=y0+s*sin(a)*m*1.08,e=x+w*.004*k,q=s*m*.08
     c.fillStyle=`hsl(${82+r()*20} ${17+r()*11}% ${(k?17:21)+r()*12+8*f}%)`
     c.beginPath();c.moveTo(e-g,y0)
     c.quadraticCurveTo((e+u)/2-g,(y0+v)/2+q,u,v)
     c.quadraticCurveTo((e+u)/2+g*1.4,(y0+v)/2+q,e+g,y0);c.fill()
   }
 }
 c.strokeStyle='#8f925f';c.lineWidth=h*.022;c.beginPath();c.moveTo(0,y0);c.lineTo(w*.5,y0);c.stroke()
 c.lineWidth=h*.012;c.beginPath();c.moveTo(w*.48,y0);c.lineTo(w*.97,y0);c.stroke()
}
// Corteza: rombos de las palmas cortadas, gastados y con fibra entre ellos.
function dibujaTronco(c,w,h){
 const r=random(903),nx=11,ny=30,a=w/nx,b=h/ny*2
 c.fillStyle='#4d4034';c.fillRect(0,0,w,h)
 for(let j=-2;j<=ny;j++)for(let i=-1;i<=nx;i++){
   const x=(i+(j%2?.5:0))*a+(r()-.5)*2,y=j*h/ny+(r()-.5)*3,l=30+r()*11,t=26+r()*9,s=10+r()*7
   for(const [k,q,d] of [[1,l*.74,0],[.86,l*.95,-1],[.55,l*1.1,-2]]){
     c.fillStyle=`hsl(${t} ${s}% ${q}%)`;c.beginPath()
     c.moveTo(x+a/2,y+b/2-b/2*k+d);c.lineTo(x+a/2+a/2*k,y+b/2+d);c.lineTo(x+a/2,y+b/2+b/2*k*.82+d);c.lineTo(x+a/2-a/2*k,y+b/2+d);c.fill()
   }
 }
 for(let i=0;i<2200;i++){
   const x=r()*w,y=r()*h;c.strokeStyle=r()<.55?'#2a221b55':'#cdbfa438';c.lineWidth=.7+r()
   c.beginPath();c.moveTo(x,y);c.lineTo(x+(r()-.5)*6,y+6+r()*22);c.stroke()
 }
}
class Malla{
 p=[];n=[];uv=[];c=[]
 punto(p,n,u,v,c){this.p.push(p.x,p.y,p.z);this.n.push(n.x,n.y,n.z);this.uv.push(u,v);this.c.push(...c)}
 geometria(nombre){
   const g=new T.BufferGeometry()
   for(const [k,v,s] of [['position',this.p,3],['normal',this.n,3],['uv',this.uv,2],['color',this.c,3]])g.setAttribute(k,new T.Float32BufferAttribute(v,s))
   g.name=nombre;return g
 }
}
// Copa de abanicos: un rabo recto y una hoja redonda de dedos caídos. Los dedos son
// los folíolos de la misma lámina, tomados de un lado del nervio y puestos en rueda.
function copaAbanico(nivel){
 const q=clases.abanico,r=random(605),m=new Malla(),N=q.palmas[nivel],S=[8,4,3][nivel],centro=V(0,-.3,0)
 function hoja(az,el,rabo,R,tono){
   const d=V(cos(az),0,sin(az)),L=V(-sin(az),0,cos(az)),a=el-q.cae*(.5+r()*.4)
   const t=d.clone().multiplyScalar(cos(a)).add(V(0,sin(a),0)),sube=d.clone().multiplyScalar(-sin(a)).add(V(0,cos(a),0))
   const pie=d.clone().multiplyScalar(q.radio*.6),eje=d.clone().multiplyScalar(cos(el)).add(V(0,sin(el),0)),nudo=pie.clone().addScaledVector(eje,rabo)
   const luz=f=>tono.map(c=>c*(.45+.55*f)),n=p=>p.clone().sub(centro).normalize().multiplyScalar(.8).addScaledVector(sube,.7).normalize()
   if(nivel<2)for(const [p,s,f] of [[pie,-1,0],[pie,1,0],[nudo,1,1],[pie,-1,0],[nudo,1,1],[nudo,-1,1]])
     m.punto(p.clone().addScaledVector(L,s*.028),sube,.05+.3*f,.5+s*.02,luz(.2+.5*f))
   const u0=.24+r()*.1,punto=(j,k)=>{
     const f=j/S,g=(f-.5)*3.9,x=k*R
     return [nudo.clone().addScaledVector(t,cos(g)*x).addScaledVector(L,sin(g)*x).addScaledVector(sube,-Math.abs(sin(g))*x*.22).add(V(0,-.34*R*k*k*k,0)),u0+.33*f+.09*k,.5+.31*k,k]
   }
   const pon=p=>m.punto(p[0],n(p[0]),p[1],p[2],luz(p[3]))
   for(let j=0;j<S;j++){
     const o=punto(j+.5,0),a1=punto(j,.55),b1=punto(j+1,.55),a2=punto(j,1),b2=punto(j+1,1)
     for(const p of [o,a1,b1,a1,a2,b2,a1,b2,b1])pon(p)
   }
 }
 for(let i=0;i<N;i++){
   const f=(i+.5)/N,t=(1.05-.35*f)*(.85+r()*.28),viejo=max(0,f-.82)*1.4
   hoja(i*2.39996+r()*.35,lerp(q.alza,q.baja,f**.85)+(r()-.5)*.16,q.largo*(.85+r()*.25),q.ancho*[1,1.08,1.28][nivel]*(.88+r()*.22),[t*(1+viejo),t,t*(1-viejo)])
 }
 // Faldón de hojas secas pegado al tronco.
 for(let i=0,K=Math.round(q.secas*[1,.5,.25][nivel]);i<K;i++){
   const t=.66+r()*.24;hoja(i*2.4+r(),-1.05-r()*.25,q.largo*(.5+r()*.45),q.ancho*.72,[t*1.6,t*1.15,t*.74])
 }
 return m.geometria('Flora · copa abanico '+nivel)
}
export function copa(especie,nivel){
 if(especie==='abanico')return copaAbanico(nivel)
 const q=clases[especie],r=random(411+especies.indexOf(especie)*97),m=new Malla(),N=q.palmas[nivel],pasos=[7,4,3][nivel]
 // Con menos palmas, cada una más ancha: la copa tapa lo mismo.
 const ancho=q.ancho*[1,1.16,1.5][nivel],centro=V(0,-.35,0)
 function palma(az,el,largo,cae,tono,w0=ancho){
   const d=V(cos(az),0,sin(az)),lado=V(-sin(az),0,cos(az)),filas=[],giro=(r()-.5)*.7
   let p=d.clone().multiplyScalar(q.radio*.62).add(V(0,.02+max(0,el)*.17,0)),a=el
   for(let i=0;i<=pasos;i++){
     const f=i/pasos,t=d.clone().multiplyScalar(cos(a)).add(V(0,sin(a),0)),sube=d.clone().multiplyScalar(-sin(a)).add(V(0,cos(a),0))
     const g=giro*f,L=lado.clone().multiplyScalar(cos(g)).addScaledVector(sube,sin(g))
     filas.push({p:p.clone(),L,sube,f,w:w0*.5})
     p=p.clone().addScaledVector(t,largo/pasos);a=max(-1.5,a-cae*(.35+1.3*f)/pasos)
   }
   // Los dos lados cuelgan del nervio, más hacia la punta.
   const e=(F,k)=>F.p.clone().addScaledVector(F.L,k*F.w*.87).addScaledVector(F.sube,-Math.abs(k)*F.w*(.38+.3*F.f))
   const n=(F,k)=>F.p.clone().sub(centro).normalize().multiplyScalar(.8).add(F.sube.clone().multiplyScalar(.75)).addScaledVector(F.L,k*.3).normalize()
   const luz=F=>{const o=.42+.58*min(1,F.f*1.9+.08);return tono.map(c=>c*o)}
   for(let i=1;i<=pasos;i++)for(const [k0,k1] of nivel===2?[[-1,1]]:[[-1,0],[0,1]]){
     const A=filas[i-1],B=filas[i]
     for(const [F,k] of [[A,k0],[A,k1],[B,k1],[A,k0],[B,k1],[B,k0]])m.punto(e(F,k),n(F,k),.004+F.f*.985,.5+.5*k,luz(F))
   }
 }
 for(let i=0;i<N;i++){
   const f=(i+.5)/N,t=(1.02-.4*f)*(.84+r()*.3),viejo=max(0,f-.8)*1.3
   palma(i*2.39996+r()*.35,lerp(q.alza,q.baja,f**.82)+(r()-.5)*.16,q.largo*(.74+.3*sin(PI*min(1,f*.8+.18)))*(.92+r()*.15),q.cae*(.72+.4*sin(PI*f)+r()*.25),[t*(1+viejo),t,t*(1-viejo)])
 }
 // Faldón: palmas secas colgando contra el tronco.
 for(let i=0,S=Math.round(q.secas*[1,.6,.35][nivel]);i<S;i++){
   const t=.62+r()*.26;palma(i*2.4+r(),-.95-r()*.3,q.largo*(.42+r()*.2),.5,[t*1.55,t*1.14,t*.72],ancho*.6)
 }
 return m.geometria('Flora · copa '+especie+' '+nivel)
}
export function tronco(especie,nivel){
 const lados=[14,8,5][nivel],pasos=[12,5,2][nivel],m=new Malla(),c=especie==='canaria',s=T.MathUtils.smoothstep
 // Pie ensanchado, caña y, arriba, el bulto de las palmas cortadas.
 const radio=f=>c?1+.4*(1-f)**9+.3*s(f,.87,.965)-.42*s(f,.975,1):1+.45*(1-f)**12+.32*s(f,.93,.985)-.3*s(f,.985,1)
 const R=clases[especie].radio
 const P=(i,j)=>{
   const f=nivel===2?[0,.9,1][i]:i/pasos,a=j/lados*2*PI,n=V(cos(a),0,sin(a)),w=R*radio(f)*(1+.03*sin(5*a+f*9)),l=(.6+.4*min(1,f*14))*(1-.42*s(f,.95,1))
   return [V(n.x*w,f,n.z*w),n,j/lados,f,[l,l,l]]
 }
 for(let i=1;i<=pasos;i++)for(let j=0;j<lados;j++)for(const [a,b] of [[i-1,j],[i,j],[i,j+1],[i-1,j],[i,j+1],[i-1,j+1]])m.punto(...P(a,b))
 return m.geometria('Flora · tronco '+especie+' '+nivel)
}
// Cada forma se hace la primera vez que se pide; su material, al dibujarla.
const hechas=new Map()
export function forma(especie,nivel){
 const k=especie+nivel
 if(!hechas.has(k)){
   const par=[tronco(especie,nivel),copa(especie,nivel)]
   par.forEach((g,i)=>Object.defineProperty(g.userData,'finishMaterial',{enumerable:true,get:()=>materiales()[i]}))
   hechas.set(k,par)
 }
 return hechas.get(k)
}
let hechos
export function materiales(small){
 if(hechos)return hechos
 const [w,h]=small?[512,128]:[1024,256]
 const palma=lamina(dibujaPalma,w,h),corteza=texture(dibujaTronco,small?256:512)
 palma.wrapS=palma.wrapT=T.ClampToEdgeWrapping;palma.name='Flora · palma'
 const madera=new T.MeshLambertMaterial({map:corteza,vertexColors:true})
 madera.userData.sharedBlock=true
 // El dibujo se repite cada 2 m, sea cual sea la altura.
 madera.customProgramCacheKey=()=>'flora-tronco'
 madera.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   #ifdef USE_BATCHING
     vMapUv.y=uv.y*length(batchingMatrix[1].xyz)/2.;
   #endif
   #ifdef USE_INSTANCING
     vMapUv.y=uv.y*length(instanceMatrix[1].xyz)/2.;
   #endif`)}
 const verde=hojas(new T.MeshLambertMaterial({map:palma,vertexColors:true,side:T.DoubleSide,alphaTest:.4}),'palma',`
   float fase=sitio.x*.21+sitio.z*.13+atan(position.z,position.x)*2.;
   float bate=sin(fase+reloj*1.05)+.45*sin(reloj*2.9+fase*3.);
   transformed.y+=.06*bate*uv.x*uv.x;transformed.x+=.04*bate*uv.x;`,{lado:w})
 return hechos=[madera,verde]
}

// Postura de una palmera a partir de su pie. `vence` es lo que se tumba hacia −X
// y `talla`, el tamaño de la copa.
const o=new T.Object3D(),eje=new T.Vector3()
export function postura({x,y,z,h,grueso,talla=1,vence=0,giro=0,especie=h>8.4?'datilera':'canaria'}){
 const r=random((Math.round(x*37)*211+Math.round(z*19))>>>0),R=clases[especie].radio
 const w=min(1.25,max(.5,grueso?grueso*1.22/R:talla*(.9+r()*.2))),t=.86+r()*.22,copa=talla*(.92+r()*.14)
 o.rotation.set(0,0,vence);o.position.set(x,y-.06,z);o.rotateY(giro);o.scale.set(w,h+.06,w);o.updateMatrix()
 const tronco=o.matrix.clone()
 eje.set(0,h+.06,0).applyQuaternion(o.quaternion);o.position.add(eje);o.scale.setScalar(copa);o.updateMatrix()
 return {especie,tronco,copa:o.matrix.clone(),corteza:new T.Color().setScalar(t),verde:new T.Color(t*(.97+r()*.1),t,t*(.9+r()*.12))}
}
