import * as T from 'three'

// Material único de toda la gente. Piel, tela, pelo y calzado se pintan por la
// posición en reposo: nitidez a cualquier distancia y sin imágenes.
const lote=`
 #ifndef GL_ANGLE_multi_draw
 #define gl_DrawID _gl_DrawID
 uniform int _gl_DrawID;
 #endif
 uniform highp sampler2D batchingTexture;
 uniform highp usampler2D batchingIdTexture;
 uniform highp sampler2D huesos;
 attribute vec4 huesoI;attribute vec4 huesoP;attribute vec2 extra;
 int piezaGente(){int n=textureSize(batchingIdTexture,0).x;return int(texelFetch(batchingIdTexture,ivec2(gl_DrawID%n,gl_DrawID/n),0).r);}
 vec4 fichaGente(int i,int k){int n=textureSize(batchingTexture,0).x,j=i*4+k;return texelFetch(batchingTexture,ivec2(j%n,j/n),0);}
 mat4 pielGente(int fila){
   mat3x4 m=mat3x4(0.);
   for(int k=0;k<4;k++){
     float w=huesoP[k];if(w<=0.)continue;
     int x=int(huesoI[k]+.5)*3;
     m+=w*mat3x4(texelFetch(huesos,ivec2(x,fila),0),texelFetch(huesos,ivec2(x+1,fila),0),texelFetch(huesos,ivec2(x+2,fila),0));
   }
   return transpose(mat4(m[0],m[1],m[2],vec4(0.,0.,0.,1.)));
 }
`
const enlace=`
 int piezaG=piezaGente();
 vec4 fichaG=fichaGente(piezaG,0);
 mat4 batchingMatrix=pielGente(int(fichaG.x+.5));
`
export function materialGente(uniforms){
 const mat=new T.MeshStandardMaterial({color:0xffffff,roughness:.85,metalness:0,side:T.DoubleSide})
 mat.name='Gente'
 const comun=shader=>{
   Object.assign(shader.uniforms,uniforms)
   shader.vertexShader=shader.vertexShader.replace('#include <batching_pars_vertex>',lote).replace('#include <batching_vertex>',enlace)
 }
 mat.onBeforeCompile=shader=>{
   comun(shader)
   shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
     varying vec3 vReposo;varying vec2 vExtra;flat varying float vMat;flat varying vec4 vF0;flat varying vec4 vF1;flat varying vec4 vF2;flat varying vec4 vF3;`)
     .replace('#include <begin_vertex>',`#include <begin_vertex>
     // La cintura queda por dentro de la camisa.
     if(abs(materia-4.)<.5)transformed-=objectNormal*(fichaG.z>3.5?.020*smoothstep(.74,.84,position.y):.022*smoothstep(.85,.94,position.y));
     // Bajo la falda, el muslo no llega a asomar por la tela.
     if(materia<.5&&fichaG.z>3.5&&fichaG.z<4.5)transformed-=objectNormal*.042*smoothstep(.41,.48,position.y)*step(position.y,1.);
     vReposo=position;vExtra=extra;vMat=materia;vF0=fichaG;vF1=fichaGente(piezaG,1);vF2=fichaGente(piezaG,2);vF3=fichaGente(piezaG,3);`)
     .replace('attribute vec2 extra;','attribute vec2 extra;attribute float materia;')
   shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\n'+pintar)
     .replace('#include <color_fragment>',`
       float asperezaG=.85,alturaG=0.,brilloG=0.;
       vec3 pielLuzG=vec3(0.);
       float lejosG=length(vViewPosition);
       diffuseColor.rgb=pintaGente(asperezaG,alturaG,pielLuzG,lejosG);
       float sombraG=vExtra.x;
       if(!gl_FrontFacing){diffuseColor.rgb*=.42;sombraG*=.35;}`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=asperezaG;')
     .replace('#include <normal_fragment_maps>',`
       if(lejosG<16.){
         vec3 px=dFdx(vViewPosition),py=dFdy(vViewPosition);
         vec3 r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);
         vec3 gr=sign(det)*(dFdx(alturaG)*r1+dFdy(alturaG)*r2);
         vec3 nn=abs(det)*normal+gr*smoothstep(16.,7.,lejosG);
         if(dot(nn,nn)>1e-20)normal=normalize(nn);
       }`)
     .replace('#include <aomap_fragment>',`
       float oG=mix(1.,sombraG,.95);
       reflectedLight.indirectDiffuse*=oG*mix(vec3(1.),vec3(1.06,.98,.95),1.-oG);
       reflectedLight.directDiffuse*=mix(.45,1.,smoothstep(.1,.62,sombraG));
       reflectedLight.indirectSpecular*=oG*oG;reflectedLight.directSpecular*=smoothstep(.2,.7,sombraG);
       reflectedLight.indirectDiffuse+=pielLuzG*reflectedLight.directDiffuse;`)
 }
 mat.customProgramCacheKey=()=>'gente'
 const fondo=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide})
 fondo.onBeforeCompile=comun;fondo.customProgramCacheKey=()=>'gente-fondo'
 return {mat,fondo}
}

const pintar=`
 varying vec3 vReposo;varying vec2 vExtra;flat varying float vMat;flat varying vec4 vF0;flat varying vec4 vF1;flat varying vec4 vF2;flat varying vec4 vF3;
 uniform float relojGente;
 float azarG(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float ruidoG(vec3 x){
   vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
   return mix(mix(mix(azarG(i),azarG(i+vec3(1,0,0)),f.x),mix(azarG(i+vec3(0,1,0)),azarG(i+vec3(1,1,0)),f.x),f.y),
     mix(mix(azarG(i+vec3(0,0,1)),azarG(i+vec3(1,0,1)),f.x),mix(azarG(i+vec3(0,1,1)),azarG(i+vec3(1,1,1)),f.x),f.y),f.z);
 }
 // Línea suave de medio ancho w a distancia d, sin parpadeo al alejarse.
 float rayaG(float d,float w){float a=fwidth(d)*.75+1e-5;return (1.-smoothstep(w-a,w+a,abs(d)))*min(1.,w/a*1.4);}
 float zonaG(float d){float a=fwidth(d)*.8+1e-5;return smoothstep(-a,a,d);}
 float lineaPelo(float y){
   return y<.06?mix(.05,.040,clamp((y-.03)/.03,0.,1.)):y<.088?mix(.040,-.004,(y-.06)/.028):y<.12?mix(-.004,-.036,(y-.088)/.032):y<.155?mix(-.036,-.052,(y-.12)/.035):y<.178?mix(-.052,-.092,(y-.155)/.023):mix(-.092,-.15,(y-.178)/.01);
 }
 vec3 pielG(vec3 tono,vec3 p,inout float asp,inout float h){
   float n=ruidoG(p*46.),m=ruidoG(p*190.);
   asp=.56+.10*n;h+=(ruidoG(p*700.)-.5)*.00005;
   return tono*(.95+.08*n+.04*m);
 }
 vec3 pintaGente(inout float asp,inout float h,inout vec3 luz,float lejos){
   vec3 p=vReposo,c=vF1.rgb;float semilla=vF0.y,ao=vExtra.x;int m=int(vMat+.5);
   float cerca=smoothstep(14.,5.,lejos);
   if(m==0){
     vec3 t=vF3.rgb;luz=vec3(.05,.014,.007);
     c=pielG(t,p,asp,h);
     float tipo=vF0.z;
     if(tipo>.5&&tipo<1.5){
       float k=vF3.a;vec3 q=(p-vec3(0.,1.535,-.012)*k)/k;vec2 a=vec2(abs(q.x),q.y);
       float cara=smoothstep(-.03,-.055,q.z),edad=vF2.a,barba=vF1.a;vec3 pelo=vF1.rgb;
       // Sangre bajo la piel: nariz, mejillas y orejas.
       float rojo=.55*exp(-dot((a-vec2(.043,.074))/vec2(.017,.014),(a-vec2(.043,.074))/vec2(.017,.014)))*cara+.6*exp(-dot((q.xy-vec2(0.,.079))/.011,(q.xy-vec2(0.,.079))/.011))*cara+.5*smoothstep(.074,.08,a.x);
       c=mix(c,c*vec3(1.10,.80,.76),rojo);
       c*=1.-.16*cara*exp(-dot((a-vec2(.0305,.099))/vec2(.015,.0055),(a-vec2(.0305,.099))/vec2(.015,.0055)))*(1.+edad);
       // Barba: de sombra de un día a barba corta.
       float bz=smoothstep(.070,.058,q.y-.035*smoothstep(.03,.062,a.x)-.045*smoothstep(.058,.068,a.x))*smoothstep(.012,-.012,q.z)*smoothstep(-.012,.004,q.y+.25*(q.z+.06));
       bz*=1.-.85*exp(-dot((q.xy-vec2(0.,.0495))/vec2(.021,.0065),(q.xy-vec2(0.,.0495))/vec2(.021,.0065)));
       float bn=ruidoG(q*vec3(1500.,700.,1500.));
       c=mix(c,mix(c*.62,pelo,.72)*(.75+.5*bn),clamp(bz*barba*(.55+.75*bn),0.,1.));h+=bz*barba*bn*.0003;
       // Labios.
       vec2 l=vec2(a.x,q.y-.0500);float arco=1.-(l.x/.0243)*(l.x/.0243);
       float alto=l.y>0.?.0062*arco+.0008*sin(l.x*300.)*step(l.x,.01):.0078*arco;
       float labio=zonaG((alto-abs(l.y))*.8)*step(0.,arco)*cara;
       vec3 tl=mix(c*vec3(.86,.62,.60),vF2.rgb,.55);c=mix(c,tl,labio*.8);asp=mix(asp,.38,labio);
       c*=1.-.62*rayaG(l.y+.0002-.0012*(l.x/.024)*(l.x/.024),.0008)*step(l.x,.0245)*cara;
       // Cejas.
       float cy=.1262+.0046*smoothstep(.010,.040,a.x)-.0062*smoothstep(.040,.054,a.x);
       float ce=zonaG(.0030*smoothstep(.056,.030,a.x)*smoothstep(.0085,.014,a.x)+.0004-abs(q.y-cy))*step(.0095,a.x)*step(a.x,.056)*cara;
       c=mix(c,pelo*.8,ce*(.62+.38*ruidoG(q*vec3(700.,240.,240.))));
       // Ojos: abertura de los párpados, blanco, iris, pupila, brillo y pestañas.
       vec2 o=vec2(a.x-.0315,q.y-.1113-.055*(a.x-.0315));float u=o.x/.0138;
       float par=max(0.,1.-u*u);float ciclo=fract(relojGente*.21+semilla*7.);float cierra=smoothstep(.018,.009,abs(ciclo-.5));
       float arriba=.0047*pow(par,.62)*(1.-cierra)*(1.-.22*edad),abajo=-.0036*pow(par,.8);
       float ojo=zonaG(min(arriba-o.y,o.y-abajo))*step(abs(u),1.)*cara;
       float mira=(sin(relojGente*.37+semilla*40.)+sin(relojGente*.91+semilla*17.))*.0008;
       vec2 io=vec2(q.x-sign(q.x)*.0312-mira,o.y-.0006);float ri=length(io);
       vec3 globo=vec3(.72,.70,.67)*(.72+.28*smoothstep(1.,.3,abs(u)))*(1.-.4*smoothstep(arriba-.0022,arriba,o.y));
       vec3 iris=mix(vec3(.16,.085,.045),mix(vec3(.20,.24,.19),vec3(.17,.26,.33),step(.5,fract(semilla*13.))),step(.72,fract(semilla*5.)));
       globo=mix(globo,iris*(.6+.7*smoothstep(.0058,.002,ri)),zonaG(.0058-ri));globo*=1.-.95*zonaG(.0024-ri);
       globo+=.75*zonaG(.0010-length(io-vec2(.0016,.0018)));
       c=mix(c,globo,ojo);asp=mix(asp,.18,ojo);
       c*=1.-.80*rayaG(o.y-arriba-.0006,.0011+.0004*step(.96,k)*0.)*step(abs(u),1.04)*cara;
       c*=1.-.30*rayaG(o.y-abajo,.0005)*step(abs(u),.95)*cara;
       c*=1.-.30*rayaG(o.y-arriba-.0036,.0006)*step(abs(u),1.)*cara;
       // Arrugas suaves con la edad.
       h-=edad*cara*.0005*(smoothstep(.5,1.,sin((q.y+.003*sin(q.x*40.))*640.))*smoothstep(.140,.150,q.y)*smoothstep(.175,.165,q.y));
       // Bajo el pelo, el cuero cabelludo toma su color.
       float cu=smoothstep(-.005,.009,q.z-lineaPelo(q.y)+.010*(ruidoG(vec3(q.x*260.,q.y*260.,q.z*60.))-.5)-.012*exp(-pow((a.x-.050)/.016,2.))*smoothstep(.14,.16,q.y))*smoothstep(.024,.036,q.y)*step(vF0.w,.5);
       c=mix(c,pelo*.75,cu);luz*=1.-cu;
     }else{
       if(lejos<2.6){
         // De cerca: moteado, venas, poros y vello del antebrazo.
         float ce=smoothstep(2.6,1.2,lejos),al=.581*abs(p.x)-.814*p.y,tr=.814*abs(p.x)+.581*p.y;
         float mo=ruidoG(p*vec3(95.,70.,95.)),gr=ruidoG(p*20.+5.);
         c*=mix(vec3(1.),mix(vec3(1.03,.96,.93),vec3(.98,1.01,1.),smoothstep(.25,.75,mo)),.75*ce);
         c*=1.+.16*ce*(gr-.5);
         float ve=1.-smoothstep(.0,.17,abs(ruidoG(vec3(tr*62.,al*13.,p.z*62.)+2.)-.5));
         ve*=smoothstep(.45,.65,ruidoG(p*17.+8.))*ce;ve*=ve*step(p.y,1.27)*smoothstep(.72,.80,p.y);h+=.0005*ve;c*=mix(vec3(1.),vec3(.94,.98,1.),ve*.6);
         float po=ruidoG(p*1150.);h+=(po-.5)*.00016*ce;c*=1.+.05*(po-.5)*ce;asp-=.06*ce*ruidoG(p*420.);
         float ve2=ruidoG(vec3(tr*1500.+al*260.,al*150.,p.z*1500.));
         c*=1.-.13*ce*smoothstep(.55,.95,ve2)*smoothstep(1.27,1.15,p.y)*smoothstep(.86,.93,p.y);
       }
       // Uñas y nudillos quedan en la luz propia; un poco más rojiza la mano.
       c=mix(c,c*vec3(1.05,.90,.86),.35*smoothstep(1.02,.86,p.y)*step(.3,abs(p.x)));
     }
   }else if(m==1){
     vec3 w=p+.004*vec3(ruidoG(p*31.),ruidoG(p*27.+4.),ruidoG(p*29.+9.));float s=ruidoG(vec3(w.x*900.,w.y*70.,w.z*330.)),g=ruidoG(vec3(w.x*210.,w.y*18.,w.z*90.));
     c*=(.72+.34*s)*(.78+.44*g);c*=mix(.55,1.,smoothstep(.25,.85,ao));
     asp=.46+.2*s;h+=(s-.5)*.0007*cerca+(g-.5)*.0016;
   }else if(m==2||m==3){
     int dib=m==2?int(vF0.w+.5):0;if(m==3)c=vF2.rgb;
     float manga=step(.183,abs(p.x)+.12*(1.40-p.y)*step(p.y,1.40));float alt=mix(p.y,1.45-(.581*(abs(p.x)-.182)-.814*(p.y-1.425)),manga);vec2 u=vec2(mix(p.x,p.z+.03,manga)+p.z*.7*(1.-manga),alt);
     c*=1.-.22*rayaG(abs(p.x)+.12*(1.40-p.y)*step(p.y,1.40)-.183,.0014)*cerca*step(1.27,p.y);
     if(dib==1){float f=fract(alt/.034);c=mix(c,vF2.rgb,zonaG(.17-abs(f-.5)));}
     else if(dib==2){float f=fract(u.x/.013);c=mix(c,vF2.rgb,.75*zonaG(.13-abs(f-.5)));}
     else if(dib==3){float f=zonaG(.2-abs(fract(u.x/.042)-.5)),g=zonaG(.2-abs(fract(alt/.042)-.5));c=mix(c,vF2.rgb,.42*f+.42*g);}
     else if(dib==4){
       vec3 r=vec3(p.xy,p.z*.8)/.046;vec3 i=floor(r),f=fract(r)-.5;float z=azarG(i+3.);
       vec3 d=f-(vec3(azarG(i+7.),azarG(i+11.),azarG(i+19.))-.5)*.45;float an=atan(d.y,d.x+d.z);float ra=length(d);
       float fl=zonaG(.23+.07*cos(an*5.+z*6.)-ra)*step(.35,z);c=mix(c,vF2.rgb,fl*.85);c=mix(c,vF2.rgb*vec3(1.1,.8,.35),fl*zonaG(.07-ra));
     }else if(dib==5)c*=.86+.30*ruidoG(vec3(p.x*700.,p.y*240.,p.z*700.));
     else if(dib==6){float f=zonaG(.026-abs(p.y-1.285))*(1.-manga);c=mix(c,vF2.rgb,f*.9);}
     // Dobladillos cosidos y trama de punto.
     float b=vExtra.y*.05;c*=1.-.24*rayaG(b-.017,.0011)*cerca;h-=.0007*rayaG(b-.017,.0016)*cerca;
     float n=ruidoG(p*38.),t=ruidoG(vec3(p.x*620.,p.y*620.,p.z*620.));
     c*=.93+.10*n+.06*(t-.5)*cerca;asp=.9;h+=(t-.5)*.00035*cerca+(ruidoG(p*vec3(26.,15.,26.))-.5)*.006;
     c*=mix(.80,1.,smoothstep(.3,.9,ao));
   }else if(m==4){
     float dib=vF0.w,b=vExtra.y*.05;float tr=ruidoG(vec3(p.x*900.,p.y*160.,p.z*900.)),n=ruidoG(vec3(p.x*30.,p.y*9.,p.z*30.));
     if(dib>.5){ // vaquero
       float g=smoothstep(.50,.66,p.y)*smoothstep(.88,.72,p.y)*smoothstep(.02,-.05,p.z);
       c=mix(c,mix(c,vec3(.42,.48,.55),.4),.36*g+.2*n*g);c*=.82+.36*tr*mix(.35,1.,cerca)+.10*(n-.5);
       float cad=abs(p.x)-(.092+.024*(.915-p.y)/.42);float cost=min(abs(p.z-.004)+step(0.,-cad),1.);
       c*=1.-.34*rayaG(p.z-.004,.0022)*step(.02,cad)*cerca;h-=.0012*rayaG(p.z-.004,.003)*step(.02,cad);
       vec3 hilo=vec3(.52,.36,.17);
       c=mix(c,hilo,.55*rayaG(p.z+.004,.0008)*step(.02,cad)*cerca*step(.4,fract(p.y*170.)));
       // Bolsillos.
       if(p.z<0.){float a=abs(p.x);float r=length(vec2(a-.155,p.y-.995))-.075;float bo=rayaG(r,.0011)*step(.90,p.y)*step(p.y,.985);c=mix(c*(1.-.4*rayaG(r+.004,.003)*step(.90,p.y)*step(p.y,.985)*cerca),hilo,.5*bo*cerca);
         float br=rayaG(p.x-.004-.012*smoothstep(.93,.86,p.y),.001)*step(.87,p.y);c=mix(c,hilo,.35*br*cerca);}
       else{vec2 d=abs(vec2(abs(p.x)-.082,p.y-.900+.0*p.x))-vec2(.052,.060);float r=max(d.x,d.y-.35*(.05-abs(abs(p.x)-.082))*step(p.y,.9));float bo=rayaG(r,.0010)+rayaG(r+.007,.0008);c=mix(c,hilo,.5*min(bo,1.)*cerca);c*=1.-.25*rayaG(r-.002,.002)*cerca;h+=.0016*zonaG(-r);}
       asp=.92;
     }else{c*=.93+.10*n+.08*(tr-.5)*cerca;asp=.88;
       if(vF0.z>2.5&&vF0.z<3.5&&p.z<-.02&&p.y>.1)h+=.0022*rayaG(abs(p.x)-.105,.006)*step(.02,vF2.a);
     }
     c*=1.-.26*rayaG(b-.022,.0012)*cerca;h-=.0008*rayaG(b-.022,.002)*cerca;h+=(tr-.5)*.0004*cerca+(ruidoG(p*vec3(22.,13.,22.))-.5)*.007;
     c*=mix(.78,1.,smoothstep(.3,.9,ao));
   }else if(m==5){
     c=vF2.rgb;float n=ruidoG(p*120.);c*=.9+.16*n;asp=vF0.z>2.5?.42:.72;h+=(n-.5)*.0008*cerca;
     if(vF0.z>1.5&&vF0.z<2.5){ // zapatilla: cordones y puntera
       float x=abs(abs(p.x)-.116);float z=p.z;float f=step(x,.017)*step(z,-.006)*step(-.092,z)*step(.045,p.y);
       c=mix(c,vec3(.78),f*zonaG(.28-abs(fract(z/.013+x*14.)-.5))*cerca);c*=1.-.22*rayaG(z+.112+x*.5,.0012)*cerca;c*=1.-.2*rayaG(z-.018-x*.3,.0012)*cerca;
     }
   }else if(m==6){
     float t=vF0.z;c=t<2.5?vec3(.66,.65,.62):t<3.5?vec3(.045,.035,.03):vec3(.30,.19,.11);asp=.8;
     c*=.86+.2*ruidoG(p*90.);if(t<2.5)c*=1.-.25*rayaG(p.y-.017,.0012)*cerca;c=mix(c,vec3(.16,.14,.12),.35*smoothstep(.012,.0,p.y));
   }else if(m==7){
     if(vF0.z>6.5){ // guante: punto elástico, ribete y costura
       c=vF1.rgb;float b=vExtra.y*.05,t=ruidoG(p*vec3(1300.,1000.,1300.)),n=ruidoG(p*60.);asp=.88;
       c*=.82+.22*n+.26*(t-.5)*cerca;h+=(t-.5)*.00022*cerca+(n-.5)*.0008;
       c=mix(c,c*1.55+.008,.55*zonaG(.0034-b));c*=1.-.45*rayaG(b-.0042,.0007)*cerca;h-=.0006*rayaG(b-.0042,.001)*cerca;
       c*=mix(.72,1.,smoothstep(.25,.85,ao));
     }else if(vF0.z>4.5){c=vF1.rgb;float n=ruidoG(p*70.);c*=.88+.2*n;asp=.78;h+=(ruidoG(p*600.)-.5)*.0004*cerca+(n-.5)*.0015;
       if(vF0.z>5.5){c*=1.-.35*rayaG(p.y-1.30,.0016)*cerca;c*=1.-.35*rayaG(p.y-1.215,.0014)*step(.24,p.z)*cerca;c=mix(c,vF2.rgb,.8*zonaG(.018-abs(p.y-1.10))*zonaG(.032-abs(p.x))*step(.27,p.z));}
     }else{c=vec3(.10,.055,.032);asp=.5;c=mix(c,vec3(.62,.6,.55),zonaG(.017-abs(p.x))*zonaG(abs(p.x)-.011+.02*zonaG(abs(p.y-.985)-.011))*step(p.z,0.)*step(abs(p.y-.985),.015));}
   }else if(m==8){c=vF1.rgb;asp=.14;}
   else{c=vF1.rgb;asp=.35;}
   return max(c,vec3(.002));
 }
`
