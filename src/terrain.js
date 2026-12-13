import * as T from 'three'
import {random} from './geo.js'

// Periodic noise sampled in map metres. Both meshes evaluate identical fields
// at a sector boundary. No per-sector texture allocation for material variation.
export function soilPixels(n=256){
 const r=random(42731),data=new Uint8Array(n*n*4)
 const layers=[4,8,16,32,64,128].map(k=>{
  const grid=Float32Array.from({length:k*k},()=>r())
  const sample=(x,z)=>grid[x%k+(z%k)*k]
  const fade=x=>x*x*(3-2*x)
  return (X,Z)=>{
   const a=X*k/n,b=Z*k/n,x=Math.floor(a),z=Math.floor(b)
   const f=fade(a-x),g=fade(b-z)
   return (1-g)*((1-f)*sample(x,z)+f*sample(x+1,z))+g*((1-f)*sample(x,z+1)+f*sample(x+1,z+1))
  }
 })
 for(let z=0;z<n;z++)for(let x=0;x<n;x++){
  const i=4*(z*n+x)
  const [a,b,c,d,e,f]=layers.map(fn=>fn(x,z))
  data[i]=255*(.45*a+.25*b+.16*c+.09*d+.05*e)
  data[i+1]=255*(.44*c+.27*d+.18*e+.11*f)
  data[i+2]=255*(.55*f+.45*r())
  data[i+3]=255
 }
 return data
}
export function soilMap(){
 const map=new T.DataTexture(soilPixels(),256,256)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.generateMipmaps=true
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true
 return map
}
export function landscape(shader,soil,backdrop=false){
 shader.uniforms.soilDetail={value:soil}
 shader.vertexShader='varying vec3 locationM; varying float incline;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   locationM=position;
   incline=length(normal.xz);
 `)
 shader.fragmentShader='uniform sampler2D soilDetail; varying vec3 locationM; varying float incline;\n'+shader.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 field=locationM.xz;
    float upland=smoothstep(43.,127.,locationM.y);
    vec3 grove=texture2D(soilDetail,field*.0023).rgb;
    vec3 clumps=texture2D(soilDetail,field*.0261).rgb;
    float patchTone=grove.r*.56+grove.g*.21+clumps.r*.23;
    float rock=smoothstep(.35,.68,incline+.52*(patchTone-.45)+.20*(clumps.g-.5));
    vec3 green=mix(vec3(.054,.103,.057),vec3(.245,.263,.102),smoothstep(.26,.69,patchTone));
    vec3 ridge=mix(green,vec3(.39,.306,.211),rock);
    float detail=1.+.62*(clumps.g-.5)+.46*(clumps.b-.5);
    diffuseColor.rgb=mix(diffuseColor.rgb,ridge*detail,upland*${backdrop?'1.':'.61'});
    diffuseColor.rgb*=1.+(.16+.48*upland)*(clumps.r-.5);
   `)
   .replace('#include <fog_fragment>',`
    float mist=1.-exp(-.00058*max(vFogDepth-42.,0.));
    vec3 scatter=fogColor*vec3(.68,.81,.94);
    gl_FragColor.rgb=mix(gl_FragColor.rgb,scatter,mist*.93);
   `)
}
