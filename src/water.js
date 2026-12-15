import * as T from 'three'
import {Surface,grain} from './art.js'
import {tideSections} from './strand.js'
import {airGLSL} from './sky.js'
import {shelfTexture,shelf} from './groynes.js'
import {random} from './geo.js'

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

// Periodic sums of directional waves, encoded once. Red and green hold the
// two surface derivatives, blue is the signed crest height. The two moving
// layers use different directions and scales to avoid repeating wave trains.
export function wavePixels(){
 const n=256
 const rng=random(6756),buf=new Float32Array(3*n*n)
 const out=new Uint8Array(4*n*n)
 let power=0
 for(let k=0;k<31;k++){
   const angle=(rng()-.5)*2.12,phase=2*Math.PI*rng(),size=3+Math.pow(rng(),1.72)*49
   const u=Math.round(Math.cos(angle)*size),v=Math.round(Math.sin(angle)*size)
   const f=.53+Math.pow(rng(),2),a=f*Math.cos(angle),b=f*Math.sin(angle)
   const wave=Float32Array.from({length:n},(_,i)=>Math.sin(2*Math.PI*i/n+phase))
   power+=f*f
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){
     const j=(x*u+y*v+n*n*2)%n,i=3*(y*n+x),s=wave[j]
     buf[i]+=a*s;buf[i+1]+=b*s;buf[i+2]+=f*wave[(j+n/4)%n]
   }
 }
 const gain=91/Math.sqrt(power)
 for(let i=0;i<n*n;i++){
   for(let j=0;j<3;j++)out[i*4+j]=T.MathUtils.clamp(128+buf[i*3+j]*gain,0,255)
   out[i*4+3]=255
 }
 return out
}
function waveTexture(){
 const tex=new T.DataTexture(wavePixels(),256,256)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
 tex.anisotropy=4;tex.needsUpdate=true
 return tex
}

export function coastline(scene,edge,shore,sky,extendBeach){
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
 const ocean=new T.Mesh(sea.geometry(),new T.ShaderMaterial({
   uniforms:{...sky,waves:{value:waveTexture()},bottomMap:{value:shelfTexture(shore)},extent:{value:new T.Vector4(...shelf)}},side:T.DoubleSide,
   vertexShader:`varying vec3 p;varying float u;
     void main(){
       p=position;u=uv.x-3.;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,
   fragmentShader:airGLSL+`
    varying vec3 p; varying float u;
    uniform sampler2D waves,bottomMap;
    uniform vec4 extent;
    void main(){
      vec3 toEye=cameraPosition-p;
      float distanceM=length(toEye);
      vec3 eye=toEye/distanceM;
      float detail=1.-smoothstep(90.,650.,distanceM);
      float nearM=1.-smoothstep(27.,170.,distanceM);
      float t=time;
      vec2 xy=p.xz;
      vec3 swell=texture2D(vapour,xy*.018+vec2(.0043,.0018)*t).rgb;
      vec2 flow=texture2D(vapour,xy*vec2(.083,.039)+vec2(.021,-.007)*t).rg;
      vec2 chop=texture2D(vapour,xy*vec2(.28,.11)-vec2(.025,.01)*t+swell.r*.031).rg;
      vec2 parallax=eye.xz*(swell.r-.5)*.51/max(.19,eye.y);
      vec2 w=xy+parallax;
      vec3 wave=texture2D(waves,w*.055+vec2(.043,.008)*t).rgb-.5;
      vec3 ripple=texture2D(waves,mat2(.174,.089,-.089,.174)*w+vec2(.068,-.024)*t).rgb-.5;
      vec2 uvShelf=(xy-extent.xy)/extent.zw;
      vec2 limit=min(uvShelf,1.-uvShelf)*extent.zw;
      float inside=smoothstep(0.,14.,min(limit.x,limit.y));
      vec2 nearShore=texture2D(bottomMap,uvShelf).rg*170.;
      float rock=mix(180.,nearShore.y,inside);
      float beach=mix(u,min(u,nearShore.x),inside*smoothstep(2.,11.,u));
      float phase=beach*.98+.46*sin(xy.y*.39)+swell.r*3.2+t*1.04+wave.z*.66;
      float crest=sin(phase);
      float runUp=1.02+.54*sin(t*.83+xy.y*.21)+.53*swell.r+.48*(flow.x-.5)
        +.108*sin(xy.y*1.3+t*.52)+wave.z*.19+ripple.z*.066;
      float tide=beach+runUp;
      if(tide<0.)discard;
      // The shortest waves disappear first as the projected footprint grows.
      vec2 slope=(swell.rg-.5)*.22+(flow-.5)*.31*detail+(chop-.5)*.25*nearM;
      slope+=vec2(.30,.18)*wave.xy*detail+vec2(.17,.115)*ripple.xy*nearM;
      slope.x+=.085*cos(phase)*exp(-.108*max(0.,u));
      vec3 normal=normalize(vec3(slope.x,1.,slope.y));
      vec3 reflected=reflect(-eye,normal);
      float fresnel=.026+.69*pow(1.-clamp(dot(normal,eye),0.,1.),4.6);
      float depth=smoothstep(-6.,128.,min(beach,rock*1.64+28.)+18.*(swell.r-.5));
      vec3 bottom=mix(vec3(.028,.35,.358),vec3(.008,.105,.204),depth);
      bottom*=.64+.36*smoothstep(2.,6.,rock+chop.r*.77);
      bottom*=.79+.27*swell.g+.15*flow.y+.22*wave.z+.08*ripple.z;
      bottom*=mix(vec3(.061,.084,.144),vec3(.77,.94,1.),day)*mix(vec3(1.),sunTint,gold*.62);
      vec3 col=mix(bottom,air(vec3(reflected.x,abs(reflected.y),reflected.z)),fresnel);
      vec3 key=day>.38?sunDir:moonDir;
      float spec=clamp(dot(normal,normalize(eye+key)),0.,1.);
      float trail=pow(spec,427.-148.*detail);
      vec3 shine=mix(vec3(.22,.31,.52),sunTint*2.85,day);
      col+=shine*trail*(.17+.77*detail)*smoothstep(.015,.083,key.y);
      // Broken bands of foam arrive at the same moving waterline as the wet sand.
      float lace=smoothstep(.79,1.22,crest+.98*(chop.g-.5)+.57*(flow.r-.5)+.41*ripple.z+.38*wave.z);
      float foam=max((1.-smoothstep(.03,.38+.39*chop.r,tide)),lace*exp(-.123*tide));
      float surge=.48+.43*sin(rock*1.74-time*1.69+swell.r*5.+flow.y*1.7);
      float wash=1.-smoothstep(2.17,4.91+2.35*surge,rock+chop.g-.65);
      foam=max(foam,wash*(.32+.67*surge));
      vec3 bubbles=mix(vec3(.043,.068,.11),vec3(.84,.927,.94),day);
      col=mix(col,bubbles,foam*clamp(.53+.81*chop.g+.67*ripple.z,0.,1.));
      vec3 line=air(normalize(vec3(-eye.x,.001,-eye.z)));
      col=mix(col,line,smoothstep(510.,10700.,distanceM));
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 }))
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
