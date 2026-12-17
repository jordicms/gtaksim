import * as T from 'three'
import {materials as photos} from '../../surfaceTypes.js'
import {relief} from '../../relief.js'
import {extend,inject} from './shader.js'

// One repeat in metres. Photos carry lightness, tangent normal XY and
// roughness. Values are artistic starting points, not laboratory IOR data.
const rows=[
 // id, name, tint, roughness, normal, variation, wear, dirt, layer or metres
 ['plaster','Revoco mediterráneo',0xe8cda9,.91,.84,.065,.09,.13,0],
 ['brick','Ladrillo visto',0xc17754,.87,1.08,.06,.12,.08,1],
 ['stone','Mampostería',0xc3b297,.92,1.12,.13,.09,.16,2],
 ['pavers','Baldosa de terraza',0xce9169,.78,.85,.042,.08,.08,3],
 ['tile','Teja curva',0xab5e40,.82,1.05,.098,.12,.08,4],
 ['concrete','Hormigón',0xc2bdb2,.9,1,.085,.12,.18,5],
 ['asphalt','Asfalto',0x535960,.88,.92,.16,.13,.12,null,8.4],
 ['sidewalk','Acera',0xcfc1a6,.91,.83,.08,.07,.07,null,3.3],
 ['wood','Madera',0xb87847,.64,.65,.16,.18,.11,null,1.2],
 ['metal','Metal pintado',0x417273,.37,.31,.05,.12,.08,null,.82],
 ['glass','Cristal',0xbad8de,.16,.04,.03,.015,.04,null,2],
 ['sand','Arena',0xe4c786,.98,.69,.095,.03,.04,null,2.4],
 ['soil','Tierra',0x956b4b,.99,1,.16,.14,.12,null,2.1],
 ['grass','Césped',0x819c51,.89,.73,.22,.07,.09,null,2.3],
 ['water','Agua',0x2d99a6,.18,.54,.07,0,0,null,5],
 ['leaf','Follaje',0x658442,.63,.4,.15,.06,.035,null,1]
]
export const surfaces=Object.freeze(Object.fromEntries(rows.map(
 ([id,label,color,roughness,normal,variation,wear,dirt,layer,width])=>[id,Object.freeze({
   id,label,color,roughness,normal,variation,wear,dirt,layer,
   width:width??photos[layer][3],metalness:id==='metal'?.44:0,near:27,far:116
 })]
)))

export function finish(id,changes={}){
 if(!Object.hasOwn(surfaces,id))throw Error('Superficie desconocida '+id)
 const f={...surfaces[id],...changes}
 for(const key of ['roughness','metalness','variation','wear','dirt']){
   if(!Number.isFinite(f[key])||f[key]<0||f[key]>1)throw Error('Parámetro de superficie '+key)
 }
 if(!(f.width>0&&f.normal>=0&&f.far>f.near&&f.near>=0&&Number.isFinite(f.width+f.normal+f.far)))throw Error('Escala o distancia no válida')
 return f
}

// Stable low frequencies cross sector borders. On irregular plaster and
// concrete a second offset sample breaks repetition without moving joints.
export function facadeControl(maps){
 const layers=Object.values(surfaces).filter(f=>f.layer!=null)
 const parameters=layers.map(f=>new T.Vector4(f.width,f.normal,f.roughness,f.variation))
 const age=layers.map(f=>new T.Vector4(f.wear,f.dirt,f.near,f.far))
 const active={value:false},blend={value:true}
 function extendRelief(shader){
   Object.assign(shader.uniforms,{brisaPhoto:{value:parameters},brisaAge:{value:age},brisaDetail:active,brisaBlend:blend})
   const n=layers.length
   let code='uniform vec4 brisaPhoto['+n+'],brisaAge['+n+'];uniform bool brisaDetail,brisaBlend;\n'+shader.fragmentShader
   code=inject(code,'float scale=1./widths[int(layer+.5)];',`
     int brisaLayer=int(layer+.5);
     vec4 param=brisaPhoto[brisaLayer],age=brisaAge[brisaLayer];
     if(brisaDetail)scale=1./param.x;
   `)
   code=inject(code,'float mask=strength*(1.-smoothstep(27.,116.,length(vViewPosition)));',`
     if(brisaDetail && strength>0.){
       mask=strength*(1.-smoothstep(age.z,age.w,length(vViewPosition)));
       vec2 p=uv*param.x;
       float cloud=.5+.24*sin(dot(p,vec2(.71,.34)))+.26*cos(dot(p,vec2(-.33,.81)));
       if(brisaBlend && (brisaLayer==0 || brisaLayer==5)){
         vec4 alt=textureGrad(facadeMaps,vec3(uv+vec2(.43,.71),layer),dx,dy);
         sampleMap=mix(sampleMap,alt,smoothstep(.15,.83,cloud)*.68);
       }
       float patina=(cloud-.5)*param.w-age.y*max(0.,.48-sampleMap.r)+age.x*max(0.,sampleMap.r-.54);
       rgb*=1.+mask*patina;
       sampleMap.gb=vec2(128./255.)+(sampleMap.gb-128./255.)*param.y;
       sampleMap.a+=(param.z-.87)/.72;
     }
   `)
   shader.fragmentShader=code
 }
 return {maps:{get value(){return maps.value},extendRelief},active,blend,
   change(id,values){
     const f=finish(id,values)
     if(f.layer==null)throw Error('Sin capa fotográfica')
     parameters[f.layer].set(f.width,f.normal,f.roughness,f.variation)
     age[f.layer].set(f.wear,f.dirt,f.near,f.far)
   }}
}

// One small repeatable, linear noise texture for grain, weathering and
// roughness. Cross-sample at non-integer ratios in physical coordinates.
function grain(){
 const side=128,pixels=new Uint8Array(side*side)
 let state=3497
 for(let i=0;i<pixels.length;i++){
   state=Math.imul(1664525,state)+1013904223>>>0
   pixels[i]=state>>>24
 }
 const map=new T.DataTexture(pixels,side,side,T.RedFormat)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter
 map.needsUpdate=true
 return map
}
function microfinish(material,f,map,active,vertical,settings=parameters(f)){
 const wood=f.id==='wood'
 const kind=wood?'wood':f.id==='sidewalk'?'slab':f.id==='water'?'water':'grain'
 return extend(material,'finish-'+kind+(vertical?'-vertical':''),shader=>{
   Object.assign(shader.uniforms,{brisaPattern:{value:map},brisaPhysical:{value:settings.physical},brisaOn:active,
     brisaDepth:{value:settings.depth}})
   const head='varying vec3 brisaLocal;\n'
   shader.vertexShader=head+inject(shader.vertexShader,'#include <begin_vertex>','brisaLocal=position;')
   shader.fragmentShader=head+'uniform sampler2D brisaPattern;uniform vec4 brisaPhysical;uniform vec3 brisaDepth;uniform bool brisaOn;\n'+shader.fragmentShader
   shader.fragmentShader=inject(shader.fragmentShader,'#include <color_fragment>',`
     vec2 localGrain=${vertical?'vec2(brisaLocal.y,brisaLocal.x+.83*brisaLocal.z)':'vec2(brisaLocal.x,brisaLocal.y+.79*brisaLocal.z)'}/brisaPhysical.x;
     float contactWear=1.-smoothstep(.0,.32,brisaLocal.y);
     float closeUp=1.-smoothstep(brisaDepth.y,brisaDepth.z,length(vViewPosition));
     float reliefNoise=0.;
     if(brisaOn){
       float weather=texture2D(brisaPattern,localGrain*.075).r-.5;
       vec2 grainUV=localGrain*${wood?'vec2(.069,2.95)':'vec2(.77,1.23)'};
       grainUV.y+=weather*${wood?'.061':'.007'};
       float speck=texture2D(brisaPattern,grainUV).r-.5;
       float fibre=texture2D(brisaPattern,grainUV*vec2(2.07,5.27)).r-.5;
       reliefNoise=speck*.64+fibre*.36;
       ${wood?'reliefNoise+=.19*sin(grainUV.y*155.+11.*weather+3.*speck);':''}
       ${kind==='slab'?'vec2 joint=abs(fract(localGrain*8.)-.5);reliefNoise-=2.*smoothstep(.463,.5,max(joint.x,joint.y));':''}
       ${kind==='water'?'reliefNoise+=.24*sin(grainUV.y*53.+4.3*speck);':''}
       diffuseColor.rgb*=1.+closeUp*(brisaPhysical.z*(2.45*reliefNoise+.54*weather)+brisaPhysical.w*speck-brisaDepth.x*contactWear);
     }
   `)
   shader.fragmentShader=inject(shader.fragmentShader,'#include <roughnessmap_fragment>',`
     if(brisaOn)roughnessFactor=clamp(roughnessFactor+closeUp*brisaPhysical.w*reliefNoise,.06,.99);
   `)
   shader.fragmentShader=inject(shader.fragmentShader,'#include <normal_fragment_maps>',`
     if(brisaOn){
       vec2 slope=vec2(dFdx(reliefNoise),dFdy(reliefNoise));
       normal=normalize(normal+vec3(slope,0.)*closeUp*.082*brisaPhysical.y);
     }
   `)
 })
}

function parameters(f){
 return {physical:new T.Vector4(f.width,f.normal,f.variation,f.wear),depth:new T.Vector3(f.dirt,f.near,f.far)}
}

// Use authored UV in metres on a curved inspection mesh. Projecting the
// radius of a sphere on its tangent plane always samples the same texel.
function unwrap(shader){
 const src='vec2 uv=(pos*basis).xy*scale;'
 if(!shader.fragmentShader.includes(src))throw Error('Ha cambiado la proyección fotográfica')
 shader.fragmentShader=shader.fragmentShader.replace(src,'vec2 uv=pos.xy*scale;')
   .replace('(dFdx(pos)*basis).xy','dFdx(pos.xy)').replace('(dFdy(pos)*basis).xy','dFdy(pos.xy)')
}

export function surfaceLibrary(maps,{onPhoto}={}){
 const noise=grain(),cache=new Map(),active={value:true}
 const settings=new Map()
 function palette(id){
   if(!settings.has(id)){
     const f=finish(id)
     settings.set(id,{...parameters(f),f,materials:new Set()})
   }
   return settings.get(id)
 }
 function tune(id,changes){
   const entry=palette(id)
   const f=entry.f=finish(id,changes?{...entry.f,...changes}:{})
   entry.physical.set(f.width,f.normal,f.variation,f.wear)
   entry.depth.set(f.dirt,f.near,f.far)
   if(f.layer!=null&&onPhoto){onPhoto(id,f);return}
   for(const m of entry.materials){
     m.color.set(f.color);m.roughness=f.roughness;m.metalness=f.metalness
   }
 }
 function material(id,options={},metricUV=false){
   const shared=!Object.keys(options).length
   const key=(shared?id:JSON.stringify(finish(id,options)))+(metricUV?'|uv':'')
   if(cache.has(key))return cache.get(key)
   const entry=palette(id)
   const f=shared?entry.f:finish(id,options)
   const glass=id==='glass',water=id==='water'
   const roughness=f.layer!=null&&onPhoto ? .87 : f.roughness
   const m=new T.MeshStandardMaterial({color:f.color,metalness:f.metalness,roughness,
     transparent:glass||water,depthWrite:!glass,opacity:glass?.54:water?.91:1,side:T.DoubleSide})
   m.name=f.label
   if(f.layer!=null){
     extend(m,'photo-'+id+(metricUV?'-uv':''),shader=>{
       shader.vertexShader='varying vec3 samplePosition;\n'+inject(shader.vertexShader,'#include <begin_vertex>',
         metricUV?'samplePosition=vec3(uv,0.);':'samplePosition=position;')
       shader.fragmentShader='varying vec3 samplePosition;\n'+shader.fragmentShader
       relief(shader,maps,'samplePosition',f.layer+'.','1.')
       if(metricUV)unwrap(shader)
     })
   }else microfinish(m,f,noise,active,false,shared?entry:parameters(f))
   if(shared)entry.materials.add(m)
   cache.set(key,m)
   return m
 }
 function decorate(m,asset){
   const id=asset.materials[m.name]
   if(!id||id==='leaf')return
   const f=finish(id,{roughness:m.roughness,metalness:m.metalness})
   microfinish(m,f,noise,active,asset.id==='street.bin'||m.name==='bark'||m.name==='wood',palette(id))
 }
 return {material,decorate,active,tune,values:id=>({...palette(id).f}),
   reset(){for(const id of settings.keys())tune(id)},get size(){return cache.size},dispose(){
   for(const m of cache.values())m.dispose()
   cache.clear();settings.clear();noise.dispose()
 }}
}
