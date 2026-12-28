import {deCerca} from '../../reflejoCerca.js'
import * as T from 'three'

// Pintura, lunas, faros, llantas y matrículas en un solo material. El mapa trae
// el brillo, dónde hay pintura y dónde metal; el color de cada coche va aparte.
const ficha=`
 #ifndef GL_ANGLE_multi_draw
 #define gl_DrawID _gl_DrawID
 uniform int _gl_DrawID;
 #endif
 uniform highp sampler2D batchingTexture;
 uniform highp usampler2D batchingIdTexture;
 attribute vec2 claseCoche;
 int numeroCoche(){int n=textureSize(batchingIdTexture,0).x;return int(texelFetch(batchingIdTexture,ivec2(gl_DrawID%n,gl_DrawID/n),0).r);}
 vec4 fichaCoche(int i,int k){int n=textureSize(batchingTexture,0).x,j=i*8+k;return texelFetch(batchingTexture,ivec2(j%n,j/n),0);}
`
const matriz=`
 int nCoche=numeroCoche();
 mat4 batchingMatrix=transpose(mat4(fichaCoche(nCoche,0),fichaCoche(nCoche,1),fichaCoche(nCoche,2),vec4(0.,0.,0.,1.)));
`
// Los mismos golpes que los coches de siempre: delante, detrás y a los lados.
const golpes=`
 vec4 golpeC=fichaCoche(nCoche,5);
 if(golpeC!=vec4(0.)){
   vec4 centroC=fichaCoche(nCoche,6);
   vec2 dC=vec2(centroC.x,-1.),tC=vec2(centroC.y,1.),iC=vec2(-1.,centroC.z),eC=vec2(1.,centroC.w),mC=vec2(.84,2.1);
   vec4 hondo=golpeC*max(vec4(0.),1.-vec4(length(position.xz-dC*mC),length(position.xz-tC*mC),length(position.xz-iC*mC),length(position.xz-eC*mC))/1.85);
   vHundido=min(1.,dot(hondo,vec4(1.)));
   transformed.xz-=(dC*hondo.x+tC*hondo.y+iC*hondo.z+eC*hondo.w)*vec2(.47,.88);
   transformed.y+=vHundido*(.19+.13*sin(position.z*12.+position.x*9.));
 }
`
export function materialCoches(uniforms){
 const comun=shader=>{
   Object.assign(shader.uniforms,uniforms)
   shader.vertexShader=shader.vertexShader.replace('#include <batching_pars_vertex>',ficha+'varying float vHundido;').replace('#include <batching_vertex>',matriz+'vHundido=0.;')
     .replace('#include <begin_vertex>','#include <begin_vertex>\n'+golpes)
 }
 const hacer=luna=>{
   const mat=new T.MeshStandardMaterial({color:0xffffff,roughness:.4,metalness:0,side:T.DoubleSide,transparent:luna,depthWrite:!luna,forceSinglePass:true})
   mat.name=luna?'Lunas de coche':'Coches'
   mat.onBeforeCompile=shader=>{
     comun(shader)
     shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
       flat varying float vClase;varying float vHueco;varying vec3 vSitioC;varying vec2 vMapaC;flat varying vec4 vTinte;flat varying vec4 vLuces;`)
       .replace('#include <begin_vertex>',`#include <begin_vertex>
       vClase=claseCoche.x;vHueco=claseCoche.y/254.;vSitioC=position;vMapaC=uv;vTinte=fichaCoche(nCoche,3);vLuces=fichaCoche(nCoche,4);
       // Una de las cuatro matrículas del mapa.
       if(vClase>11.5)vMapaC.y=.5+(uv.y-.5)*.25+vLuces.w*.0625;`)
     shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
       flat varying float vClase;varying float vHueco,vHundido;varying vec3 vSitioC;varying vec2 vMapaC;flat varying vec4 vTinte;flat varying vec4 vLuces;
       uniform sampler2D laminaCoches;uniform samplerCube street;uniform float sheen,night;uniform vec3 skyTop,skyEdge;
       // Lo que refleja la chapa: la calle de verdad si está capturada; si no, suelo, casas y cielo.
       vec3 calleC(vec3 r,float borroso){
         vec3 cielo=mix(skyEdge,skyTop,sqrt(clamp(r.y,0.,1.)));
         vec3 suelo=vec3(.12,.113,.10)*(1.-night*.88),casas=vec3(.36,.32,.27)*(1.-night*.9);
         vec3 f=mix(suelo,casas,smoothstep(-.05-borroso,.03+borroso,r.y));
         f=mix(f,cielo,smoothstep(.16-borroso,.36+borroso,r.y));
         return sheen>0.?mix(f,textureCube(street,r).rgb,sheen*${deCerca}):f;
       }`)
       .replace('#include <color_fragment>',`
         int claseC=int(vClase+.5);
         vec3 baseC=vec3(.03),emiteC=vec3(0.);float asperoC=.8,metalC=0.,espejoC=.03,pinturaC=0.;
         ${luna?`
         baseC=vec3(.006,.008,.009);asperoC=.06;espejoC=.07;`:`
         vec3 mapaC=vec3(0.);
         if(claseC==0||claseC>=2&&claseC<=6||claseC==12)mapaC=texture2D(laminaCoches,vMapaC).rgb;
         float b=vMapaC.x+vMapaC.y<.0005?.55:mapaC.r*mapaC.r;
         if(claseC==0){pinturaC=mapaC.g;metalC=mapaC.b*(1.-pinturaC);baseC=mix(vec3(b),vTinte.rgb*b,pinturaC);asperoC=mix(mix(.72,.2,metalC),.3,pinturaC);espejoC=mix(.02,.05,pinturaC);}
         else if(claseC==1){baseC=vec3(.008,.010,.011);asperoC=.07;espejoC=.08;}
         else if(claseC==2){baseC=vec3(b)*.9;asperoC=.12;espejoC=.06;emiteC=vec3(1.,.93,.8)*vLuces.x*(.25+b);}
         else if(claseC==3){baseC=vec3(.52,.012,.012)*(.35+b);asperoC=.15;espejoC=.05;emiteC=vec3(.9,.012,.01)*vLuces.y*(.25+b)*.55;}
         else if(claseC==4){baseC=vec3(.75,.27,.02)*(.35+b);asperoC=.15;espejoC=.05;emiteC=vec3(1.,.36,.02)*(abs(vLuces.z)>3.5||vSitioC.x*vLuces.z>0.?abs(vLuces.z):0.)*.6;}
         else if(claseC==5){baseC=vec3(b)*.8;asperoC=.15;espejoC=.05;}
         else if(claseC==6){metalC=mapaC.b;baseC=vec3(mix(b*.8,b*1.1,metalC));asperoC=mix(.88,.36,metalC);espejoC=.02;}
         else if(claseC==7){
           pinturaC=1.;baseC=vTinte.rgb*(.25+.75*vHueco);asperoC=.3;espejoC=.05;
           // La furgoneta no trae juntas: puertas, portón corredero y puertas de atrás.
           vec3 sC=vSitioC+vec3(0.,.07,0.);float lado=step(.72,abs(sC.x)),junta=1.;
           #define JUNTA(d) junta=min(junta,smoothstep(.003,.003+max(.004,fwidth(d)*1.2),abs(d)));
           if(lado>.5&&sC.z<1.2){
             if(sC.y>.52&&sC.y<1.72){JUNTA(sC.z+.22)}
             if(sC.y>.52&&sC.y<1.78){JUNTA(sC.z-.92)}
             if(sC.z>-1.0&&sC.z<.92){JUNTA(sC.y-.52)}
             if(sC.z>-.22){JUNTA(sC.y-1.18)}
           }else if(sC.z>1.7&&abs(sC.x)<.5){JUNTA(sC.x)}
           baseC*=mix(.16,1.,junta);
         }
         else if(claseC==8){baseC=vec3(.022)*(.2+.8*vHueco);asperoC=.7;}
         else if(claseC==9){baseC=vec3(.012);asperoC=.9;espejoC=.01;}
         else if(claseC==10){baseC=vec3(.30)*(.4+.6*vHueco);metalC=.5;asperoC=.42;}
         else if(claseC==11)baseC=vec3(.006);
         else if(claseC==12){baseC=mapaC.g>.5?vec3(.01,.04,.3):vec3(b*.75);asperoC=.45;}
         // Polvo de los bajos.
         float polvoC=(1.-smoothstep(.12,.62,vSitioC.y))*(claseC==6||claseC==9||claseC==10?.10:.22);
         baseC=mix(baseC,vec3(.17,.15,.125),polvoC);asperoC=mix(asperoC,.9,polvoC);espejoC*=1.-polvoC;
         baseC*=1.-vHundido*.7;`}
         diffuseColor.rgb=baseC;`)
       .replace('#include <roughnessmap_fragment>','float roughnessFactor=asperoC;')
       .replace('#include <metalnessmap_fragment>','float metalnessFactor=metalC*.6;')
       .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=emiteC;')
       .replace('#include <opaque_fragment>',`
         vec3 miraC=normalize(vViewPosition);
         float cantoC=pow(1.-saturate(dot(normal,miraC)),5.);
         float reflejaC=mix(espejoC+(1.-espejoC)*cantoC*(claseC==1||pinturaC>.5||${luna}?.75:.18),.55+.4*cantoC,metalC);
         vec3 rebotaC=calleC(inverseTransformDirection(reflect(-miraC,normal),viewMatrix),asperoC*.3);
         outgoingLight=outgoingLight*(1.-reflejaC*(1.-metalC))+rebotaC*reflejaC*mix(vec3(1.),vec3(.95),metalC)*(1.-vHundido*.6);
         ${luna?'diffuseColor.a=clamp(.62+reflejaC,0.,1.);':''}
         #include <opaque_fragment>`)
   }
   mat.customProgramCacheKey=()=>luna?'coches-luna':'coches'
   return mat
 }
 const fondo=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide})
 fondo.onBeforeCompile=comun;fondo.customProgramCacheKey=()=>'coches-fondo'
 return {chapa:hacer(false),luna:hacer(true),fondo}
}
