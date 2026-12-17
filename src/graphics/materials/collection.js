import {Color,Vector4} from 'three'
import {extend,inject} from './shader.js'

// Interpret the attribute baked by scripts/graphics/tools/parts.mjs. A single
// changing uniform is shared by all vehicles. Paint itself is per instance.
export function collectionFinish(){
 const time={value:0},wind={value:0},power={value:new Vector4()},settings={value:new Vector4()}
 const stripe={value:new Color(0xffffff)}
 function update({clock=0,night=0,lights=true,brake=false,blink=false,reverse=false,breeze=false,
   trim=true,stripes=0xffffff}={}){
   time.value=clock;wind.value=breeze?1:0
   power.value.set(lights?1:0,brake?1:0,blink&&Math.sin(clock*9.425)>0?1:0,reverse?1:0)
   settings.value.set(night,trim?1:0,0,0)
   stripe.value.set(stripes)
 }
 function motion(shader){
   Object.assign(shader.uniforms,{v2Clock:time,v2Breeze:wind})
   shader.vertexShader='uniform float v2Clock,v2Breeze;\n'+inject(shader.vertexShader,'#include <begin_vertex>',`
     #ifdef USE_INSTANCING
       vec3 rootV2=instanceMatrix[3].xyz;
       float phaseV2=dot(rootV2.xz,vec2(.21,.32))+position.x*5.+position.z*3.;
       float tipV2=smoothstep(.03,.46,length(position.xz));
       vec2 bendV2=vec2(sin(v2Clock*1.35+phaseV2),cos(v2Clock*1.9+phaseV2));
       transformed.xz+=bendV2*v2Breeze*(.013+.029*tipV2)/max(.75,length(instanceMatrix[1].xyz));
     #endif
   `)
 }
 function decorate(m,depth){
   const type=m.name
   if(type==='glass'){
     m.depthWrite=false
     m.roughness=Math.max(.12,m.roughness)
     m.envMapIntensity=1.35
     return
   }
   if(type==='paint'){
     m.envMapIntensity=1.21
     return
   }
   if(type==='foliage'){
     extend(m,'v2-brisa',motion)
     if(depth)extend(depth,'v2-brisa',motion)
   }
   extend(m,'v2-'+type,shader=>{
     Object.assign(shader.uniforms,{v2Power:power,v2Settings:settings,v2Stripe:stripe})
     const varying='varying vec4 v2Data;varying vec3 v2Local;\n'
     shader.vertexShader=varying+'attribute vec4 _brisa;\n'+inject(shader.vertexShader,'#include <begin_vertex>',
       'v2Data=_brisa;v2Local=position;')
     shader.fragmentShader=varying+'uniform vec4 v2Power,v2Settings;uniform vec3 v2Stripe;\n'+shader.fragmentShader
     shader.fragmentShader=inject(shader.fragmentShader,'#include <color_fragment>',`
       int v2Code=int(v2Data.b*255.+.5);
       if(v2Code==5)diffuseColor.rgb*=v2Stripe;
       float v2Grain=0.;
       if(v2Settings.y>.5){
         ${type==='teak'?`
           float streaks=v2Local.y*374.+v2Local.z*247.+1.78*sin(v2Local.x*12.+v2Local.y*5.);
           v2Grain=.063*sin(streaks)+.038*sin(2.71*streaks+3.4*sin(v2Local.x*19.));
           diffuseColor.rgb*=vec3(.86,.74,.62)*(1.+v2Grain);
         `:type==='trunk'?`
           float furrow=sin(v2Local.x*281.+v2Local.z*177.+sin(v2Local.y*35.));
           v2Grain=.061*furrow;
           diffuseColor.rgb*=vec3(.75,.68,.59)*(.91+v2Grain+.09*sin(v2Local.y*301.));
         `:type==='foliage'?`
           float crown=.83+.17*smoothstep(.3,1.,v2Local.y);
           diffuseColor.rgb*=vec3(.95,.94,1.02)*crown;
         `:type==='finish'?`
           if(v2Code==10){
             float weave=sin(264.*atan(v2Local.x,v2Local.z));
             diffuseColor.rgb*=.89+.065*weave+.035*sin(length(v2Local.xz)*352.);
           }
         `:''}
       }
     `)
     shader.fragmentShader=inject(shader.fragmentShader,'#include <metalnessmap_fragment>',`
       roughnessFactor=clamp(v2Data.r+v2Grain,.055,1.);
       metalnessFactor=v2Data.g;
     `)
     if(type==='trim'||type==='lantern')shader.fragmentShader=inject(shader.fragmentShader,
       '#include <emissivemap_fragment>',`
         float v2Light=v2Power.x*(.085+.915*v2Settings.x);
         float v2Rad=max(.28,4.*v2Data.a);
         if(v2Code==1)totalEmissiveRadiance+=vec3(1.,.945,.84)*v2Light*v2Rad;
         if(v2Code==2)totalEmissiveRadiance+=vec3(1.,.028,.009)*(.63*v2Light+1.6*v2Power.y);
         if(v2Code==3)totalEmissiveRadiance+=vec3(1.,.28,.018)*v2Power.z*2.7;
         if(v2Code==4)totalEmissiveRadiance+=diffuseColor.rgb*v2Light*v2Rad;
         if(v2Code==9)totalEmissiveRadiance+=vec3(1.,.68,.37)*v2Settings.x*v2Power.x*2.6;
         if(v2Code==11)totalEmissiveRadiance+=vec3(.96,.95,.92)*v2Power.w*1.61;
       `)
   })
 }
 return {decorate,update}
}
