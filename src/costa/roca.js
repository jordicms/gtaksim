import * as T from 'three'
import {random} from '../geo.js'

// Bloques de cantera de la escollera: caras planas cortadas al azar y cantos
// gastados. Son convexos, de 80 caras, y hay tres para que no se repitan.
export function bloque(semilla){
 const r=random(semilla),planos=[]
 for(let i=0;i<11;i++){
   // Reparto en espiral, con algo de desorden: sin huecos por donde se dispare.
   const y=1-2*(i+.5)/11,a=i*2.39996+(r()-.5)*.9,q=Math.sqrt(1-y*y)
   const n=new T.Vector3(Math.cos(a)*q+(r()-.5)*.35,y+(r()-.5)*.35,Math.sin(a)*q+(r()-.5)*.35).normalize()
   planos.push([n,.74+r()*.24])
 }
 const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position,d=new T.Vector3()
 for(let i=0;i<p.count;i++){
   d.fromBufferAttribute(p,i).normalize()
   let radio=1.12
   for(const [n,h] of planos){const c=n.dot(d);if(c>.05)radio=Math.min(radio,h/c)}
   d.multiplyScalar(radio);p.setXYZ(i,d.x,d.y*.92,d.z)
 }
 g.computeVertexNormals();g.name='Escollera'
 return g
}
export function escollera(ruido){
 const mat=new T.MeshLambertMaterial();mat.name='Escollera'
 mat.customProgramCacheKey=()=>'escollera'
 mat.onBeforeCompile=s=>{
   s.uniforms.ruidoR={value:ruido}
   s.vertexShader='varying vec3 sitioR,caraR;varying float alturaR;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     mat4 posR=modelMatrix;
     #ifdef USE_INSTANCING
       posR=modelMatrix*instanceMatrix;
     #endif
     vec4 enR=posR*vec4(position,1.);
     // El dibujo va con la piedra; la humedad, con la altura sobre el mar.
     sitioR=position*length(posR[0].xyz)+vec3(posR[3].x,0.,posR[3].z)*1.7;caraR=normal;alturaR=enR.y;`)
   s.fragmentShader='varying vec3 sitioR,caraR;varying float alturaR;uniform sampler2D ruidoR;\n'+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec3 pesoR=pow(abs(caraR),vec3(4.));pesoR/=pesoR.x+pesoR.y+pesoR.z;
     vec3 finoR=texture2D(ruidoR,sitioR.zy*.41).rgb*pesoR.x+texture2D(ruidoR,sitioR.xz*.41).rgb*pesoR.y+texture2D(ruidoR,sitioR.xy*.41).rgb*pesoR.z;
     vec3 anchoR=texture2D(ruidoR,sitioR.xz*.063+sitioR.y*.05).rgb;
     float venaR=1.-smoothstep(.0,.035,abs(finoR.r-.5));
     diffuseColor.rgb*=.5+.52*finoR.g+.44*finoR.b-.2*venaR+.22*(anchoR.g-.5);
     // Pátina ocre por arriba, verdín y piedra negra donde bate la ola.
     diffuseColor.rgb*=mix(vec3(1.),vec3(1.05,.96,.8),smoothstep(.42,.7,anchoR.r+.2*finoR.r)*.8);
     float aguaR=1.-smoothstep(.02,.5,alturaR+.5*(finoR.g-.5)+.3*(anchoR.r-.5));
     float limoR=(1.-smoothstep(-.02,.24,alturaR+.3*(finoR.r-.5)));
     diffuseColor.rgb*=mix(vec3(1.),vec3(.45,.43,.39),aguaR);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.06,.02)*(.5+finoR.g),limoR*.75);
     // Al pie, entre bloque y bloque, casi no entra luz.
     diffuseColor.rgb*=.7+.3*smoothstep(-.75,.35,caraR.y);`)
   .replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
     normal=normalize(normal+(viewMatrix*vec4(finoR-.5,0.)).xyz*.75);`)
 }
 return mat
}
export function bloques(ruido){
 const mat=escollera(ruido)
 return [417,902,1366].map(n=>{const g=bloque(n);g.userData.finishMaterial=mat;return g})
}
