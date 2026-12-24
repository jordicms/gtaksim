import * as T from 'three'

// Resolve the multisampled scene once. Reconstruct in view metres so the
// contact radius also works in first person and does not change with FOV.
export function optics(renderer,camera,controls){
 let target,highlights
 const size=new T.Vector2()
 const quad=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const uniforms={colour:{value:null},depthBuffer:{value:null},lights:{value:null},pixel:{value:new T.Vector2()},invP:{value:camera.projectionMatrixInverse}}
 // Isolate only very bright surfaces (headlights, lanterns and the solar disc)
 // before filtering. Keep broad daylight areas and dashboard text sharp.
 const prefilter=new T.ShaderMaterial({depthWrite:false,depthTest:false,uniforms:{colour:uniforms.colour,pixel:uniforms.pixel},
   vertexShader:`varying vec2 q;
    void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}`,
   fragmentShader:`varying vec2 q;uniform vec2 pixel;uniform sampler2D colour;
    vec3 bright(vec2 uv){
      vec3 c=texture2D(colour,uv).rgb;
      float hot=max(c.r,max(c.g,c.b));
      return min(c,vec3(5.))*smoothstep(1.05,2.4,hot);
    }
    void main(){
      vec2 r=vec2(pixel.x,-pixel.y);
      gl_FragColor=vec4((bright(q+pixel)+bright(q-pixel)+bright(q+r)+bright(q-r))*.25,1.);
    }`
 })
 const film=new T.ShaderMaterial({depthWrite:false,depthTest:false,uniforms,
 vertexShader:`varying vec2 q;
 void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 uniform sampler2D colour,depthBuffer,lights;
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
   vec2 r=pixel*4.85;
   vec3 glow=texture2D(lights,q).rgb*4.;
   glow+=2.*(texture2D(lights,q+vec2(r.x,0.)).rgb+texture2D(lights,q-vec2(r.x,0.)).rgb);
   glow+=2.*(texture2D(lights,q+vec2(0.,r.y)).rgb+texture2D(lights,q-vec2(0.,r.y)).rgb);
   glow+=texture2D(lights,q+r).rgb+texture2D(lights,q-r).rgb;
   glow+=texture2D(lights,q+vec2(r.x,-r.y)).rgb+texture2D(lights,q-vec2(r.x,-r.y)).rgb;
   c+=glow*.009;
   float grey=dot(c,vec3(.2126,.7152,.0722));
   c=mix(vec3(grey),c,1.028);
   c*=1.-.21*dot(q-.5,q-.5);
   gl_FragColor=vec4(max(c,vec3(0.)),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`})
 controls?.configure?.(film)
 const plane=new T.Mesh(new T.PlaneGeometry(2,2),film)
 quad.add(plane)
 function resize(high){
   // The restored context can lose float attachments at the same size.
   const hdr=high&&renderer.extensions.has('EXT_color_buffer_float')
   if(hdr)renderer.getDrawingBufferSize(size)
   if(hdr&&target&&target.width===size.x&&target.height===size.y&&
      target.samples===Math.min(controls?.samples??4,renderer.capabilities.maxSamples))return
   target?.dispose();highlights?.dispose()
   target=highlights=null
   uniforms.colour.value=uniforms.depthBuffer.value=uniforms.lights.value=null
   if(!hdr)return
   const {x,y}=size
   target=new T.WebGLRenderTarget(x,y,{type:T.HalfFloatType,samples:Math.min(controls?.samples??4,renderer.capabilities.maxSamples),
    depthTexture:new T.DepthTexture(x,y,T.UnsignedIntType)})
   highlights=new T.WebGLRenderTarget(Math.ceil(x/4),Math.ceil(y/4),{type:T.HalfFloatType,depthBuffer:false})
   uniforms.lights.value=highlights.texture
   uniforms.colour.value=target.texture;uniforms.depthBuffer.value=target.depthTexture
   uniforms.pixel.value.set(1/x,1/y)
 }
 // `luego` se llama con el destino de la escena todavía puesto.
 function render(scene,luego){
   if(!target){renderer.render(scene,camera);luego?.();return}
   renderer.info.autoReset=false;renderer.info.reset()
   renderer.setRenderTarget(target);renderer.render(scene,camera);luego?.()
   if(controls?.bloom!==false){
     plane.material=prefilter
     renderer.setRenderTarget(highlights);renderer.render(quad,eye)
   }
   plane.material=film
   renderer.setRenderTarget(null);renderer.render(quad,eye)
   renderer.info.autoReset=true
 }
 return {resize,render}
}
