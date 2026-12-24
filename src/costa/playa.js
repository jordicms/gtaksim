import * as T from 'three'
import {box,tube,ball,cone,Surface,tau} from '../art.js'
import {soilPixels} from '../terrain.js'

// Materiales de lo que hay en la playa. La forma y el sitio los sigue poniendo
// cada módulo; aquí la caja lisa pasa a ser madera, pintura, metal o lona.
let ruido
const elRuido=()=>{
 if(ruido)return ruido
 ruido=new T.DataTexture(soilPixels(128),128,128)
 ruido.wrapS=ruido.wrapT=T.RepeatWrapping;ruido.generateMipmaps=true
 ruido.minFilter=T.LinearMipmapLinearFilter;ruido.magFilter=T.LinearFilter;ruido.needsUpdate=true
 return ruido
}
const pinta={
 // La veta sigue el lado largo de cada tabla. El sol y la sal la agrisan.
 madera:`
   vec3 n=abs(caraP);
   vec2 veta=tallaP.x>max(tallaP.y,tallaP.z)?vec2(metroP.x,n.y>n.z?metroP.z:metroP.y):tallaP.z>tallaP.y?vec2(metroP.z,n.y>n.x?metroP.x:metroP.y):vec2(metroP.y,n.z>n.x?metroP.x:metroP.z);
   veta+=quienP*vec2(3.1,7.7);
   vec3 v1=texture2D(ruidoP,veta*vec2(.16,3.1)).rgb,v2=texture2D(ruidoP,veta*vec2(.05,.61)+.4).rgb;
   float raya=v1.r*.6+v1.g*.4;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.5,.2)))*vec3(1.09,1.02,.93),.34+.3*v2.g);
   diffuseColor.rgb*=.6+.78*raya+.16*(v2.r-.5);
   relieveP=vec3((raya-.5)*.5);`,
 pintada:`
   vec3 v1=texture2D(ruidoP,metroP.zy*.33*pesoP.x+metroP.xz*.33*pesoP.y+metroP.xy*.33*pesoP.z+quienP).rgb;
   float chorro=texture2D(ruidoP,vec2((metroP.x+metroP.z)*.9,metroP.y*.09)+quienP).g;
   diffuseColor.rgb*=.9+.13*v1.g+.1*(chorro-.5);
   // La arena que salta con el viento se queda abajo.
   float pie=(1.-smoothstep(0.,.42,metroP.y+tallaP.y*.5+.3*(v1.r-.5)))*step(2.,tallaP.y);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.49,.31),pie*.42);`,
 metal:`
   vec3 v1=texture2D(ruidoP,vec2((metroP.x+metroP.z)*2.,metroP.y*.25)+quienP).rgb;
   diffuseColor.rgb*=.8+.3*v1.g;`,
 // Tela: trama, costuras por el color de la pieza y rayas en las toallas.
 lona:`
   vec3 v1=texture2D(ruidoP,metroP.xz*.9+metroP.y+quienP).rgb;
   float trama=sin(metroP.x*420.)*sin(metroP.z*420.)*(1.-smoothstep(2.,7.,length(vViewPosition)));
   diffuseColor.rgb*=.88+.2*v1.g+.05*trama;
   relieveP=(v1-.5)*.35;`,
 toalla:`
   vec3 v1=texture2D(ruidoP,metroP.xz*.8+quienP).rgb;
   float largoT=abs(metroP.x)/(tallaP.x*.5);
   float raya=quienP.x<.5?step(.5,fract(metroP.z*4.5)):step(.72,largoT)*step(largoT,.8)+step(.86,largoT)*step(largoT,.9);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.83,.76),raya*.85)*(.8+.34*v1.g);
   relieveP=(v1-.5)*.9;`
}
const brillo={metal:[1.1,40],pintada:[.16,22]}
function material(clase,colorea){
 const m=new T.MeshLambertMaterial({vertexColors:colorea,side:clase==='lona'||clase==='toalla'?T.DoubleSide:T.FrontSide})
 m.name='Playa '+clase
 m.customProgramCacheKey=()=>'playa-'+clase
 m.onBeforeCompile=s=>{
   s.uniforms.ruidoP={value:elRuido()}
   s.vertexShader='varying vec3 metroP,tallaP,caraP;varying vec2 quienP;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     mat4 posP=modelMatrix;
     #ifdef USE_INSTANCING
       posP=modelMatrix*instanceMatrix;
     #endif
     tallaP=vec3(length(posP[0].xyz),length(posP[1].xyz),length(posP[2].xyz));
     metroP=position*tallaP;caraP=normal;quienP=fract(posP[3].xz*vec2(.731,.417));`)
   s.fragmentShader='varying vec3 metroP,tallaP,caraP;varying vec2 quienP;uniform sampler2D ruidoP;\n'+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec3 relieveP=vec3(0.);
     vec3 pesoP=abs(caraP);pesoP/=pesoP.x+pesoP.y+pesoP.z;
     ${pinta[clase]}`)
   .replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
     normal=normalize(normal+(viewMatrix*vec4(relieveP,0.)).xyz);`)
   .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
     #if NUM_DIR_LIGHTS > 0
       ${clase==='lona'?`// El sol atraviesa la tela y la enciende por debajo.
       reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*max(0.,-dot(normal,directionalLights[0].direction))*.17;`:''}
       ${brillo[clase]?`reflectedLight.directDiffuse+=directionalLights[0].color*${brillo[clase][0].toFixed(2)}*pow(max(0.,dot(normal,normalize(directionalLights[0].direction+normalize(vViewPosition)))),${brillo[clase][1].toFixed(1)});`:''}
     #endif`)
 }
 return m
}
const guardados={}
const de=(clase,colorea=false)=>guardados[clase+colorea]??=material(clase,colorea)
export function vestida(forma,clase,colorea=false){
 const g=forma.clone();g.name='Playa.'+clase;g.userData={}
 Object.defineProperty(g.userData,'finishMaterial',{enumerable:true,configurable:true,get:()=>de(clase,colorea)})
 return g
}
const armario=new Map()
const prenda=(forma,clase)=>{
 const k=clase+forma.id
 if(!armario.has(k))armario.set(k,vestida(forma,clase))
 return armario.get(k)
}
// Qué es cada pieza lo dice su color: los marrones son madera y los grises, metal.
const tinte=new T.Color(),hsl={}
export function clasePlaya(color){
 tinte.set(color).getHSL(hsl,T.SRGBColorSpace)
 if(hsl.h>.045&&hsl.h<.125&&hsl.s>.17&&hsl.s<.62&&hsl.l<.83)return 'madera'
 if(hsl.s<.2&&hsl.l>.35&&hsl.l<.79)return 'metal'
 return 'pintada'
}
// Envuelve a `local` o `place` de un módulo de playa.
const viste=(forma,color)=>forma===box||forma===tube||forma===ball?prenda(forma,clasePlaya(color)):forma
export const vestir=pon=>(p,forma,color,...resto)=>pon(p,viste(forma,color),color,...resto)
export const vestirSitio=pon=>(forma,color,...resto)=>pon(viste(forma,color),color,...resto)

// Sombrilla de ocho varillas: la tela cuelga entre ellas y acaba en faldón.
export function toldoSombrilla(claro,vivo){
 const s=new Surface(),n=8
 const p=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r]
 for(let i=0;i<n;i++){
   const c=i%2?claro:vivo,a=tau*i/n,b=tau*(i+1)/n,m=(a+b)/2,k=Math.cos(Math.PI/n)
   const A=p(a,.55,.29),B=p(b,.55,.29),M=p(m,.55*k,.262)
   const E=p(a,1,0),F=p(b,1,0),G=p(m,k*.985,-.045)
   s.tri([0,.44,0],M,A,c);s.tri([0,.44,0],B,M,c)
   s.quad(A,M,G,E,c);s.quad(M,B,F,G,c)
   const f=.075
   s.tri(E,G,p(m,k*.97,-.045-f*1.5),c);s.tri(E,p(m,k*.97,-.045-f*1.5),p(a,.99,-f),c)
   s.tri(G,F,p(b,.99,-f),c);s.tri(G,p(b,.99,-f),p(m,k*.97,-.045-f*1.5),c)
   // Varilla.
   const w=.011,q=(r,y,d)=>{const [x,,z]=p(a,r,0);return [x-Math.sin(a)*d,y,z+Math.cos(a)*d]}
   s.quad(q(.02,.405,-w),q(.02,.405,w),q(.97,-.02,w),q(.97,-.02,-w),'#d8d8d2')
 }
 return vestida(s.geometry(),'lona',true)
}
// Toalla tendida, de un metro por uno, que no queda plana del todo.
function toallaTendida(){
 const g=new T.PlaneGeometry(1,1,7,4).rotateX(-Math.PI/2),p=g.attributes.position
 for(let i=0;i<p.count;i++){
   const x=p.getX(i),z=p.getZ(i),borde=Math.max(Math.abs(x),Math.abs(z))*2
   p.setY(i,.32+.2*Math.sin(x*9+z*5)+.16*Math.sin(z*11-x*4)-(borde>.98?.45:0))
 }
 g.computeVertexNormals()
 return vestida(g,'toalla')
}
let piezas
export const toalla=()=>(piezas??={toalla:toallaTendida(),toldos:new Map()}).toalla
export function sombrilla(vivo,claro='#fbf7ea'){
 toalla()
 const k=vivo+claro
 if(!piezas.toldos.has(k))piezas.toldos.set(k,toldoSombrilla(claro,vivo))
 return piezas.toldos.get(k)
}
const TELAS=['#d8516c','#3f7fb4','#e8a43c','#3f9a92','#c9603f','#7a6fb0']
// Un sitio de playa: sombrilla, una o dos toallas y lo que se trae de casa.
// `i` da la variedad; no gasta el azar de quien llama.
export function puesto(add,vivo,x,z,i){
 const claro=i%3?'#fbf7ea':vivo,giro=i*2.399
 add(tube,'#ece7da',x,1.06,z,.021,2.2,.021)
 add(sombrilla(vivo,claro),0xffffff,x,1.93,z,1.12,1,1.12,giro,(i%5-2)*.022,(i%7-3)*.016)
 add(prenda(ball,'pintada'),vivo,x,2.4,z,.03,.05,.03)
 const dos=i%4!==0
 for(const k of dos?[-1,1]:[1]){
   const u=x+1.05+.1*(i%3),w=z+k*.52
   add(toalla(),TELAS[(i*3+k+7)%6],u,.028,w,1.82,.06,.88,(i%5-2)*.07+k*.04)
 }
 if(i%2)add(prenda(box,'pintada'),TELAS[(i+2)%6],x-.5,.17,z+.36,.42,.31,.27,giro)
 else add(prenda(ball,'lona'),TELAS[(i+4)%6],x-.42,.13,z-.4,.24,.17,.17,giro)
}
// Tablones que llevan años al sol, con arena que se cuela y se queda encima.
export function tarima(mesh){
 if(!mesh)return
 mesh.material.customProgramCacheKey=()=>'playa-tarima'
 mesh.material.onBeforeCompile=s=>{
   s.uniforms.ruidoP={value:elRuido()}
   s.vertexShader='varying vec3 lugarT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n lugarT=position;')
   s.fragmentShader='varying vec3 lugarT;uniform sampler2D ruidoP;\n'+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec3 anchoT=texture2D(ruidoP,lugarT.xz*.043).rgb,finoT=texture2D(ruidoP,lugarT.xz*.47).rgb;
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.5,.2)))*vec3(1.1,1.03,.93),.3+.35*anchoT.g)*(.87+.24*finoT.g);
     float arenaT=smoothstep(.5,.72,anchoT.r*.62+finoT.r*.38);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.55,.36)*(.8+.4*finoT.b),arenaT*.72);`)
 }
}
