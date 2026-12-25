import * as T from 'three'
import {trabajador} from '../trabajador.js'

// Láminas recortadas de hojas. Un lienzo pierde el color de lo transparente y
// de lejos los bordes salen negros; aquí lo vacío lleva el tono medio de la hoja.
// `draw` debe dar siempre el mismo dibujo: si se pierde la gráfica se repite.
// Con `receta` se puede pintar antes en el trabajador: allí no para el juego.
export function pintaLamina(draw,w,h,c=document.createElement('canvas')){
   c.width=w;c.height=h
   const x=c.getContext('2d',{willReadFrequently:true});draw(x,w,h)
   const a=x.getImageData?.(0,0,w,h)?.data,b=new Uint8Array(w*h*4)
   c.width=c.height=1
   if(!a)return b
   let r=0,g=0,z=0,n=0
   for(let i=0;i<a.length;i+=4)if(a[i+3]>200){r+=a[i];g+=a[i+1];z+=a[i+2];n++}
   const medio=n?[r/n,g/n,z/n]:[0,0,0]
   // La primera fila de datos es la de abajo.
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
     const i=(y*w+x)*4,j=((h-1-y)*w+x)*4,f=Math.min(1,a[i+3]/160)
     for(let k=0;k<3;k++)b[j+k]=a[i+k]*f+medio[k]*(1-f)
     b[j+3]=a[i+3]
   }
   return b
}
export function lamina(draw,w=512,h=w,receta=null){
 const pinta=()=>pintaLamina(draw,w,h)
 let datos,pedida=!receta,subida=false
 const t=new T.DataTexture(null,w,h)
 Object.defineProperty(t.image,'data',{configurable:true,enumerable:true,get:()=>datos??=pinta(),set(v){datos=v}})
 t.onUpdate=()=>{datos=null;pedida=subida=true}
 // Si el dibujo se necesita antes de que vuelva, se pinta aquí como siempre.
 t.userData.adelanta=()=>{
   if(pedida||!trabajador.pide)return
   pedida=true;trabajador.pide('lamina',receta,d=>{if(d&&!subida)datos??=d})
 }
 t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.anisotropy=4
 t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter
 t.needsUpdate=true
 return t
}

// Sombreado común de las hojas: mapa que no se queda en los huesos al alejarse,
// la misma luz por las dos caras y algo de sol a través. `viento` es GLSL que
// mueve `transformed`; dispone de `sitio`, `talla` y `reloj`.
export const reloj={value:0}
export function hojas(material,clave,viento,{lado=512,fleco=0}={}){
 material.userData.sharedBlock=true
 material.customProgramCacheKey=()=>'flora-'+clave
 material.onBeforeCompile=s=>{
   s.uniforms.reloj=reloj
   s.vertexShader='uniform float reloj;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     vec3 sitio=vec3(0.);float talla=1.;
     #ifdef USE_BATCHING
       sitio=batchingMatrix[3].xyz;talla=length(batchingMatrix[1].xyz);
     #endif
     #ifdef USE_INSTANCING
       sitio=instanceMatrix[3].xyz;talla=length(instanceMatrix[1].xyz);
     #endif
     ${viento}`)
   luzDeHoja(s,lado,fleco)
 }
 return material
}
// La parte de color, para quien ya trae su propio movimiento.
export function luzDeHoja(s,lado=512,fleco=0){
   s.fragmentShader=s.fragmentShader
     .replace('#include <map_fragment>',`#include <map_fragment>
       vec2 pasoH=vMapUv*${lado.toFixed(1)};
       float nivelH=max(0.,.5*log2(max(dot(dFdx(pasoH),dFdx(pasoH)),dot(dFdy(pasoH),dFdy(pasoH)))));
       diffuseColor.a*=1.+.28*nivelH;
       ${fleco?`vec3 planoH=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
       diffuseColor.a*=smoothstep(.04,${fleco.toFixed(2)},abs(dot(planoH,normalize(vViewPosition))));`:''}`)
     .replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
     .replace('#include <opaque_fragment>',`
       #if NUM_DIR_LIGHTS > 0
         float contraH=pow(max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction)),3.);
         outgoingLight+=diffuseColor.rgb*vec3(1.1,1.13,.58)*directionalLights[0].color*(.04+.2*contraH)*RECIPROCAL_PI;
       #endif
       #include <opaque_fragment>`)
}
