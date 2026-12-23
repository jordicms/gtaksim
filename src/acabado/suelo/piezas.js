import * as T from 'three'
import {random} from '../../geo.js'

// Mobiliario de la calle en volumen. Mismo sitio y mismas medidas generales que
// las piezas sencillas a las que sustituye. El cuarto valor del color es la
// aspereza: así todo el mobiliario comparte un solo material.
const {PI,cos,sin,hypot,round,max,min}=Math
const V=(x,y,z)=>new T.Vector3(x,y,z)
export class Pieza{
 p=[];n=[];c=[];i=[]
 vert(p,n,c){this.p.push(p.x,p.y,p.z);this.n.push(n.x,n.y,n.z);this.c.push(...c);return this.p.length/3-1}
 cara(q,n,c){const k=q.map(p=>this.vert(p,n,c));for(let j=2;j<k.length;j++)this.i.push(k[0],k[j-1],k[j])}
 // Perfil [radio, altura] girado. Suaviza las curvas y respeta las aristas.
 torno(perfil,lados,c,{x=0,z=0,giro=0,estrias=0,hondo=0,m}={}){
   const seg=perfil.slice(1).map(([r,y],k)=>{const [a,b]=perfil[k],l=hypot(r-a,y-b)||1;return [(y-b)/l,-(r-a)/l]})
   const nm=(k,otro)=>{const a=seg[k],b=seg[otro];if(!b||a[0]*b[0]+a[1]*b[1]<.8)return a;const l=hypot(a[0]+b[0],a[1]+b[1]);return [(a[0]+b[0])/l,(a[1]+b[1])/l]}
   seg.forEach((_,k)=>{
     const filas=[[perfil[k],nm(k,k-1)],[perfil[k+1],nm(k,k+1)]].map(([[r,y],[nr,ny]])=>Array.from({length:lados+1},(_,j)=>{
       const a=giro+j/lados*2*PI,f=estrias?r*(1-hondo*(.5+.5*cos(a*estrias))):r
       const p=V(x+f*cos(a),y,z+f*sin(a)),n=V(nr*cos(a),ny,nr*sin(a))
       return this.vert(m?p.applyMatrix4(m):p,m?n.transformDirection(m):n,c)
     }))
     for(let j=0;j<lados;j++){
       const [a,b]=[filas[0],filas[1]]
       this.i.push(a[j],b[j],b[j+1],a[j],b[j+1],a[j+1])
     }
   })
   return this
 }
 // Caja con los cantos matados; con b=0, solo sus seis caras.
 caja(w,h,d,c,{x=0,y=0,z=0,b=.004,rx=0,ry=0,rz=0,m,tonos}={}){
   const M=new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),V(1,1,1))
   if(m)M.premultiply(m)
   b=min(b,w*.45,h*.45,d*.45)
   const t=[w/2,h/2,d/2],q=(s,k)=>V(...[0,1,2].map(j=>s[j]*(t[j]-(j===k?0:b)))).applyMatrix4(M),n=(...a)=>V(...a).normalize().transformDirection(M)
   for(let k=0;k<3;k++)for(const s of [-1,1]){
     const u=(k+1)%3,v=(k+2)%3,e=(a,b)=>{const o=[0,0,0];o[k]=s;o[u]=a;o[v]=b;return o},N=[0,0,0];N[k]=s
     const orden=s>0?[[-1,-1],[1,-1],[1,1],[-1,1]]:[[-1,-1],[-1,1],[1,1],[1,-1]]
     this.cara(orden.map(o=>q(e(...o),k)),n(...N),c)
     // Biseles hacia el eje siguiente.
     if(b)for(const r of [-1,1]){
       const o=a=>{const g=[0,0,0];g[k]=s;g[u]=r;g[v]=a;return g},Q=[q(o(-1),k),q(o(1),k),q(o(1),u),q(o(-1),u)]
       const N2=[0,0,0];N2[k]=s;N2[u]=r
       this.cara(s*r>0?Q:Q.reverse(),n(...N2),c)
     }
   }
   if(b)for(const a of [-1,1])for(const e of [-1,1])for(const f of [-1,1]){
     const o=[a,e,f],Q=[q(o,0),q(o,1),q(o,2)]
     this.cara(a*e*f>0?Q:Q.reverse(),n(a,e,f),c)
   }
   return this
 }
 tubo(puntos,r,c,lados=8,pasos=puntos.length*4,m){
   const g=new T.TubeGeometry(new T.CatmullRomCurve3(puntos.map(p=>V(...p))),pasos,r,lados)
   if(m)g.applyMatrix4(m)
   return this.sumar(g,()=>c)
 }
 sumar(g,color){
   const {position:p,normal:n}=g.attributes,k=this.p.length/3
   for(let j=0;j<p.count;j++)this.vert(V().fromBufferAttribute(p,j),V().fromBufferAttribute(n,j),color(j,p))
   const i=g.index?.array||Array.from({length:p.count},(_,j)=>j)
   for(const j of i)this.i.push(j+k)
   return this
 }
 geometria(nombre,plano){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(this.p,3))
   g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3))
   const c=plano?this.c.filter((_,i)=>i%4<3):this.c
   g.setAttribute('color',new T.Float32BufferAttribute(c,plano?3:4))
   g.setIndex(this.i);g.name=nombre
   return g
 }
}
export const tinta=(hex,rug,f=1)=>{const c=new T.Color(hex);return [c.r*f,c.g*f,c.b*f,rug]}
const hierro=tinta('#22332f',.5),hierroClaro=tinta('#2c403b',.46),junta=tinta('#17211f',.7)
const zinc=tinta('#8d9596',.5),zincOscuro=tinta('#6b7374',.6)

// Farola de fundición: basa, fuste acanalado, capitel y farol de cuatro caras.
// El vidrio va aparte. Alturas de la anterior: farol a 4,07 m y remate a 4,7 m.
export function farola(lejos){
 const p=new Pieza(),L=lejos?6:18
 p.torno([[.0,.0],[.165,0],[.165,.05],[.15,.075],[.15,.12]],lejos?6:8,hierro,{giro:PI/8})
 p.torno([[.128,.12],[.135,.16],[.118,.2],[.104,.52],[.098,.86],[.112,.9],[.118,.94],[.112,.98],[.08,1.02]],L,hierro)
 if(!lejos){
   p.torno([[.088,1.02],[.1,1.05],[.1,1.09],[.07,1.13]],L,hierroClaro)
   // Hojas de la basa, en relieve.
   for(let k=0;k<8;k++){const a=k*PI/4;p.caja(.03,.34,.012,hierroClaro,{x:.106*cos(a),y:.4,z:.106*sin(a),ry:PI/2-a,rx:-.045,b:.005})}
   for(let k=0;k<4;k++){const a=k*PI/2+PI/4;p.torno([[0,.018],[.012,.016],[.012,0]],6,zincOscuro,{x:.148*cos(a),z:.148*sin(a),m:new T.Matrix4().makeTranslation(0,.05,0)})}
 }
 p.torno([[.062,lejos?1:1.1],[.058,1.8],[.05,2.7],[.044,3.42]],lejos?6:24,hierro,lejos?{}:{estrias:12,hondo:.13})
 if(!lejos){
   for(const y of [2.05,3.3])p.torno([[.05,y-.03],[.066,y-.015],[.07,y],[.066,y+.015],[.05,y+.03]],L,hierroClaro)
   // Dos tornapuntas en voluta bajo el farol.
   for(const s of [-1,1])p.tubo([[s*.045,3.36,0],[s*.13,3.42,0],[s*.17,3.52,0],[s*.13,3.6,0],[s*.09,3.55,0]],.0085,hierro,6,18)
 }
 p.torno([[.046,3.42],[.06,3.47],[.05,3.55],[.075,3.66],[.12,3.73],[.125,3.76],[.0,3.76]],L,hierro)
 // Farol: más ancho arriba que abajo.
 const abajo=.112,arriba=.176,y0=3.78,y1=4.3
 p.caja(.26,.03,.26,hierro,{y:3.775,b:lejos?0:.008});p.caja(.4,.034,.4,hierro,{y:y1+.01,b:lejos?0:.01})
 for(const a of [-1,1])for(const b of [-1,1])
   p.caja(.017,hypot(y1-y0,arriba-abajo)+.02,.017,hierro,{x:a*(abajo+arriba)/2,y:(y0+y1)/2,z:b*(abajo+arriba)/2,rz:-a*.122,rx:b*.122,b:lejos?0:.003})
 // Tejadillo en dos aguas curvas, linterna y remate.
 const r=1.414,giro={giro:PI/4}
 p.torno([[.2*r,y1+.026],[.165*r,y1+.075],[.105*r,y1+.13],[.062*r,y1+.185],[.05*r,y1+.2]],4,hierro,giro)
 p.torno([[.058*r,y1+.2],[.058*r,y1+.235],[.066*r,y1+.24],[.066*r,y1+.252],[.02,y1+.3]],4,hierroClaro,giro)
 p.torno([[.016,y1+.29],[.03,y1+.33],[.034,y1+.355],[.026,y1+.385],[.01,y1+.4],[.0,y1+.44]],lejos?5:10,hierro)
 return p.geometria('Farola de fundición')
}
export function vidrioFarola(){
 const p=new Pieza(),abajo=.106,arriba=.17,y0=3.79,y1=4.296,c=[1,1,1,1]
 for(let k=0;k<4;k++){
   const a=k*PI/2,q=(u,r,y)=>V(r*cos(a)-u*r*sin(a),y,r*sin(a)+u*r*cos(a))
   p.cara([q(-1,abajo,y0),q(-1,arriba,y1),q(1,arriba,y1),q(1,abajo,y0)],V(cos(a),-.12,sin(a)).normalize(),c)
 }
 return p.geometria('Vidrio de farola',true)
}
// Banco de listones con costados de fundición. Origen y frente del anterior.
export function banco(lejos){
 const p=new Pieza(),r=random(77),fe=tinta('#222d29',.5)
 const barra=(q,g,lados,pasos)=>p.tubo(q,g,fe,lejos?3:lados,lejos?q.length-1:pasos)
 for(const x of [-.72,.72]){
   // Costado: patas en S, reposabrazos y respaldo inclinado.
   barra([[x,-.04,.27],[x,.1,.235],[x,.28,.255],[x,.405,.25]],.019,6,7)
   barra([[x,-.04,-.29],[x,.12,-.235],[x,.3,-.2],[x,.42,-.21],[x,.62,-.262],[x,.9,-.345]],.019,6,10)
   barra([[x,.405,.25],[x,.54,.285],[x,.63,.24],[x,.645,.1],[x,.635,-.1],[x,.62,-.25]],.016,6,14)
   if(lejos)continue
   barra([[x,.4,.262],[x,.405,.1],[x,.4,-.21]],.017,6,3)
   barra([[x,.2,.245],[x,.27,.1],[x,.27,-.08],[x,.2,-.215]],.012,5,8)
   for(const z of [.27,-.29])p.caja(.07,.02,.09,fe,{x,y:-.03,z,b:.005})
 }
 const liston=(y,z,rx,k)=>{
   const f=.82+.3*r(),c=tinta(['#6e543f','#785c46','#654c39'][k%3],.8,f)
   p.caja(1.72,.03,.066,c,{y,z,rx,b:lejos?0:.007})
   if(!lejos)for(const x of [-.72,.72])p.torno([[.009,.003],[0,.004]],5,zincOscuro,{m:new T.Matrix4().makeRotationX(rx).setPosition(x,y+.0145*cos(rx),z+.0145*sin(rx))})
 }
 for(let k=0;k<6;k++)liston(.432+.006*Math.abs(k-2.5),.235-k*.078,0,k)
 for(let k=0;k<4;k++)liston(.545+k*.098,-.226-k*.0285,PI/2-.28,k+1)
 return p.geometria('Banco de Sant Tomàs').rotateY(PI)
}
// Marco de granito del alcorque, con la tierra hundida respecto al canto.
export function alcorque(lejos){
 const p=new Pieza(),r=random(519),L=.5,g=tinta('#a69e90',.85)
 for(const [x,z,w,d] of [[0,-L+.055,1,.11],[0,L-.055,1,.11],[-L+.055,0,.11,.776],[L-.055,0,.11,.776]])
   p.caja(w,.07,d,g.map((v,i)=>i<3?v*(.9+.2*r()):v),{x,z,y:.0,b:lejos?0:.008})
 const n=lejos?2:7,t=.39,alto=(i,j)=>.03+.012*r()+.02*(1-hypot(i/n-.5,j/n-.5)*1.7)
 const h=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>alto(i,j)))
 const tono=Array.from({length:n+1},()=>Array.from({length:n+1},()=>tinta('#6d5640',.98,.62+.6*r())))
 const q=(i,j)=>V(-t+2*t*i/n,h[i][j],-t+2*t*j/n)
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const [a,b,c,d]=[q(i,j),q(i,j+1),q(i+1,j+1),q(i+1,j)],N=c.clone().sub(a).cross(d.clone().sub(b)).normalize()
   if(N.y<0)N.negate()
   const k=[p.vert(a,N,tono[i][j]),p.vert(b,N,tono[i][j+1]),p.vert(c,N,tono[i+1][j+1]),p.vert(d,N,tono[i+1][j])]
   p.i.push(k[0],k[1],k[2],k[0],k[2],k[3])
 }
 if(!lejos)for(let i=0;i<9;i++){
   const s=.012+.022*r()**2,m=new T.Matrix4().makeRotationY(r()*6).scale(V(s*1.3,s*.7,s)).setPosition((r()-.5)*.68,.046,(r()-.5)*.68)
   p.sumar(new T.IcosahedronGeometry(1,0).applyMatrix4(m),()=>tinta('#a3937c',.95,.7+.4*r()))
 }
 return p.geometria('Alcorque')
}
export function bolardo(){
 const p=new Pieza()
 return p.torno([[.0,0],[.078,0],[.078,.03],[.062,.05],[.058,.1],[.05,.14],[.047,.6],[.056,.62],[.056,.65],[.047,.67],[.052,.7],[.05,.745],[.03,.775],[0,.785]],16,hierro)
   .torno([[.0495,.52],[.0505,.523],[.0505,.572],[.0495,.575]],16,tinta('#d6d6cf',.35)).geometria('Bolardo')
}
export function hito(){
 const p=new Pieza(),a=tinta('#d9a01e',.55),b=tinta('#e6e6e0',.3)
 p.torno([[0,0],[.125,0],[.12,.022],[.07,.036],[.064,.05]],16,tinta('#20201f',.8))
 p.torno([[.05,.04],[.049,.62],[.0505,.622]],16,a);p.torno([[.0505,.622],[.0505,.692]],16,b)
 p.torno([[.0505,.692],[.0505,.77]],16,a);p.torno([[.0505,.77],[.0505,.84]],16,b)
 p.torno([[.0505,.84],[.05,.9],[.04,.925],[0,.932]],16,a)
 for(let k=0;k<3;k++)p.torno([[0,.03],[.011,.028],[.011,0]],6,zincOscuro,{x:.097*cos(k*2.1),z:.097*sin(k*2.1)})
 return p.geometria('Hito')
}
// Poste de señal: tubo galvanizado con tapón, abrazaderas y el canto de la placa.
export function poste(forma,lado){
 const p=new Pieza(),y=2.35,r=lado/2
 p.torno([[.0,0],[.056,0],[.054,.012],[.0265,.03],[.0262,y+r+.03],[.022,y+r+.045],[0,y+r+.05]],14,zinc)
 for(const v of [-.6,.6]){
   p.torno([[.0265,y+v*r-.018],[.032,y+v*r-.018],[.032,y+v*r+.018],[.0265,y+v*r+.018]],12,zincOscuro)
   p.caja(lado*.74,.03,.02,zincOscuro,{y:y+v*r*.98,z:.047,b:.003})
 }
 const canto=tinta('#a9afae',.45)
 if(forma==='disco')p.torno([[0,-.009],[r-.004,-.009],[r-.001,-.006],[r-.001,.006],[r-.004,.009],[0,.009]],32,canto,{m:new T.Matrix4().makeRotationX(PI/2).setPosition(0,y,.072)})
 else p.caja(lado-.004,lado-.004,.02,canto,{y,z:.072,b:.003})
 return p.geometria('Poste de señal '+forma)
}
// Mata seca de solar y piedra suelta.
export function mata(semilla){
 const p=new Pieza(),r=random(900+semilla*37)
 for(let k=0;k<17;k++){
   const a=r()*2*PI,o=r()*.09,l=.11+.24*r(),e=.25+.75*r(),w=.004+.005*r(),x=o*cos(a),z=o*sin(a)
   const seco=r()<.7,c0=tinta(seco?'#6b5a30':'#4d5a26',.95,.6),c1=tinta(seco?'#b39a5c':'#7d8440',.95,.8+.3*r())
   const u=V(-sin(a)*w,0,cos(a)*w),b=V(x,-.01,z),m=V(x+cos(a)*l*e*.35,l*.62,z+sin(a)*l*e*.35),f=V(x+cos(a)*l*e,l*(1-.35*e),z+sin(a)*l*e)
   const n=V(cos(a)*.3,1,sin(a)*.3).normalize()
   const i=[p.vert(b.clone().sub(u),n,c0),p.vert(b.clone().add(u),n,c0),p.vert(m.clone().add(u),n,c1),p.vert(m.clone().sub(u),n,c1),p.vert(f,n,c1)]
   p.i.push(i[0],i[1],i[2],i[0],i[2],i[3],i[3],i[2],i[4])
 }
 return p.geometria('Mata seca')
}
export function canto(semilla){
 const p=new Pieza(),r=random(400+semilla*91),g=new T.IcosahedronGeometry(1,1),a=g.attributes.position
 for(let i=0;i<a.count;i++){
   const x=a.getX(i),y=a.getY(i),z=a.getZ(i),k=1+.16*sin(5*x+3*z+semilla)+.12*cos(6*y-4*x)
   a.setXYZ(i,x*k,y*k*.62,z*k*.8)
 }
 g.computeVertexNormals()
 const t=tinta('#a8967c',.95,.8+.4*r())
 return p.sumar(g,()=>t).geometria('Piedra')
}
