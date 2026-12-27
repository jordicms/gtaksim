import * as T from 'three'
import {extend,inject} from '../../graphics/materials/shader.js'
import {capas,texturasSuelo} from './texturas.js'
import {paso,junta} from './plano.js'

// Sombreado de calzada, acera, marcas viales y tierra. Las piezas (baldosas,
// bordillos, parches, juntas) se dibujan en metros a lo largo de la calle, con
// el atributo `calle` que pone plano.js; el grano sale de texturas.js.
const vacia=()=>{const t=new T.DataTexture(new Uint8Array(4),1,1);t.needsUpdate=true;return t}
export function uniformesSuelo(small){
 return {acabadoSuelo:{value:1},sueloCapas:{value:texturasSuelo(small)},sueloPlano:{value:vacia()},sueloSitio:{value:new T.Vector4(0,0,0,0)},
   sueloMetros:{value:new T.Vector3(...Object.values(capas).map(c=>c.metros))},
   sueloTinte:{value:Object.values(capas).map(c=>new T.Color(c.tinte))}}
}
const comun=small=>`
 uniform float acabadoSuelo;uniform highp sampler2DArray sueloCapas;uniform sampler2D sueloPlano;
 uniform vec4 sueloSitio;uniform vec3 sueloMetros,sueloTinte[3];
 vec4 capa(vec2 p,float n){
   p/=n<.5?sueloMetros.x:n<1.5?sueloMetros.y:sueloMetros.z;
   vec4 a=texture(sueloCapas,vec3(p,n));
   ${small?'return a;':`
   vec4 b=texture(sueloCapas,vec3(mat2(.788,.616,-.616,.788)*p*.77+.37,n));
   return mix(a,b,smoothstep(.42,.58,texture2D(acabadoRuido,p*.31+.1).g));`}
 }
 vec4 usos(vec2 p){
   vec2 q=abs(p-sueloSitio.xy);
   return texture2D(sueloPlano,p*sueloSitio.z)*step(max(q.x,q.y),sueloSitio.w);
 }
 float azar(vec2 c){vec3 q=fract(vec3(c.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 // Junta de una cuadrícula de piezas de t metros. bisel es la caída del canto.
 float junta(vec2 p,vec2 t,float g,float px,out vec2 id,out vec2 dentro,out vec2 bisel){
   vec2 u=p/t;id=floor(u);dentro=(u-id-.5)*t;
   vec2 d=.5*t-abs(dentro);
   bisel=sign(dentro)*(1.-smoothstep(vec2(g*.6),vec2(g*2.8),d));
   return (1.-smoothstep(max(0.,g-px*.6),g+px*.6,min(d.x,d.y)))*min(1.,4.2*g/px);
 }
 // Adoquín de 20 × 10 en espiga, a 45° de la calle. Cada pieza ocupa dos
 // casillas: tumbada en unas y de pie en las otras.
 float espiga(vec2 p,float px,out vec2 id,out vec2 bisel){
   vec2 u=mat2(.7071,-.7071,.7071,.7071)*p/.1,c=floor(u);
   float k=mod(c.x-c.y,4.);
   id=k<.5?c:k<1.5?c-vec2(1.,0.):k<2.5?c-vec2(0.,1.):c;
   vec2 t=k<1.5?vec2(2.,1.):vec2(1.,2.),m=(u-id-.5*t)*.1,d=.05*t-abs(m);
   bisel=mat2(.7071,.7071,-.7071,.7071)*(sign(m)*(1.-smoothstep(vec2(.002),vec2(.009),d)));
   return (1.-smoothstep(max(0.,.0022-px*.6),.0022+px*.6,min(d.x,d.y)))*min(1.,.0092/px);
 }
 // Panal de t metros: junta y casilla.
 float panal(vec2 p,float t,float px,out vec2 id){
   p/=t;const vec2 r=vec2(1.,1.732),h=vec2(.5,.866);
   vec2 a=mod(p,r)-h,b=mod(p-h,r)-h,g=dot(a,a)<dot(b,b)?a:b;
   id=floor((p-g)*2.+.5);g=abs(g);
   return mix(1.-smoothstep(.05,.1+px/t*.5,.5-max(dot(g,h),g.x)),.3,smoothstep(.25,.7,px/t));
 }
 // Acera de Sant Tomàs y Castelló, desde el bordillo: franja rosa de panal,
 // paño crema rayado con sus círculos, otra franja rosa, paño crema liso y una
 // cenefa roja menuda contra las casas. Cada 8,4 m la cruza un paño rosa.
 vec3 aceraRosa(vec2 q,float ancho,float px,float fino,out vec2 id,out vec2 n,out float jn){
   vec2 dentro,bis,id2;float s=mod(q.x,8.44),paso=1.-step(1.7,s);
   float cen=max(1.9,ancho-.62),medio=min(1.86,ancho*.5);
   n=vec2(0.);
   if(q.y>cen){
     // Rojo de 10 cm.
     jn=junta(q,vec2(.1),.0022,px,id,dentro,bis);n=bis*.3*fino;
     return vec3(.37,.182,.135)*(.86+.28*azar(id));
   }
   if(paso>.5||q.y<.6||q.y>medio&&q.y<medio+.6){
     float h=panal(q,.082,px,id2);
     jn=junta(q,vec2(.4),.002,px,id,dentro,bis)*.6;n=bis*.2*fino;
     return mix(vec3(.5,.325,.262),vec3(.27,.125,.098),h)*(.9+.2*azar(id));
   }
   jn=junta(q,vec2(.4),.0028,px,id,dentro,bis);n=bis*.34*fino;
   vec3 c=vec3(.52,.475,.375)*(.9+.2*azar(id));
   if(q.y<medio){
     // Rayado de lado a lado y dos círculos por paño: el grande gris y el rojo.
     float raya=1.-smoothstep(.008,.013+px*.5,abs(fract(q.x/.1)-.5)*.1);
     vec2 a=vec2(s-3.35,q.y-.5*(.6+medio)),b=vec2(s-4.62,a.y);
     float r=length(a),r2=length(b),R=min(.6,.5*(medio-.6)-.01);
     if(r<R||r2<.6*R){
       if(r2<r){r=r2;c=vec3(.31,.142,.112);}else c=vec3(.33,.31,.265);
       raya=1.-smoothstep(.008,.013+px*.5,abs(fract(r/.1)-.5)*.1);jn=0.;n=vec2(0.);
     }
     c*=1.-.42*mix(raya,.2,smoothstep(.025,.07,px));
   }
   return c;
 }
 // Losetas de un palmo con pastillas en relieve. \`tipo\`: 13, gris con un paño
 // rojizo de lado a lado; 14, paños rosas largos entre cintas claras; 15, crema
 // recuadrada en granate; 16, crema con una cinta roja a lo largo.
 vec3 losetas(vec2 q,float ancho,float tipo,float px,float fino,out vec2 id,out vec2 n,out float jn){
   vec2 dentro,bis;
   if(tipo>17.5){
     // Bayer: hiladas de 40 cm que cruzan la acera, una lisa y otra de pastillas.
     float hilada=floor(q.x/.4),pastilla=mod(hilada,2.);
     jn=junta(q+vec2(0.,.3*mod(floor(hilada*.5),2.)),vec2(.4,.6),.0025,px,id,dentro,bis);
     vec2 t=abs(fract(q/.075)-.5);
     float hueco=pastilla*smoothstep(.27,.34,max(t.x,t.y)),cerca=clamp(1.-px*32.,0.,1.);
     n=bis*.26*fino;
     return mix(vec3(.36,.325,.31),mix(vec3(.245,.2,.185),mix(vec3(.3,.25,.235),vec3(.19,.15,.14),hueco),cerca),pastilla)*(.86+.28*azar(id));
   }
   jn=junta(q,vec2(.2),.002,px,id,dentro,bis);
   vec2 e=(id+.5)*.2;vec3 c;
   if(tipo<13.5){
     c=mod(e.x,6.)<1.8?vec3(.33,.135,.115):vec3(.39,.37,.33);
   }else if(tipo<14.5){
     c=mod(e.x,4.8)<.6||e.y<.2||e.y>ancho-.5?vec3(.55,.51,.44):vec3(.46,.27,.22);
   }else if(tipo<15.5){
     float s=mod(e.x,5.8);
     bool cinta=e.y>0.&&e.y<.4||ancho>1.7&&abs(e.y-ancho+.7)<.2||s<.4||s>1.4&&s<1.8;
     c=cinta?vec3(.235,.125,.105):vec3(.52,.48,.385);
   }else if(tipo>16.5)c=vec3(.46,.3,.25);
   else c=abs(e.y-ancho*.5)<.2?vec3(.36,.15,.125):vec3(.53,.49,.42);
   vec2 h=abs(fract(q/.0667)-.5);
   float cerca=clamp(1.-px*45.,0.,1.),ran=smoothstep(.38,.47,max(h.x,h.y))*cerca;
   n=bis*.24*fino;jn=max(jn*.8,ran*.3);
   return c*(.9+.2*azar(id));
 }
 // Calzada de adoquín enrasada: e es la distancia a su orilla y \`franjas\`,
 // cada cuántos metros la cruza una cinta clara. Deja el relieve en n.
 vec3 adoquinado(vec2 q,float e,float franjas,float px,float fino,vec4 m,vec4 g,out vec2 n,out float rug){
   vec2 id,bis;
   float jn=espiga(q,px,id,bis),r1=azar(id),r2=azar(id+31.);
   vec4 h=capa(q+id*.37,1.);
   vec3 c=vec3(.345,.308,.262)*(.8+.38*r1)*(1.+(r2-.5)*vec3(.09,.02,-.07))*(.6+.8*h.b);
   n=(h.rg*2.-1.)*.36+(vec2(r1,r2)-.5)*.07*fino+bis*.42*fino;
   float orilla=step(-.34,e)*step(.5,franjas);
   // La junta es de mortero y va más clara que la piedra.
   c=mix(c,vec3(.43,.4,.355)*(.6+.8*h.b),.62*jn);jn=0.;
   if(franjas>.5){
     // Cinta de hormigón a lo largo de la orilla y otra igual que cruza.
     float t=abs(fract(q.x/franjas+.5)-.5)*franjas-.17,cinta=max(orilla,1.-smoothstep(-px*.5,px*.5,t));
     vec2 id2,dentro,bis2;
     float j2=orilla>.5?junta(vec2(q.x,.5),vec2(.8,8.),.003,px,id2,dentro,bis2):junta(vec2(q.y,.5),vec2(.8,8.),.003,px,id2,dentro,bis2);
     j2=max(j2,(1.-smoothstep(.002,.005+px,min(abs(t),abs(e+.34))))*min(1.,.01/px));
     c=mix(c,vec3(.41,.39,.35)*(.88+.2*azar(id2+5.))*(.6+.8*h.b),cinta);jn=mix(jn,j2,cinta);n=mix(n,(h.rg*2.-1.)*.3,cinta);
   }
   c*=1.-.6*jn;
   // Las ruedas pulen dos carriles y en medio gotean los coches.
   float ad=abs(q.y),rueda=exp(-pow((ad-.78)/.24,2.));
   c*=1.+rueda*.07-exp(-pow(ad/.3,2.))*(.06+.4*max(0.,m.r-.42));
   c*=1.+(g.r-.5)*.3+(m.g-.5)*.26;
   float mancha=smoothstep(.62,.8,m.r*.7+g.g*.35);
   c*=1.-.3*mancha;
   rug=.94-.08*mancha-.05*rueda;
   return c;
 }
 vec3 asfalto(vec2 p,vec4 grano){
   float ancho=texture2D(acabadoRuido,p*.019).r-.5,medio=texture2D(acabadoRuido,p*.13+.4).g-.5;
   return sueloTinte[0]*(.42+1.16*grano.b)*(1.-.55*grano.a)*(1.+.42*ancho+.24*medio);
 }
`
const normalSuelo=`
 if(pc>.001){
   // Solo gira hacia quien mira lo que está de pie, como la cara del bordillo. En
   // una cuesta el suelo de arriba queda sobre el ojo y sigue mirando al cielo.
   if(dot((viewMatrix*vec4(caraSuelo.x,0.,caraSuelo.z,0.)).xyz,vViewPosition)<0.)caraSuelo.xz=-caraSuelo.xz;
   vec3 llana=normalize((viewMatrix*vec4(caraSuelo,0.)).xyz);
   normal=normalize(mix(normal,normalize(llana+(viewMatrix*vec4(relieve.x,0.,relieve.y,0.)).xyz),pc));
 }
`
export function firmes(sumar,small){
 const cabecera=comun(small)
 const preparar=(shader,vertice,varios)=>{
   sumar(shader)
   if(!shader.fragmentShader.includes('sueloCapas'))
     shader.fragmentShader=shader.fragmentShader.replace('vec3 templar(',()=>cabecera+'vec3 templar(')
   shader.vertexShader=varios+'\n'+inject(shader.vertexShader,'#include <begin_vertex>',vertice)
   shader.fragmentShader=varios.replace(/attribute[^;]+;/g,'')+'\n'+shader.fragmentShader
 }
 const conCalle=[`pisada=position.xz;{float j=borde.w/${junta}.,t=floor(j/16.);calleV=vec4(calle,borde.x/${paso}.,t,j-t*16.-8.);bordeV=borde.yz/${paso}.;}`,'attribute float calle;attribute vec4 borde;varying vec2 pisada,bordeV;varying vec4 calleV;']
 function calzada(material){
   return extend(material,'suelo-calzada',shader=>{
     preparar(shader,...conCalle)
     shader.fragmentShader=inject(shader.fragmentShader,'#include <color_fragment>',`
       float pc=pesoAcabado(pisada)*acabadoSuelo*step(.5,calleV.z),rugoso=.9;
       vec2 relieve=vec2(0.);vec3 caraSuelo=vec3(0.,1.,0.);
       if(pc>.001&&calleV.z>6.5){
         float px=max(length(fwidth(pisada)),.0008),fino=1.-smoothstep(.01,.05,px);
         vec2 n,largo=vec2(cos(calleV.w),sin(calleV.w));
         vec3 c=adoquinado(vec2(calleV.x,bordeV.x),abs(bordeV.x)-(bordeV.x>0.?bordeV.y:calleV.y),9.,px,fino,texture2D(acabadoRuido,pisada*.16+.2),texture2D(acabadoRuido,pisada*.021),n,rugoso);
         relieve=(largo*n.x+vec2(-largo.y,largo.x)*n.y)*(.35+.65*fino);
         diffuseColor.rgb=mix(diffuseColor.rgb,c,pc);
       }else if(pc>.001){
         float s=calleV.x,d=bordeV.x,ad=abs(d),e=ad-(d>0.?bordeV.y:calleV.y),en=step(ad,50.);
         float px=max(length(fwidth(pisada)),.0008),fino=1.-smoothstep(.012,.06,px);
         vec4 grano=capa(pisada,0.),m=texture2D(acabadoRuido,pisada*.113+.4),g=texture2D(acabadoRuido,pisada*.0173);
         vec3 c=asfalto(pisada,grano);
         relieve=(grano.rg*2.-1.)*.62;
         rugoso=.93-.1*grano.b;
         vec2 largo=vec2(cos(calleV.w),sin(calleV.w));
         float veta=texture2D(acabadoRuido,vec2(s*.011,d*.085)).r-.5;
         c*=1.+.3*veta*en;
         // Rodadas: el árido se pule donde pisan las ruedas y el centro del
         // carril queda más oscuro por lo que gotean los coches.
         float carril=ad-1.62,rueda=exp(-pow((abs(carril)-.76)/.27,2.))*en,centro=exp(-pow(carril/.34,2.))*en;
         c*=1.+rueda*(.1+.16*(g.g-.5))-centro*(.16+.34*max(0.,m.r-.42));
         rugoso-=.13*rueda;relieve*=1.-.45*rueda;
         // Zanjas: a lo ancho, para una acometida, o a lo largo de un carril.
         float mz=s/19.,iz=floor(mz),r1=azar(vec2(iz,3.)),r2=azar(vec2(iz,17.)),r3=azar(vec2(iz,41.));
         vec2 zc=vec2((mz-iz-.3-.4*r1)*19.,r3<.6?d-(r2<.5?-1.:1.)*2.05:d-(r2-.5)*3.4);
         vec2 caja=abs(zc)-(r3<.6?vec2(.38+.35*r2,2.):vec2(3.2+4.*r1,.36+.25*r2));
         float filo=max(caja.x,caja.y)+(m.b-.5)*.05,hay=step(.44,azar(vec2(iz,71.)))*en;
         float parche=hay*(1.-smoothstep(-.012,.012+px,filo));
         c=mix(c,sueloTinte[0]*(.42+.3*r1)*(.55+.9*grano.b)*(1.+.2*(m.g-.5)),parche*.86);
         relieve*=1.-.35*parche;
         float sello=hay*(1.-smoothstep(.022,.045+px,abs(filo)+.02*(m.r-.5)));
         // Grietas selladas con betún y la junta entre las dos pasadas.
         float onda=.5*sin(s*.31)+.3*sin(s*.83+1.),tramoJ=smoothstep(.48,.56,texture2D(acabadoRuido,vec2(s*.0067,.71)).r);
         float junta1=(1.-smoothstep(.014,.024+px,abs(d-.17-.13*onda)))*tramoJ*en;
         float mg=s/13.,ig=floor(mg),rg=azar(vec2(ig,9.)),cruce=(mg-ig-.25-.5*rg)*13.+.17*sin(d*1.3+rg*40.)+.07*sin(d*3.7+rg*90.)+.025*sin(d*11.+rg*20.);
         float grieta=step(.38,rg)*step(sign(rg-.7)*d,1.4)*(1.-smoothstep(.012,.022+px,abs(cruce)))*en*step(ad,3.4);
         float betun=max(max(sello,junta1),grieta)*min(1.,.05/px);
         c=mix(c,vec3(.021,.02,.02),betun*.8);rugoso=mix(rugoso,.52,betun*.8);relieve*=1.-.8*betun;
         ${small?'':`
         // Grietas finas en piel de cocodrilo, solo en zonas cansadas.
         float n1=texture2D(acabadoRuido,pisada*.061+.17).g-.5+(m.g-.5)*.2+(texture2D(acabadoRuido,pisada*.47).g-.5)*.12;
         float piel=(1.-smoothstep(.0,.006+fwidth(n1),abs(n1)))*smoothstep(.56,.68,g.g)*fino;
         c*=1.-.5*piel;`}
         // Aparcamiento: goteo de motor bajo cada plaza.
         float plaza=step(3.38,ad)*step(e,-.35)*en,ip=floor(s/5.9);
         vec2 gc=vec2((s/5.9-ip-.5)*5.9-(azar(vec2(ip,5.))-.5)*1.6,e+1.02-(azar(vec2(ip,8.))-.5)*.4);
         float gota=plaza*(1.-smoothstep(.05,.36+.3*azar(vec2(ip,2.)),length(gc*vec2(.8,1.))+(m.g-.5)*.5));
         float goteo=max(gota,.8*smoothstep(.67,.8,m.r));
         c*=1.-.5*goteo;rugoso-=.26*goteo;
         // Rigola de hormigón junto al bordillo, con la tierra que arrastra el agua.
         float polvo=smoothstep(-1.5,-.28,e)*step(e,.3)*(.35+.65*smoothstep(.35,.65,m.g));
         c=mix(c,vec3(.255,.215,.165),polvo*.3);
         float rigola=smoothstep(-.302-px,-.302+px,e)*step(e,.3)*step(usos(pisada).a,.76);
         if(rigola>.001){
           vec2 id,dentro,bis;
           float j=junta(vec2(s,e+.3),vec2(.6,.3),.003,px,id,dentro,bis);
           vec4 h=capa(vec2(s,e)+id*.7,1.);
           vec3 r=vec3(.3,.28,.245)*(.55+.9*h.b)*(.86+.24*azar(id))*(1.+.4*(m.g-.5));
           r*=1.-.6*j;
           r*=1.-.46*smoothstep(-.12,-.0,e)*(.55+.9*m.r);
           c=mix(c,r,rigola);rugoso=mix(rugoso,.88,rigola);relieve=mix(relieve,(h.rg*2.-1.)*.35,rigola);
           c*=1.-.45*(1.-smoothstep(.004,.012+px,abs(e+.302)))*min(1.,.02/px);
         }
         // Carril bici pintado de rojo a cota de calzada: lo dice el color de la malla.
         #ifdef USE_COLOR
         float roja=smoothstep(.35,.55,1.-vColor.b/max(vColor.r,.01))*(1.-rigola);
         c=mix(c,vec3(.235,.072,.05)*(.5+1.*grano.b)*(1.-.35*grano.a)*(1.+.3*(m.g-.5)+.25*(g.r-.5)),roja);
         // Aparcamiento pintado de verde, como el de Bisbe Serra.
         float verde=smoothstep(.12,.28,1.-max(vColor.r,vColor.b)/max(vColor.g,.01))*(1.-rigola);
         c=mix(c,vec3(.043,.071,.052)*(.5+1.*grano.b)*(1.-.35*grano.a)*(1.+.3*(m.g-.5)+.25*(g.r-.5)),verde);
         #endif
         vec4 u=usos(pisada);
         c=mix(c,c*vec3(.86,.8,.7),u.b*.55*smoothstep(.4,.6,m.g));
         relieve*=.35+.65*fino;
         diffuseColor.rgb=mix(diffuseColor.rgb,c,pc);
       }
     `)
     shader.fragmentShader=inject(shader.fragmentShader,'#include <roughnessmap_fragment>','roughnessFactor=mix(roughnessFactor,clamp(rugoso,.38,1.),pc);')
     shader.fragmentShader=inject(shader.fragmentShader,'#include <normal_fragment_maps>',normalSuelo)
   })
 }
 function acera(material){
   return extend(material,'suelo-acera',shader=>{
     preparar(shader,...conCalle)
     shader.fragmentShader=inject(shader.fragmentShader,'#include <color_fragment>',`
       float pc=pesoAcabado(pisada)*acabadoSuelo,rugoso=.88;
       vec2 relieve=vec2(0.);vec3 caraSuelo=vec3(0.,1.,0.);
       int tipo=int(calleV.z+.5);
       if(pc>.001&&tipo>0){
         vec2 q=calleV.xy,id,dentro,bis;
         float px=max(length(fwidth(pisada)),.0008),fino=1.-smoothstep(.01,.05,px);
         vec4 u=usos(pisada),g=texture2D(acabadoRuido,pisada*.021),m=texture2D(acabadoRuido,pisada*.16+.2),grano;
         vec3 c=vColor.rgb*vec3(.6,.565,.5);
         // Una banda o un bordillo de la calle no pasan por encima de otra calzada.
         bool cruce=u.a>.82;
         if((tipo==2||tipo==4)&&u.a>.54||tipo<4&&bordeV.x<-40.)discard;
         if(tipo==7)cruce=false;
         vec2 largo=vec2(cos(calleV.w),sin(calleV.w)),n=vec2(0.);
         float jn=0.,hueco=0.;
         if(tipo==3){
           // Círculo de piezas rojas alrededor de losa.
           float r=length(bordeV),a=atan(bordeV.y,bordeV.x)*2.5465;
           if(r>.548)discard;
           float aro=smoothstep(.386-px*.5,.386+px*.5,r);
           vec2 p=vec2(a,r-.386),radial=normalize(bordeV+1e-5);
           jn=max(1.-smoothstep(.003,.003+px,abs(fract(p.x)-.5)<.5?min(fract(p.x),1.-fract(p.x))*r*.39:1.),1.-smoothstep(.004,.006+px,min(abs(r-.386),abs(r-.546))))*min(1.,.012/px);
           jn*=step(.38,r);
           grano=capa(pisada,1.);
           vec3 rojo=vec3(.37,.172,.128)*(.85+.32*azar(vec2(floor(p.x),floor(calleV.x))));
           vec3 claro=vec3(.96,.75,.6)*vec3(.6,.565,.5);
           float bajo=(1.-aro);
           float j2=junta(q-vec2(0.,.157),vec2(.4),.0026,px,id,dentro,bis)*bajo;
           claro*=.93+.14*azar(id);
           c=mix(claro,rojo,aro)*(.6+.8*grano.b);jn=max(jn,j2);
           n+=(grano.rg*2.-1.)*.34;
           n+=radial*(smoothstep(.52,.546,r)-(1.-smoothstep(.386,.41,r))*aro)*.3*fino;
         }else if(tipo==2){
           // Banda de adoquín rojizo a rompejuntas.
           q.x+=.1*mod(floor(q.y/.1),2.);
           jn=junta(q,vec2(.2,.1),.0022,px,id,dentro,bis);
           float r1=azar(id),r2=azar(id+31.);
           grano=capa(q+id*.77,1.);
           c=vColor.rgb*vec3(.66,.64,.62)*(.8+.4*r1)*(1.+(r2-.5)*vec3(.06,.14,.12))*(.6+.8*grano.b);
           n=(grano.rg*2.-1.)*.36+(vec2(r1,r2)-.5)*.05+bis*.4*fino;
           float b=min(bordeV.x,bordeV.y);
           jn=max(jn,(1.-smoothstep(.004,.007+px,b))*min(1.,.012/px));
         }else if(tipo==7){
           // bordeV lleva cada cuánto cruza la cinta y media calzada.
           q.y+=bordeV.y;grano=vec4(0.);
           c=adoquinado(q,abs(q.y)-bordeV.y,bordeV.x,px,fino,m,g,n,rugoso);
         }else if(tipo==8){
           // Cinta clara enrasada, en piezas de 80 cm.
           jn=junta(vec2(q.x,.5),vec2(.8,8.),.003,px,id,dentro,bis);
           grano=capa(q+id*.3,1.);
           c=vec3(.41,.39,.35)*(.88+.2*azar(id+5.))*(.6+.8*grano.b);
           n=(grano.rg*2.-1.)*.3+vec2(bis.x*.3,0.)*fino;
           jn=max(jn,(1.-smoothstep(.002,.005+px,min(bordeV.x,bordeV.y)))*min(1.,.01/px));
         }else if(tipo>=4){
           // Bordillo de granito en piezas de un metro, con el canto gastado.
           vec2 p=tipo==4?q:vec2(q.x,bordeV.x);
           jn=junta(vec2(p.x,.5),vec2(1.,8.),.003,px,id,dentro,bis);
           float r1=azar(id);
           vec4 f=capa(vec2(p.x,p.y+id.x*.37)*1.7,0.);
           grano=capa(p*.8+id*.3,1.);
           c=vec3(.42,.39,.34)*(.86+.24*r1)*(.36+1.28*f.b)*(.84+.32*grano.b);
           n=(grano.rg*2.-1.)*.22+vec2(bis.x*.35,0.)*fino;
           float mella=.012+.016*smoothstep(.62,.78,texture2D(acabadoRuido,vec2(q.x*.9,.4)).g);
           if(tipo==4){
             float canto=1.-smoothstep(mella*.4,mella+px,q.y);
             n.y-=canto*.55;c*=1.+.2*canto;
             c*=1.-.3*smoothstep(.142,.157,q.y)*fino;
             float goma=smoothstep(.56,.7,texture2D(acabadoRuido,vec2(q.x*.13,q.y*1.4)).a);
             c*=1.-.34*goma;
           }else{
             c*=.62+.38*smoothstep(0.,.09,bordeV.x+.03*(m.g-.5));
             c=mix(c,vec3(.13,.105,.08),.45*(1.-smoothstep(.0,.035,bordeV.x+.02*(m.r-.5))));
             float canto=1.-smoothstep(mella*.4,mella+px,bordeV.y);
             c*=1.+.3*canto;
             caraSuelo=vec3(largo.y,.25+canto*.7,-largo.x);
           }
           rugoso=.8;
         }else if(bordeV.x>11.5&&bordeV.y<0.){
           // Plaza: el mismo panal rosa, sin franjas y a escuadra con el mapa.
           float h=panal(pisada,.082,px,id);
           jn=junta(pisada,vec2(.4),.002,px,id,dentro,bis)*.6;n=bis*.2*fino;
           c=mix(vec3(.5,.325,.262),vec3(.27,.125,.098),h)*(.9+.2*azar(id));
           grano=capa(pisada+azar(id)*1.7,1.);
           c*=.6+.8*grano.b;n+=(grano.rg*2.-1.)*.3;
         }else if(bordeV.x>12.5&&q.y<bordeV.y+3.){
           q.y-=.157;
           c=losetas(q,bordeV.y-.157,bordeV.x,px,fino,id,n,jn);
           grano=capa(q+azar(id)*1.7,1.);
           c*=.6+.8*grano.b;n+=(grano.rg*2.-1.)*.3;
         }else if(bordeV.x>11.5&&q.y<bordeV.y+3.){
           q.y-=.157;
           c=aceraRosa(q,bordeV.y-.157,px,fino,id,n,jn);
           grano=capa(q+azar(id)*1.7,1.);
           c*=.6+.8*grano.b;n+=(grano.rg*2.-1.)*.3;
         }else{
           // Losa de 40 cm alineada con el bordillo.
           q.y-=.157;
           vec2 pieza=vec2(.4);
           // 10 · losa de 60 × 40 a rompejuntas · 11 · la rojiza de Els Dolors.
           if(bordeV.x>9.5){pieza=bordeV.x<10.5?vec2(.6,.4):vec2(.3,.2);q.x+=.5*pieza.x*mod(floor(q.y/pieza.y),2.);}
           jn=junta(q,pieza,.0028,px,id,dentro,bis);
           float r1=azar(id),r2=azar(id+57.),r3=azar(id+113.);
           grano=capa(q+vec2(r1,r2)*1.7,1.);
           c*=(.89+.21*r1)*(1.+(r2-.5)*vec3(.05,0.,-.07));
           // Alguna pieza repuesta, más clara, y alguna más vieja.
           c*=1.+.2*step(.965,r3)-.17*step(r3,.05);
           c*=.6+.8*grano.b;
           n=(grano.rg*2.-1.)*.36+(vec2(r1,r2)-.5)*.045+bis*.34*fino;
           ${small?'':`
           // Losa partida de lado a lado.
           float rota=step(.87,r3)*step(r3,.9),giro=r2*6.283;
           float linea=abs(dot(dentro,vec2(cos(giro),sin(giro)))+(r1-.5)*.12+.05*(texture2D(acabadoRuido,q*.8).g-.5));
           jn=max(jn,rota*(1.-smoothstep(.0012,.002+px*.7,linea))*min(1.,.008/px)*.9);`}
         }
         hueco=grano.a;
         c*=1.-.5*hueco;
         c*=1.-.62*jn;
         // La calle se pisa: tono desigual, mugre en las juntas y al pie de los muros.
         if(tipo!=7)c*=1.+(g.r-.5)*.3+(m.g-.5)*.2;
         float sombra=tipo==7?0.:smoothstep(.5,.78,m.r);
         c*=1.-.16*sombra;
         if(tipo!=5){
           float pie=u.r*u.r*(.55+.9*m.g);
           c=mix(c,c*vec3(.5,.47,.43),clamp(pie*.9,0.,.85));
           float mancha=smoothstep(.42,.68,u.g*.62+(m.r-.5)*.8+(g.g-.5)*.3);
           c*=1.-.33*mancha;rugoso-=.16*mancha;
           c=mix(c,c*vec3(.77,.7,.6),u.b*smoothstep(.38,.62,m.g)*.75);
           ${small?'':`
           // Chicles viejos: pocos, redondos y sin repetirse en fila.
           vec2 cg=pisada/.46,ig=floor(cg);float rc=azar(ig+7.);
           vec2 pc2=(cg-ig-.5)*.46-(vec2(azar(ig+3.),azar(ig+11.))-.5)*.36;
           float chicle=step(.74-.35*u.g,rc)*(1.-smoothstep(.009+.009*fract(rc*37.),.012+.009*fract(rc*37.)+px*.5,length(pc2)))*fino;
           c=mix(c,c*.42,chicle*.8);`}
         }
         if(cruce){grano=capa(pisada,0.);c=asfalto(pisada,grano);n=grano.rg*2.-1.;rugoso=.92;}
         relieve=(largo*n.x+vec2(-largo.y,largo.x)*n.y)*(.35+.65*fino);
         diffuseColor.rgb=mix(diffuseColor.rgb,c,pc);
       }else pc=0.;
     `)
     shader.fragmentShader=inject(shader.fragmentShader,'#include <roughnessmap_fragment>','roughnessFactor=mix(roughnessFactor,clamp(rugoso,.4,1.),pc);')
     shader.fragmentShader=inject(shader.fragmentShader,'#include <normal_fragment_maps>',normalSuelo)
   })
 }
 // Pintura vial: se va por donde pisan las ruedas y deja ver el árido.
 function marcas(material){
   return extend(material,'suelo-marcas',shader=>{
     preparar(shader,'pisada=position.xz;','varying vec2 pisada;')
     shader.fragmentShader=inject(shader.fragmentShader,'#include <color_fragment>',`
       float pc=pesoAcabado(pisada)*acabadoSuelo;
       if(pc>.001){
         float raya=usos(pisada).a;if(raya>.875&&raya<.965)discard;
         float px=max(length(fwidth(pisada)),.0008);
         vec4 grano=capa(pisada,0.),m=texture2D(acabadoRuido,pisada*.17+.1),g=texture2D(acabadoRuido,pisada*.9+.6);
         vec3 c=diffuseColor.rgb*vec3(.74,.73,.7)*(.86+.28*grano.b)*(1.+.3*(m.g-.5));
         float viejo=.46+.5*(m.r-.5)+.36*(m.g-.5);
         float falta=smoothstep(.5-.2,.5+.2,viejo*.62+(g.b-.5)*.55+(grano.b-.5)*.95*(1.-smoothstep(.004,.03,px)));
         c=mix(c,asfalto(pisada,grano)*1.06,clamp(falta*.9,0.,.94));
         diffuseColor.rgb=mix(diffuseColor.rgb,c,pc);
       }
     `)
   })
 }
 // Solares y descampados: tierra con piedras, calvas y hierba seca.
 function tierra(shader){
   preparar(shader,'pisada=position.xz;','varying vec2 pisada;')
   shader.fragmentShader=inject(shader.fragmentShader,'#include <specularmap_fragment>',`
     float pc=pesoAcabado(pisada)*acabadoSuelo;
     vec2 relieve=vec2(0.);vec3 caraSuelo=vec3(0.,1.,0.);
     if(pc>.001){
       float px=max(length(fwidth(pisada)),.0008),fino=1.-smoothstep(.015,.07,px);
       vec4 grano=capa(pisada,2.),g=texture2D(acabadoRuido,pisada*.017+.3),m=texture2D(acabadoRuido,pisada*.093),f=texture2D(acabadoRuido,pisada*.71),u=usos(pisada);
       float verde=smoothstep(-.02,.05,diffuseColor.g-diffuseColor.r);
       // Jardín regado: su verde es mucho más vivo que el del campo seco.
       float prado=smoothstep(.1,.25,(diffuseColor.g-diffuseColor.r)/max(diffuseColor.g,.01));
       vec3 pradera=diffuseColor.rgb;
       vec3 c=sueloTinte[2]*mix(vec3(1.),diffuseColor.rgb/max(.05,dot(diffuseColor.rgb,vec3(.333)))*vec3(.98,1.,1.1),.12);
       c*=(.34+1.32*grano.b)*(1.-.5*grano.a);
       c*=1.+(g.r-.5)*.62+(m.g-.5)*.34;
       c=mix(c,c*vec3(1.16,1.1,1.02),smoothstep(.52,.68,m.r));
       // Junto a la acera se pisa y se compacta; más allá sale la hierba.
       float orilla=smoothstep(.02,.2,u.a);
       float mata=smoothstep(.47,.63,g.g*.55+m.r*.38+f.g*.2-.06+.3*verde-.2*orilla+.1*(1.-smoothstep(.0,.1,abs(u.a-.06))));
       vec4 paja=texture2D(acabadoRuido,pisada*vec2(3.1,2.3)),pajb=texture2D(acabadoRuido,pisada.yx*vec2(4.3,1.7)+.4);
       float hebra=.5+(paja.b-.5)*.9+(pajb.b-.5)*.9;
       vec3 seca=mix(vec3(.235,.2,.122),vec3(.115,.135,.062),clamp(verde*.75+smoothstep(.5,.66,g.b*.4+g.r*.6)*.55,0.,1.))*(.3+1.4*hebra);
       c=mix(c,seca,mata*(.5+.5*smoothstep(.3,.62,hebra)));
       // Pegado a una calle no hay tierra: solera de cemento gastada.
       float solera=smoothstep(.17,.2,u.a+.02*(m.g-.5));
       if(solera>.001){
         vec4 h=capa(pisada,1.);
         c=mix(c,vec3(.4,.365,.305)*(.55+.9*h.b)*(1.+.42*(g.r-.5)+.36*(m.g-.5)),solera);
         mata*=1.-solera;grano.rg=mix(grano.rg,h.rg,solera);
       }
       c=mix(c,pradera*(.5+1.*hebra)*(.92+.3*(g.b-.35)),prado);mata=max(mata,prado);
       c*=1.-.35*u.r*u.r;
       relieve=(grano.rg*2.-1.)*.75*(1.-.4*mata)+vec2(m.g-.5,m.b-.5)*.12;
       relieve*=.3+.7*fino;
       diffuseColor.rgb=mix(diffuseColor.rgb,c,pc);
     }
   `)
   shader.fragmentShader=inject(shader.fragmentShader,'#include <normal_fragment_maps>',normalSuelo)
   return shader
 }
 return {calzada,acera,marcas,tierra}
}
