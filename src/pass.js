import * as T from 'three'
import {sidePoint} from './desert.js'

// Use the same asphalt textures as the rest of the city. Distance from the
// centre and chainage drive the paint without overlapping coplanar meshes.
function passMaterial(source){
 const mat=source.clone()
 mat.customProgramCacheKey=()=> 'desert-road'
 mat.onBeforeCompile=shader=>{
   source.onBeforeCompile(shader)
   shader.vertexShader='attribute float chainage; varying float stationM;\n'+shader.vertexShader.replace(
     '#include <begin_vertex>','#include <begin_vertex>\n stationM=chainage;')
   shader.fragmentShader='varying float stationM;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     float metres=(lateral-.5)*6.6;
     float widthM=max(.002,.6*fwidth(metres));
     float edgeM=abs(metres);
     float lineSide=1.-smoothstep(.064-widthM,.064+widthM,abs(edgeM-2.91));
     float centre=1.-smoothstep(.07-widthM,.07+widthM,edgeM);
     float turn=abs(mod(stationM+2.,8.)-4.);
     float fadeM=max(.03,fwidth(stationM)*.55);
     float dashes=1.-smoothstep(1.86-fadeM,1.86+fadeM,turn);
     float stone=texture2D(map,vMapUv*1.63).r;
     float dust=texture2D(map,vMapUv*.54).r;
     float grit=smoothstep(3.13,3.54,edgeM+(stone-.1)*1.84+(chips-.1)*.84);
     vec3 gravel=mix(vec3(.175,.127,.078),vec3(.69,.544,.363),clamp(dust*2.7+stone*1.85+chips-.21,0.,1.));
     diffuseColor.rgb=mix(diffuseColor.rgb,gravel*(.65+2.6*chips),grit);
     float marking=max(centre*dashes,lineSide)*(1.-smoothstep(.075,.38,widthM));
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.80,.674),marking*clamp(.65+chips*2.,0.,1.));
   `)
 }
 return mat
}
export function mountainPass(scene,buildings,profile,prepare,batch){
 const {points,offsets}=profile
 let mat
 for(let start=0;start<points.length-1;start+=80){
   const p=[],uv=[],s=[],indices=[],end=Math.min(start+80,points.length-1)
   for(let i=start;i<=end;i++){
     const a=points[i]
     for(const d of offsets){
       p.push(...sidePoint(a,d))
       uv.push(0,.5+d/6.6);s.push(a.s)
     }
     if(i===end)break
     const n=(i-start)*4
     for(let k=n;k<n+3;k++)indices.push(k,k+5,k+4,k,k+1,k+5)
     if(i%14===7&&profile.clear(a))for(const sign of [-1,1]){
       const [x,y,z]=sidePoint(a,sign*4.04),yaw=-Math.atan2(a.nz,a.nx)
       batch.block('#e5dfcc',x,y+.38,z,.135,1.28,.115,yaw)
       batch.block('#23272b',x,y+.83,z,.14,.23,.123,yaw)
       batch.block(sign>0?'#ffc135':'#fff5cd',x,y+.84,z,.073,.105,.13,yaw)
     }
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(p,3))
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   g.setAttribute('chainage',new T.Float32BufferAttribute(s,1))
   g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(p.length).fill(1),3))
   g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere()
   const m=new T.Mesh(g,mat||null)
   if(!mat){prepare(m);mat=passMaterial(m.material)}
   else prepare(m)
   m.material=mat;m.receiveShadow=true
   scene.add(m);buildings.push(m)
 }
}
