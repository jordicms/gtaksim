import * as T from 'three'

// Resolve the multisampled scene once. Reconstruct in view metres so the
// contact radius also works in first person and does not change with FOV.
export function optics(renderer,camera){
 let target
 const size=new T.Vector2()
 const quad=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const uniforms={colour:{value:null},depthBuffer:{value:null},pixel:{value:new T.Vector2()},invP:{value:camera.projectionMatrixInverse}}
 const film=new T.ShaderMaterial({depthWrite:false,depthTest:false,uniforms,
 vertexShader:`varying vec2 q;
 void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 uniform sampler2D colour,depthBuffer;
 uniform mat4 invP;
 uniform vec2 pixel;
 varying vec2 q;
 vec3 viewPoint(vec2 v){
   vec4 p=invP*vec4(v*2.-1.,texture2D(depthBuffer,v).r*2.-1.,1.);
   return p.xyz/p.w;
 }
 vec3 axis(vec3 p,vec2 stepUV){
   vec3 a=viewPoint(q+stepUV)-p,b=p-viewPoint(q-stepUV);
   return abs(a.z)<abs(b.z)?a:b;
 }
 float contact(vec3 p){
   if(p.z < -84.)return 0.;
   vec3 n=normalize(cross(axis(p,vec2(pixel.x,0.)),axis(p,vec2(0.,pixel.y))));
   float radius=min(.083,.78/(-p.z*invP[1][1]));
   vec2 dir=vec2(1.,0.);
   float sum=0.;
   for(int i=0;i<14;i++){
     float u=(float(i)+1.)/14.;
     vec2 offset=dir*vec2(pixel.x/pixel.y,1.)*(pixel.y*1.6+radius*u*u);
     vec3 v=viewPoint(q+offset)-p;
     float d=length(v);
     sum+=max(0.,(dot(n,v)-.012-.00032*(-p.z))/max(.001,d)-.065)*(1.-smoothstep(.06,1.56,d));
     dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
   }
   return min(.55,sum*.171)*(1.-smoothstep(52.,84.,-p.z));
 }
 void main(){
   vec3 p=viewPoint(q);
   vec3 c=texture2D(colour,q).rgb;
   c*=1.-contact(p)*vec3(1.,.945,.84);
   float grey=dot(c,vec3(.2126,.7152,.0722));
   c=mix(vec3(grey),c,1.048);
   c*=1.-.27*dot(q-.5,q-.5);
   gl_FragColor=vec4(max(c,vec3(0.)),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`})
 quad.add(new T.Mesh(new T.PlaneGeometry(2,2),film))
 function resize(high){
   target?.dispose();target=null
   if(!high||!renderer.extensions.has('EXT_color_buffer_float'))return
   renderer.getDrawingBufferSize(size)
   const {x,y}=size
   target=new T.WebGLRenderTarget(x,y,{type:T.HalfFloatType,samples:Math.min(4,renderer.capabilities.maxSamples),
    depthTexture:new T.DepthTexture(x,y,T.UnsignedIntType)})
   uniforms.colour.value=target.texture;uniforms.depthBuffer.value=target.depthTexture
   uniforms.pixel.value.set(1/x,1/y)
 }
 function render(scene){
   if(!target){renderer.render(scene,camera);return}
   renderer.info.autoReset=false;renderer.info.reset()
   renderer.setRenderTarget(target);renderer.render(scene,camera)
   renderer.setRenderTarget(null);renderer.render(quad,eye)
   renderer.info.autoReset=true
 }
 return {resize,render}
}
