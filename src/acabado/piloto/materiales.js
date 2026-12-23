import * as T from 'three'
import {random} from '../../geo.js'
import {extend,inject} from '../../graphics/materials/shader.js'
import {zona,zonaGLSL} from './zona.js'

// Ruido repetible de cuatro escalas, generado al arrancar. Sin fotografías.
// R, manchas grandes · G, medianas · B, grano fino · A, chorreo vertical.
export function pixelesRuido(lado=256){
 const r=random(9127),datos=new Uint8Array(lado*lado*4)
 const malla=(a,b)=>{
   const v=Float32Array.from({length:a*b},()=>r()*2-1)
   return (x,y)=>{
     const u=x*a/lado,w=y*b/lado,i=Math.floor(u),j=Math.floor(w)
     let f=u-i,g=w-j;f=f*f*(3-2*f);g=g*g*(3-2*g)
     const k=(i+1)%a,l=(j+1)%b
     return (v[j*a+i]*(1-f)+v[j*a+k]*f)*(1-g)+(v[l*a+i]*(1-f)+v[l*a+k]*f)*g
   }
 }
 const suma=(...capas)=>(x,y)=>capas.reduce((s,[m,p])=>s+m(x,y)*p,0)
 const canales=[
   suma([malla(4,4),.6],[malla(9,9),.36],[malla(21,21),.2]),
   suma([malla(16,16),.55],[malla(37,37),.36],[malla(80,80),.22]),
   suma([malla(64,64),.42],[malla(128,128),.5]),
   suma([malla(48,3),.5],[malla(110,5),.42],[malla(12,2),.24])
 ]
 for(let y=0;y<lado;y++)for(let x=0;x<lado;x++)for(let c=0;c<4;c++)
   datos[(y*lado+x)*4+c]=Math.max(0,Math.min(255,Math.round(127.5+canales[c](x,y)*127.5)))
 return datos
}
function ruido(){
 const t=new T.DataTexture(pixelesRuido(),256,256)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true
 t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=4
 t.needsUpdate=true
 return t
}
// Cota de la calle, para saber dónde empieza cada pared.
function cotas(altura){
 const n=48,m={x0:zona.x0-zona.margen,z0:zona.z0-zona.margen,w:zona.x1-zona.x0+2*zona.margen,d:zona.z1-zona.z0+2*zona.margen}
 const v=new Uint16Array(n*n)
 for(let j=0;j<n;j++)for(let i=0;i<n;i++)
   v[j*n+i]=T.DataUtils.toHalfFloat(altura(m.x0+(i+.5)/n*m.w,m.z0+(j+.5)/n*m.d))
 const t=new T.DataTexture(v,n,n,T.RedFormat,T.HalfFloatType)
 t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true
 return {t,marco:new T.Vector4(m.x0,m.z0,1/m.w,1/m.d)}
}

const cabecera=zonaGLSL+`
 uniform sampler2D acabadoRuido,acabadoCota;
 uniform vec4 acabadoMarco;
 float suelo(vec2 p){return texture2D(acabadoCota,(p-acabadoMarco.xy)*acabadoMarco.zw).r;}
 vec3 templar(vec3 c,float f){return mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,f);}
`

export function materiales(altura){
 const cota=cotas(altura)
 const uniforms={acabado:{value:1},acabadoZona:{value:new T.Vector4(zona.x0,zona.z0,zona.x1,zona.z1)},
   acabadoRuido:{value:ruido()},acabadoCota:{value:cota.t},acabadoMarco:{value:cota.marco}}
 const sumar=shader=>{
   Object.assign(shader.uniforms,uniforms)
   if(!shader.fragmentShader.includes('acabadoRuido'))shader.fragmentShader=cabecera+shader.fragmentShader
 }
 // Paredes, zócalos y tejados que ya proyectan su foto en metros. Se añade lo
 // que una pintura plana no tiene: cambios de tono, chorreo, polvo y humedad.
 function pared(shader){
   sumar(shader)
   shader.fragmentShader=inject(shader.fragmentShader,'rgb*=mix(1.,clamp(sampleMap.r*(255./128.),.48,1.53),strength);',`
     float pa=pesoAcabado(pos.xz)*step(.02,strength);
     if(pa>.001){
       float alto=pos.y-suelo(pos.xz),vertical=1.-smoothstep(.35,.8,abs(n.y));
       vec2 q=vec2(dot(pos,t),abs(n.y)>.7?dot(pos,b):pos.y);
       vec4 gran=texture2D(acabadoRuido,q*.041),med=texture2D(acabadoRuido,q*.27+.31);
       float gota=texture2D(acabadoRuido,q*vec2(.19,.052)).a-.5;
       float fina=texture2D(acabadoRuido,q*1.9).b-.5;
       vec3 base=rgb;
       rgb*=1.+pa*((gran.r-.5)*.34+(med.g-.5)*.17+fina*.16);
       rgb*=mix(vec3(1.),vec3(1.035,1.,.94),pa*clamp((gran.g-.42)*3.,0.,1.));
       // Chorreo: más arriba, donde escurren cornisas y repisas.
       float sucio=smoothstep(.02,.3,gota)*vertical*smoothstep(1.2,4.,alto);
       rgb*=1.-pa*sucio*vec3(.24,.255,.27);
       // Salpicaduras y humedad en el arranque del muro.
       float pie=vertical*(1.-smoothstep(.05,.62+.75*med.r,alto));
       rgb=mix(rgb,rgb*vec3(.62,.595,.56),pa*pie*(.62+.5*(med.g-.5)));
       // Desconchones pequeños, solo en los muros enlucidos.
       float salta=layer<.5&&strength>.6?smoothstep(.7,.76,med.g+.32*(gran.b-.5))*vertical*(1.-smoothstep(1.4,3.2,alto)):0.;
       rgb=mix(rgb,vec3(.33,.3,.265)*(.9+fina),pa*salta*.5*smoothstep(.3,.5,dot(base,vec3(.333))));
       rgb=mix(rgb,templar(rgb,.82),pa);
     }
   `)
   return shader
 }
 function calzada(material){
   extend(material,'acabado-calzada',shader=>{
     sumar(shader)
     shader.vertexShader='varying vec2 pisada;\n'+inject(shader.vertexShader,'#include <begin_vertex>','pisada=position.xz;')
     shader.fragmentShader='varying vec2 pisada;\n'+inject(shader.fragmentShader,'#include <color_fragment>',`
       float pc=pesoAcabado(pisada);
       float mate=0.;
       if(pc>.001){
         vec4 g=texture2D(acabadoRuido,pisada*.0173),m=texture2D(acabadoRuido,pisada*.113+.4),f=texture2D(acabadoRuido,pisada*.83);
         vec3 c=templar(diffuseColor.rgb,.55);
         c*=.9;
         c*=1.+(g.r-.5)*.62+(m.g-.5)*.3+(f.b-.5)*.24;
         // Parches: rectángulos de otra tirada, con la junta sellada.
         vec2 celda=floor(pisada/vec2(11.,17.)),d=fract(pisada/vec2(11.,17.))-.5;
         vec4 azar=fract(sin(vec4(dot(celda,vec2(127.1,311.7)),dot(celda,vec2(269.5,183.3)),dot(celda,vec2(419.2,371.9)),dot(celda,vec2(83.7,57.3))))*43758.5453);
         vec2 caja=abs((d-(azar.xy-.5)*.45)*vec2(11.,17.))-vec2(.45+azar.z*1.1,.7+azar.w*2.6);
         float borde=max(caja.x,caja.y)+(m.b-.5)*.08,hay=step(.58,azar.w);
         c=mix(c,c*(.74+.2*azar.x)+(f.b-.5)*.03,hay*(1.-smoothstep(-.02,.02,borde)));
         c*=1.-.42*hay*(1.-smoothstep(.025,.06,abs(borde)));
         // Grietas finas: la línea de nivel de un ruido ancho.
         float n1=texture2D(acabadoRuido,pisada*.061+.17).g-.5+(m.g-.5)*.16;
         float grieta=1.-smoothstep(.0,.005+fwidth(n1),abs(n1));
         c*=1.-.3*grieta*smoothstep(.62,.72,g.g)*smoothstep(.4,.6,f.g);
         // Goteo de los coches.
         float gota=smoothstep(.66,.79,m.r);
         c*=1.-.34*gota;mate=gota;
         diffuseColor.rgb=mix(diffuseColor.rgb,c,pc);
       }
     `)
     shader.fragmentShader=inject(shader.fragmentShader,'#include <roughnessmap_fragment>','roughnessFactor=mix(roughnessFactor,clamp(roughnessFactor+.07-.3*mate,.42,1.),pc);')
   })
 }
 function acera(material){
   extend(material,'acabado-acera',shader=>{
     sumar(shader)
     shader.vertexShader='varying vec2 pisada;\n'+inject(shader.vertexShader,'#include <begin_vertex>','pisada=position.xz;')
     shader.fragmentShader='varying vec2 pisada;\n'+inject(shader.fragmentShader,'#include <color_fragment>',`
       float pc=pesoAcabado(pisada);
       if(pc>.001){
         vec4 g=texture2D(acabadoRuido,pisada*.021),m=texture2D(acabadoRuido,pisada*.16+.2),f=texture2D(acabadoRuido,pisada*1.3);
         // Una losa de 41 cm, la misma cuadrícula que ya dibuja la textura.
         vec2 losa=floor(pisada/.4125);
         float azar=fract(sin(dot(losa,vec2(12.9898,78.233)))*43758.5453);
         vec3 c=templar(diffuseColor.rgb,.74)*vec3(.95,.945,.93);
         c*=.93+.15*azar+(g.r-.5)*.38+(m.g-.5)*.26+(f.b-.5)*.13;
         c*=1.-.3*smoothstep(.62,.78,m.r);
         vec2 u=fract(pisada/.4125),j=min(u,1.-u);
         c*=1.-.24*(1.-smoothstep(.0,.045,min(j.x,j.y)))*(1.-smoothstep(.02,.2,fwidth(pisada.x)));
         float chicle=smoothstep(.83,.87,texture2D(acabadoRuido,pisada*2.3).b);
         c*=1.-.32*chicle;
         diffuseColor.rgb=mix(diffuseColor.rgb,c,pc);
       }
     `)
   })
 }
 // Bancos, marcos y piezas sueltas de un solo color: apagar el tinte puro.
 function pieza(material){
   extend(material,'acabado-pieza',shader=>{
     sumar(shader)
     shader.vertexShader='varying vec3 sitioPieza;\n'+inject(shader.vertexShader,'#include <begin_vertex>',`
       #ifdef USE_INSTANCING
         sitioPieza=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
       #else
         sitioPieza=(modelMatrix*vec4(transformed,1.)).xyz;
       #endif
     `)
     shader.fragmentShader='varying vec3 sitioPieza;\n'+inject(shader.fragmentShader,'#include <color_fragment>',`
       float pz=pesoAcabado(sitioPieza.xz);
       if(pz>.001){
         vec2 q=vec2(sitioPieza.x+sitioPieza.z,sitioPieza.y);
         float a=texture2D(acabadoRuido,q*.21).g-.5,b=texture2D(acabadoRuido,q*1.7).b-.5;
         vec3 c=templar(diffuseColor.rgb,.84)*(1.+a*.3+b*.17);
         c*=.8+.2*smoothstep(0.,.5,sitioPieza.y-suelo(sitioPieza.xz));
         diffuseColor.rgb=mix(diffuseColor.rgb,c,pz);
       }
     `)
   })
 }
 // Lo que ya está en la escena. Las paredes por sectores llegan después y
 // pasan por `pared`, que se engancha donde se compilan.
 const vistos=new WeakSet()
 function repasar(root){
   root.traverse(o=>{
     if(!o.isMesh)return
     for(const m of [].concat(o.material)){
       if(vistos.has(m))continue
       vistos.add(m)
       const clave=m.isMeshStandardMaterial||m.isMeshLambertMaterial?m.customProgramCacheKey():''
       if(!clave)continue
       if(/^road/.test(clave))calzada(m)
       else if(/^pavers/.test(clave))acera(m)
       else if(m.isMeshLambertMaterial&&!m.map&&!m.transparent&&/^onBeforeCompile\(\)\s*\{\s*\}/.test(clave))pieza(m)
     }
   })
 }
 return {uniforms,pared,repasar}
}
