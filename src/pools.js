import {ShapeUtils,Vector2} from 'three'
import {Surface} from './art.js'
import {pavingMesh} from './outdoorFloors.js'
import {buildingIndex,dist,segment} from './geo.js'

export const poolIndex=map=>buildingIndex((map.pools||[]).map(p=>({p})))
const waterUV=[[-1,0],[-1,0],[-1,0]]

// The wave machine sends its crests across a single basin. Interpolate
// a smooth falloff at its rim so the moving water never washes over the
// fixed paving. The swimmers follow the same phase as the vertex shader.
export function waveBank(p,ring){
 let d=3.38
 for(let j=0;j<ring.length;j++)d=Math.min(d,segment(p[0],p[1],ring[j],ring[(j+1)%ring.length]).d)
 const u=d/3.38
 return u*u*(3-2*u)
}
export function waveLift([x,z],t,bank){
 const pulse=.5+.5*Math.cos((x+987+(z-1132)*.13)*.554+t*1.72)
 return bank*(.227*pulse*pulse-.022)
}
function waveSheet(surface,p,level,triangles){
 const cache=new Map()
 function weight(q){
   const key=q.join('/')
   if(!cache.has(key))cache.set(key,[-2,waveBank(q,p)])
   return cache.get(key)
 }
 function split(a,b,c){
   const ab=dist(a,b),bc=dist(b,c),ca=dist(c,a)
   if(Math.max(ab,bc,ca)<1.76){
     surface.tri([a[0],level,a[1]],[b[0],level,b[1]],[c[0],level,c[1]],'#41929e',[weight(a),weight(b),weight(c)])
     return
   }
   if(bc>ab&&bc>=ca)[a,b,c]=[b,c,a]
   else if(ca>ab)[a,b,c]=[c,a,b]
   const m=[(a[0]+b[0])*.5,(a[1]+b[1])*.5]
   split(a,m,c);split(m,b,c)
 }
 for(const [a,b,c] of triangles)split(p[a],p[b],p[c])
}

// Share the actual outer lip with the garden survey. A simple buffer
// around the water alone misses mitred corners and retaining walls.
export function poolOutline(ring){
 const p=ring.filter((a,j)=>dist(a,ring[(j+1)%ring.length])>.01)
 if(p.length<3)return
 const outline=p.map(v=>new Vector2(...v))
 const sign=ShapeUtils.isClockWise(outline)?-1:1
 const out=p.map(([x,z],i)=>{
   const q=p[(i+1)%p.length],length=dist(q,p[i])
   return [(q[1]-z)*sign/length,(x-q[0])*sign/length]
 })
 const rim=p.map(([x,z],i)=>{
   const a=out[i],b=out[(i+p.length-1)%p.length]
   const k=.195/Math.max(.67,1+a[0]*b[0]+a[1]*b[1])
   return [x+k*(a[0]+b[0]),z+k*(a[1]+b[1])]
 })
 return {p,outline,rim}
}

// Keep the water horizontal even on terraced parcels. Sample the rendered
// ground along long sides and close the downhill edge with a retaining wall.
export function poolGeometry(pools,bed,poolFloor,wavePool,terraces,furnish){
 const surface=new Surface()
 for(const ring of pools){
   const shape=poolOutline(ring)
   if(!shape)continue
   const {p,outline,rim}=shape
   let high=-Infinity,low=Infinity
   for(const [i,a] of rim.entries()){
     const b=rim[(i+1)%p.length],n=Math.max(1,Math.ceil(dist(a,b)/2.5))
     for(let j=0;j<n;j++){
       const y=bed(a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n)
       high=Math.max(high,y);low=Math.min(low,y)
     }
   }
   // A furnished deck may be above the underlying terrain triangles.
   const deck=poolFloor?.(ring)
   const level=Math.max(high,deck??high)+.046,top=level+.085
   const terrace=terraces?.get(ring)
   if(terrace?.outer&&deck==null){
     const y=pavingMesh(surface,ring,rim,terrace,top,low)
     terrace.level=y
     furnish?.(terrace,y)
   }
   const at=([x,z],y)=>[x,y,z]
   const triangles=ShapeUtils.triangulateShape(outline,[])
   if(ring===wavePool)waveSheet(surface,p,level,triangles)
   else for(const tri of triangles)
     surface.tri(...tri.map(i=>at(p[i],level)),'#41929e',waterUV)
   for(let i=0;i<p.length;i++){
     const j=(i+1)%p.length,a=p[i],b=p[j],u=rim[i],v=rim[j]
     surface.quad(at(a,level),at(b,level),at(b,top),at(a,top),'#508295')
     surface.quad(at(a,top),at(b,top),at(v,top),at(u,top),'#f4e4c9')
     surface.quad(at(u,top),at(v,top),at(v,low-.18),at(u,low-.18),'#d0b795')
   }
 }
 return surface
}

// All basins in a sector share one draw call and the sea's wave texture.
// The negative U coordinate marks water, leaving the stone surround dry.
export function poolFinish(shader,sea){
 shader.uniforms.poolTime=sea.time
 shader.uniforms.poolWaves=sea.waves
 shader.uniforms.poolLight=sea.sunDir
 shader.uniforms.poolSky=sea.skyEdge
 shader.vertexShader='varying vec4 basin; uniform float poolTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   basin=uv.x>2. ? vec4(uv,0.,2.) : vec4(position,uv.x);
   if(uv.x< -1.5){
     float pulse=.5+.5*cos((position.x+987.+(position.z-1132.)*.13)*.554+poolTime*1.72);
     transformed.y+=uv.y*(.227*pulse*pulse-.022);
     basin=vec4(transformed,-2.-uv.y);
   }
 `)
 shader.fragmentShader='varying vec4 basin; uniform float poolTime; uniform sampler2D poolWaves; uniform vec3 poolLight,poolSky;\n'+
   shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   if(basin.w>1.5){
     vec2 grid=basin.xy;
     vec2 span=clamp(fwidth(grid),.002,.42);
     vec2 joint=abs(fract(grid+.5)-.5);
     vec2 seam=1.-smoothstep(vec2(.003),vec2(.018)+span,joint);
     vec2 cell=floor(grid);
     float pigment=.043*sin(dot(cell,vec2(2.4,3.8))+cos(cell.y*1.78));
     float range=1.-smoothstep(8.,34.,length(vViewPosition));
     diffuseColor.rgb*=1.+range*(pigment-.27*max(seam.x,seam.y));
   }else if(basin.w<-.5){
     vec3 eye=normalize(cameraPosition-basin.xyz);
     vec3 smallWave=texture2D(poolWaves,basin.xz*.19+vec2(.018,-.015)*poolTime).rgb-.5;
     vec3 waterNormal=normalize(vec3(smallWave.x*.3,1.,smallWave.y*.3));
     float foam=0.;
     if(basin.w< -1.5){
       float bank=-2.-basin.w;
       float phase=(basin.x+987.+(basin.z-1132.)*.13)*.554+poolTime*1.72;
       float pulse=.5+.5*cos(phase);
       waterNormal=normalize(waterNormal+vec3(1.,0.,.13)*(.127*bank*pulse*sin(phase)));
       foam=smoothstep(.77,1.08,pulse+smallWave.r*.34)*bank;
     }
     float fresnel=pow(1.-clamp(dot(waterNormal,eye),0.,1.),4.);
     float glitter=pow(max(0.,dot(reflect(-eye,waterNormal),poolLight)),100.);
     diffuseColor.rgb=mix(diffuseColor.rgb*(1.+smallWave.z*.58),poolSky,.6*fresnel)+vec3(.78,.87,.82)*glitter;
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.96,1.),foam*.51);
   }
 `)
}
