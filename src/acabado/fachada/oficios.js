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
const cabeza='attribute vec4 tono;attribute vec2 oficio;varying vec4 vTono;varying vec2 vOficio;varying vec3 vSitio;\n'
const cabezaF='#define RELLENO .5\nvarying vec4 vTono;varying vec2 vOficio;varying vec3 vSitio;\n'
function base(s){
 s.vertexShader=cabeza+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vOficio=oficio;vTono=tono;vSitio=position;')
 // La luz de relleno del juego es igual en todas direcciones. Aquí la mitad
 // la decide lo que cada cara tiene delante: cielo, acera o casas de enfrente.
 s.fragmentShader=cabezaF+s.fragmentShader
   .replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=vTono.rgb;')
   .replace('#include <lights_fragment_maps>',`
     #include <lights_fragment_maps>
     #if defined(RE_IndirectDiffuse)&&defined(USE_ENVMAP)
       irradiance=irradiance*.5+mix(vec3(dot(iblIrradiance,vec3(.3,.59,.11))),iblIrradiance,.3)*RELLENO;
       iblIrradiance=irradiance*.32;
     #endif
   `).replace('#include <aomap_fragment>',`
     #include <aomap_fragment>
     reflectedLight.indirectDiffuse*=vTono.a;
     reflectedLight.indirectSpecular*=vTono.a;
   `)
}
// Un juego de materiales para todas las casas. `huellas` es una pila de mapas,
// uno por fachada; cada muro lleva escrito el número del suyo.
export function oficios(maps){
 const noche={value:0},rastro={value:null},vetas=maderas()
 const nuevo=(nombre,opciones,parche)=>{
   const m=new T.MeshStandardMaterial({roughness:.9,...opciones})
   m.name='Fachada · '+nombre
   m.onBeforeCompile=s=>{base(s);parche?.(s)}
   m.customProgramCacheKey=()=>'fachada-'+nombre
   return m
 }
 // Aparejo a soga: hiladas de 6,8 cm con su junta y cada ladrillo de un tono.
 // De lejos se funde en el color medio para que no parpadee.
 const aparejo=`
   vec3 cara=inverseTransformDirection(normalize(vNormal),viewMatrix);
   vec2 hilada=vec2(dot(vSitio.xz,normalize(vec2(cara.z,-cara.x)+1e-5))/.25,vSitio.y/.068);
   vec2 ancho=fwidth(hilada);
   hilada.x+=.5*mod(floor(hilada.y),2.);
   vec2 celda=floor(hilada),trozo=abs(fract(hilada)-.5);
   float junta=max(smoothstep(.47-ancho.x,.485+ancho.x,trozo.x),smoothstep(.4-ancho.y,.445+ancho.y,trozo.y));
   float cocido=fract(sin(dot(celda,vec2(12.99,78.23)))*43758.55);
   float nitido=1.-smoothstep(.25,.8,ancho.y);
   diffuseColor.rgb*=mix(1.,.8+.36*cocido,nitido);
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(.56,.5,.43),.62),mix(.2,junta,nitido));
 `
 const muro=(capa,fuerza,dibujo='')=>s=>{
   s.uniforms.rastro=rastro
   s.vertexShader='varying vec2 vMuro;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vMuro=uv;')
   s.fragmentShader='uniform highp sampler2DArray rastro;varying vec2 vMuro;\n'+s.fragmentShader
     .replace('#include <color_fragment>',`
       #include <color_fragment>
       vec4 marca=vMuro.x<-.5?vec4(1.,0.,0.,1.):texture(rastro,vec3(vMuro,floor(vOficio.x*255.+.5)));
       ${dibujo}
       diffuseColor.rgb*=1.-marca.g*vec3(.34,.36,.39);
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.7,.66),marca.b*.6);
     `).replace('reflectedLight.indirectDiffuse*=vTono.a;','reflectedLight.indirectDiffuse*=vTono.a*marca.r;')
   relief(s,maps,'vSitio',capa,fuerza)
 }
 const revoco=nuevo('revoco',{},muro('0.','1.')),ladrillo=nuevo('ladrillo',{},muro('0.','.8',aparejo))
 const piedra=nuevo('piedra',{roughness:.84},s=>relief(s,maps,'vSitio','5.','.5'))
 const madera=nuevo('madera',{roughness:.62,map:vetas.color,normalMap:vetas.normal,normalScale:new T.Vector2(.55,.55),side:T.DoubleSide},s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor+(.8-dot(diffuseColor.rgb,vec3(.6)))*.12,.4,.95);`)
 })
 for(const t of [vetas.color,vetas.normal])t.repeat.set(1.1,2.6)
 const vario=nuevo('vario',{side:T.DoubleSide,roughness:1,metalness:1},s=>{
   s.uniforms.noche=noche
   s.fragmentShader='uniform float noche;\n'+s.fragmentShader
     .replace('#include <emissivemap_fragment>',`
       #include <emissivemap_fragment>
       totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.68,.36)*max(0.,1.-vOficio.y*2.)*noche*1.5;`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=vOficio.x;')
     .replace('#include <metalnessmap_fragment>','float metalnessFactor=max(0.,vOficio.y*2.-1.01);')
 })
 const cristal=(minimo,brillo)=>s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
     float roce=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),4.);
     totalSpecular*=mix(${brillo},1.,roce);
     // Lo reflejado no se transparenta: solo el resto del cristal.
     float cubre=clamp(mix(${minimo},.92,roce)+dot(totalSpecular,vec3(.33))*1.4,0.,1.);
     outgoingLight=(totalDiffuse+totalSpecular)/max(cubre,.05);
     diffuseColor.a=cubre;
     #include <opaque_fragment>
   `)
 }
 const vidrio=nuevo('vidrio',{color:'#050809',roughness:0,transparent:true,depthWrite:false,side:T.DoubleSide},cristal('.3','4.6'))
 const mate=nuevo('mate',{roughness:.12,transparent:true,depthWrite:false,side:T.DoubleSide},cristal('.62','1.6'))
 const lote={revoco,ladrillo,piedra,madera,vario,vidrio,mate}
 return {lote,noche,rastro,ambiente(textura){for(const [k,m] of Object.entries(lote)){
   if(m.envMap!==textura){if(!m.envMap!==!textura)m.needsUpdate=true;m.envMap=textura}
   m.envMapIntensity=k==='vidrio'?1.7:1
 }}}
}
