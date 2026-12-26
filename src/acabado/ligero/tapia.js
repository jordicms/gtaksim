import {extend,inject} from '../../graphics/materials/shader.js'

// Tapias, pilares y murete de los cierres: eran de un color liso. Donde manda el
// acabado llevan grano de enfoscado, regueros bajo la albardilla y humedad en el
// pie. No añade ni una pieza: es el mismo material de siempre.
export function tapia(material,sumar){
 extend(material,'acabado-tapia',shader=>{
   sumar(shader)
   shader.vertexShader='varying vec3 sitioTapia;\n'+inject(shader.vertexShader,'#include <begin_vertex>','sitioTapia=(modelMatrix*vec4(transformed,1.)).xyz;')
   shader.fragmentShader='varying vec3 sitioTapia;\n'+inject(shader.fragmentShader,'#include <color_fragment>',`
     float pt=pesoAcabado(sitioTapia.xz);
     if(pt>.001){
       float alto=sitioTapia.y-suelo(sitioTapia.xz);
       // Las dos direcciones del plano sumadas valen para cualquier orientación.
       vec2 q=vec2(sitioTapia.x+sitioTapia.z,sitioTapia.y);
       vec4 med=texture2D(acabadoRuido,q*.17);
       float fina=texture2D(acabadoRuido,q*1.6).b-.5,gota=texture2D(acabadoRuido,q*vec2(.24,.05)).a-.5;
       vec3 c=diffuseColor.rgb*(1.+(med.r-.5)*.2+(med.g-.5)*.12+fina*.14);
       c*=1.-smoothstep(.04,.3,gota)*smoothstep(.3,1.1,alto)*vec3(.09,.095,.105);
       c=mix(c,c*vec3(.66,.635,.6),(1.-smoothstep(.02,.3+.5*med.r,alto))*.7);
       diffuseColor.rgb=mix(diffuseColor.rgb,c,pt);
     }
   `)
 })
}
