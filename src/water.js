import * as T from 'three'
import {Surface,grain} from './art.js'
import {tideSections} from './strand.js'
import {materialDelMar} from './costa/mar.js'
export {wavePixels} from './costa/olas.js'

// Add the original bends to the regular stations. This keeps the wet edge
// aligned with the coast used by walking, even at the tip of a breakwater.
export function shoreGeometry(edge,shore=[]){
 const sea=new Surface(),beach=new Surface()
 const {spans,section}=tideSections(shore)
 // Measure the wet strip from its own waterline. The widest part of
 // each spit stays dry, including where its two shores meet the sand.
 function sand(x,z,u,next,end,far,wetLeft=false){
   const row=(a,b,t)=>{
     const width=Math.max(0,b-a)
     const depth=Math.min(23,width*(wetLeft?.5:1))
     const point=(v,d)=>[[v,-.121+.001*d,t],23-d]
     return [point(wetLeft?a-.23:a,wetLeft?-.23:23),point(wetLeft?a+depth:a,depth),
       point(b-depth,depth),point(b+.23,-.23)]
   }
   const first=row(x,end,z),last=row(u,far,next)
   const tri=([a,m],[b,n],[c,t])=>beach.tri(a,b,c,0xffffff,[[m,a[2]-z],[n,b[2]-z],[t,c[2]-z]])
   for(let i=1;i<4;i++){
     if(first[i][0][0]-first[i-1][0][0]>1e-6)tri(first[i-1],first[i],last[i])
     if(last[i][0][0]-last[i-1][0][0]>1e-6)tri(first[i-1],last[i],last[i-1])
   }
 }
 function strip(z,next,land){
   const x=edge(z),u=edge(next),height=-.071
   const q=section((z+next)*.5)
   const right=q?q.outer(z):x,far=q?q.outer(next):u
   if(land){
     sand(x-23,z,u-23,next,q?.inner?x:right,q?.inner?u:far)
     // Overlap the coarser inland grid at abrupt changes in shoreline angle.
     const reach=(v,w)=>Math.max(0,edge(v)-edge(w))
     const left=x-24-Math.max(reach(z,z+7),reach(z,z-7))
     const lower=u-24-Math.max(reach(next,next+7),reach(next,next-7))
     beach.quad([left,-.29,z],[x-23,-.098,z],[u-23,-.098,next],[lower,-.29,next],0xffffff,1,next-z)
   }
   if(q?.inner){
     const a=q.inner(z),b=q.inner(next)
     sand(a,z,b,next,right,far,true)
     // A short sheet of sea runs behind the tip. It must not extend
     // beyond its own bank or cover the dry sand on the other side.
     const west=[x-3,height,z],east=[a+.55,height,z]
     const from=[u-3,height,next],to=[b+.55,height,next]
     const w=a+.55-x+3,t=b+.55-u+3
     sea.tri(west,east,to,0xffffff,[[0,0],[w,0],[t,next-z]])
     sea.tri(west,to,from,0xffffff,[[0,0],[t,next-z],[0,next-z]])
   }
   sea.quad([right-3,height,z],[right+16400,height,z],[far+16400,height,next],[far-3,height,next],0xffffff,16403,next-z)
 }
 const end=Math.max(5680,Math.ceil((shore.at(-1)?.[1]||0)/10)*10)
 const points=new Set(shore.map(p=>p[1]).filter(z=>z>-4260&&z<end))
 for(const {from,to} of spans){points.add(from);points.add(to)}
 for(let z=-4260;z<=end;z+=10)points.add(z)
 const stations=Array.from(points).sort((a,b)=>a-b)
 strip(-18000,-4260,false)
 for(let i=1;i<stations.length;i++)strip(stations[i-1],stations[i],true)
 strip(end,18000,false)
 return {sea,beach}
}

export function coastline(scene,edge,shore,sky,extendBeach,sencillo=false){
 const {sea,beach}=shoreGeometry(edge,shore)
 extendBeach?.(beach)
 const sand=beach.flush(scene,grain('#efd6a4',43))
 sand.material.onBeforeCompile=shader=>{
   shader.uniforms.seaTime=sky.time;shader.uniforms.sandNoise=sky.vapour
   shader.vertexShader='varying vec3 beachM;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     beachM=vec3(position.x,position.z,position.y<-.122?23.:23.-uv.x);
   `)
   shader.fragmentShader='varying vec3 beachM; uniform sampler2D sandNoise; uniform float seaTime;\n'+shader.fragmentShader
     .replace('#include <map_fragment>',`
       vec2 p=beachM.xy;
       vec3 sampledDiffuseColor=texture2D(map,p*.62).rgb;
       sampledDiffuseColor*=.83+.34*texture2D(sandNoise,p*.46).b;
       vec3 dunes=texture2D(sandNoise,p*.068).rgb;
       float ripple=sin(p.x*19.+p.y*6.+dunes.r*12.)*(1.-smoothstep(.06,.3,fwidth(p.x)));
       float wash=1.-smoothstep(2.2,5.6,beachM.z+.24*sin(.14*p.y+seaTime*.21)+1.2*dunes.g);
       diffuseColor.rgb*=sampledDiffuseColor*(.78+.30*dunes.g+.18*dunes.b+.042*ripple);
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.51,.55,.63),wash);
     `)
 }
 const ocean=new T.Mesh(sea.geometry(),materialDelMar(sky,shore,sencillo))
 ocean.renderOrder=-1
 ocean.name='Mediterrani'
 ocean.layers.enable(1)
 scene.add(ocean)
 return ocean
}

// One low-poly hull and two cambered sails, instanced along the coast.
// The hull rocks about the waterline and the mast follows the same transform.
export function sailboat(time){
 const s=new Surface()
 const cross=(u,k)=>{
   const w=Math.pow(Math.max(.001,1-u*u),.65)*(1.12-.32*u)
   return [k*w,.68+.31*u*u,u*4.68]
 }
 for(let i=0;i<14;i++){
   const a=i/7-1,b=(i+1)/7-1
   const bottom=([x,,z],v)=>[x*.61,v,z*.91]
   const left=cross(a,-1),right=cross(a,1),fore=cross(b,1),aft=cross(b,-1)
   s.quad(left,right,fore,aft,'#ba9b6a')
   for(const k of [-1,1]){
     const p=cross(a,k),q=cross(b,k)
     s.quad(p,q,bottom(q,.13),bottom(p,.13),'#f5f0d7')
     s.quad(bottom(p,.13),bottom(q,.13),bottom(q,-.57),bottom(p,-.57),'#263c4b')
   }
 }
 for(const k of [-1,1]){
   const sail=(u,v)=>[1.23*Math.sin(Math.PI*u)*(1-v),1.42+v*(k===1?10:8.7),k*(.09+3.99*u*(1-v)+v*.41)]
   for(let i=0;i<6;i++)for(let j=0;j<7;j++){
     const a=i/6,b=(i+1)/6,t=j/7,z=(j+1)/7
     const color=k===-1&&j===1?'#e37450':j%2?'#fbf8e9':'#f4f3e7'
     s.tri(sail(a,t),sail(b,t),sail(b,z),color)
     if(j<6)s.tri(sail(a,t),sail(b,z),sail(a,z),color)
   }
   s.quad([k*.06,.51,-.08],[k*.06,.51,.08],[k*.047,11.93,.079],[k*.047,11.93,-.079],'#d3d5ce')
 }
 s.quad([-.06,.56,-.08],[.06,.56,-.08],[.047,11.93,-.079],[-.047,11.93,-.079],'#cacac9')
 const shape=s.geometry(),mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 mat.onBeforeCompile=shader=>{
   shader.uniforms.swellTime=time
   shader.vertexShader='uniform float swellTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     float t=swellTime*1.11+instanceMatrix[3].z*.56;
     float roll=.028*sin(t);
     transformed.xy=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*transformed.xy;
     transformed.y+=.057*sin(t*1.58);
   `)
 }
 shape.userData.finishMaterial=mat
 return shape
}
