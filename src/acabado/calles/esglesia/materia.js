import * as T from 'three'
import {Obra} from '../ferrandis/obra.js'

// Materiales y formas de los edificios públicos hechos a mano: la iglesia y el
// Ajuntament. Un solo material por malla; las texturas se pintan en metros.
export const M={liso:0,ladrillo:1,almagre:2,sillar:3,teja:4,vidriada:5,madera:6,vidrio:7,travertino:8,bombilla:9,espiga:10,hierro:11,cesped:12}
const {cos,sin,PI,hypot}=Math

export class Cuerpo extends Obra{
 // `foco`: cuánto baña de noche el proyector lo que se añada a partir de ahora.
 foco=0
 constructor(){super(()=>0)}
 // Con dos vértices en el mismo sitio, la normal se saca de las diagonales. Una
 // normal a cero pinta un punto sin valor, y si ese punto entra en el reflejo de
 // la calle que se captura en el móvil, se quedan negras todas las fachadas.
 cara(P,tipo,c,uv,luz,extra){
   const [a,b,q,d]=P,u=q.map((v,i)=>v-a[i]),v=d.map((w,i)=>w-b[i]),N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],L=hypot(...N)
   if(L<1e-7)return
   const j=this.n.length
   super.cara(P,tipo,c,uv,luz,extra??this.foco)
   if(hypot(this.n[j],this.n[j+1],this.n[j+2])<.5)for(let i=0;i<12;i++)this.n[j+i]=N[i%3]/L
 }
 // Un paño visto desde fuera: u a la derecha, y hacia arriba, d hacia fuera.
 pano(x,z,a){const nx=sin(a),nz=cos(a);return (u,y,d=0)=>[x+nz*u+nx*d,y,z-nx*u+nz*d]}
 rect(F,u0,u1,y0,y1,d,tipo,c,luz,extra){if(u1-u0>.001&&y1-y0>.001)this.cara([F(u0,y0,d),F(u1,y0,d),F(u1,y1,d),F(u0,y1,d)],tipo,c,[[u0,y0],[u1,y0],[u1,y1],[u0,y1]],luz,extra)}
 // Caja pegada a un paño, de d0 a d1. `sin` quita caras: i, d, s, t, f.
 bulto(F,u0,u1,y0,y1,d0,d1,tipo,c,quita=''){
   const e=d1-d0,q=(P,uv,l)=>this.cara(P,tipo,c,uv,l)
   if(!quita.includes('f'))this.rect(F,u0,u1,y0,y1,d1,tipo,c)
   if(!quita.includes('i'))q([F(u0,y0,d0),F(u0,y0,d1),F(u0,y1,d1),F(u0,y1,d0)],[[u0-e,y0],[u0,y0],[u0,y1],[u0-e,y1]],[.7,1,1,.7])
   if(!quita.includes('d'))q([F(u1,y0,d1),F(u1,y0,d0),F(u1,y1,d0),F(u1,y1,d1)],[[u1,y0],[u1+e,y0],[u1+e,y1],[u1,y1]],[1,.7,.7,1])
   if(!quita.includes('t'))q([F(u0,y1,d1),F(u1,y1,d1),F(u1,y1,d0),F(u0,y1,d0)],[[u0,0],[u1,0],[u1,e],[u0,e]])
   if(!quita.includes('s'))q([F(u0,y0,d0),F(u1,y0,d0),F(u1,y0,d1),F(u0,y0,d1)],[[u0,0],[u1,0],[u1,e],[u0,e]],[.45,.45,.75,.75])
 }
 // Paño con huecos rectos o de arco: {u,w,y0,y1,arco}. Deja el fondo abierto.
 muro(F,u0,u1,y0,y1,d,tipo,c,huecos=[],grueso=.35){
   let u=u0
   for(const h of [...huecos].sort((a,b)=>a.u-b.u)){
     const a=h.u-h.w/2,b=h.u+h.w/2,r=h.arco?h.w/2:0,s=h.y1-r
     this.rect(F,u,a,y0,y1,d,tipo,c);this.rect(F,a,b,y0,h.y0,d,tipo,c);u=b
     const jamba=(p,q)=>this.cara([F(...p,d),F(...p,d-grueso),F(...q,d-grueso),F(...q,d)],tipo,c,[[0,p[1]],[grueso,p[1]],[grueso,q[1]],[0,q[1]]],[.85,.5,.5,.85])
     jamba([a,h.y0],[a,s]);jamba([b,s],[b,h.y0]);jamba([b,h.y0],[a,h.y0])
     if(!r){this.rect(F,a,b,h.y1,y1,d,tipo,c);jamba([a,s],[b,s]);continue}
     const n=12,A=i=>[h.u-r*cos(PI*i/n),s+r*sin(PI*i/n)]
     for(let i=0;i<n;i++){const p=A(i),q=A(i+1);this.cara([F(...p,d),F(...q,d),F(q[0],y1,d),F(p[0],y1,d)],tipo,c,[p,q,[q[0],y1],[p[0],y1]]);jamba(p,q)}
   }
   this.rect(F,u,u1,y0,y1,d,tipo,c)
 }
 // Moldura corrida por un recorrido de planta; el lado de fuera queda a la
 // derecha de (−dz, dx). El perfil va de abajo arriba: [vuelo, altura].
 moldura(P,perfil,tipo,c,cerrado=false){
   const n=P.length,dir=i=>{const a=P[(i+n)%n],b=P[(i+1+n)%n],l=hypot(b[0]-a[0],b[1]-a[1]);return [-(b[1]-a[1])/l,(b[0]-a[0])/l]}
   const N=P.map((_,i)=>{
     const a=cerrado||i>0?dir(i-1):dir(i),b=cerrado||i<n-1?dir(i):dir(i-1),k=1+a[0]*b[0]+a[1]*b[1]
     return [(a[0]+b[0])/k,(a[1]+b[1])/k]
   }),at=(i,[o,y])=>[P[i%n][0]+N[i%n][0]*o,y,P[i%n][1]+N[i%n][1]*o]
   let s=0
   for(let i=0;i<(cerrado?n:n-1);i++){
     const j=i+1,l=hypot(P[j%n][0]-P[i][0],P[j%n][1]-P[i][1])
       for(let k=1;k<perfil.length;k++){
       const a=perfil[k-1],b=perfil[k],h=hypot(b[0]-a[0],b[1]-a[1]),v=b[0]-a[0]>.02&&b[1]-a[1]<.02?.6:1
       this.cara([at(i,a),at(j,a),at(j,b),at(i,b)],tipo,c,[[s,a[1]],[s+l,a[1]],[s+l,a[1]+h],[s,a[1]+h]],[v,v,v,v])
     }
     s+=l
   }
 }
 // Malla curva: f(i/nu, j/nv) → punto, con la normal hacia fuera de `eje`.
 curva(f,nu,nv,tipo,c,uv,sale){
   const j0=this.p.length/3,q=new T.Color(c).toArray().map(v=>Math.round(v*255)),V=a=>new T.Vector3(...a),e=.001
   for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
     const u=i/nu,v=j/nv,p=f(u,v),a=V(f(u+e,v)).sub(V(f(u-e,v))),b=V(f(u,Math.min(1,v+e))).sub(V(f(u,Math.max(0,v-e)))),n=a.cross(b).normalize()
     if(n.dot(V(sale(p)))<0)n.negate()
     this.p.push(...p);this.n.push(n.x,n.y,n.z);this.uv.push(...uv(u,v));this.c.push(...q,255);this.k.push(tipo,this.foco)
   }
   // El orden de los vértices tiene que ir con la normal, o de frente se oscurece.
   const w=nu+1,m=j0+(nv>>1)*w,A=i=>V(this.p.slice(i*3,i*3+3)),cruz=A(m+1).sub(A(m)).cross(A(m+w+1).sub(A(m))),bien=cruz.dot(V(this.n.slice(m*3,m*3+3)))>0
   for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j0+j*w+i;bien?this.i.push(a,a+1,a+w+1,a,a+w+1,a+w):this.i.push(a,a+w+1,a+1,a,a+w,a+w+1)}
 }
 // Perfil [radio, altura] girado sobre un eje vertical.
 torno(perfil,x,z,lados,tipo,c){
   const largo=[0];perfil.forEach((p,i)=>{if(i)largo.push(largo[i-1]+hypot(p[0]-perfil[i-1][0],p[1]-perfil[i-1][1]))})
   for(let k=1;k<perfil.length;k++){const a=perfil[k-1],b=perfil[k],R=Math.max(a[0],b[0]);this.curva((u,v)=>{const r=a[0]+(b[0]-a[0])*v+1e-5,w=-u*2*PI;return [x+r*cos(w),a[1]+(b[1]-a[1])*v,z+r*sin(w)]},lados,1,tipo,c,(u,v)=>[u*2*PI*R,a[1]+v*(largo[k]-largo[k-1])],p=>[p[0]-x,b[0]<a[0]?1e-3+(a[0]-b[0]):-(b[0]-a[0])+1e-3,p[2]-z])}
 }
 // Faldón de teja: los dos primeros puntos son el alero, de izquierda a derecha
 // visto desde fuera. Con `boca`, las tejas asoman por el borde.
 faldon(P,c,boca=0,tipo=M.teja){
   const V=a=>new T.Vector3(...a),a=V(P[0]),u=V(P[1]).sub(a),L=u.length();u.normalize()
   const w=V(P[2]).sub(a),n=u.clone().cross(w).normalize(),v=n.clone().cross(u),uv=P.map(p=>{const q=V(p).sub(a);return [q.dot(u),q.dot(v)]})
   for(let i=1;i<P.length-1;i+=2)this.cara([P[0],P[i],P[i+1],P[i+2]??P[i+1]],tipo,c,[uv[0],uv[i],uv[i+1],uv[i+2]??uv[i+1]])
   if(!boca)return
   const paso=.21,N=Math.floor(L/paso),q=(s,t,h)=>a.clone().addScaledVector(u,s).addScaledVector(v,t).addScaledVector(n,h).toArray(),tr=boca>1?4:2
   for(let i=0;i<N;i++){
     const s=(i+.5)*L/N,R=.095
     for(let k=0;k<tr;k++){const A=PI*k/tr,B=PI*(k+1)/tr;this.cara([q(s-R*cos(A),-.13,R*sin(A)),q(s-R*cos(B),-.13,R*sin(B)),q(s-R*.8*cos(B),.3,R*.8*sin(B)-.01),q(s-R*.8*cos(A),.3,R*.8*sin(A)-.01)],M.liso,i%3?c:i%2?'#a8583a':'#c07a52',undefined,[.7,.7,1,1])}
   }
 }
 // Gira y lleva a su sitio todo lo dibujado en coordenadas propias.
 colocar(x,y,z,a){
   const C=cos(a),S=sin(a)
   for(const [l,X,Y,Z] of [[this.p,x,y,z],[this.n,0,0,0]])for(let i=0;i<l.length;i+=3){const u=l[i],v=l[i+2];l[i]=X+u*C+v*S;l[i+1]+=Y;l[i+2]=Z-u*S+v*C}
   return this
 }
}

const pinta=`
 float azarT(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
 vec3 tintaT(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
 float juntaT(vec2 g,vec2 ancho,vec2 px){vec2 f=abs(fract(g)-.5),j=smoothstep(.5-ancho-px,.5-ancho+px*.2,f);float v=max(j.x,j.y);return mix(v,2.*max(ancho.x,ancho.y),clamp(max(px.x,px.y)*1.8-.3,0.,1.));}
`
let hecho
// `nocturno`: 0 de día, 1 de noche.
export const nocturno={value:0}
export function materiaTemplo({acabadoRuido},small){
 if(hecho)return hecho
 const m=hecho=new T.MeshStandardMaterial({roughness:.9,metalness:0,side:T.DoubleSide,vertexColors:true})
 m.name='Edificios públicos'
 m.customProgramCacheKey=()=>'edificios-publicos'+(small?'-m':'')
 m.onBeforeCompile=s=>{
   s.uniforms.acabadoRuido=acabadoRuido;s.uniforms.nocturno=nocturno
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 obra;varying vec2 vMetros;varying vec3 vSitioT;flat varying vec2 vObra;')
     .replace('#include <begin_vertex>','#include <begin_vertex>\nvMetros=uv;vSitioT=position;vObra=obra;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vMetros;varying vec3 vSitioT;flat varying vec2 vObra;uniform sampler2D acabadoRuido;uniform float nocturno;\n'+pinta)
     .replace('#include <emissivemap_fragment>',`
       if(tT==9)totalEmissiveRadiance+=vec3(3.4,2.4,1.3)*nocturno;
       else if(tT==7)totalEmissiveRadiance+=vec3(1.,.68,.34)*vObra.y*nocturno*(.55+.45*mT.g);
       // Proyectores: bañan de abajo arriba y pierden fuerza con la altura.
       else totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.7,.42)*vObra.y*nocturno;`)
     .replace('#include <color_fragment>',`
       vec3 cT=vColor.rgb;float luzT=vColor.a,aspT=.88,alzaT=0.,metT=0.;int tT=int(vObra.x+.5);
       vec2 q=vMetros,pxT=max(fwidth(q),vec2(1e-4));
       vec4 gT=texture2D(acabadoRuido,q*.047+.13),mT=texture2D(acabadoRuido,q*.31),fT=texture2D(acabadoRuido,q*2.3);
       if(tT==1){
         // Ladrillo macizo fino, a soga y tizón, con llaga clara.
         vec2 l=vec2(.285,.058),g=q/l;g.x+=.5*mod(floor(g.y),2.);vec2 id=floor(g);float n=azarT(id),cerca=clamp(1.4-pxT.y*22.,0.,1.);
         cT*=1.+(n-.5)*.42*cerca+(gT.r-.5)*.3+(mT.g-.5)*.16;cT=mix(cT,cT*vec3(.78,.62,.58),step(.9,n)*.7*cerca);
         float j=juntaT(g,vec2(.022,.1),pxT/l);cT=mix(cT,tintaT(205.,172.,142.),.42*j);alzaT=-.004*j+fT.b*.0015;
         // Escurridos de lluvia bajo los vuelos.
         cT*=1.-.16*smoothstep(.55,.8,texture2D(acabadoRuido,vec2(q.x*.7,q.y*.06)).a);aspT=.86;
       }else if(tT==2){
         // Revoco de almagre, abollado y lavado por la lluvia.
         cT*=.86+.34*gT.g+(mT.r-.5)*.26+(fT.b-.5)*.1;cT=mix(cT,cT*vec3(1.2,1.22,1.3),smoothstep(.56,.78,mT.b*.55+gT.b*.45)*.55);
         cT*=1.-.24*smoothstep(.5,.85,texture2D(acabadoRuido,vec2(q.x*.8,q.y*.05)).a);
         alzaT=mT.g*.011+fT.g*.0022;aspT=.94;
       }else if(tT==3){
         // Sillares de piedra gris azulada con vetas y roces.
         vec2 l=vec2(.95,.5),g=q/l;g.x+=.5*mod(floor(g.y),2.);cT*=.86+.2*azarT(floor(g))+.24*(mT.g-.5)+.14*(fT.b-.5);cT=mix(cT,cT*vec3(1.1,1.02,.86),smoothstep(.45,.7,gT.r)*.6);
         float j=juntaT(g,vec2(.005,.009),pxT/l);cT*=1.-.34*j;alzaT=-.004*j;aspT=.7;
       }else if(tT==4){
         // Teja curva: canales y cobijas a lo largo de la pendiente.
         vec2 l=vec2(.21,.34),g=q/l;float id=azarT(vec2(floor(g.x),floor(g.y+.5*azarT(vec2(floor(g.x),4.))))),lejosT=clamp(1.5-pxT.x*9.,0.,1.);
         float o=cos((fract(g.x)-.5)*6.2832),b=smoothstep(.0,.12,fract(g.y));
         cT*=1.+(id-.5)*.5*lejosT+(gT.g-.5)*.3;cT*=mix(.78,.62+.38*smoothstep(-.9,.5,o),lejosT);cT*=1.-.3*(1.-b)*lejosT;
         cT=mix(cT,tintaT(150.,138.,96.),smoothstep(.58,.76,mT.b*.6+gT.a*.4)*.5);alzaT=.045*o*lejosT+.012*(1.-fract(g.y))*lejosT;aspT=.85;
       }else if(tT==5){
         // Teja vidriada azul, en escama, con brillo desigual.
         vec2 l=vec2(.24,.21),g=q/l;g.x+=.5*mod(floor(g.y),2.);vec2 id=floor(g),f=fract(g)-vec2(.5,.62);float n=azarT(id),lejosT=clamp(1.5-pxT.y*8.,0.,1.);
         float e=smoothstep(.36,.52,length(f*vec2(1.,.82)));
         cT*=1.+(n-.5)*.7*lejosT+(gT.r-.5)*.24;cT=mix(cT,cT*vec3(.62,1.1,1.16),step(.8,n)*lejosT);cT*=1.-.55*e*lejosT;alzaT=.018*(1.-e)*lejosT;aspT=.24+.3*n*mT.g+.35*e;
       }else if(tT==6){
         float v=texture2D(acabadoRuido,vec2(q.x*2.6,q.y*.2)).a;cT*=.74+.5*v;float j=juntaT(vec2(q.x/.19,.5),vec2(.03,0.),vec2(pxT.x/.19,0.));cT*=1.-.5*j;alzaT=-.005*j;aspT=.62;
       }else if(tT==7){cT*=.85+.3*mT.r;aspT=.1;metT=.15;}
       else if(tT==8){
         // Travertino: placas de 1,2 × 0,6 con vetas verticales y poros.
         vec2 l=vec2(.62,1.24),g=q/l,id=floor(g);float v=texture2D(acabadoRuido,vec2(q.x*2.1+azarT(id)*3.,q.y*.16)).a,w=texture2D(acabadoRuido,vec2(q.x*7.3,q.y*.7+azarT(id))).g;
         cT*=.82+.2*azarT(id)+.3*(v-.4)+(gT.g-.5)*.2;cT=mix(cT,cT*vec3(1.04,.9,.7),smoothstep(.5,.72,v)*.55);
         float poro=smoothstep(.66,.74,w)*clamp(1.2-pxT.x*60.,0.,1.);cT*=1.-.35*poro;float j=juntaT(g,vec2(.004,.002),pxT/l);cT*=1.-.24*j;
         cT*=1.-.2*smoothstep(.55,.8,texture2D(acabadoRuido,vec2(q.x*.9,q.y*.05)).a);alzaT=-.004*poro-.003*j;aspT=.72;
       }else if(tT==10){
         // Ladrillo de canto en espiga, rojizo y claro.
         vec2 u=mat2(.7071,-.7071,.7071,.7071)*q/.12,c=floor(u);float k=mod(c.x-c.y,4.);vec2 id=k<.5?c:k<1.5?c-vec2(1.,0.):k<2.5?c-vec2(0.,1.):c,t=k<1.5?vec2(2.,1.):vec2(1.,2.),d=.5*t-abs(u-id-.5*t);
         float px=max(pxT.x,pxT.y)/.12,cerca=clamp(1.3-px*1.6,0.,1.);cT*=1.+(azarT(id)-.5)*.5*cerca+(gT.r-.5)*.3+(mT.g-.5)*.2;
         float j=(1.-smoothstep(.03,.03+px+.02,min(d.x,d.y)))*cerca;cT=mix(cT,tintaT(178.,160.,140.),.55*j);alzaT=-.003*j;aspT=.85;
       }else if(tT==11){cT*=.85+.3*mT.g;cT=mix(cT,tintaT(112.,66.,42.),smoothstep(.62,.76,mT.b)*.35);aspT=.5;metT=.3;}
       else if(tT==12){
         // Césped regado: matas en dos tonos, briznas y alguna calva.
         float brizna=texture2D(acabadoRuido,q*vec2(3.7,2.9)).b;cT*=.78+.34*gT.g+(mT.g-.5)*.4+(brizna-.5)*.7+(fT.b-.5)*.5;
         cT=mix(cT,cT*vec3(1.35,1.12,.7),smoothstep(.52,.75,mT.r)*.5);alzaT=.012*brizna+.008*fT.b;aspT=.96;
       }else{cT*=.93+.1*mT.r+.06*fT.b;cT*=1.-.12*smoothstep(.55,.78,mT.a);}
       diffuseColor.rgb=cT*(.36+.64*luzT);`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(aspT,.06,1.);')
     .replace('#include <metalnessmap_fragment>','float metalnessFactor=metT;')
     .replace('#include <normal_fragment_maps>',small?'':`
       float lejosN=length(vViewPosition);
       if(lejosN<60.&&alzaT!=0.){vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition),r1=cross(b,normal),r2=cross(normal,a);float det=dot(a,r1);
         vec3 gr=sign(det)*(dFdx(alzaT)*r1+dFdy(alzaT)*r2)*smoothstep(60.,14.,lejosN);normal=normalize(abs(det)*normal-gr);}`)
 }
 return m
}
