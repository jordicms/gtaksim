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
let material,cesped,cespedLiso,hoja
const laHoja=()=>{
 if(!hoja){hoja=lamina(hojarasca,LADO);hoja.wrapS=hoja.wrapT=T.RepeatWrapping}
 return hoja
}
function materialDeSeto(){
 if(material)return material
 material=new T.MeshLambertMaterial();material.name='Seto macizo';material.userData.sharedBlock=true
 material.customProgramCacheKey=()=>'flora-seto'
 material.onBeforeCompile=s=>{
   s.uniforms.hojaS={value:laHoja()}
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
// Césped sobre una losa lisa: brizna de cerca y rodales más secos de lejos.
function materialDeCesped(){return cesped??=nuevoCesped()}
// Para las mallas de suelo, que llevan el color en cada vértice. Esos verdes se
// eligieron para verse sobre baldosa crema; el tinte pone lo que ella quitaba.
export function cespedDeSuelo(){return cespedLiso??=nuevoCesped({vertexColors:true,side:T.DoubleSide,color:new T.Color(.66,.62,.33)})}
function nuevoCesped(opciones){
 const cesped=new T.MeshLambertMaterial(opciones);cesped.name='Césped';cesped.userData.sharedBlock=true
 cesped.customProgramCacheKey=()=>'flora-cesped'
 cesped.onBeforeCompile=s=>{
   s.uniforms.hojaS={value:laHoja()}
   s.vertexShader='varying vec3 lugarS;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     mat4 posS=modelMatrix;
     #ifdef USE_INSTANCING
       posS=modelMatrix*instanceMatrix;
     #endif
     lugarS=(posS*vec4(position,1.)).xyz;`)
   s.fragmentShader='varying vec3 lugarS;uniform sampler2D hojaS;\n'+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec2 enC=lugarS.xz+lugarS.y*.7;
     float brizna=texture2D(hojaS,enC*2.9).g+texture2D(hojaS,enC.yx*1.7+.31).g;
     float rodal=.5+.25*(sin(enC.x*.83+1.9*sin(enC.y*.41))+sin(enC.y*1.07+1.6*sin(enC.x*.33)));
     diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.32,.56,.12))),diffuseColor.rgb,.8)*(.42+.88*brizna);
     diffuseColor.rgb*=mix(vec3(.9,.95,.92),vec3(1.17,1.04,.96),rodal)*(.93+.14*texture2D(hojaS,enC*.31).g);`)
 }
 return cesped
}
// Lo que se pinta de verde en el suelo es césped. Se quedan fuera los verdes
// grisáceos, que son baldosa o pista deportiva.
const vistos=new Map()
export function esCesped(color){
 if(!vistos.has(color))vistos.set(color,esVerde(color)&&hsl.s>.2)
 return vistos.get(color)
}
export const losaVerde=(w,h,d,color)=>h<.4&&w>2.4&&d>2.4&&esVerde(color)
export function pradera(forma){
 const g=forma.clone();g.name='Césped';g.userData={}
 Object.defineProperty(g.userData,'finishMaterial',{enumerable:true,configurable:true,get:materialDeCesped})
 return g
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
