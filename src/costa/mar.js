import * as T from 'three'
import {airGLSL} from '../sky.js'
import {shelfTexture,shelf} from '../groynes.js'
import {waveTexture,alcanceGLSL} from './olas.js'

// El mar se dibuja detrás de lo opaco y delante de lo demás transparente. En el
// último palmo deja ver la arena, y así la orilla no es un corte.
export function materialDelMar(sky,shore,sencillo=false){
 const mat=new T.ShaderMaterial({
   uniforms:{...sky,waves:{value:waveTexture(sencillo)},bottomMap:{value:shelfTexture(shore)},extent:{value:new T.Vector4(...shelf)}},
   defines:sencillo?{SENCILLO:''}:{},
   side:T.DoubleSide,transparent:true,
   vertexShader:`varying vec3 p;varying float u;
     void main(){
       p=position;u=uv.x-3.;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,
   fragmentShader:airGLSL+alcanceGLSL+`
    varying vec3 p; varying float u;
    uniform sampler2D waves,bottomMap;
    uniform vec4 extent;
    void main(){
      vec3 toEye=cameraPosition-p;
      float lejos=length(toEye);
      vec3 eye=toEye/lejos;
      float t=time;
      vec2 xy=p.xz;
      // Distancia a la arena y a la escollera, en metros. Va en raíz para
      // tener más detalle cerca de la orilla.
      vec2 enCarta=(xy-extent.xy)/extent.zw;
      vec2 borde=min(enCarta,1.-enCarta)*extent.zw;
      float dentro=smoothstep(0.,14.,min(borde.x,borde.y));
      vec2 carta=texture2D(bottomMap,enCarta).rg;carta*=carta*170.;
      float roca=mix(180.,carta.y,dentro);
      float orilla=mix(u,min(u,carta.x),dentro*smoothstep(2.,11.,u));
      float marea=orilla+alcance(xy.y,t);
      if(marea<0.)discard;

      // Rizo, ola corta y mar de fondo, cada uno con su rumbo.
      vec3 racha=texture2D(vapour,xy*.0061+vec2(.0011,.0006)*t).rgb;
      vec4 fondo=texture2D(waves,mat2(.0091,-.0043,.0043,.0091)*xy+vec2(.0125,.0031)*t);
      vec4 ola=texture2D(waves,xy*.049+vec2(.031,.007)*t);
      float cerca=1.-smoothstep(14.,120.,lejos),medio=1.-smoothstep(90.,700.,lejos);
      #ifdef SENCILLO
        vec4 rizo=vec4(.5);
      #else
        vec4 rizo=texture2D(waves,mat2(.187,.096,-.096,.187)*xy+vec2(.052,-.021)*t);
      #endif
      float viento=.55+.9*racha.r;
      // De lejos se apagan: si no, se ve cómo se repite la lámina.
      float alto=1.-smoothstep(220.,1500.,lejos);
      vec2 pend=(fondo.xy-.5)*.2*mix(.12,1.,alto)+(ola.xy-.5)*.34*viento*mix(.08,1.,medio)+(rizo.xy-.5)*.3*viento*cerca;
      pend+=(racha.rg-.5)*.1*(1.-alto);

      // La ola entra hacia la arena, se levanta al perder fondo y rompe a tramos.
      float tramo=.5+.5*sin(xy.y*.047+1.7*sin(xy.y*.019)+t*.07);
      float fase=orilla*(.62+.17*exp(-orilla*.06))+t*.92+1.5*sin(xy.y*.031)+3.*(racha.g-.5)+1.3*(ola.z-.5);
      float seno=sin(fase),cresta=.5+.5*seno;cresta*=cresta*cresta;
      float somera=exp(-max(0.,orilla)*.045);
      pend.x+=.17*cos(fase)*somera*(.55+.6*tramo);
      vec3 normal=normalize(vec3(pend.x,1.,pend.y));

      // Fondo: arena que se va cubriendo, con rodales oscuros de hierba.
      float hondo=max(.0,marea)*.052+max(0.,orilla-26.)*.021+max(0.,u-150.)*.016;
      hondo*=.86+.3*racha.b;
      vec3 arena=vec3(.66,.545,.345);
      float hierba=smoothstep(.55,.72,racha.r*.6+racha.g*.4+.1*(fondo.z-.5))*smoothstep(26.,64.,orilla);
      arena*=1.-.62*hierba;
      arena*=mix(1.,.62,(1.-smoothstep(2.,8.,roca)));
      #ifndef SENCILLO
        // La luz que baila en el fondo cuando hay poca agua.
        float baile=rizo.w*rizo.w+.55*ola.w*ola.w;
        arena*=1.+.62*(baile-.32)*cerca*exp(-hondo*.8)*smoothstep(.06,.4,hondo)*day;
      #endif
      vec3 paso=exp(-hondo*vec3(1.12,.2,.215));
      vec3 agua=mix(vec3(.012,.3,.345),vec3(.006,.082,.178),smoothstep(1.2,8.,hondo));
      vec3 cuerpo=arena*paso+agua*(1.-paso);
      cuerpo*=.86+.22*mix(racha.b,fondo.z,alto)+.16*mix(.5,ola.z,medio);
      // Al trasluz la cresta se aclara.
      cuerpo+=vec3(.012,.085,.075)*cresta*somera*smoothstep(3.,9.,orilla);
      cuerpo*=mix(vec3(.06,.085,.15),vec3(.8,.93,.98),day)*mix(vec3(1.),sunTint,gold*.62);

      // De lejos se ven las caras de las olas, no el espejo: el reflejo sube.
      vec3 refl=reflect(-eye,normal);
      refl.y=abs(refl.y)+.16*(1.-cerca)*(1.-eye.y);
      refl=normalize(refl);
      float cara=clamp(dot(normal,eye),0.,1.);
      float fres=.022+.98*pow(1.-cara,5.);
      fres=min(fres,mix(.52,.8,cerca));
      vec3 cielo=air(refl);
      #ifndef SENCILLO
        vec3 nube=texture2D(vapour,refl.xz/(refl.y+.09)*vec2(.163,.237)+vec2(.00067,-.00023)*t).rgb;
        float tapa=smoothstep(.47,.66,nube.r*.62+nube.g*.38)*smoothstep(.03,.2,refl.y);
        cielo=mix(cielo,mix(vec3(.026,.037,.074),mix(vec3(.9,.93,.97),vec3(1.,.55,.36),gold),day),tapa*.55);
      #endif
      vec3 col=mix(cuerpo,cielo,fres);
      vec3 astro=day>.38?sunDir:moonDir;
      float brillo=clamp(dot(normal,normalize(eye+astro)),0.,1.);
      vec3 luz=mix(vec3(.3,.4,.62),sunTint*3.1,day);
      col+=luz*(pow(brillo,mix(190.,620.,cerca))*(.34+.8*cerca)+.05*pow(brillo,38.))*smoothstep(.015,.083,astro.y);

      // Espuma: la que rompe, la que queda detrás y la del borde.
      float malla=mix(ola.w,rizo.w,.55*cerca);
      #ifdef SENCILLO
        malla=ola.w;
      #endif
      float rompe=smoothstep(.36,.92,cresta+.5*(malla-.42)+.34*(tramo-.62))*smoothstep(1.2,4.,marea)*(1.-smoothstep(10.,24.,orilla+9.*racha.g));
      float estela=max(0.,cos(fase-.5))*(1.-smoothstep(4.,17.,orilla))*.62*tramo;
      float manto=smoothstep(.42,.86,malla+.3*estela)*estela;
      float filo=1.-smoothstep(.05,.24+.5*malla,marea);
      float resaca=smoothstep(.4,.8,malla)*(1.-smoothstep(.3,2.3+1.5*tramo,marea))*.8;
      float espuma=max(max(rompe*(.12+1.15*malla),manto*.8),max(filo*.92,resaca));
      float golpe=.5+.5*sin(roca*1.5-t*1.3+racha.r*9.+xy.y*.3);
      float bate=1.-smoothstep(1.9,3.7+2.3*golpe,roca+1.7*(malla-.4));
      espuma=max(espuma,bate*smoothstep(.34,.86,malla+.3*golpe)*(.45+.5*golpe));
      vec3 blanco=mix(vec3(.05,.07,.115),mix(vec3(.86,.91,.93),sunTint*.86,gold*.6),day)*(.84+.2*malla);
      col=mix(col,blanco,clamp(espuma,0.,.96));

      vec3 linea=air(normalize(vec3(-eye.x,.001,-eye.z)));
      col=mix(col,linea,smoothstep(900.,10700.,lejos));
      // Un dedo de agua clara sobre la arena, y la espuma siempre se ve.
      float velo=max(smoothstep(-.05,1.15,marea)*.93+.07*step(1.15,marea),clamp(espuma*1.05,0.,1.));
      gl_FragColor=vec4(col,velo);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 })
 mat.forceSinglePass=true
 return mat
}
