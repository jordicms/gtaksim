import * as T from 'three'
import {lineal} from './elenco.js'

// Mesas, sillas, menaje y sombrilla de terraza. Medidas de catálogo corriente:
// silla de .45 de asiento y .82 de alto; mesa de .74. Origen en el suelo; la
// silla mira a -z y la mesa va centrada.
const {sin,cos,PI,hypot,max,min}=Math
const V=(x,y,z)=>new T.Vector3(x,y,z)
class Obra{
 p=[];n=[];c=[];m=[];uv=[];i=[]
 // Añade una geometría con color y acabado: [rugosidad, metal, trama].
 suma(g,color,acab,mueve,uv=[1,1]){
   const {position:a,normal:b,uv:u}=g.attributes,k=this.p.length/3,c=typeof color==='string'?lineal(color):color
   const q=V(),r=V(),nm=mueve&&new T.Matrix3().getNormalMatrix(mueve)
   for(let i=0;i<a.count;i++){
     q.fromBufferAttribute(a,i);r.fromBufferAttribute(b,i);if(mueve){q.applyMatrix4(mueve);r.applyMatrix3(nm).normalize()}
     this.p.push(q.x,q.y,q.z);this.n.push(r.x,r.y,r.z);this.c.push(...c);this.m.push(...acab);this.uv.push(u?u.getX(i)*uv[0]:0,u?u.getY(i)*uv[1]:0)
   }
   if(g.index)for(const x of g.index.array)this.i.push(x+k);else for(let i=0;i<a.count;i++)this.i.push(i+k)
   return this
 }
 geometria(){
   const g=new T.BufferGeometry()
   for(const [n,a,s] of [['position',this.p,3],['normal',this.n,3],['color',this.c,3],['acab',this.m,3],['uv',this.uv,2]])g.setAttribute(n,new T.Float32BufferAttribute(a,s))
   g.setIndex(this.i);return g
 }
}
const M=(x=0,y=0,z=0,rx=0,ry=0,rz=0)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),V(1,1,1))
const tubo=(pts,r,lados,tramos,recto)=>new T.TubeGeometry(recto?new T.CatmullRomCurve3(pts.map(p=>V(...p)),false,'catmullrom',.12):new T.CatmullRomCurve3(pts.map(p=>V(...p))),tramos,r,lados,false)
// Tablero con cantos matados. Tumbado, centrado, con el espesor en y.
function tabla(w,d,h,r,b=.004,seg=3){
 const s=new T.Shape(),x=w/2-b,y=d/2-b;r=max(.001,r-b)
 s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,PI/2);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,PI/2,PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,PI,PI*1.5)
 return new T.ExtrudeGeometry(s,{depth:h-2*b,bevelThickness:b,bevelSize:b,bevelSegments:1,curveSegments:seg}).translate(0,0,-(h/2-b)).rotateX(-PI/2)
}
const torno=(perfil,n)=>new T.LatheGeometry(perfil.map(([r,y])=>new T.Vector2(r,y)),n)
// Lámina curva: f(u,v) da el punto, con u y v de 0 a 1 y grosor g hacia dentro.
function lamina(f,nu,nv,g=.006){
 const p=[],uv=[],ix=[],a=V(),b=V(),c=V()
 for(const k of [0,1])for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
   const u=i/nu,v=j/nv;a.set(...f(u,v));b.set(...f(min(1,u+.01),v)).sub(V(...f(max(0,u-.01),v)));c.set(...f(u,min(1,v+.01))).sub(V(...f(u,max(0,v-.01))))
   b.cross(c).normalize();a.addScaledVector(b,k?-g:0);p.push(a.x,a.y,a.z);uv.push(u,v)
 }
 const q=(nu+1)*(nv+1)
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const o=j*(nu+1)+i,w=o+nu+1;ix.push(o,o+1,w,o+1,w+1,w);ix.push(q+o,q+w,q+o+1,q+o+1,q+w,q+w+1)}
 const cara=(o,w)=>ix.push(o,w,q+o,w,q+w,q+o),h=nv*(nu+1)
 for(let i=0;i<nu;i++){cara(i+1,i);cara(h+i,h+i+1)}
 for(let j=0;j<nv;j++){cara(j*(nu+1),(j+1)*(nu+1));cara((j+1)*(nu+1)+nu,j*(nu+1)+nu)}
 const r=new T.BufferGeometry();r.setAttribute('position',new T.Float32BufferAttribute(p,3));r.setAttribute('uv',new T.Float32BufferAttribute(uv,2));r.setIndex(ix)
 const s=r.toNonIndexed();s.computeVertexNormals()
 // Normales suaves salvo en el canto.
 const m=new Map(),P=s.attributes.position,N=s.attributes.normal
 for(let i=0;i<P.count;i++){const k=[P.getX(i),P.getY(i),P.getZ(i)].map(x=>Math.round(x*2e4)).join();(m.get(k)??m.set(k,[]).get(k)).push(i)}
 const o=N.array.slice()
 for(const l of m.values())for(const i of l){let x=0,y=0,z=0;for(const j of l)if(o[i*3]*o[j*3]+o[i*3+1]*o[j*3+1]+o[i*3+2]*o[j*3+2]>.5){x+=o[j*3];y+=o[j*3+1];z+=o[j*3+2]}const d=hypot(x,y,z)||1;N.setXYZ(i,x/d,y/d,z/d)}
 return s
}
const METAL=[.34,.85,0],PINTADO=[.46,.15,0],MADERA=[.62,0,2],MEDULA=[.72,0,1],LOZA=[.22,0,0],PIEDRA=[.32,0,3]

// Silla de tubo de aluminio y trenzado, de las que se apilan.
function sillaMedula({tela,tubo:gris},fina){
 const o=new Obra(),L=fina?7:4,n=fina?22:8
 for(const k of [-1,1]){
   o.suma(tubo([[k*.245,0,-.215],[k*.245,.30,-.225],[k*.250,.60,-.225],[k*.252,.655,-.185],[k*.252,.668,-.06],[k*.250,.672,.10],[k*.236,.70,.215],[k*.205,.80,.268],[k*.12,.835,.285],[0,.84,.29]],.0125,L,n),gris,METAL)
   o.suma(tubo([[k*.235,0,.245],[k*.232,.30,.215],[k*.236,.70,.215]],.0125,L,fina?6:2),gris,METAL)
   if(fina)for(const z of [-.215,.245])o.suma(new T.CylinderGeometry(.017,.017,.018,7),'#1b1b1c',[.8,0,0],M(k*.245,.009,z))
 }
 for(const [z,y] of [[-.225,.425],[.222,.405]])o.suma(tubo([[-.245,y,z],[.245,y,z]],.011,L,1),gris,METAL)
 // Asiento con algo de hondo y respaldo curvo, los dos trenzados.
 o.suma(lamina((u,v)=>{const x=u-.5,z=v-.5;return [x*.475,.450-.016*(1-4*x*x)*(1-3.2*z*z)-.012*v-(v<.06?.02*(1-v/.06):0),z*-.455]},fina?8:2,fina?8:2,.016),tela,MEDULA,null,[17,16])
 o.suma(lamina((u,v)=>{const x=(u-.5)*2;return [x*(.215+.012*v),.50+.325*v,.262+.028*v-.045*x*x+.02*(1-v)]},fina?10:3,fina?6:1,.012),tela,MEDULA,null,[17,12])
 return o.geometria()
}
// Silla plegable de listones.
function sillaMadera({tela,tubo:color},fina){
 const o=new Obra()
 const liston=(w,d,h,m,c=tela)=>o.suma(fina?tabla(w,d,h,.007,.003,1):new T.BoxGeometry(w,h,d),c,MADERA,m,[3,1])
 for(let i=0;i<(fina?7:3);i++){const n=fina?7:3,z=-.19+.38*i/(n-1);liston(.425,fina?.047:.12,.016,M(0,.452-.018*(i/(n-1)),z,.045))}
 for(const k of [-1,1]){
   liston(.022,.42,.036,M(k*.185,.428,0,.045),color)
   // Pata larga que sube al respaldo y pata corta cruzada.
   const a=(y0,z0,y1,z1,x)=>{const l=hypot(y1-y0,z1-z0);liston(.021,l,.036,M(x,(y0+y1)/2,(z0+z1)/2,Math.atan2(y0-y1,z0-z1)+PI),color)}
   a(0,-.235,.845,.285,k*.212);a(0,.25,.43,-.13,k*.160)
 }
 for(const y of fina?[.60,.69,.785]:[.69]){const z=-.235+.52*(y/.845);o.suma(lamina((u,v)=>{const x=(u-.5)*2;return [x*.216,y+(v-.5)*(fina?.062:.2),z+.018*(1-x*x)-.012+(v-.5)*.03]},fina?6:2,1,.014),tela,MADERA,null,[3,.6])}
 for(const [y,z] of [[.20,-.115],[.12,.145]])liston(.40,.022,.022,M(0,y,z),color)
 return o.geometria()
}
// Silla de chapa pintada con aro y pala central.
function sillaChapa({tela,tubo:color},fina){
 const o=new Obra(),L=fina?6:4
 o.suma(tabla(.375,.365,.022,.075,.007,fina?5:1),tela,PINTADO,M(0,.446,-.01))
 if(fina)o.suma(tabla(.25,.25,.004,.06,.0015,4),tela,[.4,.2,0],M(0,.4585,-.01))
 for(const k of [-1,1]){
   for(const [x,z,f] of [[.155,-.155,-1],[.15,.145,1]])o.suma(new T.CylinderGeometry(.021,.0135,.455,fina?7:4),color,PINTADO,M(k*(x+.029),.222,z+f*.032,-f*.14,0,k*.115))
   if(fina)o.suma(tubo([[k*.158,.27,-.162],[k*.02,.33,-.01],[-k*.158,.27,.158]],.0065,5,8),color,PINTADO)
 }
 o.suma(tubo([[-.168,.44,.14],[-.182,.62,.185],[-.165,.79,.225],[-.085,.835,.24],[0,.84,.243],[.085,.835,.24],[.165,.79,.225],[.182,.62,.185],[.168,.44,.14]],.0115,L,fina?26:10),color,PINTADO)
 o.suma(lamina((u,v)=>{const x=(u-.5)*2;return [x*(.062-.012*sin(PI*v)),.45+.385*v,.155+.10*v*(1.35-.45*v)-.012*(1-x*x)]},fina?4:1,fina?6:1,.005),tela,PINTADO)
 return o.geometria()
}
function mesa({tablero,pie,tipo},fina){
 const o=new Obra(),n=fina?16:6,y=.74
 if(tipo==='madera'){
   for(let i=0;i<(fina?8:2);i++){const c=fina?8:2,w=.76/c;o.suma(tabla(w-.005,.76,.022,.004,.003,1),tablero,MADERA,M(-.38+w*(i+.5),y-.011,0),[1,3])}
   for(const k of [-1,1]){for(const j of [-1,1])o.suma(tabla(.045,.045,.70,.006,.003,1),pie,MADERA,M(k*.32,.35,j*.32),[1,3]);o.suma(new T.BoxGeometry(.022,.07,.62),pie,MADERA,M(k*.32,.675,0));o.suma(new T.BoxGeometry(.62,.07,.022),pie,MADERA,M(0,.675,k*.32))}
   return o.geometria()
 }
 // Sobre de piedra compacta o aluminio con canto metálico y pie de fundición.
 o.suma(tabla(.74,.74,.024,.055,.004,fina?5:1),tablero,tipo==='piedra'?PIEDRA:[.36,.55,4],M(0,y-.012,0),[1,1])
 if(fina)o.suma(tabla(.752,.752,.014,.060,.003,5),pie,METAL,M(0,y-.0165,0))
 o.suma(torno([[.028,.03],[.028,.10],[.024,.13],[.024,.66],[.05,.69],[.05,.705]],n),pie,PINTADO)
 if(fina)o.suma(tabla(.30,.30,.008,.03,.002,2),pie,PINTADO,M(0,.710,0,0,PI/4))
 for(let i=0;i<4;i++){const a=PI/4+i*PI/2;o.suma(tubo([[0,.085,0],[.11*cos(a),.062,.11*sin(a)],[.24*cos(a),.026,.24*sin(a)],[.29*cos(a),.014,.29*sin(a)]],.0165,fina?6:4,fina?8:3),pie,PINTADO)}
 return o.geometria()
}
// Lo que hay encima. Alturas desde el tablero.
function servicio(tipo,fina){
 const o=new Obra(),n=fina?14:7,y=.74,c=(g,col,a,x,z,dy=0,ry=0)=>o.suma(g,col,a,M(x,y+dy,z,0,ry))
 const taza=(x,z)=>{c(torno([[0,.002],[.045,.002],[.068,.010],[.066,.013],[.04,.008],[0,.008]],n),'#d9d6cd',LOZA,x,z);c(torno([[0,.008],[.022,.008],[.034,.030],[.037,.058],[.034,.058],[.031,.052]],n),'#dedbd2',LOZA,x,z);c(new T.CircleGeometry(.032,n).rotateX(-PI/2),'#3a2114',[.25,0,0],x,z,.051);if(fina)c(new T.TorusGeometry(.012,.0035,5,8),'#dedbd2',LOZA,x+.043,z,.034)}
 const cana=(x,z,lleno=.8)=>{c(torno([[0,.0],[.026,0],[.027,.010],[.030,.05],[.033,.10*lleno+.03]],n),'#a37a35',[.08,0,0],x,z);c(torno([[.033,.10*lleno+.03],[.0345,.135]],n),lleno>.7?'#e4ddca':'#aeb6b4',[.1,0,0],x,z);c(new T.CircleGeometry(.033,n).rotateX(-PI/2),'#ece6d6',[.7,0,0],x,z,.10*lleno+.034)}
 const agua=(x,z)=>{c(torno([[0,0],[.030,0],[.032,.008],[.032,.13],[.024,.165],[.013,.19],[.013,.215],[0,.215]],n),'#6f8f97',[.06,0,0],x,z);c(torno([[.0325,.055],[.0325,.11]],n),'#c9cfcd',[.7,0,0],x,z);c(torno([[.0145,.20],[.0145,.219],[0,.219]],8),'#2e5f86',[.5,0,0],x,z)}
 const plato=(x,z,comida)=>{c(torno([[0,.004],[.07,.004],[.108,.016],[.106,.020],[.068,.009],[0,.009]],n+4),'#dcd9d0',LOZA,x,z);if(!comida)return
   for(let i=0;i<(fina?9:4);i++){const a=i*2.4,r=.052*Math.sqrt(i/9);o.suma(new T.IcosahedronGeometry(.017+.005*(i%3),fina?1:0),comida[i%comida.length],[.6,0,0],M(x+r*cos(a),y+.018+.005*(i%2),z+r*sin(a),i,i*2,0))}}
 const servilletas=(x,z)=>{c(tabla(.115,.05,.085,.008,.003,2),'#8e9193',[.3,.8,0],x,z,.0425);c(new T.BoxGeometry(.095,.035,.03),'#d8d6cf',[.9,0,0],x,z,.092)}
 const carta=(x,z,a)=>{for(const k of [-1,1])o.suma(new T.BoxGeometry(.10,.17,.003),'#54382b',[.6,0,0],M(x,y+.083,z+k*.022,k*.25,a))}
 const cubierto=(x,z,a)=>{c(new T.BoxGeometry(.012,.003,.19),'#a7a9aa',[.25,.9,0],x,z,.003,a)}
 if(tipo===0){servilletas(.27,0);carta(-.28,.02,PI/2)}
 if(tipo===1){taza(-.12,-.22);taza(.10,.21);servilletas(.27,0);cubierto(-.03,-.23,.6);cubierto(.18,.20,-.5);agua(-.24,.03)}
 if(tipo===2){cana(.16,-.20);cana(-.17,.18,.55);plato(.02,.01,['#8d6a3c','#a58550','#6a4d2e']);servilletas(-.27,-.08);plato(-.06,-.23)}
 if(tipo===3){plato(0,-.22,['#7c4532','#a8986f','#59633f']);plato(0,.22,['#ab9660','#6f7848','#8d4b36']);for(const k of [-1,1]){cubierto(k*.135,k*.22,0);cubierto(k*-.135,k*.22,.05)}agua(.27,.05);cana(-.2,-.06);cana(.17,.02,.4);servilletas(-.28,.12)}
 return o.geometria()
}
// Sombrilla cuadrada de cuatro paños, con la tela algo caída entre varillas.
function sombrilla(fina){
 const o=new Obra(),lona='#d3c7ad',palo='#c9c7c0',R=1.42,h=2.86,b=2.34,n=fina?10:4,m=fina?7:3
 for(let s=0;s<4;s++){
   const a0=s*PI/2+PI/4,a1=a0+PI/2,p=(u,v)=>{
     const x=R*Math.SQRT2*v*(cos(a0)*(1-u)+cos(a1)*u),z=R*Math.SQRT2*v*(sin(a0)*(1-u)+sin(a1)*u)
     return [x,h-(h-b)*(v*.86+.14*v*v)-.045*sin(PI*u)*sin(PI*min(1,v*1.02))*v,z]}
   o.suma(lamina((u,v)=>p(1-u,.03+.97*v),n,m,.004),lona,[.88,0,5],null,[24,24])
   o.suma(lamina((u,v)=>{const q=p(1-u,1);return [q[0]*(1+.002*v),q[1]-.17*v-.012*Math.abs(sin(u*PI*6))*v,q[2]*(1+.002*v)]},fina?24:4,1,.003),lona,[.88,0,5],null,[24,2])
   const e=p(0,1);o.suma(tubo([[0,h-.05,0],[e[0]*.5,(h+b)/2-.035,e[2]*.5],[e[0],e[1]-.02,e[2]]],.011,fina?5:3,4),palo,METAL)
   if(fina)o.suma(tubo([[0,2.12,0],[e[0]*.5,(h+b)/2-.045,e[2]*.5]],.008,5,1),palo,METAL)
 }
 o.suma(torno([[.0,2.95],[.02,2.94],[.03,2.90],[.024,2.86],[.024,.05]].reverse(),fina?12:6),palo,METAL)
 o.suma(torno([[0,.095],[.045,.095],[.05,.065],[.05,.05]].reverse(),fina?12:6),palo,METAL)
 o.suma(tabla(.50,.50,.055,.05,.01,fina?4:1),'#6f6d68',[.9,0,3],M(0,.028,0))
 if(fina)o.suma(new T.CylinderGeometry(.036,.036,.09,10),palo,METAL,M(0,2.12,0))
 return o.geometria()
}
// Por colores del local: marfil, metal, tostado y tinta.
export const estilos={
 marfil:{silla:sillaMedula,tela:'#b5a88f',tubo:'#b9bab8',tablero:'#c2bbab',pie:'#5d6062',tipo:'piedra'},
 metal:{silla:sillaMedula,tela:'#6d675b',tubo:'#b4b5b3',tablero:'#a3a6a6',pie:'#8d9091',tipo:'aluminio'},
 tostado:{silla:sillaMadera,tela:'#77634f',tubo:'#5d4c3e',tablero:'#7c6853',pie:'#5a4a3d',tipo:'madera'},
 tinta:{silla:sillaChapa,tela:'#3a4144',tubo:'#33393c',tablero:'#6b5a4a',pie:'#2b2e30',tipo:'piedra'}}
export function material(){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:1,side:T.FrontSide})
 mat.onBeforeCompile=s=>{
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 acab;varying vec3 vAcab;varying vec2 vTrama;varying vec3 vSitio;')
    .replace('#include <begin_vertex>','#include <begin_vertex>\nvAcab=acab;vTrama=uv;vSitio=position;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
     varying vec3 vAcab;varying vec2 vTrama;varying vec3 vSitio;
     float azar(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
     float nube(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(azar(i),azar(i+vec2(1.,0.)),f.x),mix(azar(i+vec2(0.,1.)),azar(i+1.),f.x),f.y);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
     float lejos=clamp(1.-max(fwidth(vTrama.x),fwidth(vTrama.y))*1.6,0.,1.),alza=0.;int tr=int(vAcab.z+.5);
     if(tr==1){ // trenzado: tiras alternas por encima y por debajo
       vec2 q=vTrama,c=floor(q),f=fract(q)-.5;float par=mod(c.x+c.y,2.);vec2 g=par>.5?f:f.yx;
       float tira=1.-smoothstep(.36,.47,abs(g.x)),comba=cos(g.y*2.8);
       alza=tira*(.45+.55*comba);diffuseColor.rgb*=mix(.78,.42+.62*alza,lejos)*(.90+.2*azar(c));
     }else if(tr==2){ // veta
       float v=nube(vec2(vTrama.y*46.,vTrama.x*3.)+floor(vSitio.x*9.));diffuseColor.rgb*=.80+.34*v;alza=v*.3*lejos;
     }else if(tr==3){ // piedra compacta
       float v=nube(vSitio.xz*170.),w=nube(vSitio.xz*9.);diffuseColor.rgb*=.86+.16*v+.12*w;
     }else if(tr==4){ // aluminio con aguas
       vec2 c=vSitio.xz*30.,f=fract(c+vec2(0.,.5*mod(floor(c.x),2.)))-.5;diffuseColor.rgb*=.86+.22*smoothstep(.5,.1,length(f));
     }else if(tr==5){float w=nube(vSitio.xz*6.+vSitio.y*3.);diffuseColor.rgb*=.92+.10*w;}
     // Oscurece hacia el suelo: menos luz bajo la mesa.
     diffuseColor.rgb*=.72+.28*smoothstep(0.,.42,vSitio.y);`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vAcab.x+(tr==1?.1:0.)-(tr==2?.1*alza:0.),.05,1.);')
    .replace('#include <metalnessmap_fragment>','float metalnessFactor=vAcab.y*.55;')
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
     if(tr==1||tr==2){vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition);vec3 r1=cross(b,normal),r2=cross(normal,a);float det=dot(a,r1);
       float k=(tr==1?.0035:.0012)*lejos;vec3 gr=sign(det)*(dFdx(alza)*r1+dFdy(alza)*r2)*k;normal=normalize(abs(det)*normal-gr);}`)
 }
 mat.customProgramCacheKey=()=>'terraza'
 return mat
}
export function geometrias(){
 const g={}
 for(const [n,e] of Object.entries(estilos)){g['silla-'+n]=[e.silla(e,true),e.silla(e,false)];g['mesa-'+n]=[mesa(e,true),mesa(e,false)]}
 for(let i=0;i<4;i++)g['servicio-'+i]=[servicio(i,true),servicio(i,false)]
 g.sombrilla=[sombrilla(true),sombrilla(false)]
 return g
}
