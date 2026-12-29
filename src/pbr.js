import * as T from 'three'
import {unaSubida} from './unaSubida.js'

// Decode the relief once. The normal texture and roughness map are shared by all sectors.
export function relief(data,w,h,gain){
 const bytes=new Uint8Array(w*h*4)
 const level=(x,y)=>data[4*(((y+h)%h)*w+(x+w)%w)+1]
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=(y*w+x)*4
   const nx=(level(x-1,y)-level(x+1,y))*gain
   const ny=(level(x,y+1)-level(x,y-1))*gain
   const len=1/Math.hypot(nx,ny,1)
   bytes[i]=Math.round(127.5*(1+nx*len))
   bytes[i+1]=Math.round(127.5*(1+ny*len))
   bytes[i+2]=Math.round(127.5*(1+len))
   bytes[i+3]=255
 }
 return bytes
}
export function stoneMaterial(map,kind,glow){
 const {width:w,height:h}=map.image
 const road=kind==='road'
 const pinta=()=>relief(map.image.getContext('2d').getImageData(0,0,w,h).data,w,h,road?.006:.005)
 const normals=unaSubida(new T.DataTexture(pinta(),w,h),pinta)
 normals.wrapS=normals.wrapT=T.RepeatWrapping
 normals.flipY=true;normals.generateMipmaps=true
 normals.minFilter=T.LinearMipmapLinearFilter;normals.magFilter=T.LinearFilter
 normals.needsUpdate=true
 const mat=new T.MeshStandardMaterial({map,normalMap:normals,roughness:.89,metalness:0,
   vertexColors:true,side:T.DoubleSide})
 mat.customProgramCacheKey=()=>kind+(glow?'-lamps':'')
 mat.onBeforeCompile=shader=>{
   const header=road?'varying float lateral;':''
   if(glow){
     Object.assign(shader.uniforms,glow.uniforms)
     shader.vertexShader='varying vec2 roadMetrical;\n'+shader.vertexShader.replace(
       '#include <begin_vertex>','#include <begin_vertex>\n roadMetrical=position.xz;')
     shader.fragmentShader='varying vec2 roadMetrical;uniform sampler2D lampMap;uniform vec2 lampOrigin;uniform float lampStrength;\n'+shader.fragmentShader
       .replace('#include <emissivemap_fragment>',`
         #include <emissivemap_fragment>
         vec2 localUV=(roadMetrical-lampOrigin)/256.;
         float d=length(vViewPosition);
         float pool=texture2D(lampMap,localUV).r*lampStrength;
         pool*=smoothstep(5.,19.,d)*(1.-smoothstep(78.,103.,d));
         totalEmissiveRadiance+=diffuseColor.rgb*pool*vec3(.72,.415,.179);
       `)
   }
   if(road)shader.vertexShader='attribute float across; varying float lateral;\n'+shader.vertexShader.replace(
     '#include <begin_vertex>','#include <begin_vertex>\n lateral=across;')
   shader.fragmentShader=header+'\n'+shader.fragmentShader
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
     #include <map_fragment>
     float chips=texture2D(map,vMapUv*3.13).g;
     ${road?`
       float shoulder=abs(lateral-.5)*2.;
       float track=1.-smoothstep(.032,.19,abs(abs(shoulder-.5)-.222));
       float verge=smoothstep(.86,1.,shoulder);
       diffuseColor.rgb*=vec3(1.48,1.37,1.21)*(.88+chips*1.1)*(1.-track*.16-.25*verge);
       diffuseColor.rgb+=vec3(.017,.014,.011)*verge;
     `:`
       diffuseColor.rgb*=.87+chips*.21;
     `}
   `).replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(${road?'.88-.18*track-.35*chips':'.94-.21*chips'},.47,.98);
   `)
 }
 return mat
}

export function streetFinish(map,kind,scale,glow){
 const mat=stoneMaterial(map,kind,glow)
 return mesh=>{
   const {position,uv}=mesh.geometry.attributes
   const across=kind==='road'?new Float32Array(uv.count):null
   for(let i=0;i<uv.count;i++){
     if(across)across[i]=uv.getY(i)
     uv.setXY(i,position.getX(i)/scale,position.getZ(i)/scale)
   }
   if(kind==='road')mesh.geometry.setAttribute('across',new T.BufferAttribute(across,1))
   mesh.material=mat
 }
}
