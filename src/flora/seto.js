import * as T from 'three'
import {random} from '../geo.js'
import {lamina} from './lamina.js'

// Follaje continuo para lo que se dibuja macizo: setos recortados y bolas de
// arbusto. Mismas caras que una caja o una bola lisas; la hoja va en metros.
const LADO=256,METROS=.85
function hojarasca(c,w,h){
 const r=random(2207)
 c.fillStyle='#3d3d38';c.fillRect(0,0,w,h)
 for(const [n,luz] of [[520,38],[560,62],[430,86]])for(let i=0;i<n;i++){
   const x=r()*w,y=r()*h,a=r()*6.283,l=13+9*r(),g=l*.4,q=luz*(.8+.32*r())
   c.fillStyle=`rgb(${q*2.4|0} ${q*2.5|0} ${q*2.05|0})`
   // Se repite por los bordes: la lámina casa consigo misma.
   for(const u of [x-w,x,x+w])for(const v of [y-h,y,y+h]){
     if(u<-l||u>w+l||v<-l||v>h+l)continue
     const X=Math.cos(a)*l,Y=Math.sin(a)*l,sx=-Math.sin(a)*g,sy=Math.cos(a)*g
     c.beginPath();c.moveTo(u,v);c.quadraticCurveTo(u+X*.45+sx,v+Y*.45+sy,u+X,v+Y);c.quadraticCurveTo(u+X*.45-sx,v+Y*.45-sy,u,v);c.fill()
   }
 }
}
let material
function materialDeSeto(){
 if(material)return material
 const hoja=lamina(hojarasca,LADO);hoja.wrapS=hoja.wrapT=T.RepeatWrapping
 material=new T.MeshLambertMaterial();material.name='Seto macizo';material.userData.sharedBlock=true
 material.customProgramCacheKey=()=>'flora-seto'
 material.onBeforeCompile=s=>{
   s.uniforms.hojaS={value:hoja}
   s.vertexShader='varying vec3 lugarS,rumboS;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     mat4 posS=modelMatrix;
     #ifdef USE_INSTANCING
       posS=modelMatrix*instanceMatrix;
     #endif
     lugarS=(posS*vec4(position,1.)).xyz;rumboS=normalize(transpose(inverse(mat3(posS)))*normal);`)
   s.fragmentShader='varying vec3 lugarS,rumboS;uniform sampler2D hojaS;\n'+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec3 pesoS=pow(abs(rumboS),vec3(3.));pesoS/=pesoS.x+pesoS.y+pesoS.z;
     vec3 enS=lugarS*${(1/METROS).toFixed(3)};
     vec3 verdeS=texture2D(hojaS,enS.zy).rgb*pesoS.x+texture2D(hojaS,enS.xz).rgb*pesoS.y+texture2D(hojaS,enS.xy).rgb*pesoS.z;
     float manchaS=texture2D(hojaS,enS.xz*.093+enS.y*.05).g;
     diffuseColor.rgb*=verdeS*(1.75+.9*manchaS);`)
   // La hoja rompe la luz lisa de la cara.
   .replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
     normal=normalize(normal+(viewMatrix*vec4(verdeS-.33,0.)).xyz*.9);`)
 }
 return material
}
export function maciza(forma,nombre,redonda=false){
 const g=forma.clone();g.name=nombre;g.userData={} // clone() comparte el de la original
 if(redonda){const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){const v=new T.Vector3().fromBufferAttribute(p,i).normalize();n.setXYZ(i,v.x,v.y,v.z)}}
 Object.defineProperty(g.userData,'finishMaterial',{enumerable:true,configurable:true,get:materialDeSeto})
 return g
}
// Verde de planta: ni toldos ni contenedores, que tiran a azul o son más vivos.
const tinte=new T.Color(),hsl={}
export function esVerde(color){
 tinte.set(color).getHSL(hsl,T.SRGBColorSpace)
 return hsl.h>.17&&hsl.h<.36&&hsl.s>.12&&hsl.s<.5&&hsl.l<.62
}
