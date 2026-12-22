// Dibujo ligero de Benicàssim con WebGL 2 directo: suelo y mar en una sola
// malla, cajas repetidas para los edificios y su sombra. Sin Three.
import {frame,ground,patch} from './marco.js'
import {fov,lens as angle} from './ruta.js'

const common=`#version 300 es
precision highp float;
uniform mat4 view;uniform vec3 eye;uniform float time,mist;
const vec3 sun=vec3(.526,.846,.0925),haze=vec3(.735,.85,.915);
vec3 air(vec3 c,vec3 p){
 float d=distance(p,eye);
 // Cerca de la calle la bruma se acerca a la que tendrá el juego.
 float f=mix(1.-exp(-pow(d*.000118,1.5)),1.-exp(-pow(d*.00092,2.)),mist);
 c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.22);c=mix(c,c*c*(3.-2.*c),.42);
 vec3 v=normalize(p-eye);
 vec3 tint=mix(haze,vec3(1.,.93,.8),pow(max(dot(v,normalize(vec3(sun.x,.12,sun.z))),0.),6.)*.5);
 return mix(c,tint,f);
}`
// El azar sale de una imagen pequeña: una lectura en vez de cuatro cálculos.
const grain=`uniform sampler2D dust;
float noise(vec2 p){vec2 i=floor(p),f=fract(p);return textureLod(dust,(i+f*f*(3.-2.*f)+.5)/256.,0.).r;}
`
const shaders={
 sky:[common+`out vec2 at;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);at=p;gl_Position=vec4(p,.99999,1.);}`,
 common+`in vec2 at;uniform mat4 back;out vec4 color;
${grain}void main(){
 vec4 q=back*vec4(at,1.,1.);vec3 v=normalize(q.xyz/q.w-eye);
 float h=max(v.y,0.);
 vec3 c=mix(haze,vec3(.16,.42,.70),pow(smoothstep(0.,.62,h),.55));
 vec2 u=v.xz/(h+.09)*vec2(.9,2.1)+time*.004;
 float n=noise(u)*.55+noise(u*2.3)*.3+noise(u*5.1)*.15;
 c=mix(c,vec3(.98),smoothstep(.56,.83,n)*smoothstep(.02,.16,h)*.62);
 c+=vec3(1.,.86,.6)*pow(max(dot(v,sun),0.),24.)*.22;
 color=vec4(c,1.);
}`],
 land:[common+`layout(location=0) in vec3 p;out vec3 at;void main(){at=p;gl_Position=view*vec4(p,1.);}`,
 common+`in vec3 at;uniform sampler2D soil,near,coast;uniform vec4 wide,close;out vec4 color;
${grain}void main(){
 float row=clamp((at.z+9000.)/20.,0.,899.99);
 float shore=mix(texelFetch(coast,ivec2(int(row),0),0).r,texelFetch(coast,ivec2(int(row)+1,0),0).r,fract(row)),out_=at.x-shore;
 vec3 n=normalize(cross(dFdy(at),dFdx(at)));if(n.y<0.)n=-n;
 vec2 u=(at.xz-wide.xy)/(wide.zw-wide.xy);
 vec2 ux=dFdx(u),uy=dFdy(u),w=(at.xz-close.xy)/(close.zw-close.xy),wx=dFdx(w),wy=dFdy(w);
 vec3 c=vec3(.90,.83,.69);
 if(out_<-14.){
 float m=noise(at.xz*.012)*.6+noise(at.xz*.05)*.4;
 vec3 wild=mix(vec3(.30,.38,.24),vec3(.50,.50,.34),m);
 wild=mix(wild,vec3(.60,.55,.47),smoothstep(.5,.78,m)*smoothstep(.12,.36,1.-n.y));
 float inside=smoothstep(0.,.16,u.x+(m-.5)*.07)*smoothstep(0.,.03,u.y)*smoothstep(0.,.03,1.-u.y)*step(u.x,1.);
 c=mix(wild,textureGrad(soil,u,ux,uy).rgb,inside);
 float detail=smoothstep(0.,.1,w.x)*smoothstep(0.,.1,w.y)*smoothstep(0.,.1,1.-w.x)*smoothstep(0.,.1,1.-w.y)*(1.-smoothstep(420.,900.,distance(at,eye)));
 if(detail>0.)c=mix(c,textureGrad(near,w,wx,wy).rgb,detail);
 c*=.52+.62*max(dot(n,sun),0.);
 }
 if(out_>-26.){
  float beach=smoothstep(-26.,-14.,out_);
  c=mix(c,vec3(.90,.83,.69),beach);
  if(out_>0.){
   float t=time*.35;
   vec3 v=normalize(eye-at);float far=distance(eye,at);
   float a=noise(at.xz*.05+t)+noise(at.zx*.11-t*1.3)-1.,b=noise(at.zx*.045-t)+noise(at.xz*.13+t)-1.;
   vec3 nn=normalize(vec3(a*.16,1.,b*.16)/vec3(1.+far*.0006,1.,1.+far*.0006));
   vec3 sea=mix(vec3(.38,.74,.72),vec3(.06,.38,.52),smoothstep(4.,150.,out_));
   sea=mix(sea,vec3(.03,.24,.40),smoothstep(120.,900.,out_));
   sea+=.05*(noise(at.xz*.006)-.5);
   float fres=pow(1.-max(dot(nn,v),0.),4.);
   sea=mix(sea,vec3(.62,.78,.88),fres*.72);
   sea+=vec3(1.,.92,.74)*pow(max(dot(reflect(-sun,nn),v),0.),140.)*.9;
   float foam=smoothstep(.62,.9,sin(out_*.34-time*.9+noise(at.xz*.04)*5.)*.5+.5)*(1.-smoothstep(3.,24.,out_));
   sea=mix(sea,vec3(.95,.97,.95),max(foam*.7,1.-smoothstep(0.,3.4,out_)));
   c=sea;
  }
 }
 color=vec4(air(c,at),1.);
}`],
 box:[common+`layout(location=0) in vec3 p;layout(location=1) in vec3 n;
layout(location=2) in vec4 where_;layout(location=3) in vec4 size;layout(location=4) in vec2 more;
uniform vec4 bounds;uniform float shade;
out vec3 at,normal,cell;flat out vec3 roof;flat out float seed;
const vec3 tiles[24]=vec3[](vec3(0.),vec3(.953,.937,.875),vec3(.89,.87,.82),vec3(.79,.77,.73),vec3(.69,.675,.64),vec3(.667,.663,.655),vec3(.84,.83,.835),vec3(.906,.824,.725),
 vec3(.91,.725,.604),vec3(.843,.639,.529),vec3(.773,.522,.427),vec3(.749,.47,.376),vec3(.675,.384,.306),vec3(.765,.416,.286),vec3(.667,.314,.212),vec3(.878,.616,.431),
 vec3(.824,.588,.412),vec3(.624,.447,.36),vec3(.804,.718,.6),vec3(.71,.596,.494),vec3(.584,.553,.533),vec3(.506,.565,.6),vec3(.643,.545,.514),vec3(.722,.635,.604));
void main(){
 vec2 c=(where_.xz*256.+where_.yw)/65535.*(bounds.zw-bounds.xy)+bounds.xy;
 float a=size.z/255.*3.14159265,h=size.w*.25,base=more.x;
 vec2 d=p.xz*size.xy*.2;
 mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
 vec3 q=vec3(c+turn*d,0.).xzy;
 q.y=base+p.y*h-(1.-p.y)*2.;
 seed=fract(sin(c.x*12.99+c.y*78.23)*43758.5);
 if(shade>0.){q.xz-=sun.xz/sun.y*h*p.y;q.y=base+.9;}
 at=q;normal=vec3(turn*n.xz,n.y).xzy;
 cell=vec3((abs(n.x)>.5?p.z*size.y:p.x*size.x)*.2,p.y*h,h);
 int k=int(more.y);
 roof=k>0&&k<24?tiles[k]:mix(vec3(.80,.62,.48),vec3(.93,.90,.83),step(.45,seed));
 gl_Position=view*vec4(q,1.);
}`,
 common+`in vec3 at,normal,cell;flat in vec3 roof;flat in float seed;uniform float shade;out vec4 color;
void main(){
 if(shade>0.){color=vec4(.09,.12,.2,.34*exp(-distance(at,eye)*.0004));return;}
 vec3 n=normalize(normal);
 float light=max(dot(n,sun),0.);
 vec3 c;
 if(n.y>.5)c=roof*roof*(.50+.62*light);
 else{
  vec3 wall=mix(mix(vec3(.93,.90,.84),vec3(.90,.80,.66),step(.62,fract(seed*7.))),vec3(.82,.62,.50),step(.86,fract(seed*13.)));
  c=wall*wall;
  float d=distance(at,eye),fine=1.-smoothstep(260.,820.,d);
  if(fine>0.){
   // Huecos y cantos de forjado, cada 3,1 m de alto y 3,4 m de ancho.
   vec2 g=vec2(fract(cell.x/3.4+seed),fract((cell.y-.2)/3.1));
   vec2 w=fwidth(vec2(cell.x/3.4,cell.y/3.1))*.75;
   float hole=smoothstep(.24-w.x,.24+w.x,g.x)*smoothstep(.76+w.x,.76-w.x,g.x)*smoothstep(.22-w.y,.22+w.y,g.y)*smoothstep(.78+w.y,.78-w.y,g.y);
   c=mix(c,vec3(.10,.16,.21),hole*fine*.82*step(cell.y,cell.z-.7));
   c*=1.-.22*fine*smoothstep(.93-w.y,.95,g.y);
  }
  c*=.30+.10*n.x*sun.x+.95*light;
  c*=.80+.20*smoothstep(0.,7.,cell.y);
 }
 color=vec4(air(sqrt(c),at),1.);
}`],
 tree:[common+`layout(location=0) in vec3 p;layout(location=2) in vec4 where_;layout(location=3) in vec2 more;
uniform vec4 bounds;out vec3 at,normal;flat out float seed;
void main(){
 vec2 c=(where_.xz*256.+where_.yw)/65535.*(bounds.zw-bounds.xy)+bounds.xy;
 seed=fract(sin(c.x*12.99+c.y*78.23)*43758.5);
 float r=more.y/8.*(.40+.14*seed);
 vec3 q=vec3(c.x,more.x,c.y)+p*vec3(r,r*(.78+.4*seed),r)+vec3(0.,r*.95+1.1,0.);
 at=q;normal=p;gl_Position=view*vec4(q,1.);
}`,
 common+`in vec3 at,normal;flat in float seed;out vec4 color;
void main(){
 vec3 n=normalize(normal);
 vec3 c=mix(vec3(.23,.36,.16),vec3(.40,.47,.21),seed);
 c*=.56+.24*n.y+.52*max(dot(n,sun),0.);
 color=vec4(air(c,at),1.);
}`]
}
// Copa de ocho caras partidas en cuatro.
const crown=(()=>{
 const out=[],mid=(a,b)=>{const m=a.map((v,i)=>v+b[i]),l=Math.hypot(...m);return m.map(v=>v/l)}
 for(const x of [1,-1])for(const y of [1,-1])for(const z of [1,-1]){
   const a=[x,0,0],b=[0,y,0],c=[0,0,z],ab=mid(a,b),bc=mid(b,c),ca=mid(c,a)
   for(const t of [[a,ab,ca],[ab,b,bc],[ca,bc,c],[ab,bc,ca]])for(const i of x*y*z>0?[0,1,2]:[0,2,1])out.push(...t[i])
 }
 return new Float32Array(out)
})()
// Cubo de 0 a 1 en altura y de -1 a 1 en planta. Sin cara inferior.
const cube=(()=>{
 const out=[],face=(n,...q)=>{for(const i of [0,1,2,0,2,3])out.push(...q[i],...n)}
 face([0,1,0],[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1])
 face([1,0,0],[1,0,1],[1,0,-1],[1,1,-1],[1,1,1]);face([-1,0,0],[-1,0,-1],[-1,0,1],[-1,1,1],[-1,1,-1])
 face([0,0,1],[-1,0,1],[1,0,1],[1,1,1],[-1,1,1]);face([0,0,-1],[1,0,-1],[-1,0,-1],[-1,1,-1],[1,1,-1])
 return new Float32Array(out)
})()

export function camera(eye,look,aspect,degrees=fov,near=2,far=16000){
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
 const unit=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)}
 const z=unit(sub(eye,look)),x=unit(cross([0,1,0],z)),y=cross(z,x)
 const f=1/Math.tan(degrees*Math.PI/360),a=(far+near)/(near-far),b=2*far*near/(near-far)
 const t=[-dot(x,eye),-dot(y,eye),-dot(z,eye)]
 const col=(i,w)=>{const u=[x,y,z].map(v=>i<3?v[i]:0),[p,q,r]=i<3?u:t;return [p*f/aspect,q*f,r*a+(i<3?0:b),-r]}
 const view=new Float32Array([0,1,2,3].flatMap(i=>col(i)))
 // Inversa directa: del recorte a un punto del mundo.
 const c=1/b
 const back=new Float32Array([
   ...x.map(v=>v*aspect/f),0,...y.map(v=>v/f),0,...eye.map(v=>v*c),c,
   ...z.map((v,i)=>-v+eye[i]*a*c),a*c])
 return {view,back}
}

export async function scene(gl,city,images){
 const compile=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s}
 const programs=Object.fromEntries(Object.entries(shaders).map(([name,[v,f]])=>{
   const p=gl.createProgram()
   gl.attachShader(p,compile(gl.VERTEX_SHADER,v));gl.attachShader(p,compile(gl.FRAGMENT_SHADER,f));gl.linkProgram(p)
   return [name,p]
 }))
 const uniforms={}
 for(const [name,p] of Object.entries(programs)){
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(name+' '+(gl.getProgramInfoLog(p)||'')+[...gl.getAttachedShaders(p)||[]].map(s=>gl.getShaderInfoLog(s)).join())
   uniforms[name]=new Proxy({},{get:(memo,key)=>memo[key]??=gl.getUniformLocation(p,key)})
 }
 const fill=(target,data)=>{const b=gl.createBuffer();gl.bindBuffer(target,b);gl.bufferData(target,data,gl.STATIC_DRAW)}
 // Suelo
 const {nx,nz,xs,zs,heights,count,boxes,grove,trees}=city,land=gl.createVertexArray()
 gl.bindVertexArray(land)
 const points=new Float32Array(nx*nz*3)
 for(let j=0,i=0;j<nz;j++)for(let k=0;k<nx;k++,i+=3){points[i]=xs[k];points[i+1]=heights[j*nx+k]/10;points[i+2]=zs[j]}
 fill(gl.ARRAY_BUFFER,points);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0)
 const index=new Uint32Array((nx-1)*(nz-1)*6)
 for(let j=0,i=0;j<nz-1;j++)for(let k=0;k<nx-1;k++){const a=j*nx+k;index.set([a,a+nx,a+1,a+1,a+nx,a+nx+1],i);i+=6}
 fill(gl.ELEMENT_ARRAY_BUFFER,index)
 // Edificios
 const town=gl.createVertexArray();gl.bindVertexArray(town)
 fill(gl.ARRAY_BUFFER,cube)
 for(const i of [0,1]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}
 const rows=new Uint8Array(count*12)
 for(let i=0;i<count;i++)for(let k=0;k<10;k++)rows[i*12+k]=boxes[k*count+i]
 fill(gl.ARRAY_BUFFER,rows)
 for(const [i,n,at] of [[2,4,0],[3,4,4],[4,2,8]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.UNSIGNED_BYTE,false,12,at);gl.vertexAttribDivisor(i,1)}
 // Árboles
 const wood=gl.createVertexArray();gl.bindVertexArray(wood)
 fill(gl.ARRAY_BUFFER,crown);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0)
 const leaf=new Uint8Array(grove*8)
 for(let i=0;i<grove;i++)for(let k=0;k<6;k++)leaf[i*8+k]=trees[k*grove+i]
 fill(gl.ARRAY_BUFFER,leaf)
 for(const [i,n,at] of [[2,4,0],[3,2,4]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.UNSIGNED_BYTE,false,8,at);gl.vertexAttribDivisor(i,1)}
 gl.bindVertexArray(null)
 // Imágenes y línea de costa
 const texture=(unit,put,mips)=>{
   gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());put()
   for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],
     [gl.TEXTURE_MAG_FILTER,mips?gl.LINEAR:gl.NEAREST],[gl.TEXTURE_MIN_FILTER,mips?gl.LINEAR_MIPMAP_LINEAR:gl.NEAREST]])gl.texParameteri(gl.TEXTURE_2D,k,v)
   if(mips){
     gl.generateMipmap(gl.TEXTURE_2D)
     const ext=gl.getExtension('EXT_texture_filter_anisotropic')
     if(ext)gl.texParameterf(gl.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,4)
   }
 }
 for(const [i,image] of images.entries()){
   texture(i,()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,image),true)
   image.close()
 }
 // Un punto cada 20 m. El sombreado interpola: no todos los teléfonos
 // filtran texturas de coma flotante.
 texture(2,()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.R32F,city.shore.length,1,0,gl.RED,gl.FLOAT,new Float32Array(city.shore)))
 const dust=new Uint8Array(65536)
 for(let i=0,n=1;i<dust.length;i++){n=Math.imul(n,1664525)+1013904223>>>0;dust[i]=n>>>24}
 texture(3,()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,dust))
 for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.REPEAT],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v)
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE)
 let mist=0
 function use(name,{view,back},eye,time){
   const u=uniforms[name];gl.useProgram(programs[name])
   gl.uniformMatrix4fv(u.view,false,view);gl.uniform3fv(u.eye,eye);gl.uniform1f(u.time,time);gl.uniform1f(u.mist,mist)
   if(name==='sky')gl.uniformMatrix4fv(u.back,false,back)
   return u
 }
 return {
   draw(w,h,{eye,look},time,near=0,seen=1){
     mist=near
     const lens=camera(eye,look,w/h,angle(w/h))
     gl.viewport(0,0,w,h);gl.clear(gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT)
     // Primero lo que tapa: así el suelo y el mar no se pintan debajo.
     gl.bindVertexArray(town)
     let u=use('box',lens,eye,time)
     gl.uniform4f(u.bounds,frame.x0,frame.z0,frame.x1,frame.z1)
     gl.uniform1f(u.shade,0);gl.drawArraysInstanced(gl.TRIANGLES,0,30,count)
     gl.bindVertexArray(wood)
     u=use('tree',lens,eye,time);gl.uniform4f(u.bounds,frame.x0,frame.z0,frame.x1,frame.z1)
     gl.drawArraysInstanced(gl.TRIANGLES,0,crown.length/3,grove)
     gl.bindVertexArray(land)
     u=use('land',lens,eye,time)
     gl.uniform1i(u.soil,0);gl.uniform1i(u.near,1);gl.uniform1i(u.coast,2);gl.uniform1i(u.dust,3)
     gl.uniform4fv(u.wide,ground.box);gl.uniform4fv(u.close,patch.box)
     gl.drawElements(gl.TRIANGLES,index.length,gl.UNSIGNED_INT,0)
     gl.bindVertexArray(town)
     u=use('box',lens,eye,time)
     // Cada punto del suelo se oscurece una sola vez.
     gl.uniform1f(u.shade,1);gl.enable(gl.BLEND);gl.enable(gl.STENCIL_TEST);gl.disable(gl.CULL_FACE);gl.depthMask(false)
     gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR)
     gl.drawArraysInstanced(gl.TRIANGLES,0,30,count)
     gl.depthMask(true);gl.enable(gl.CULL_FACE);gl.disable(gl.STENCIL_TEST);gl.disable(gl.BLEND)
     u=use('sky',lens,eye,time);gl.uniform1i(u.dust,3);gl.depthFunc(gl.LEQUAL);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthFunc(gl.LESS)
     if(seen<1){
       // Entrada gradual sobre la portada: se atenúa todo lo dibujado.
       gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ZERO,gl.CONSTANT_ALPHA);gl.blendColor(0,0,0,seen)
       gl.drawArrays(gl.TRIANGLES,0,3)
       gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST)
     }
   },
   end(){gl.getExtension('WEBGL_lose_context')?.loseContext()}
 }
}
