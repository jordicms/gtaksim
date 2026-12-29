import * as T from 'three'

const {smoothstep,clamp}=T.MathUtils
const horizon=new T.Color('#b7d7e8'),sunset=new T.Color('#f3b99a'),night=new T.Color('#384368')
const high=new T.Color('#1767ab'),twilight=new T.Color('#444c88'),midnight=new T.Color('#0b1536')
const white=new T.Color('#fff5df'),amber=new T.Color('#ff9a57')
const moonlight=new T.Color('#99b7ff')

// One clock for the solar arc, atmospheric scattering and sea. The light that
// casts shadows holds still between the moments of src/momentos.js.
// A summer arc in the rotated game frame, with an independent moon at night.
export function atmosphere(noise){
 const vector=()=>({value:new T.Vector3()}),color=()=>({value:new T.Color()})
 return {day:{value:1},gold:{value:0},time:{value:0},vapour:{value:noise},
   sunDir:vector(),moonDir:vector(),skyEdge:color(),skyTop:color(),sunTint:color()}
}
function direction(dir,a,e){
 const r=Math.cos(e)
 return dir.set(Math.sin(a)*r,Math.sin(e),-Math.cos(a)*r)
}
function arcs(h,sun,moon){
 const f=(h-6.57)/14.36,daytime=f>=0&&f<=1
 const n=((h-20.93+24)%24)/9.64
 const azimuth=daytime?.53+3.54*f:4.07+(2*Math.PI-3.54)*n
 const elevation=daytime?1.145*Math.sin(Math.PI*f):-.73*Math.sin(Math.PI*n)
 const lunar=clamp(((h+6)%24-2.5)/10.25,0,1)
 direction(sun,azimuth,elevation)
 direction(moon,.45+3.18*lunar,.12+.71*Math.sin(lunar*Math.PI))
 return elevation
}
export function updateSky(sky,h,day,time){
 const elevation=arcs(h,sky.sunDir.value,sky.moonDir.value)
 const gold=1-smoothstep(Math.abs(elevation),.015,.56)
 sky.day.value=day;sky.gold.value=gold;sky.time.value=time
 sky.skyTop.value.copy(midnight).lerp(twilight,smoothstep(day,0,.54)).lerp(high,smoothstep(day,.42,1))
 sky.skyEdge.value.copy(night).lerp(horizon,day).lerp(sunset,gold*smoothstep(day,0,.52)*.85)
 sky.sunTint.value.copy(white).lerp(amber,gold*.89)
}

// The same 2048² map serves the street and the city below an aircraft.
// Move the shadow frustum down towards the ground and ahead of the wing.
// Keep the original close-up range and texel grid on the runway.
export function flightLight(sun,plane,ground){
 const altitude=plane?Math.max(0,plane.h-ground):0
 const f=smoothstep(altitude,8,83)
 const radius=36+f*328,camera=sun.shadow.camera
 if(camera.right!==radius){
   Object.assign(camera,{left:-radius,right:radius,top:radius,bottom:-radius,near:1,far:240+f*974})
   camera.updateProjectionMatrix()
   sun.shadow.bias=-.00013-.000092*f
   sun.shadow.normalBias=.022+.139*f
   sun.shadow.radius=1.4-f*.51
 }
 return f
}

// Lock the sun's reference point to the light-space texel grid. A sub-texel
// camera translation then leaves the shadow map static on both world axes.
const east=new T.Vector3(),north=new T.Vector3()
export function anchorShadow(sun,direction,x,y,z){
 const camera=sun.shadow.camera
 const texel=(camera.right-camera.left)/sun.shadow.mapSize.x
 east.set(direction.z,0,-direction.x).normalize()
 north.crossVectors(direction,east)
 const anchor=sun.target.position.set(x,y,z)
 for(const axis of [east,north]){
   const u=anchor.dot(axis)
   anchor.addScaledVector(axis,Math.round(u/texel)*texel-u)
 }
 sun.position.copy(anchor).addScaledVector(direction,98+Math.max(0,camera.right-36)*1.44)
}
// `quieto` es lo que da `solQuieto`: dónde está el sol que hace sombra y cuánta
// luz deja pasar la nube. Sin él, la sombra sigue al sol del cielo.
const still=new T.Vector3(),stillMoon=new T.Vector3()
export function sunlight(sky,sun,fill,x,y,z,quieto){
 const light=sky.day.value,gold=sky.gold.value
 const daylight=smoothstep(sky.sunDir.value.y,-.025,.105)
 const moon=1-smoothstep(light,.05,.43)
 let dir=daylight>0?sky.sunDir.value:sky.moonDir.value
 if(quieto){arcs(quieto.h,still,stillMoon);dir=still.y>-.025?still:stillMoon}
 anchorShadow(sun,dir,x,y,z)
 sun.color.copy(daylight>0?sky.sunTint.value:moonlight)
 sun.intensity=daylight*(1.04+light*1.52-gold*.18)+.29*moon
 // Preserve cool skylight in the shade while walls pick up warm bounced light.
 fill.color.setRGB(.28+.40*light+.11*gold*light,.4+.44*light-.08*gold,1-.10*light)
 fill.groundColor.setRGB(.19+.45*light+.07*gold*light,.18+.33*light,.29+.12*light)
 fill.intensity=.36+light*1.40
 if(quieto&&quieto.luz<1){
   // Bajo la nube, parte de la luz del sol llega repartida por todo el cielo.
   sun.intensity*=quieto.luz
   fill.intensity*=1+.5*(1-quieto.luz)*daylight
 }
}

// Both the dome and the water evaluate this gradient in linear RGB.
export const airGLSL=`
 uniform float day,gold,time;
 uniform vec3 skyEdge,skyTop,sunDir,moonDir,sunTint;
 uniform sampler2D vapour;
 vec3 air(vec3 d){
   float h=clamp(d.y,0.,1.);
   float facing=max(0.,dot(d,sunDir));
   vec3 zenith=mix(skyEdge,skyTop,pow(h,.53));
   float rays=day*exp(-2.2*h);
   zenith+=rays*(vec3(.051,.082,.114)+gold*vec3(.56,.07,.008)*pow(facing,4.));
   zenith+=day*sunTint*(.21*pow(facing,7.)+.39*pow(facing,80.)+.74*pow(facing,560.));
   return zenith+vec3(.047,.064,.125)*(1.-day)*pow(max(0.,dot(d,moonDir)),48.);
 }
`

export function skyDome(noise){
 const uniforms=atmosphere(noise)
 const mat=new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,uniforms,
   vertexShader:`varying vec3 ray;
    void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:airGLSL+`
    varying vec3 ray;
    float hash(vec2 p){
      vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
      v+=dot(v,v.yzx+33.33);
      return fract((v.x+v.y)*v.z);
    }
    void main(){
      vec3 d=normalize(ray);
      vec3 col=air(d);
      float h=max(d.y,0.);
      float du=max(.00035,.42*length(fwidth(d)));
      float solar=length(d-sunDir);
      float disk=1.-smoothstep(.009-du,.009+du,solar);
      col+=sunTint*(disk*6.+1.47*exp(-solar*92.))*smoothstep(-.032,.014,sunDir.y);
      // A soft moon, stars with sub-pixel coverage and a slowly drifting veil.
      vec2 uv=vec2(atan(d.z,d.x),asin(clamp(d.y,-1.,1.)))*109.;
      vec2 cell=floor(uv);
      float seed=hash(cell);
      vec2 star=fract(uv)-.26-.48*vec2(hash(cell+8.),hash(cell-2.));
      float sparkle=(1.-smoothstep(.025,.16,length(star)))*smoothstep(.948,1.,seed);
      float moon=1.-smoothstep(.012-du,.012+du,length(d-moonDir));
      col+=(1.-smoothstep(.04,.62,day))*smoothstep(.025,.23,h)*
        (moon*vec3(1.09,1.24,1.44)+sparkle*vec3(.42,.54,.73));
      vec2 advect=vec2(.00067,-.00023)*time;
      vec2 p=d.xz/(h+.09)*vec2(.163,.237)+advect;
      vec3 body=texture2D(vapour,p).rgb;
      float crest=texture2D(vapour,p*2.39+advect*.58).g;
      float detail=texture2D(vapour,p*5.7+advect).r;
      float vapourMass=body.r*.56+body.g*.208+.142*crest+.09*detail;
      float cover=smoothstep(.514,.684,vapourMass)*smoothstep(.016,.14,h);
      float sunward=pow(max(0.,dot(d,sunDir)),4.);
      vec3 cloud=mix(vec3(.026,.037,.074),vec3(.945,.966,1.),day);
      cloud=mix(cloud,vec3(1.,.51,.294),gold*(.18+.82*sunward)*smoothstep(.03,.54,day));
      cloud*=.75+.32*body.g+.27*crest-.23*cover+.34*sunward;
      col=mix(col,cloud,cover*(.61+.28*day));
      col=mix(col,skyEdge,smoothstep(.003,.084,-d.y));
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 })
 return new T.Mesh(new T.SphereGeometry(4800,48,32),mat)
}
