import {mapasDeLuz,reflejoVivo} from '../../reflejoCerca.js'
import * as T from 'three'
import {relief} from '../../relief.js'

// Cuatro materiales para todos los locales de la calle. Lo que está detrás del
// plano de la fachada (carpintería retranqueada e interior) se dibuja en su
// sitio, pero con la profundidad aplastada contra el muro: así hay fondo de
// verdad sin abrir huecos en el edificio que el juego ya tiene.
const PLANO=.062,APLASTE=.0118
const vertice=`
 attribute vec4 tono,oficio,vano;attribute vec2 trama;
 varying vec4 vTono,vOficio,vVano;varying vec2 vTrama;varying vec3 vL,vSitio;
 flat varying vec3 vOjo,vSol,vEje;flat varying vec4 vFicha;
 uniform vec3 haciaSol;
`
const fragmento=`
 varying vec4 vTono,vOficio,vVano;varying vec2 vTrama;varying vec3 vL,vSitio;
 flat varying vec3 vOjo,vSol,vEje;flat varying vec4 vFicha;
 uniform float noche;
 float azar(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.55);}
 float ruido(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(azar(i),azar(i+vec2(1,0)),f.x),mix(azar(i+vec2(0,1)),azar(i+vec2(1,1)),f.x),f.y);}
 void recorta(){
   if(vL.z<${PLANO}){
     vec3 h=vOjo+(vL-vOjo)*((${PLANO}-vOjo.z)/(vL.z-vOjo.z));
     if(vOjo.z<${PLANO}||abs(h.x)>vFicha.x||h.y<-.45||h.y>vFicha.y)discard;
   }
 }
 // La profundidad aplastada se calcula en cada punto. En los vértices arrastraba un
 // error mayor que lo que separa una pared de su cuadro, y de lejos se turnaban: el
 // escaparate parpadeaba. Así dos piezas pegadas empatan, y gana la última dibujada.
 uniform mat4 projectionMatrix;
 float hondura(float d){
   if(vL.z>=${PLANO})return gl_FragCoord.z;
   d*=mix((${PLANO}-vOjo.z)/(vL.z-vOjo.z),1.,${APLASTE});
   return .5-.5*projectionMatrix[2][2]+.5*projectionMatrix[3][2]/d;
 }
 // Sol que entra por el hueco: la sombra del dintel y de las jambas.
 float solVano(){
   if(vL.z>=${PLANO}||vVano.y<=vVano.x)return 1.;
   if(vSol.z<.03)return 0.;
   float t=(${PLANO}-vL.z)/vSol.z;
   vec2 q=vL.xy+vSol.xy*t;
   vec4 b=vec4((vVano.xy*2.-1.)*vFicha.x,vVano.zw*vFicha.y);
   float s=.012+.035*t;
   return smoothstep(-s,s,q.x-b.x)*smoothstep(-s,s,b.y-q.x)*smoothstep(-s,s,b.w-q.y)*step(b.z-.12,q.y);
 }
`
function comun(s,u){
 Object.assign(s.uniforms,{haciaSol:u.sol,noche:u.noche})
 s.vertexShader=vertice+s.vertexShader
   .replace('#include <project_vertex>',`
     #include <project_vertex>
     {
       vec3 U=normalize(batchingMatrix[0].xyz),V=normalize(batchingMatrix[2].xyz),O=batchingMatrix[3].xyz;
       vL=position*.001;vSitio=(batchingMatrix*vec4(position,1.)).xyz;
       vec3 c=cameraPosition-O;vOjo=vec3(dot(c,U),c.y,dot(c,V));vEje=U;
       vSol=vec3(dot(haciaSol,U),haciaSol.y,dot(haciaSol,V));
       vTono=tono;vOficio=oficio;vTrama=trama;vVano=vano;
       #ifdef USE_BATCHING_COLOR
         int lado=textureSize(batchingColorTexture,0).x,n=int(getIndirectIndex(gl_DrawID));
         vFicha=texelFetch(batchingColorTexture,ivec2(n%lado,n/lado),0);
       #else
         vFicha=vec4(20.,5.,1.,1.);
       #endif
       if(vL.z<${PLANO}){
         vec3 N=(viewMatrix*vec4(V,0.)).xyz,Q=(viewMatrix*vec4(O+V*${PLANO},1.)).xyz;
         float d=-dot(N,Q),W=gl_Position.w;
         float z=-(projectionMatrix[3][2]/d)*(N.x*(gl_Position.x+projectionMatrix[2][0]*W)/projectionMatrix[0][0]
           +N.y*(gl_Position.y+projectionMatrix[2][1]*W)/projectionMatrix[1][1]-N.z*W)-projectionMatrix[2][2]*W;
         gl_Position.z=mix(z,gl_Position.z,${APLASTE});
       }
     }`)
   // La sombra de lo retranqueado se consulta donde su rayo de sol cruza la fachada.
   .replace('#include <shadowmap_vertex>',`
     #if defined(USE_SHADOWMAP)
     if(vL.z<${PLANO}&&vSol.z>.03)worldPosition.xyz+=haciaSol*((${PLANO+.03}-vL.z)/vSol.z);
     #endif
     #include <shadowmap_vertex>`)
 const luces=T.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );','getDirectionalLightInfo( directionalLight, directLight );directLight.color*=porHueco;')
 s.fragmentShader=fragmento+s.fragmentShader
   .replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n recorta();gl_FragDepth=hondura(vViewPosition.z);float porHueco=solVano();')
   .replace('#include <color_fragment>','diffuseColor.rgb=pow(vTono.rgb,vec3(2.2));')
   .replace('#include <lights_fragment_begin>',luces)
}
const reflejos=`
 ${mapasDeLuz}
 #if defined(RE_IndirectDiffuse)&&defined(USE_ENVMAP)
   irradiance=irradiance*.5+mix(vec3(dot(iblIrradiance,vec3(.3,.59,.11))),iblIrradiance,.3)*.5;
   iblIrradiance=irradiance*.32;
 #endif`

export function oficios(maps,small,viva=null){
 const u={sol:{value:new T.Vector3(0,1,0)},noche:{value:0},abecedario:{value:null}}
 const nuevo=(nombre,m,parche)=>{
   m.name='Locales · '+nombre
   m.onBeforeCompile=s=>{comun(s,u);parche(s)}
   m.customProgramCacheKey=()=>'locales-'+nombre+(small?'-m':'')
   return m
 }
 // Obra: muro, zócalo, carpintería, rótulos, toldos y persianas. La clase de
 // cada pieza viaja en sus vértices.
 const obra=nuevo('obra',new T.MeshStandardMaterial({roughness:1,metalness:1}),s=>{
   s.fragmentShader=s.fragmentShader
     .replace('void main() {','float clase=0.;\nvoid main() {')
     .replace('diffuseColor.rgb=pow(vTono.rgb,vec3(2.2));',`
       clase=floor(vOficio.z*255.+.5);
       diffuseColor.rgb=pow(vTono.rgb,vec3(2.2));
       vec2 m=vTrama/400.;vec2 filo=fwidth(m);
       float lejos=length(vViewPosition),dato=floor(vOficio.w*255.+.5);
       float relieveMapa=0.,capa=0.,hendidura=0.;vec2 bisel=vec2(0.);
       if(clase<.5){
         // Pintura y revoco: aguas, chorreo bajo el rótulo y salpicado del suelo.
         float n=ruido(vSitio.xz*3.1+vSitio.y*vec2(1.7,2.3))*.6+ruido(m*vec2(13.,2.2))*.4;
         diffuseColor.rgb*=.9+.2*n;
         diffuseColor.rgb*=1.-.22*(1.-smoothstep(0.,.5,vL.y))*(.5+.7*n);
         relieveMapa=.45;
       }else if(clase<1.5){
         vec2 h=m/vec2(.25,.068),w=filo/vec2(.25,.068);h.x+=.5*mod(floor(h.y),2.);
         vec2 k=floor(h),t=abs(fract(h)-.5);
         float nitido=1.-smoothstep(.25,.8,w.y);
         float junta=max(smoothstep(.47-w.x,.485+w.x,t.x),smoothstep(.4-w.y,.445+w.y,t.y));
         diffuseColor.rgb*=mix(1.,.8+.38*azar(k),nitido);
         diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(.5,.45,.39),.55),mix(.2,junta,nitido));
         relieveMapa=.7;
       }else if(clase<2.5){
         // Aplacado: juntas del despiece medido en el dibujo (celda en trama).
         vec2 h=vTrama/200.,w=fwidth(h);
         if(dato>.5)h.x+=.5*mod(floor(h.y),2.);
         vec2 t=abs(fract(h)-.5),k=floor(h);
         float nitido=1.-smoothstep(.12,.5,max(w.x,w.y));
         hendidura=max(smoothstep(.486-w.x,.494+w.x,t.x),smoothstep(.478-w.y,.49+w.y,t.y))*nitido;
         float v=ruido(vSitio.zy*9.+k*7.)*.5+ruido(vSitio.xy*31.+k)*.5;
         diffuseColor.rgb*=(.9+.13*azar(k+3.))*(.9+.2*v)*(1.-.5*hendidura);
         diffuseColor.rgb*=1.-.16*(1.-smoothstep(0.,.4,vL.y));
         capa=5.;relieveMapa=.4;
       }else if(clase<3.5){
         vec2 v=dato>.5?m.yx:m;
         float g=ruido(vec2(v.x*85.,v.y*2.3)+vSitio.y*.1)*.55+ruido(vec2(v.x*230.,v.y*5.))*.45;
         float nudo=ruido(vec2(v.x*9.,v.y*1.1)+5.);
         diffuseColor.rgb*=mix(1.,.68+.5*g+.18*nudo,1.-smoothstep(9.,30.,lejos)*.6);
       }else if(clase<4.5){
         float p=m.y/.055,w=filo.y/.055,f=fract(p),nitido=1.-smoothstep(.3,.9,w);
         diffuseColor.rgb*=mix(.86,.62+.42*smoothstep(0.,.35,f)*(1.-smoothstep(.86,1.,f)*.5),nitido);
         bisel.y=(f-.5)*.9*nitido;
       }else if(clase>5.5&&clase<6.5){
         float hilo=.5+.5*sin(m.x*900.)*sin(m.y*900.);
         diffuseColor.rgb*=.93+.09*mix(.5,hilo,1.-smoothstep(1.5,5.,lejos))+.05*ruido(m*4.);
       }else if(clase>6.5&&clase<7.5){
         float v=ruido(m*150.)*.5+ruido(m*61.+9.)*.5;
         diffuseColor.rgb*=mix(1.,.72+.56*v,1.-smoothstep(5.,18.,lejos));
         diffuseColor.rgb*=1.-.2*(1.-smoothstep(0.,.25,vL.y));
       }else if(clase>14.5){
         // Mampostería de laja: piedras de lados rectos, cada una con su tono.
         vec2 q=m/vec2(.4,.27),b=floor(q),f=q-b,mr=vec2(0.),mg=vec2(0.);float md=9.,bd=9.;
         for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){
           vec2 g=vec2(i,j),r=g+.12+.76*vec2(azar(b+g),azar(b+g+31.7))-f;float d=dot(r,r);
           if(d<md){md=d;mr=r;mg=g;}
         }
         for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){
           if(i==0&&j==0)continue;
           vec2 g=mg+vec2(i,j),r=g+.12+.76*vec2(azar(b+g),azar(b+g+31.7))-f;
           bd=min(bd,dot(.5*(mr+r),normalize(r-mr)));
         }
         vec2 px=fwidth(q);float borde=max(px.x,px.y),nitido=1.-smoothstep(.22,.6,borde);
         hendidura=(1.-smoothstep(.02-borde*.5,.05+borde,bd))*nitido;
         diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.12,1.,.84),vec3(.9,.97,1.04),azar(b+mg+7.1))*(.72+.5*azar(b+mg))*(.88+.24*ruido(q*6.)),nitido);
         diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.45,.36),.7*hendidura);
         relieveMapa=.6;
       }else if(clase>8.5&&clase<9.5)diffuseColor.rgb*=.75+.5*ruido(vSitio.xz*31.+vSitio.y*17.);`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vOficio.x+hendidura*.2,.08,1.);')
     .replace('#include <metalnessmap_fragment>','float metalnessFactor=vOficio.y;')
     .replace('#include <normal_fragment_maps>',`
       #include <normal_fragment_maps>
       if(bisel.y!=0.)normal=normalize(normal+(viewMatrix*vec4(0.,1.,0.,0.)).xyz*bisel.y);`)
     .replace('#include <emissivemap_fragment>',`
       #include <emissivemap_fragment>
       if(clase>7.5&&clase<8.5)totalEmissiveRadiance+=diffuseColor.rgb*(.12+noche*vFicha.w*2.1);`)
     .replace('#include <lights_fragment_maps>',reflejos)
     .replace('#include <aomap_fragment>',`
       #include <aomap_fragment>
       reflectedLight.indirectDiffuse*=vTono.a;reflectedLight.indirectSpecular*=vTono.a;
       // La lona deja pasar algo de sol; el bajo de un local abierto recibe su luz.
       if(clase>5.5&&clase<6.5)reflectedLight.indirectDiffuse*=1.35;
       if(vL.z<${PLANO})totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.8,.56)*noche*vFicha.z*.22;
       // Baño de luz sobre el tablero del rótulo.
       else if(clase>4.5&&dato>254.)totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.86,.66)*noche*vFicha.w*.42;`)
   relief(s,maps,'vSitio','capa','relieveMapa')
 })
 // Interior: la luz de las lámparas va calculada en los vértices y la de la
 // calle entra por los vidrios. El sol usa la sombra del juego.
 const fondo=nuevo('fondo',new T.MeshLambertMaterial(),s=>{
   s.fragmentShader=s.fragmentShader
     .replace('void main() {','float clase=0.;\nvoid main() {')
     .replace('diffuseColor.rgb=pow(vTono.rgb,vec3(2.2));',`
       clase=floor(vOficio.z*255.+.5);
       diffuseColor.rgb=pow(vTono.rgb,vec3(2.2));
       vec2 m=vTrama/400.;float lejos=length(vL-vOjo),cerca=1.-smoothstep(5.,17.,lejos),dato=floor(vOficio.w*255.+.5);
       if(clase>9.5&&clase<10.5){
         // Género de estantería: cada trozo de la tira es un envase con su etiqueta.
         vec2 k=vec2(m.x/(.062+dato*.0011),m.y);
         float n=floor(k.x),f=fract(k.x),a=azar(vec2(n,dato+3.)),w=fwidth(k.x),nitido=1.-smoothstep(.35,1.1,w);
         vec3 otro=mix(diffuseColor.rgb*.42,vec3(.62,.55,.42),step(.62,a));
         diffuseColor.rgb=mix(diffuseColor.rgb,otro,step(.45,a)*nitido*.85);
         // Etiqueta clara a media altura en unos sí y en otros no.
         float franja=fract(m.y*5.3+a*3.);
         diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.8,.76,.66),diffuseColor.rgb*1.5,step(.5,fract(a*7.))),step(.5,fract(a*13.))*step(.32,franja)*step(franja,.62)*smoothstep(.12,.2,f)*smoothstep(.12,.2,1.-f)*nitido*cerca*.8);
         diffuseColor.rgb*=mix(.8,(.55+.6*smoothstep(0.,.16,f)*smoothstep(0.,.16,1.-f))*(.8+.4*azar(vec2(n,9.))),nitido);
       }else if(clase>13.5){
         // Botes, cajas y paquetes: cada uno con su alto; por encima se ve la balda.
         float ancho=.085+dato*.0011,n=floor(m.x/ancho),f=fract(m.x/ancho),a=azar(vec2(n,dato+3.)),b=azar(vec2(n,dato+17.)),w=fwidth(m.x/ancho),nitido=1.-smoothstep(.35,1.1,w);
         float alto=.1+.17*b,redondo=step(.55,a),borde=redondo*.02*pow(abs(f-.5)*2.,4.);
         vec3 c=diffuseColor.rgb;
         c=mix(c,mix(vec3(.6,.42,.24),vec3(.72,.72,.68),step(.5,fract(a*11.))),step(.5,fract(b*7.)));
         float y=m.y/alto,etiqueta=step(.28,y)*step(y,.72)*smoothstep(.06,.12,f)*smoothstep(.06,.12,1.-f);
         c=mix(c,mix(vec3(.82,.79,.7),diffuseColor.rgb*.5,step(.6,fract(b*13.))),etiqueta*.8*cerca);
         c=mix(c,c*.45,redondo*step(.86,y)*cerca);
         c*=mix(1.,.62+.5*sin(3.14159*clamp(f,0.,1.)),redondo);
         float fuera=max(step(alto-borde,m.y),step(.47,abs(f-.5)));
         diffuseColor.rgb=mix(mix(c,vec3(.16,.125,.09),fuera),mix(diffuseColor.rgb,vec3(.42,.36,.28),.5)*.62,1.-nitido);
       }else if(clase>10.5&&clase<11.5){
         vec2 t=m/(dato>.5?vec2(1.1,.16):vec2(.6)),w=fwidth(t),q=abs(fract(t)-.5);
         float junta=max(smoothstep(.48-w.x,.5,q.x),smoothstep(.48-w.y,.5,q.y))*(1.-smoothstep(.1,.5,max(w.x,w.y)));
         diffuseColor.rgb*=(.88+.2*azar(floor(t)))*(1.-.35*junta);
       }else if(clase>11.5&&clase<12.5)diffuseColor.rgb*=.9+.1*sin(m.x*70.+3.*sin(m.y*5.));
       else if(clase>2.5&&clase<3.5)diffuseColor.rgb*=mix(1.,.72+.5*ruido(vec2(m.x*4.,m.y*70.)),cerca);
       else if(clase>.5&&clase<1.5){vec2 t=m/vec2(.25,.068);t.x+=.5*mod(floor(t.y),2.);vec2 q=abs(fract(t)-.5);diffuseColor.rgb*=mix(.9,(.78+.36*azar(floor(t)))*(1.-.25*max(step(.47,q.x),step(.42,q.y))),cerca);}
       else if(clase>8.5&&clase<9.5)diffuseColor.rgb*=.7+.6*ruido(vL.xy*37.+vL.z*23.);`)
     .replace('#include <emissivemap_fragment>',`
       #include <emissivemap_fragment>
       diffuseColor.rgb*=.62+.75*diffuseColor.rgb;
       float abierto=vFicha.z,fuerza=mix(.58,1.4,noche)*mix(.1,1.,abierto);
       if(clase>7.5&&clase<8.5)totalEmissiveRadiance+=diffuseColor.rgb*mix(1.2,2.6,noche)*max(abierto,.08);
       else if(clase>12.5&&clase<13.5)totalEmissiveRadiance+=diffuseColor.rgb*(.55+.45*vTrama.y/400.)*mix(.7,1.2,noche)*max(abierto,.15);
       else totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.87,.69)*vOficio.y*2.2*fuerza;`)
     .replace('#include <aomap_fragment>',`
       #include <aomap_fragment>
       reflectedLight.indirectDiffuse*=vOficio.x*vTono.a;
       reflectedLight.directDiffuse*=.85;`)
 })
 const vidrio=nuevo('vidrio',new T.MeshStandardMaterial({color:'#050809',roughness:0,transparent:true,depthWrite:false}),s=>{
   reflejoVivo(s,viva)
   s.fragmentShader=s.fragmentShader
     .replace('diffuseColor.rgb=pow(vTono.rgb,vec3(2.2));','')
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=vOficio.x;')
     // Ninguna luna grande es del todo plana: el reflejo hace aguas suaves.
     .replace('#include <normal_fragment_maps>',`
       #include <normal_fragment_maps>
       vec2 q=vL.xy*vec2(1.3,.9)+vSitio.xz*.05;
       normal=normalize(normal+(viewMatrix*vec4(vEje,0.)).xyz*(ruido(q)-.5)*.02+(viewMatrix*vec4(0.,1.,0.,0.)).xyz*(ruido(q+17.)-.5)*.014);`)
     .replace('#include <opaque_fragment>',`
       float roce=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),4.);
       totalSpecular*=mix(4.,1.,roce);
       float cubre=clamp(mix(vTono.a,.9,roce)+dot(totalSpecular,vec3(.33))*1.25,0.,1.);
       outgoingLight=(pow(vTono.rgb,vec3(2.2))*(.12+.3*(1.-noche))*vTono.a+totalSpecular)/max(cubre,.05);
       diffuseColor.a=cubre;
       #include <opaque_fragment>`)
 })
 // Letras: un campo de distancias en un solo mapa. Cada letra tiene canto,
 // sombra sobre su tablero y, si está encendida, un halo.
 const letras=nuevo('letras',new T.MeshStandardMaterial({roughness:.45,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor}),s=>{
   s.uniforms.abecedario=u.abecedario
   s.fragmentShader='uniform sampler2D abecedario;\n'+s.fragmentShader
     .replace('diffuseColor.rgb=pow(vTono.rgb,vec3(2.2));',`
       diffuseColor.rgb=pow(vTono.rgb,vec3(2.2));
       float cobre=0.,sombra=0.,halo=0.,charco=0.;vec2 canto=vec2(0.);
       if(vOficio.w>.5){
         // Luz que un local abierto echa sobre la acera.
         vec2 q=vTrama*2.-1.;
         charco=pow(max(0.,1.-abs(q.x)),.8)*pow(max(0.,1.-vTrama.y),1.6)*vFicha.z*noche;
       }else{
         float grueso=vOficio.y*.2;
         vec2 dx=dFdx(vTrama),dy=dFdy(vTrama);
         // En el mapa la vertical crece hacia abajo.
         vec2 porMetro=vec2(length(vec2(dx.x,dy.x))/max(1e-6,length(vec2(dFdx(vL.x),dFdy(vL.x)))),-length(vec2(dx.y,dy.y))/max(1e-6,length(vec2(dFdx(vL.y),dFdy(vL.y)))));
         vec3 e=normalize(vOjo-vL);
         float d=textureGrad(abecedario,vTrama,dx,dy).r,w=clamp(length(vec2(dFdx(d),dFdy(d))),.01,.35);
         cobre=smoothstep(.5-w,.5+w,d);
         ${small?'':`
         if(grueso>.001&&length(vViewPosition)<26.){
           vec2 paso=clamp(-e.xy/max(e.z,.12),-3.,3.)*grueso*porMetro;
           for(int i=1;i<=9;i++){
             if(cobre>.5)break;
             float h=float(i)/9.;
             vec2 q=vTrama+paso*h;
             float v=textureGrad(abecedario,q,dx,dy).r;
             if(v>.5){
               vec2 t=.7/vec2(textureSize(abecedario,0));
               canto=normalize(vec2(textureGrad(abecedario,q-vec2(t.x,0.),dx,dy).r-textureGrad(abecedario,q+vec2(t.x,0.),dx,dy).r,textureGrad(abecedario,q+vec2(0.,t.y),dx,dy).r-textureGrad(abecedario,q-vec2(0.,t.y),dx,dy).r)+1e-5);
               cobre=1.;diffuseColor.rgb*=.62;
             }
           }
           vec2 base=vTrama+paso,luz=vSol.z>.05?clamp(vSol.xy/vSol.z,-1.6,1.6):vec2(0.,1.);
           sombra=smoothstep(.36,.6,textureGrad(abecedario,base+luz*grueso*porMetro,dx,dy).r)*.5+smoothstep(.2,.6,textureGrad(abecedario,base+vec2(0.,.4)*grueso*porMetro,dx,dy).r)*.22;
         }`}
         if(vOficio.z>.5)halo=smoothstep(.02,.5,d)*noche*vFicha.w;
       }`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=vOficio.x;')
     .replace('#include <normal_fragment_maps>',`
       #include <normal_fragment_maps>
       if(canto!=vec2(0.))normal=normalize((viewMatrix*vec4(vEje*canto.x+vec3(0.,canto.y,0.),0.)).xyz+normal*.25);`)
     .replace('#include <emissivemap_fragment>',`
       #include <emissivemap_fragment>
       if(vOficio.z>.5)totalEmissiveRadiance+=diffuseColor.rgb*(.1+noche*vFicha.w*1.7);
       else totalEmissiveRadiance+=diffuseColor.rgb*noche*vFicha.w*vOficio.z*1.4;`)
     .replace('#include <lights_fragment_maps>',reflejos)
     .replace('#include <aomap_fragment>','#include <aomap_fragment>\n reflectedLight.indirectDiffuse*=vTono.a;reflectedLight.indirectSpecular*=vTono.a;')
     .replace('#include <opaque_fragment>',`
       float cubre=max(cobre,sombra*(1.-.55*noche));
       outgoingLight=outgoingLight*cobre;
       vec3 resplandor=pow(vTono.rgb,vec3(2.2))*halo*(1.-cobre)*.16+vec3(1.,.72,.42)*charco*.2;
       diffuseColor.a=cubre;
       #include <opaque_fragment>
       gl_FragColor.rgb+=resplandor;`)
     .replace('#include <fog_fragment>',`
       #ifdef USE_FOG
         float niebla=1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);
         gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor*gl_FragColor.a,niebla);
       #endif`)
 })
 const lote={obra,fondo,vidrio,letras}
 return {lote,u,ambiente(textura){for(const m of [obra,vidrio,letras]){
   if(m.envMap!==textura){if(!m.envMap!==!textura)m.needsUpdate=true;m.envMap=textura}
   m.envMapIntensity=m===vidrio?1.5:1
 }}}
}
