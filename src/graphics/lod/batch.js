import * as T from 'three'
import {derived,extend,inject} from '../materials/shader.js'

// Complementary ordered coverage. Avoid transparent sorting, double
// silhouettes and a second pass in the interiors of the LOD bands.
function dissolve(mat,near,foliage=false){
 // In the existing multisampled colour pass, fade needles and trunks
 // with subsamples of a pixel. An ordered discard is conspicuous on
 // stationary crowns. Keep it for depth maps and single-sample targets.
 if(foliage)mat.onBeforeRender=renderer=>{
   const msaa=renderer.getRenderTarget()?.samples>1
   if(mat.alphaToCoverage!==msaa){
     mat.alphaToCoverage=msaa
     mat.needsUpdate=true
   }
 }
 return extend(mat,'lod-'+(near?'high':'low'),shader=>{
   const varying='varying float brisaCoverage;\n'
   shader.vertexShader=varying+'attribute float brisaMix;\n'+inject(shader.vertexShader,'#include <begin_vertex>',
     'brisaCoverage=brisaMix;')
   if(mat.alphaToCoverage&&foliage){
     // Centre the edge on the same cutout as the sun's depth pass.
     shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>',`
       #ifdef USE_ALPHATEST
         float halfEdge=max(.001,fwidth(diffuseColor.a)*.5);
         diffuseColor.a=smoothstep(alphaTest-halfEdge,alphaTest+halfEdge,diffuseColor.a);
         if(diffuseColor.a==0.) discard;
       #endif
     `)
     shader.fragmentShader=varying+inject(shader.fragmentShader,'#include <opaque_fragment>',
       'gl_FragColor.a*=smoothstep(0.,.82,'+(near?'brisaCoverage':'1.-brisaCoverage')+');')
     return
   }
   shader.fragmentShader=varying+inject(shader.fragmentShader,'#include <clipping_planes_fragment>',`
     float cell=fract(52.982 * fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
     if(cell ${near?'>=':'<'} brisaCoverage) discard;
   `)
 })
}

// A pool spans source batches, with a single material and a shared geometry
// per primitive. The mix attribute belongs to the pool, never to the source.
export function instancePool(root,part,{near,shadows,decorate,name,foliage}){
 const geometry=part.geometry.clone()
 const surface=derived(part.material)
 const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,
   map:surface.map,alphaTest:surface.alphaTest,alphaMap:surface.alphaMap,side:surface.side})
 depth.onBeforeCompile=part.depthPatch??depth.onBeforeCompile
 decorate?.(surface,depth)
 const material=dissolve(surface,near,foliage)
 dissolve(depth,near)
 let mesh,mix,count=0,capacity=0
 function reserve(n){
   if(n<=capacity)return
   const old=mesh
   capacity=Math.max(n,16,capacity*2)
   mesh=new T.InstancedMesh(geometry,material,capacity)
   mesh.name=name;mesh.count=0
   mesh.frustumCulled=false
   mesh.castShadow=shadows;mesh.receiveShadow=true
   mesh.customDepthMaterial=depth
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
   mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(capacity*3),3).setUsage(T.DynamicDrawUsage)
   const next=new T.InstancedBufferAttribute(new Float32Array(capacity),1).setUsage(T.DynamicDrawUsage)
   if(old){
     mesh.instanceMatrix.array.set(old.instanceMatrix.array)
     mesh.instanceColor.array.set(old.instanceColor.array)
     next.array.set(mix.array)
     old.removeFromParent();old.dispose()
     // Free the old GPU attribute before changing its capacity.
     geometry.dispose()
   }
   mix=next;geometry.setAttribute('brisaMix',mix)
   root.add(mesh)
 }
 function write(matrix,color,amount){
   reserve(count+1)
   mesh.setMatrixAt(count,matrix);mesh.setColorAt(count,color)
   mix.setX(count,amount);count++
 }
 function finish(){
   if(!mesh)return
   mesh.count=count
   mesh.visible=count>0
   if(count)for(const attribute of [mesh.instanceMatrix,mesh.instanceColor,mix]){
     attribute.clearUpdateRanges()
     attribute.addUpdateRange(0,count*attribute.itemSize)
     attribute.needsUpdate=true
   }
   count=0
 }
 function dispose(){
   mesh?.removeFromParent();mesh?.dispose()
   geometry.dispose();material.dispose();depth.dispose()
 }
 return {write,finish,dispose,get mesh(){return mesh}}
}
