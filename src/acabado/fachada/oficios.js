import * as T from 'three'
import {random} from '../../geo.js'
import {texture} from '../../art.js'
import {relief} from '../../relief.js'

// Veta, nudos y desgaste, con su relieve. Se dibuja al arrancar.
function maderas(){
 const r=random(733),n=256,alto=new Float32Array(n*n)
 const ondas=Array.from({length:26},()=>[1+Math.floor(r()*46),Math.floor(r()*3),r()*6.28,.25+r()])
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   let s=0
   for(const [f,g,p,a] of ondas)s+=a*Math.sin((y*f+x*g)/n*2*Math.PI+p+.5*Math.sin(x/n*2*Math.PI+f))
   alto[y*n+x]=s/13+(r()-.5)*.22
 }
 const color=texture((c,w,h)=>{
   const im=c.createImageData(w,h)
   for(let i=0;i<n*n;i++){const v=Math.max(70,Math.min(255,205+alto[i]*62));im.data.set([v,v*.985,v*.96,255],i*4)}
   c.putImageData(im,0,0)
 },n)
 const px=new Uint8Array(n*n*4)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const q=(a,b)=>alto[((y+b+n)%n)*n+(x+a+n)%n],dx=(q(1,0)-q(-1,0))*.55,dy=(q(0,1)-q(0,-1))*.55,l=Math.hypot(dx,dy,1)
   px.set([127.5-dx/l*127,127.5+dy/l*127,127.5+127/l,255],(y*n+x)*4)
 }
 const normal=new T.DataTexture(px,n,n)
 normal.wrapS=normal.wrapT=T.RepeatWrapping;normal.generateMipmaps=true;normal.minFilter=T.LinearMipmapLinearFilter;normal.magFilter=T.LinearFilter
 for(const t of [color,normal]){t.anisotropy=8;t.needsUpdate=true}
 return {color,normal}
}
// La luz ambiente de cada vértice solo apaga lo indirecto: el sol directo ya
// lleva su propia sombra.
const cabeza='attribute vec2 oficio;attribute float ambiente;varying vec2 vOficio;varying float vAmbiente;varying vec3 vSitio;\n'
const cabezaF='#define RELLENO .72\nvarying vec2 vOficio;varying float vAmbiente;varying vec3 vSitio;\n'
function base(shader){
 shader.vertexShader=cabeza+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vOficio=oficio;vAmbiente=ambiente;vSitio=position;')
 // La luz de relleno del juego es igual en todas direcciones. Aquí la mitad
 // la decide lo que cada cara tiene delante: cielo, acera o casas de enfrente.
 shader.fragmentShader=cabezaF+shader.fragmentShader.replace('#include <lights_fragment_maps>',`
   #include <lights_fragment_maps>
   #if defined(RE_IndirectDiffuse)&&defined(USE_ENVMAP)
     irradiance=irradiance*.5+mix(vec3(dot(iblIrradiance,vec3(.3,.59,.11))),iblIrradiance,.3)*RELLENO;
     iblIrradiance=irradiance*.32;
   #endif
 `).replace('#include <aomap_fragment>',`
   #include <aomap_fragment>
   reflectedLight.indirectDiffuse*=vAmbiente;
   reflectedLight.indirectSpecular*=vAmbiente;
 `)
}
export function oficios(maps,huella){
 const {px,W,H}=huella,rastro=new T.DataTexture(px,W,H)
 rastro.minFilter=rastro.magFilter=T.LinearFilter;rastro.needsUpdate=true
 const noche={value:0},vetas=maderas()
 const nuevo=(nombre,opciones,parche)=>{
   const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,...opciones})
   m.name='Fachada · '+nombre
   m.onBeforeCompile=s=>{base(s);parche?.(s)}
   m.customProgramCacheKey=()=>'fachada-'+nombre
   return m
 }
 const revoco=nuevo('revoco',{},s=>{
   s.uniforms.rastro={value:rastro}
   s.vertexShader='varying vec2 vMuro;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vMuro=uv;').replace('#include <uv_vertex>','#include <uv_vertex>')
   s.fragmentShader='uniform sampler2D rastro;varying vec2 vMuro;\n'+s.fragmentShader
     .replace('#include <color_fragment>',`
       #include <color_fragment>
       vec4 marca=vMuro.x<-.5?vec4(1.,0.,0.,1.):texture2D(rastro,vMuro);
       diffuseColor.rgb*=1.-marca.g*vec3(.34,.36,.39);
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.7,.66),marca.b*.6);
     `).replace('reflectedLight.indirectDiffuse*=vAmbiente;','reflectedLight.indirectDiffuse*=vAmbiente*marca.r;')
   relief(s,maps,'vSitio','0.','1.')
 })
 const piedra=nuevo('piedra',{roughness:.84},s=>relief(s,maps,'vSitio','5.','.5'))
 const madera=nuevo('madera',{roughness:.62,map:vetas.color,normalMap:vetas.normal,normalScale:new T.Vector2(.55,.55),side:T.DoubleSide},s=>{
   // Un metro de tabla por repetición y la veta sin alinear entre piezas.
   s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor+(.8-dot(diffuseColor.rgb,vec3(.6)))*.12,.4,.95);`)
 })
 for(const t of [vetas.color,vetas.normal])t.repeat.set(1.1,2.6)
 const vario=nuevo('vario',{side:T.DoubleSide,roughness:1,metalness:1},s=>{
   s.uniforms.noche=noche
   s.fragmentShader='uniform float noche;\n'+s.fragmentShader
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=vOficio.x;')
     .replace('#include <metalnessmap_fragment>','float metalnessFactor=max(0.,vOficio.y);')
     .replace('#include <emissivemap_fragment>',`
       #include <emissivemap_fragment>
       totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.68,.36)*max(0.,-vOficio.y)*noche*1.5;`)
 })
 const vidrio=nuevo('vidrio',{vertexColors:false,color:'#0d1416',roughness:0,metalness:0,transparent:true,depthWrite:false,envMapIntensity:1.5},s=>{
   s.uniforms.noche=noche
   s.fragmentShader='uniform float noche;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     float roce=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),4.);
     // Lo reflejado no se transparenta: solo el resto del cristal.
     totalSpecular*=mix(3.4,1.,roce);
     float cubre=mix(.2,.92,roce);
     cubre=clamp(cubre+dot(totalSpecular,vec3(.33))*1.4,0.,1.);
     outgoingLight=(outgoingLight*.35+totalSpecular)/max(cubre,.05);
     diffuseColor.a=cubre;
     #include <opaque_fragment>
   `)
 })
 const lote={revoco,piedra,madera,vario,vidrio}
 return {lote,noche,ambiente(textura,fuerza){for(const [k,m] of Object.entries(lote)){
   if(m.envMap!==textura){const antes=!!m.envMap;m.envMap=textura;if(antes!==!!textura)m.needsUpdate=true}
   m.envMapIntensity=fuerza*(k==='vidrio'?1.7:1)
 }}}
}
