import {ShapeUtils,Vector2} from 'three'
import {Surface} from './art.js'
import {buildingIndex,dist} from './geo.js'

export const poolIndex=map=>buildingIndex((map.pools||[]).map(p=>({p})))
const waterUV=[[-1,0],[-1,0],[-1,0]]

// Keep the water horizontal even on terraced parcels. Sample the rendered
// ground along long sides and close the downhill edge with a retaining wall.
export function poolGeometry(pools,bed,poolFloor){
 const surface=new Surface()
 for(const ring of pools){
   const p=ring.filter((a,j)=>dist(a,ring[(j+1)%ring.length])>.01)
   if(p.length<3)continue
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
   const at=([x,z],y)=>[x,y,z]
   for(const tri of ShapeUtils.triangulateShape(outline,[]))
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
 shader.vertexShader='varying vec4 basin;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   basin=vec4(position,uv.x);
 `)
 shader.fragmentShader='varying vec4 basin; uniform float poolTime; uniform sampler2D poolWaves; uniform vec3 poolLight,poolSky;\n'+
   shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   if(basin.w<-.5){
     vec3 eye=normalize(cameraPosition-basin.xyz);
     vec3 smallWave=texture2D(poolWaves,basin.xz*.19+vec2(.018,-.015)*poolTime).rgb-.5;
     vec3 waterNormal=normalize(vec3(smallWave.x*.3,1.,smallWave.y*.3));
     float fresnel=pow(1.-clamp(dot(waterNormal,eye),0.,1.),4.);
     float glitter=pow(max(0.,dot(reflect(-eye,waterNormal),poolLight)),100.);
     diffuseColor.rgb=mix(diffuseColor.rgb*(1.+smallWave.z*.58),poolSky,.6*fresnel)+vec3(.78,.87,.82)*glitter;
   }
 `)
}
