import {mapasDeLuz,reflejoVivo} from '../../reflejoCerca.js'
import * as T from 'three'
import {random} from '../../geo.js'
import {texture} from '../../art.js'
import {relief} from '../../relief.js'
import {MANCHA,conNormal,paletaDe} from './malla.js'

// Veta, nudos y desgaste, con su relieve. Se dibuja al arrancar.
function maderas(){
 const r=random(733),n=256,alto=new Float32Array(n*n)
 const ondas=Array.from({length:26},()=>[1+Math.floor(r()*46),Math.floor(r()*3),r()*6.28,.25+r()])
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   let s=0
   for(const [f,g,p,a] of ondas)s+=a*Math.sin((y*f+x*g)/n*2*Math.PI+p+.5*Math.sin(x/n*2*Math.PI+f))
   alto[y*n+x]=s/13+(r()-.5)*.22
 }
 const color=texture((c,w,h)=>{
   const im=c.createImageData(w,h)
   for(let i=0;i<n*n;i++){const v=Math.max(70,Math.min(255,205+alto[i]*62));im.data.set([v,v*.985,v*.96,255],i*4)}
   c.putImageData(im,0,0)
 },n)
 const px=new Uint8Array(n*n*4)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const q=(a,b)=>alto[((y+b+n)%n)*n+(x+a+n)%n],dx=(q(1,0)-q(-1,0))*.55,dy=(q(0,1)-q(0,-1))*.55,l=Math.hypot(dx,dy,1)
   px.set([127.5-dx/l*127,127.5+dy/l*127,127.5+127/l,255],(y*n+x)*4)
 }
 const normal=new T.DataTexture(px,n,n)
 normal.wrapS=normal.wrapT=T.RepeatWrapping;normal.generateMipmaps=true;normal.minFilter=T.LinearMipmapLinearFilter;normal.magFilter=T.LinearFilter
 for(const t of [color,normal]){t.anisotropy=8;t.needsUpdate=true}
 return {color,normal}
}
// La luz ambiente de cada vértice solo apaga lo indirecto: el sol directo ya
// lleva su propia sombra.
// La posición llega en el marco de su pieza y con la rugosidad y el metal en
// la cuarta cifra: malla.js explica cómo se guarda.
const cabeza='attribute vec4 tono,sitio;varying vec4 vTono;varying vec2 vOficio;varying vec3 vSitio;\n'
const cabezaF='#define RELLENO .5\nvarying vec4 vTono;varying vec2 vOficio;varying vec3 vSitio;\n'
const giro=`
 float junto=sitio.w+32768.;vec2 dobla=vec2(mod(floor(junto/16.),64.),floor(junto/1024.))/30.-1.;
 vec3 objectNormal=vec3(dobla,1.-abs(dobla.x)-abs(dobla.y));float vuelta=max(-objectNormal.z,0.);
 objectNormal.xy+=vec2(dobla.x>=0.?-vuelta:vuelta,dobla.y>=0.?-vuelta:vuelta);objectNormal=normalize(objectNormal);`
// En compacto la normal y el acabado van en la cuarta cifra: malla.js, `plegar`.
function base(s,nombre,compacta){
 if(compacta&&!conNormal(nombre)){
   s.uniforms.paleta={value:paletaDe(nombre)}
   s.vertexShader='uniform vec2 paleta[16];'+cabeza+s.vertexShader.replace('#include <beginnormal_vertex>',giro).replace('#include <begin_vertex>','#include <begin_vertex>\n vOficio=paleta[int(mod(junto,16.)+.5)];vTono=tono;vSitio=(batchingMatrix*vec4(position,1.)).xyz;')
 }else s.vertexShader=cabeza+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n float junto=sitio.w+32768.;vOficio=vec2(mod(junto,256.),floor(junto/256.))/255.;vTono=tono;vSitio=(batchingMatrix*vec4(position,1.)).xyz;')
 // La luz de relleno del juego es igual en todas direcciones. Aquí la mitad
 // la decide lo que cada cara tiene delante: cielo, acera o casas de enfrente.
 s.fragmentShader=cabezaF+s.fragmentShader
   .replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=vTono.rgb;')
   .replace('#include <lights_fragment_maps>',`
     ${mapasDeLuz}
     #if defined(RE_IndirectDiffuse)&&defined(USE_ENVMAP)
       irradiance=irradiance*.5+mix(vec3(dot(iblIrradiance,vec3(.3,.59,.11))),iblIrradiance,.3)*RELLENO;
       iblIrradiance=irradiance*.32;
     #endif
   `).replace('#include <aomap_fragment>',`
     #include <aomap_fragment>
     reflectedLight.indirectDiffuse*=vTono.a;
     reflectedLight.indirectSpecular*=vTono.a;
   `)
}
const azares=`
 float azar(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*17.13);}
 float ruido(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(azar(i),azar(i+vec2(1.,0.)),f.x),mix(azar(i+vec2(0.,1.)),azar(i+1.),f.x),f.y);}
`
const dibujos=`
 float franja(float d,float r,float w){return clamp((r+w*.5-abs(d))/w,0.,min(1.,2.*r/w));}
 // Barrotes cada p metros; si ya no se distinguen, su media.
 float serie(float x,float p,float r,float w){float d=(fract(x/p+.5)-.5)*p;return mix(franja(d,r,w),min(1.,2.*r/p),smoothstep(.35,.9,w/p));}
 float suma(float a,float b){return 1.-(1.-a)*(1.-b);}
 float anillo(vec2 p,float R,float r,float w){return franja(length(p)-R,r,w);}
 float malla(vec2 q,float h,float clase,float k,out float lado){
   float wx=length(vec2(dFdx(q.x),dFdy(q.x)))+1e-5,wy=length(vec2(dFdx(q.y),dFdy(q.y)))+1e-5,w=max(wx,wy),a=0.;
   float paso=clase<1.5?.115:clase<2.5?.16:clase<3.5?.125:clase<4.5?.42:clase<5.5?.95:clase<6.5?.9:clase<7.5?.14:clase<8.5?.66:clase<9.5?.4:clase<10.5?.5:clase<11.5?.2:.34;
   float d=(fract(q.x/paso+.5)-.5)*paso,m=(fract(q.x/paso)-.5)*paso,r=.0072;
   if(clase<.5)a=suma(serie(q.x,paso,r*k,wx),franja(q.y-h+.09,.008,wy));
   else if(clase<1.5){
     r=mix(.0068,.013,1.-smoothstep(.012,.026,abs(q.y-h*.53)));
     a=serie(q.x,paso,r*k,wx);
     a=suma(a,suma(franja(q.y-h+.115,.007,wy),franja(q.y-.115,.007,wy)));
     a=suma(a,suma(anillo(vec2(m,q.y-h+.06),.04,.0055,w),anillo(vec2(m,q.y-.058),.04,.0055,w)));
     vec2 e=vec2(abs(d),q.y-h*.3);
     a=suma(a,anillo(e-vec2(.03,0.),.024,.005,w)*step(.004,e.x));
   }else if(clase<2.5){
     float s=.7071;a=suma(serie((q.x+q.y)*s,paso*s,.0065,w),serie((q.x-q.y)*s,paso*s,.0065,w));
   }else if(clase<3.5){r=.0085;a=serie(q.x,paso,r*k,wx);}
   else if(clase<4.5){
     a=serie(q.x,paso,.008*k,wx);
     float R=min(.17,h*.22);
     for(float j=.25;j<1.;j+=.5)a=suma(a,suma(anillo(vec2(m,q.y-h*j),R,.0065,w),anillo(vec2(m,q.y-h*j),R*.5,.0055,w)));
     a=suma(a,franja(q.y-h*.5,.006,wy));
   }else if(clase<5.5){r=.016;a=suma(serie(q.x,paso,r*k,wx),serie(q.y+.02,.16,.0085,wy));}
   else if(clase<6.5){r=.045;a=suma(serie(q.x,paso,r,wx),serie(q.y+.1,.26,.055,wy));}
   else if(clase<7.5){
     r=.008;a=serie(q.x,paso,r*k,wx);
     a=suma(a,suma(anillo(vec2(m,q.y-h*.62),.05,.006,w),anillo(vec2(m,q.y-h*.62+.115),.05,.006,w)));
     a=suma(a,suma(franja(q.y-h*.62-.06,.007,wy),franja(q.y-h*.62+.175,.007,wy)));
   }else if(clase<8.5){
     // Rosetas con lazos, como el antepecho del banco.
     r=.03;float R=min(.17,h*.24),y=q.y-h*.55;
     a=anillo(vec2(m,y),R,.03,w);
     a=suma(a,suma(franja(m,.02,wx)*step(abs(y),R),franja(y,.02,wy)*step(abs(m),R)));
     for(float s=-1.;s<2.;s+=2.){vec2 e=abs(vec2(m,y-s*(R+h*.17)));a=suma(a,franja((e.x*1.7+e.y-h*.15)*.507,.024,w));}
     a=suma(a,serie(q.x,paso,.026,wx));
     a=suma(a,suma(franja(q.y,.035,wy),franja(q.y-h,.035,wy)));
   }else if(clase<9.5){
     float t=paso*.5;vec2 e=(fract(q/t)-.5)*t;
     a=suma(anillo(e,t*.4,.014,w),suma(serie(q.x,t,.011,wx),serie(q.y,t,.011,wy)));
   }else if(clase>11.5){
     // Rombos entre montantes, con un aro en el cruce.
     vec2 e=vec2(m,(fract(q.y/(h*.5))-.5)*h*.5);
     float s=paso/(h*.5),n=inversesqrt(1.+s*s);
     a=suma(franja((abs(e.x)+abs(e.y)*s-paso*.5)*n,.008,w),serie(q.x,paso,.009,wx));
     a=suma(a,anillo(vec2(m,q.y-h*.5),.045,.007,w));
   }else if(clase>10.5){
     // Balaustre torneado: basa, panza, cuello y capitel.
     float f=q.y/h;
     r=.026+.034*exp(-pow((f-.33)/.15,2.))+.012*exp(-pow((f-.76)/.03,2.));
     r=mix(r,.062,max(step(f,.08),step(.9,f)));
     a=serie(q.x,paso,r,wx);k=1.;
   }else{
     // Crestería: lanza, volutas y hoja.
     r=.008;float punta=h*(.72+.28*(1.-smoothstep(0.,.06,abs(m))));
     a=franja(m,.008,wx)*step(q.y,h*.96);
     vec2 e=vec2(abs(m),q.y);
     a=suma(a,franja((e.x*1.9+abs(q.y-h*.86)-h*.1)*.466,.011,w)*step(h*.7,q.y));
     a=suma(a,suma(anillo(e-vec2(.085,h*.26),min(.075,h*.2),.007,w),anillo(e-vec2(.06,h*.56),min(.05,h*.13),.006,w)));
     a=suma(a,anillo(e-vec2(.19,h*.18),min(.05,h*.14),.006,w));
     a=suma(a,franja(q.y-.02,.009,wy));
   }
   if((clase<7.5||clase>10.5&&clase<11.5)&&wx<paso*.3)lado=clamp(d/(r*k),-.95,.95)*step(abs(d),r*k);
   return a;
 }
`
// Un juego de materiales para todas las casas. `huellas` es una pila de mapas,
// uno por fachada; cada muro lleva escrito el número del suyo.
export function oficios(maps,compacta=false,corta=false,viva=null){
 const noche={value:0},rastro={value:null},vetas=maderas()
 const nuevo=(nombre,opciones,parche)=>{
   const m=new T.MeshStandardMaterial({roughness:.9,...opciones})
   m.name='Fachada · '+nombre
   m.onBeforeCompile=s=>{base(s,nombre,compacta);parche?.(s)}
   m.customProgramCacheKey=()=>'fachada-'+nombre
   return m
 }
 // Aparejos por el número que lleva cada muro: 0 ladrillo a soga, 1 sillar,
 // 2 travertino, 3 azulejo, 4 mampostería, 5 alicatado,
 // 6 laja irregular. Cada pieza sale de un tono y
 // de lejos todo se funde en el color medio para que no parpadee.
 const aparejo=`
   vec3 cara=inverseTransformDirection(normalize(vNormal),viewMatrix);
   float clase=floor((vOficio.y*2.-1.)*10.+.5);
   vec2 pieza=clase<.5?vec2(.25,.068):clase<1.5?vec2(.74,.37):clase<2.5?vec2(.6,.4):clase<3.5?vec2(.2,.2):clase<4.5?vec2(.38,.16):vec2(.15,.15);
   vec2 hilada=vec2(dot(vSitio.xz,normalize(vec2(cara.z,-cara.x)+1e-5)),vSitio.y);
   if(abs(cara.y)>.7)hilada=vSitio.xz;
   if(clase>3.5&&clase<4.5)hilada+=.075*(vec2(ruido(hilada*2.3),ruido(hilada*2.3+41.))-.5)+.022*(vec2(ruido(hilada*9.),ruido(hilada*9.+17.))-.5);
   hilada/=pieza;
   vec2 ancho=fwidth(hilada),llaga=(clase<.5?vec2(.0045,.0052):clase<2.5?vec2(.004):clase<3.5?vec2(.0018):vec2(.006,.007))/pieza;
   if(clase<2.5||(clase>3.5&&clase<4.5))hilada.x+=.5*mod(floor(hilada.y),2.);
   vec2 celda=floor(hilada),trozo=abs(fract(hilada)-.5);
   vec2 filo=smoothstep(.5-llaga-ancho,.5-llaga+ancho,trozo);
   float junta=max(filo.x,filo.y),suerte=azar(celda),nitido=1.-smoothstep(.22,.6,max(ancho.x,ancho.y));
   // Laja: piedras de lados rectos y tamaños distintos, cada una con su tono.
   if(clase>5.5){
     vec2 q=vec2(dot(vSitio.xz,normalize(vec2(cara.z,-cara.x)+1e-5)),vSitio.y);
     if(abs(cara.y)>.7)q=vSitio.xz;
     q/=vec2(.37,.27);
     vec2 b=floor(q),f=q-b,mr=vec2(0.),mg=vec2(0.);float md=9.,bd=9.;
     for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){
       vec2 g=vec2(i,j),r=g+.12+.76*vec2(azar(b+g),azar(b+g+31.7))-f;float d=dot(r,r);
       if(d<md){md=d;mr=r;mg=g;}
     }
     for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){
       if(i==0&&j==0)continue;
       vec2 g=mg+vec2(i,j),r=g+.12+.76*vec2(azar(b+g),azar(b+g+31.7))-f;
       bd=min(bd,dot(.5*(mr+r),normalize(r-mr)));
     }
     vec2 px=fwidth(q);float borde=max(px.x,px.y);
     junta=1.-smoothstep(.02-borde*.5,.034+borde,bd);suerte=azar(b+mg);nitido=1.-smoothstep(.22,.6,borde);
     diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.04,.99,.9),vec3(.95,1.,1.03),azar(b+mg+7.1))*(.93+.14*ruido(q*5.)),nitido);
   }
   float vario=clase<.5?.36:clase<1.5?.16:clase<2.5?.12:clase<3.5?.3:.3;
   diffuseColor.rgb*=mix(1.,1.-vario*.5+vario*suerte,nitido);
   vec3 mortero=clase>2.5&&clase<3.5?diffuseColor.rgb*.55:clase<.5?mix(diffuseColor.rgb,vec3(.56,.5,.43),.62):diffuseColor.rgb*.62;
   diffuseColor.rgb=mix(diffuseColor.rgb,mortero,mix(.15,junta,nitido));
   if(clase>2.5&&clase<3.5||clase>4.5&&clase<5.5)pulido=mix(.56,mix(.24+.1*suerte,.8,junta),nitido);
   if(clase>1.5&&clase<2.5)diffuseColor.rgb*=.95+.08*ruido(vec2(hilada.x*3.,hilada.y*22.));
 `
 // Enlucido caído: bordes rotos, el mortero de debajo y una línea de sombra.
 const desconchon=`
   float falta=1.-marca.a;
   if(falta>.02){
     vec3 caraD=inverseTransformDirection(normalize(vNormal),viewMatrix);
     vec2 q=vec2(dot(vSitio.xz,normalize(vec2(caraD.z,-caraD.x)+1e-5)),vSitio.y);
     float roto=falta+(ruido(q*5.)-.5)*.75+(ruido(q*19.)-.5)*.3-.42,ribete=fwidth(roto)+.03;
     float sana=smoothstep(-ribete,ribete,roto);
     vec3 debajo=mix(diffuseColor.rgb*.62,vec3(.42,.35,.27),.5)*(.82+.36*ruido(q*42.));
     diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.12*smoothstep(-.28,0.,roto)),debajo,sana);
   }
 `
 const muro=(capa,fuerza,dibujo='')=>s=>{
   s.uniforms.rastro=rastro
   s.vertexShader='varying vec2 vMuro;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vMuro=uv/32767.;')
   s.fragmentShader='uniform sampler2D rastro;varying vec2 vMuro;\n'+azares+s.fragmentShader
     .replace('#include <color_fragment>',`
       #include <color_fragment>
       float pulido=-1.;
       vec4 marca=vec4(1.,0.,0.,1.);
       if(vMuro.x>=0.){marca=texture2D(rastro,vMuro);${corta?`marca=vec4(marca.g,marca.r*${MANCHA},0.,1.-marca.b);`:''}}
       ${dibujo}
       diffuseColor.rgb*=1.-marca.g*vec3(.34,.36,.39);
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.7,.66),marca.b*.6);
     `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n if(pulido>0.)roughnessFactor=pulido;')
     .replace('reflectedLight.indirectDiffuse*=vTono.a;','reflectedLight.indirectDiffuse*=vTono.a*marca.r;')
   relief(s,maps,'vSitio',capa,fuerza)
 }
 const revoco=nuevo('revoco',{},muro('0.','.6',desconchon)),ladrillo=nuevo('ladrillo',{},muro('0.','.5',aparejo))
 const piedra=nuevo('piedra',{roughness:.84},s=>relief(s,maps,'vSitio','5.','.5'))
 const madera=nuevo('madera',{roughness:.62,map:vetas.color,normalMap:vetas.normal,normalScale:new T.Vector2(.55,.55),side:T.DoubleSide},s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor+(.8-dot(diffuseColor.rgb,vec3(.6)))*.12,.4,.95);`)
 })
 for(const t of [vetas.color,vetas.normal])t.repeat.set(.0011,.0026)
 // Lamas de persiana, libretes de mallorquina y pliegues de cortina: relieve y
 // ranura en un solo plano, que se apagan cuando ya no caben en la pantalla.
 const lamas=`
   if(vLama.x>999.){
     float f=fract(vLama.y),w=fwidth(vLama.y),cabe=1.-smoothstep(.2,.5,w),n=floor(vLama.y);
     float tono=.95+.1*azar(vec2(n,floor(vLama.x)));
     if(vLama.x<1999.){
       float ranura=1.-smoothstep(.05,.11+w,min(f,1.-f));
       pendiente=.016*cos(f*3.1416)*cabe+1e-6;
       diffuseColor.rgb*=mix(.93,tono*(1.-.5*ranura),cabe);
     }else{
       pendiente=-.028*cabe+1e-6;
       diffuseColor.rgb*=mix(.72,tono*mix(.28,1.,smoothstep(.02,.34+w,f)),cabe);
     }
   }else if(vLama.x<-999.){
     pendiente=.016*cos(vLama.y)*(1.-smoothstep(.5,1.4,fwidth(vLama.y)))+1e-6;
     diffuseColor.rgb*=.88+.12*sin(vLama.y+.6);
   }`
 const vario=nuevo('vario',{side:T.DoubleSide,roughness:1,metalness:1},s=>{
   s.uniforms.noche=noche
   s.vertexShader='varying vec2 vLama;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vLama=uv*vec2(1.,.01);')
   s.fragmentShader='uniform float noche;varying vec2 vLama;\n'+azares+s.fragmentShader
     .replace('#include <color_fragment>',`
       #include <color_fragment>
       float pendiente=0.;
       // De día, una ventana sin cuarto detrás recibía el sol de lleno y salía de color
       // crema; de cerca se ve oscura. De noche alumbra igual.
       if(vOficio.y<.25&&vOficio.x<.92)diffuseColor.rgb*=mix(.32,1.,noche);
       ${lamas}`)
     .replace('#include <normal_fragment_maps>',`
       #include <normal_fragment_maps>
       if(pendiente!=0.){
         // Relieve a partir de la pendiente, sin mapa ni tangentes.
         vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);
         float det=dot(px,r1);
         normal=normalize(abs(det)*normal-sign(det)*pendiente*(dFdx(vLama.y)*r1+dFdy(vLama.y)*r2));
       }`)
     .replace('#include <emissivemap_fragment>',`
       #include <emissivemap_fragment>
       totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.68,.36)*max(0.,1.-vOficio.y*2.)*noche*1.5;`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=vOficio.x;')
     .replace('#include <metalnessmap_fragment>','float metalnessFactor=max(0.,vOficio.y*2.-1.01);')
 })
 const cristal=(minimo,brillo)=>s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
     float roce=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),4.);
     totalSpecular*=mix(${brillo},1.,roce);
     // Lo reflejado no se transparenta: solo el resto del cristal.
     float cubre=clamp(mix(${minimo},.92,roce)+dot(totalSpecular,vec3(.33))*1.4,0.,1.);
     outgoingLight=(totalDiffuse+totalSpecular)/max(cubre,.05);
     diffuseColor.a=cubre;
     #include <opaque_fragment>
   `)
 }
 const vidrio=nuevo('vidrio',{color:'#050809',roughness:0,transparent:true,forceSinglePass:true,depthWrite:false,side:T.DoubleSide},s=>{cristal('.3','4.6')(s);reflejoVivo(s,viva)})
 const mate=nuevo('mate',{roughness:.12,transparent:true,forceSinglePass:true,depthWrite:false,side:T.DoubleSide},cristal('.62','1.6'))
 // Hierro y calados: el plano lleva el patrón y cada píxel calcula cuánto de
 // él tapa cada barrote, así que ni parpadean ni se pierden de lejos. El
 // radio crece al mirar de lado porque el barrote es redondo, no una lámina.
 const hierro=nuevo('hierro',{roughness:1,metalness:1,transparent:true,forceSinglePass:true,depthWrite:false,side:T.DoubleSide},s=>{
   s.vertexShader='varying vec2 vMalla;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vMalla=uv*.001;')
   s.fragmentShader='varying vec2 vMalla;\n'+azares+dibujos+s.fragmentShader
     .replace('#include <color_fragment>',`
       #include <color_fragment>
       vec3 mira=normalize(vViewPosition),plano=normalize(vNormal),alza=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);
       float lado=0.,clase=floor(vOficio.x*15.+.5),yeso=step(7.5,clase)*step(clase,9.5)+step(10.5,clase)*step(clase,11.5);
       float oblicuo=min(5.,length(mira-alza*dot(mira,alza))/max(.05,abs(dot(mira,plano))));
       float tapa=malla(vMalla,vOficio.y*2.,clase,oblicuo,lado);
       if(tapa<.01)discard;
       diffuseColor.a=tapa;`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.46,.9,yeso);')
     .replace('#include <metalnessmap_fragment>','float metalnessFactor=mix(.5,0.,yeso);')
     .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n normal=normalize(normal*sqrt(max(.05,1.-lado*lado))+cross(alza,normal)*lado);')
 })
 // La sombra de una barandilla es una trama, no un tablero.
 const sombra=new T.MeshDepthMaterial({side:T.DoubleSide})
 sombra.onBeforeCompile=s=>{
   s.vertexShader='attribute vec4 sitio;varying vec2 vMalla;varying vec2 vOficio;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vMalla=uv*.001;float junto=sitio.w+32768.;vOficio=vec2(mod(junto,256.),floor(junto/256.))/255.;')
   s.fragmentShader='varying vec2 vMalla;varying vec2 vOficio;\n'+azares+dibujos+s.fragmentShader.replace('#include <map_fragment>',`
     #include <map_fragment>
     float lado=0.;
     if(malla(vMalla,vOficio.y*2.,floor(vOficio.x*15.+.5),1.,lado)<azar(floor(vMalla*55.)))discard;`)
 }
 sombra.customProgramCacheKey=()=>'fachada-sombra-hierro'
 const lote={revoco,ladrillo,piedra,madera,vario,vidrio,mate,hierro}
 return {lote,noche,rastro,sombra,ambiente(textura){for(const [k,m] of Object.entries(lote)){
   if(m.envMap!==textura){if(!m.envMap!==!textura)m.needsUpdate=true;m.envMap=textura}
   m.envMapIntensity=k==='vidrio'?1.7:1
 }}}
}
