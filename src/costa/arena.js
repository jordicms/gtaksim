import * as T from 'three'
import {random,lineX} from '../geo.js'
import {alcanceGLSL} from './olas.js'
import {unaSubida} from '../unaSubida.js'

// Arena pisada. Rojo y verde, inclinación; azul, claridad; alfa, la pasada del
// tractor que limpia: el peine y las dos rodadas. Una lámina, 4 × 4 metros.
const LADO=512,METROS=4
export function pixelesArena(n=LADO){
 const r=random(9157),h=new Float32Array(n*n),t=new Float32Array(n*n),q=n/METROS
 const en=(x,y)=>((y%n+n)%n)*n+(x%n+n)%n
 // Ondas suaves del viento y montículos, con ciclos enteros para que case.
 const ondas=Array.from({length:26},(_,i)=>{
   const c=2+Math.floor(r()*(i<9?5:22)),a=r()*Math.PI*2
   return [Math.round(Math.cos(a)*c),Math.round(Math.sin(a)*c),r()*7,(i<9?.021:.0065)*(.5+r())]
 })
 const seno=Float32Array.from({length:n},(_,i)=>Math.sin(2*Math.PI*i/n))
 for(const [u,v,f,peso] of ondas){
   const d=Math.round(f*n/7)
   for(let y=0;y<n;y++)for(let x=0;x<n;x++)h[y*n+x]+=peso*seno[((x*u+y*v+d)%n+n)%n]
 }
 // Un hoyo con su reborde. `a` lo orienta; ancho y largo en metros.
 function hoyo(cx,cy,ancho,largo,a,fondo){
   const R=Math.ceil(largo*q*1.7),c=Math.cos(a),s=Math.sin(a)
   for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){
     const u=(x*c+y*s)/(ancho*q),v=(y*c-x*s)/(largo*q),d=u*u+v*v
     if(d>2.8)continue
     const k=en(Math.round(cx*q)+x,Math.round(cy*q)+y)
     h[k]+=d<1?-fondo*(1-d)*(1-d*.3):fondo*.34*Math.sin(Math.PI*(d-1)/1.8)
     if(d<1)t[k]-=.16*(1-d)
   }
 }
 // Restos de pisadas viejas y varias personas que cruzan descalzas.
 for(let i=0;i<150;i++)hoyo(r()*METROS,r()*METROS,.05+r()*.06,.07+r()*.09,r()*6.3,.006+r()*.012)
 for(let i=0;i<7;i++){
   let x=r()*METROS,y=r()*METROS,a=r()*6.3
   for(let j=0;j<7;j++){
     const lado=j%2?1:-1
     x+=-Math.sin(a)*.62;y+=Math.cos(a)*.62;a+=(r()-.5)*.16
     const px=x+Math.cos(a)*.085*lado,py=y+Math.sin(a)*.085*lado,g=a+lado*.13
     hoyo(px-Math.sin(g)*.055,py+Math.cos(g)*.055,.048,.066,g,.02)
     hoyo(px+Math.sin(g)*.07,py-Math.cos(g)*.07,.036,.045,g,.024)
   }
 }
 for(let k=0;k<n*n;k++)t[k]+=(r()+r()-1)*.15
 for(let i=0;i<900;i++){const k=en(Math.floor(r()*n),Math.floor(r()*n)),c=r()<.6?.35:-.4;t[k]+=c;t[en(k%n+1,Math.floor(k/n))]+=c*.6}
 const out=new Uint8Array(n*n*4),byte=v=>Math.max(0,Math.min(255,Math.round(v)))
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const k=y*n+x,i=k*4
   out[i]=byte(128+(h[en(x+1,y)]-h[en(x-1,y)])*q*.5*150)
   out[i+1]=byte(128+(h[en(x,y+1)]-h[en(x,y-1)])*q*.5*150)
   out[i+2]=byte(128+t[k]*96+h[k]*620)
   // Peine: púas cada 8 cm. Rodadas de 28 cm con su dibujo en espiga.
   const m=x/n*METROS,z=y/n*METROS
   let a=.5+.17*Math.sin(m*Math.PI*2/.08+.7*Math.sin(z*Math.PI)+.3*Math.sin(z*Math.PI*3.5))
   for(const c of [1.15,2.85]){
     const d=Math.abs(m-c)
     if(d<.17){
       const taco=Math.sin((z+(m>c?1:-1)*(m-c)*.6)*Math.PI*2/.125)
       a=d>.14?.72:.3+.2*(taco>.1?1:0)
     }
   }
   out[i+3]=byte((a+(r()-.5)*.09)*255)
 }
 return out
}
function lamina(){
 const t=unaSubida(new T.DataTexture(pixelesArena(),LADO,LADO),pixelesArena)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true
 t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=8
 t.needsUpdate=true
 return t
}
// Las pasadas del tractor siguen la costa sin copiar cada quiebro: cada punto
// guarda lo que dista de una orilla suavizada.
export function pasadas(geometria,shore){
 const {position}=geometria.attributes,z0=-4300,paso=20,n=520
 const cruda=Array.from({length:n},(_,i)=>lineX(shore,z0+i*paso))
 let suave=cruda
 for(let v=0;v<3;v++)suave=suave.map((_,i)=>{
   let s=0
   for(let j=-3;j<=3;j++)s+=suave[Math.max(0,Math.min(n-1,i+j))]
   return s/7
 })
 const dist=new Float32Array(position.count)
 for(let i=0;i<position.count;i++){
   const u=Math.max(0,Math.min(n-1.001,(position.getZ(i)-z0)/paso)),j=Math.floor(u)
   const cos=paso/Math.hypot(paso,suave[j+1]-suave[j])
   dist[i]=(suave[j]+(suave[j+1]-suave[j])*(u-j)-position.getX(i))*cos
 }
 geometria.setAttribute('pasada',new T.BufferAttribute(dist,1))
}

export function materialDeArena(material,sky,sencillo){
 const pisada=lamina()
 material.defines={...material.defines,...(sencillo?{SENCILLO:''}:{})}
 material.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{seaTime:sky.time,sandNoise:sky.vapour,pisada:{value:pisada},
     cieloAlto:sky.skyTop,cieloBajo:sky.skyEdge,solArena:sky.sunDir,tinteSol:sky.sunTint,diaArena:sky.day})
   shader.vertexShader='attribute float pasada;varying vec4 playa;varying float altura;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     playa=vec4(position.x,position.z,position.y<-.122?23.:23.-uv.x,pasada);altura=position.y;
   `)
   shader.fragmentShader=`varying vec4 playa;varying float altura;
     uniform sampler2D sandNoise,pisada;uniform float seaTime,diaArena;
     uniform vec3 cieloAlto,cieloBajo,solArena,tinteSol;
     ${alcanceGLSL}
   `+shader.fragmentShader
     .replace('#include <map_fragment>',`
       vec2 p=playa.xy;
       float tierra=playa.z,lejosA=length(vViewPosition);
       vec3 dunas=texture2D(sandNoise,p*.021).rgb;
       vec4 pisa=texture2D(pisada,p*.25);
       #ifndef SENCILLO
         // Otra vez girada y a otra escala, para que no se note que se repite.
         vec4 pisa2=texture2D(pisada,mat2(.113,.071,-.071,.113)*p+.37);
         float mezcla=smoothstep(.35,.65,dunas.g+.3*(dunas.b-.5));
         pisa=mix(pisa,pisa2,mezcla*.8);
       #endif
       float cercaA=1.-smoothstep(25.,110.,lejosA);
       // Mojada: donde llega el agua, y la que acaba de retirarse brilla.
       float marea=alcance(p.y,seaTime)-tierra;
       float mojada=1.-smoothstep(1.9,4.4,tierra+1.3*(dunas.g-.5)+.25*(pisa.b-.5));
       float lamida=smoothstep(-1.5,-.05,marea);
       // La limpieza pasa entre la orilla y el paseo, por franjas de 4 m.
       float ruta=playa.w+1.1*(dunas.r-.5);
       float zona=smoothstep(6.5,8.,ruta)*(1.-smoothstep(36.,46.,ruta+14.*(dunas.g-.5)));
       zona*=smoothstep(.36,.5,dunas.g*.6+dunas.r*.4)*step(5.,tierra);
       float peine=texture2D(pisada,vec2(ruta,p.y)*.25).a;
       float borde=smoothstep(1.55,1.95,abs(mod(ruta,4.)-2.));
       #ifdef SENCILLO
         // El grano ya lo pone la pisada: una lectura menos en el móvil.
         vec3 sampledDiffuseColor=vec3(.84,.65,.36);
       #else
         vec3 sampledDiffuseColor=texture2D(map,p*.62).rgb;
       #endif
       float claro=(pisa.b-.5)*mix(.72,.32,mojada)*(1.-.45*zona);
       float rastro=zona*((peine-.5)*.62*(.35+.65*cercaA)-.09*borde*cercaA+.05*step(4.,mod(ruta,8.)));
       diffuseColor.rgb*=sampledDiffuseColor*vec3(.985,.965,.94)*(.86+.2*dunas.g+.1*dunas.b+claro+rastro);
       // Hilera de algas secas y conchas donde se quedó la última marea alta.
       float hilera=exp(-pow((tierra-5.1-1.6*(dunas.r-.5)-.35*sin(p.y*.37))/.42,2.));
       diffuseColor.rgb*=1.-hilera*.42*smoothstep(.5,.66,pisa.b*.55+dunas.b*.5)*(1.-mojada);
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.47,.45,.455),mojada);
     `)
     .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
       vec2 pendA=(pisa.rg-.5)*mix(.9,.45,zona)*(1.-.93*mojada)*cercaA;
       normal=normalize(normal-(viewMatrix*vec4(pendA.x,0.,pendA.y,0.)).xyz);
     `)
     .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
       // La arena empapada hace de espejo turbio del cielo.
       if(mojada>.01){
       vec3 ojoA=normalize((vec4(vViewPosition,0.)*viewMatrix).xyz);
       float rasante=pow(1.-clamp(ojoA.y,0.,1.),4.);
       float espejo=mojada*(.05+.62*rasante)*(.3+.7*lamida);
       vec3 rebote=reflect(-ojoA,normalize(vec3((pisa.r-.5)*.05,1.,(pisa.g-.5)*.05)));
       vec3 cieloA=mix(cieloBajo,cieloAlto,pow(clamp(rebote.y,0.,1.),.53));
       diffuseColor.rgb*=1.-espejo*.8;
       totalEmissiveRadiance+=cieloA*espejo+tinteSol*diaArena*mojada*(.2+.8*lamida)*.5*pow(max(0.,dot(rebote,solArena)),60.);
       }
     `)
 }
 return material
}
