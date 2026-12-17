import {materials} from './surfaceTypes.js'

// Sample each face in a stable tangent frame derived from world metres.
// Texture arrays isolate the mip chains of unlike materials. Project the
// position derivatives, not a discontinuous UV at corners or roof seams.
const detail=`
uniform highp sampler2DArray facadeMaps;
float photograph(vec3 pos,vec3 axis,float layer,float strength,inout vec3 rgb,inout vec3 N){
  vec3 n=inverseTransformDirection(N,viewMatrix);
  vec3 t=dot(axis,axis)>.01?normalize(axis):
    abs(n.y)>.9999?vec3(1.,0.,0.):normalize(vec3(n.z,0.,-n.x));
  vec3 b=normalize(cross(n,t));
  const float widths[${materials.length}]=float[${materials.length}](${materials.map(m=>m[3].toFixed(3)).join(',')});
  float scale=1./widths[int(layer+.5)];
  mat3 basis=mat3(t,b,n);
  vec2 uv=(pos*basis).xy*scale;
  vec2 dx=(dFdx(pos)*basis).xy*scale,dy=(dFdy(pos)*basis).xy*scale;
  vec4 sampleMap=textureGrad(facadeMaps,vec3(uv,layer),dx,dy);
  float mask=strength*(1.-smoothstep(27.,116.,length(vViewPosition)));
  vec2 slopes=(sampleMap.gb*255.-128.)/127.;
  float z=sqrt(max(.001,1.-dot(slopes,slopes)));
  vec3 local=normalize(mix(vec3(0.,0.,1.),vec3(slopes,z),mask));
  N=normalize(mat3(viewMatrix)*basis*local);
  rgb*=mix(1.,clamp(sampleMap.r*(255./128.),.48,1.53),strength);
  return (sampleMap.a-.824)*mask;
}
`

export function relief(shader,maps,position,layer,amount,axis='vec3(0.)',lambert=false){
 shader.uniforms.facadeMaps=maps
 shader.fragmentShader=shader.fragmentShader
   .replace('void main() {',detail+'\nvoid main() {')
   .replace('#include <normal_fragment_maps>',`
     #include <normal_fragment_maps>
     float roughDelta=photograph(${position},${axis},${layer},${amount},diffuseColor.rgb,normal);
     ${lambert?'':'roughnessFactor=clamp(roughnessFactor+roughDelta*.72,.16,1.);'}
   `)
 maps.extendRelief?.(shader)
}
