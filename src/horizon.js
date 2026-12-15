import * as T from 'three'
import {indexBlocks,SIZE} from './stream.js'
import {skyline,recipe} from './blocks.js'
import {packSurface} from './packSurface.js'

// The simplified wall carries one pair of coordinates per vertex. Vertical
// facades keep their bands of windows even after losing their near texture.
// Roof vertices all use zero, so this cannot project windows on the roof.
export function distantFronts(shader){
 shader.vertexShader='varying vec2 bays;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   bays=uv;`)
 shader.fragmentShader='varying vec2 bays;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 width=fwidth(bays);
   vec2 px=min(width*.52,vec2(.42));
   vec2 uv=fract(bays+vec2(.0,.04));
   vec2 point=abs(uv-.5);
   vec2 size=vec2(.317,.286);
   vec2 pane=1.-smoothstep(size-px-.002,size+px+.002,point);
   if(bays.y>0.){
     float fade=1.-smoothstep(.15,.55,max(width.x,width.y));
     float band=1.-smoothstep(.01,.18+px.y,.5-point.y);
     float lintel=smoothstep(.72,.93+px.y,uv.y);
     float sill=1.-smoothstep(.016,.052+px.y,abs(uv.y-.16));
     float reveal=1.-smoothstep(.13,.25+px.x,uv.x);
     // Keep the undersides of slabs and the depth of the pane. Average out
     // subpixel mullions progressively so distant balconies do not shimmer.
     float frame=1.-smoothstep(.01,.025+px.x,point.x);
     vec3 glass=mix(vec3(.111,.16,.18),vec3(.22,.31,.354),uv.y);
     glass*=1.-(reveal*.52+lintel*.56)*fade;
     glass+=vec3(.19,.178,.14)*frame*fade;
     diffuseColor.rgb*=1.-band*.125+(.106*sill-.23*lintel)*fade;
     diffuseColor.rgb=mix(diffuseColor.rgb,glass,mix(.361,pane.x*pane.y,fade)*.83);
   }`)
}

// Keep the real outlines of towers on the next skyline. Populate this
// layer gradually during taxi. Do not duplicate any active sector.
export function outerBlocks(scene,volumes,height,edge,stream,fronts){
 let stage,ready=false
 const distant=new T.Group(),list=[]
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 mat.onBeforeCompile=distantFronts
 distant.name='Silueta desde el aire'
 distant.visible=false;scene.add(distant)
 function* build(){
   const {cells}=indexBlocks(volumes.filter(b=>b.h>12))
   for(const [id,group] of cells){
     const [x,z]=id.split(',').map(k=>Number(k)*SIZE)
     const packet=skyline(recipe(group,x,z,height,edge,fronts)).tops
     if(!packet)continue
     const g=new T.BufferGeometry()
     for(const [k,data] of Object.entries(packet))g.setAttribute(k,new T.BufferAttribute(data,k==='uv'?2:3))
     packSurface(g);g.computeBoundingSphere()
     const m=new T.Mesh(g,mat)
     m.visible=false
     distant.add(m);list.push({id,m})
     yield
   }
 }
 return (f,high)=>{
   distant.visible=!!f&&f.h>8
   if(!f)return
   if(!ready){
     stage??=build()
     const deadline=performance.now()+1.47
     do{ready=stage.next().done}while(!ready&&performance.now()<deadline)
   }
   if(!distant.visible)return
   for(const {id,m} of list){
     const {center,radius}=m.geometry.boundingSphere
     m.visible=!stream.shown(id)&&Math.hypot(center.x-f.p[0],center.z-f.p[1])<radius+(high?1310:817)
   }
 }
}
