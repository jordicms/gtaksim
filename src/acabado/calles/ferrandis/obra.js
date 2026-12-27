import * as T from 'three'
import {offset} from '../../../ratlla.js'

// Obra propia de la avenida: suelos, muretes, vallas, toldos y farolas en una
// sola malla por tramo. Las texturas se pintan en metros dentro del sombreado.
export const OBRA={liso:0,acera:1,carril:2,granito:3,gres:4,mamposteria:5,plaqueta:6,madera:7,metal:8,lona:9,vidrio:10,chapa:11,botones:12,seto:13,hormigon:14,bombilla:15,gris:16,paseo:17,adoquin:18}
const {cos,sin,PI,hypot}=Math,color=new T.Color(),memoria=new Map()
const lineal=c=>memoria.get(c)??memoria.set(c,color.set(c).toArray().map(v=>Math.round(v*255))).get(c)

export class Obra{
 p=[];n=[];uv=[];c=[];k=[];i=[]
 constructor(height){this.height=height}
 // Cuatro puntos en orden, sus coordenadas en metros y cuánta luz les llega.
 cara(P,tipo,c,uv,luz=[1,1,1,1],extra=0){
   const [a,b,,d]=P,u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]]
   let N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const L=hypot(...N)||1;N=N.map(x=>x/L)
   const j=this.p.length/3,q=lineal(c),A=hypot(...u),B=hypot(...v)
   uv??=[[0,0],[A,0],[A,B],[0,B]]
   P.forEach((p,m)=>{this.p.push(...p);this.n.push(...N);this.uv.push(...uv[m]);this.c.push(...q,Math.round(255*luz[m]));this.k.push(tipo,extra)})
   this.i.push(j,j+1,j+2,j,j+2,j+3)
 }
 // Caja en el marco local de una pieza: x hacia dentro de la acera, z a lo largo
 // e `y` en su centro, igual que `local` en coastProps.js. `bisel` mata el canto.
 caja(q,tipo,c,x,z,y,w,h,l,{r=0,rx=0,rz=0,bisel=0,piso=1,sin=''}={}){
   const [X,Z,a]=offset(q,x,z),base=this.height(q[0],q[1])+y,m=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,a+r,rz,'YXZ')),v=new T.Vector3()
   const P=(i,j,k)=>{v.set(i,j,k).applyMatrix4(m);return [X+v.x,base+v.y,Z+v.z]}
   const A=w/2,H=h/2,B=l/2,b=Math.min(bisel,A,B),t=H-b,o=[piso,piso,1,1]
   const lado=(i0,k0,i1,k1,L,s)=>{
     if(sin.includes(s))return
     this.cara([P(i0,-H,k0),P(i1,-H,k1),P(i1,t,k1),P(i0,t,k0)],tipo,c,[[0,0],[L,0],[L,h-b],[0,h-b]].map(([u,w2])=>[u+x*3.1+z,w2]),o)
     if(b){const f=(i,k)=>[Math.sign(i)*(A-b),H,Math.sign(k)*(B-b)];this.cara([P(i0,t,k0),P(i1,t,k1),P(...f(i1,k1)),P(...f(i0,k0))],tipo,c,[[0,0],[L,0],[L,b],[0,b]])}
   }
   lado(-A,-B,-A,B,l,'o');lado(A,B,A,-B,l,'e');lado(-A,B,A,B,w,'s');lado(A,-B,-A,-B,w,'n')
   if(!sin.includes('t'))this.cara([P(-A+b,H,B-b),P(A-b,H,B-b),P(A-b,H,-B+b),P(-A+b,H,-B+b)],tipo,c,[[0,z],[w,z],[w,z+l],[0,z+l]])
   if(!sin.includes('b')&&y-H>.12)this.cara([P(-A,-H,-B),P(A,-H,-B),P(A,-H,B),P(-A,-H,B)],tipo,c,undefined,[.6,.6,.6,.6])
 }
 // Tubo por una lista de puntos, con radio por punto o fijo.
 tubo(P,R,tipo,c,lados=8,tapa=true){
   const pts=P.map(p=>new T.Vector3(...p)),ra=i=>Array.isArray(R)?R[i]:R,aros=[]
   let ref=new T.Vector3(1,0,.31)
   pts.forEach((o,i)=>{
     const d=pts[Math.min(i+1,pts.length-1)].clone().sub(pts[Math.max(0,i-1)]).normalize()
     if(Math.abs(d.dot(ref))>.9)ref=new T.Vector3(0,1,0)
     const a=ref.clone().cross(d).normalize(),b=d.clone().cross(a);ref=b.clone().cross(d).lengthSq()>1e-6?ref:new T.Vector3(0,0,1)
     aros.push(Array.from({length:lados+1},(_,j)=>{const w=j/lados*2*PI,n=a.clone().multiplyScalar(cos(w)).addScaledVector(b,sin(w));return [o.clone().addScaledVector(n,ra(i)),n]}))
   })
   const q=lineal(c),j0=this.p.length/3;let s=0
   aros.forEach((aro,i)=>{if(i)s+=pts[i].distanceTo(pts[i-1]);aro.forEach(([p,n],j)=>{this.p.push(p.x,p.y,p.z);this.n.push(n.x,n.y,n.z);this.uv.push(j/lados*2*PI*ra(i),s);this.c.push(...q,255);this.k.push(tipo,0)})})
   const w=lados+1
   for(let i=1;i<aros.length;i++)for(let j=0;j<lados;j++){const a=j0+(i-1)*w+j,b=a+1,e=j0+i*w+j,f=e+1;this.i.push(a,b,f,a,f,e)}
   if(tapa){const f=aros.at(-1),o=pts.at(-1),m=this.p.length/3,d=pts.at(-1).clone().sub(pts.at(-2)).normalize();for(const p of [o,...f.map(x=>x[0])]){this.p.push(p.x,p.y,p.z);this.n.push(d.x,d.y,d.z);this.uv.push(0,0);this.c.push(...q,255);this.k.push(tipo,0)};for(let j=0;j<lados;j++)this.i.push(m,m+1+j,m+2+j)}
 }
 // Poste vertical en el marco local.
 poste(q,tipo,c,x,z,y0,y1,r,lados=8,r1=r){const [X,Z]=offset(q,x,z),b=this.height(q[0],q[1]);this.tubo([[X,b+y0,Z],[X,b+y1,Z]],[r,r1],tipo,c,lados)}
 malla(material,nombre){
   if(!this.i.length)return null
   const g=new T.BufferGeometry(),nv=this.p.length/3
   g.setAttribute('position',new T.Float32BufferAttribute(this.p,3))
   g.setAttribute('normal',new T.BufferAttribute(Int8Array.from(this.n,v=>Math.round(v*127)),3,true))
   g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
   g.setAttribute('color',new T.BufferAttribute(Uint8Array.from(this.c),4,true))
   g.setAttribute('obra',new T.Float32BufferAttribute(this.k,2))
   g.setIndex(nv>65535?new T.Uint32BufferAttribute(this.i,1):new T.Uint16BufferAttribute(this.i,1))
   g.computeBoundingSphere()
   const m=new T.Mesh(g,material);m.name=nombre;m.castShadow=m.receiveShadow=true
   return m
 }
}

const pinta=`
 float azarO(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
 vec3 tinta(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
 // Junta de una cuadrícula, difuminada cuando ya no se distingue.
 float junta(vec2 g,vec2 ancho,vec2 px){vec2 f=abs(fract(g)-.5),j=smoothstep(.5-ancho-px,.5-ancho+px*.2,f);float v=max(j.x,j.y);return mix(v,2.*max(ancho.x,ancho.y),clamp(max(px.x,px.y)*1.8-.3,0.,1.));}
`
// Cuánto encienden las bombillas: 0 de día, 1 de noche.
export const encendido={value:0}
export function materialObra({acabadoRuido},small){
 const m=new T.MeshStandardMaterial({roughness:.9,metalness:0,side:T.DoubleSide,vertexColors:true})
 m.name='Obra de Ferrandis'
 m.customProgramCacheKey=()=>'obra-ferrandis'+(small?'-m':'')
 m.onBeforeCompile=s=>{
   s.uniforms.acabadoRuido=acabadoRuido;s.uniforms.encendido=encendido
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 obra;varying vec2 vMetros;varying vec3 vSitioO;flat varying vec2 vObra;')
     .replace('#include <begin_vertex>','#include <begin_vertex>\nvMetros=uv;vSitioO=position;vObra=obra;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vMetros;varying vec3 vSitioO;flat varying vec2 vObra;uniform sampler2D acabadoRuido;uniform float encendido;\n'+pinta)
     .replace('#include <emissivemap_fragment>','if(tO==15)totalEmissiveRadiance+=vec3(3.2,2.1,1.)*encendido;')
     .replace('#include <color_fragment>',`
       vec3 cO=vColor.rgb;float luzO=vColor.a,aspO=.86,alzaO=0.,metO=0.;int tO=int(vObra.x+.5);
       vec2 q=vMetros,pxO=max(fwidth(q),vec2(1e-4));
       vec2 qr=abs(normalize(cross(dFdx(vSitioO),dFdy(vSitioO))).y)>.7?vSitioO.xz:vec2(vSitioO.x+vSitioO.z,vSitioO.y);
       vec4 gO=texture2D(acabadoRuido,qr*.047),mO=texture2D(acabadoRuido,qr*.31),fO=texture2D(acabadoRuido,qr*2.3);
       if(tO==1){
         // Losetas de un palmo: gris con paños granates y cenefa clara entre ellos.
         vec2 g=q/.2,id=floor(g);float n=azarO(id),P=4.4,b=mod(q.x,P);
         float pano=step(.4,b)*step(b,P-.4)*step(.4,q.y)*step(q.y,vObra.y-.4);
         float borde=max(step(b,.2)+step(P-.2,b),0.)*step(.2,q.y)*step(q.y,vObra.y-.2);
         cO=mix(tinta(203.,196.,182.),tinta(141.,106.,94.),pano);cO=mix(cO,tinta(222.,215.,200.),borde);
         float lejosT=clamp(1.-max(pxO.x,pxO.y)*3.,0.,1.);
         cO*=1.+(n-.5)*.17*lejosT;
         float j=junta(g,vec2(.022),pxO/.2);cO*=1.-.36*j;alzaO=-j*.0025;
         // Pastillas en relieve de la loseta.
         vec2 h=abs(fract(g*3.)-.5);float cerca=clamp(1.-max(pxO.x,pxO.y)*42.,0.,1.);float ran=smoothstep(.4,.47,max(h.x,h.y))*cerca;cO*=1.-.13*ran;alzaO-=ran*.0011;
         float chicle=smoothstep(.79,.83,texture2D(acabadoRuido,q*.9).b);cO*=1.-.3*chicle*step(.6,azarO(floor(q*1.7)));
         cO=mix(cO,tinta(205.,184.,148.),clamp((gO.g-.5)*1.1+(mO.g-.5)*.6,0.,.2));aspO=.8;
       }else if(tO==2){
         // Lechada roja del carril, gastada por el centro de cada sentido.
         float w=vObra.y,e=abs(q.y-w*.5),rod=smoothstep(.34,.0,abs(e-w*.25));
         cO=mix(tinta(122.,80.,69.),tinta(112.,94.,87.),clamp(.18+rod*.32+(gO.r-.5)*1.3+(mO.g-.5)*.7,0.,.85));
         cO*=.9+.3*fO.b;alzaO=(fO.b-.5)*.002;
         float parche=step(.86,azarO(floor(vec2(q.x/7.3,3.))))*step(abs(fract(q.x/7.3)-.5),.11);cO=mix(cO,tinta(92.,88.,85.),parche*.75);
         cO=mix(cO,tinta(203.,180.,142.),clamp((gO.g-.5)*1.3+(q.y/w-.7)*.5,0.,.3));aspO=.93;
       }else if(tO==3){
         float n=fO.b*.6+mO.b*.4;cO*=.82+.36*n;float j=junta(vec2(q.x/1.0,.5),vec2(.006,0.),vec2(pxO.x,.0));cO*=1.-.45*j;alzaO=-.003*j;aspO=.78;
       }else if(tO==4){
         float l=vObra.y>0.?vObra.y:.33;vec2 g=q/l,id=floor(g);cO*=.93+.15*azarO(id)+(mO.g-.5)*.2;float j=junta(g,vec2(.013),pxO/l);cO=mix(cO,tinta(146.,136.,122.),.55*j);alzaO=-.002*j;aspO=.62+.2*mO.g;
       }else if(tO==5){
         // Mampostería: celdas irregulares con llaga honda.
         vec2 g=q*vec2(3.1,4.3);g.x+=.5*mod(floor(g.y),2.);vec2 b=floor(g);float d1=9.,d2=9.;vec2 id=b;
         for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=b+vec2(x,y),r=c+.5+.62*(vec2(azarO(c),azarO(c+17.3))-.5)-g;float d=dot(r,r);if(d<d1){d2=d1;d1=d;id=c;}else if(d<d2)d2=d;}
         float ll=sqrt(d2)-sqrt(d1),j=1.-smoothstep(.05,.17,ll);float n=azarO(id+4.1);
         cO=mix(cO*(.72+.5*n),cO*vec3(1.06,.94,.8),step(.66,n))*(.84+.32*fO.g);cO=mix(cO,tinta(176.,168.,152.)*.8,j*.85);alzaO=.028*smoothstep(.0,.35,ll);aspO=.95;
       }else if(tO==6){
         vec2 g=q/vec2(.24,.065);g.x+=.5*mod(floor(g.y),2.);cO*=.8+.4*azarO(floor(g));cO*=.9+.2*fO.b;float j=junta(g,vec2(.02,.07),pxO/vec2(.24,.065));cO=mix(cO,tinta(190.,176.,158.),.6*j);alzaO=-.004*j;aspO=.72;
       }else if(tO==7){
         float a=vObra.y>0.?vObra.y:.14;vec2 g=vec2(q.y/a,q.x/2.4);float id=floor(g.x),v=texture2D(acabadoRuido,vec2(q.y*3.1+id*.37,q.x*.22+id*.71)).a;
         cO*=.76+.3*v+.22*azarO(vec2(id,floor(g.y+azarO(vec2(id,3.)))));float j=junta(vec2(g.x,.5),vec2(.03,0.),vec2(pxO.y/a,0.));cO*=1.-.62*j;alzaO=-.006*j+v*.0015;aspO=.88;
       }else if(tO==8){
         cO*=.94+.12*mO.g;cO=mix(cO,tinta(120.,78.,52.),smoothstep(.71,.8,mO.b*.6+gO.b*.4)*.5);aspO=.45;metO=.12;
       }else if(tO==9){
         float a=vObra.y>0.?vObra.y:1.2;cO*=.94+.1*mO.r;float c=junta(vec2(q.x/a,.5),vec2(.012,0.),vec2(pxO.x/a,0.));cO*=1.-.12*c;cO=mix(cO,cO*vec3(.86,.83,.76),clamp((mO.a-.52)*2.,0.,.5));aspO=.9;
       }else if(tO==10){cO*=.9+.2*mO.r;aspO=.12;metO=.1;}
       else if(tO==11){
         float f=q.y/.19,o=sin(f*6.2832);cO*=.88+.14*o*clamp(1.-pxO.y*7.,0.,1.);alzaO=.02*o;cO=mix(cO,tinta(140.,96.,66.),clamp((mO.a-.58)*2.4,0.,.4));float j=junta(vec2(q.x/2.52,.5),vec2(.004,0.),vec2(pxO.x/2.52,0.));cO*=1.-.4*j;aspO=.5;metO=.25;
       }else if(tO==12){
         vec2 g=q/.2,f=fract(g*4.)-.5;float b=smoothstep(.34,.2,length(f))*clamp(1.-max(pxO.x,pxO.y)*26.,0.,1.);cO*=.86+.2*b+.1*azarO(floor(g));cO*=1.-.3*junta(g,vec2(.02),pxO/.2);alzaO=b*.004;
       }else if(tO==13){
         float h=texture2D(acabadoRuido,vec2(vSitioO.x+vSitioO.z,vSitioO.y)*1.3).g*.6+texture2D(acabadoRuido,qr*3.1).b*.6;cO*=.35+1.05*h;alzaO=h*.05;aspO=.95;
       }else if(tO==14){
         cO*=.86+.18*fO.b+.2*(gO.r-.5);float j=junta(q/vec2(3.2,60.),vec2(.002,0.),vec2(pxO.x/3.2,0.));cO*=1.-.4*j;cO=mix(cO,tinta(203.,180.,142.),clamp((mO.g-.42)*1.8,0.,.6));
       }else if(tO==16||tO==17){
         // Baldosa gris de un palmo con acanaladuras. En el paseo del sur (17), cenefa
         // crema a lo largo y una banda crema de través cada 3,4 m.
         vec2 g=q/.2,id=floor(g);float n=azarO(id),lejosT=clamp(1.-max(pxO.x,pxO.y)*3.,0.,1.);
         if(tO==17)cO=mix(cO,tinta(208.,199.,180.),max(step(mod(q.x,3.4),.6),step(q.y,.4)));
         cO*=1.+(n-.5)*.15*lejosT;float j=junta(g,vec2(.02),pxO/.2);cO*=1.-.34*j;alzaO=-j*.0025;
         float cerca=clamp(1.-max(pxO.x,pxO.y)*42.,0.,1.),ran=smoothstep(.36,.46,abs(fract(g.y*5.)-.5))*cerca;cO*=1.-.12*ran;alzaO-=ran*.001;
         cO=mix(cO,tinta(205.,184.,148.),clamp((gO.g-.5)*1.1+(mO.g-.5)*.6,0.,.2));aspO=.8;
       }else if(tO==18){
         // Adoquín pequeño a rompejuntas, con piezas más y menos cocidas.
         vec2 g=q/vec2(.2,.1);g.x+=.5*mod(floor(g.y),2.);float n=azarO(floor(g)),lejosT=clamp(1.-max(pxO.x,pxO.y)*4.,0.,1.);
         cO*=1.+(n-.5)*.34*lejosT+(gO.r-.5)*.2;cO=mix(cO,cO*vec3(.9,1.02,1.1),step(.7,n)*lejosT);
         float j=junta(g,vec2(.03,.055),pxO/vec2(.2,.1));cO*=1.-.4*j;alzaO=-j*.003;
         cO=mix(cO,tinta(205.,184.,148.),clamp((gO.g-.5)*1.2,0.,.2));aspO=.86;
       }else{
         cO*=.95+.1*mO.r+.05*fO.b;cO*=1.-.13*smoothstep(.55,.75,mO.a);
       }
       if(tO==0||tO>=5&&tO!=9&&tO!=14&&tO<16)cO*=1.+(gO.r-.5)*.18;
       diffuseColor.rgb=cO*(.42+.58*luzO);`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(aspO,.06,1.);')
     .replace('#include <metalnessmap_fragment>','float metalnessFactor=metO;')
     .replace('#include <normal_fragment_maps>',small?'':`
       float lejosO=length(vViewPosition);
       if(lejosO<26.&&alzaO!=0.){vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition),r1=cross(b,normal),r2=cross(normal,a);float det=dot(a,r1);
         vec3 gr=sign(det)*(dFdx(alzaO)*r1+dFdy(alzaO)*r2)*smoothstep(26.,9.,lejosO);normal=normalize(abs(det)*normal-gr);}`)
 }
 return m
}
