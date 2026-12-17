import {decorateStreet} from './street.js'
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
 function decorate(m,depth,asset,units=1,hardware=false){
   const type=m.name
   const palm=type==='trunk'&&asset==='palmera'
   const bench=type==='teak'&&asset==='banco_paseo'&&hardware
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
   if(type==='foliage'||type==='frond-mask'||type==='oleander-mask'){
     extend(m,'v2-brisa',motion)
     if(depth)extend(depth,'v2-brisa',motion)
     if(type!=='foliage')return
   }
   if(type==='teak'||type==='slatted'||(type==='finish'&&asset==='banco_paseo'))return decorateStreet(m,depth,settings,bench)
   extend(m,'v2-'+type+(palm?'-palm-'+units:''),shader=>{
     Object.assign(shader.uniforms,{v2Power:power,v2Settings:settings,v2Stripe:stripe})
     const varying='varying vec4 v2Data;varying vec3 v2Local;\n'
     shader.vertexShader=varying+'attribute vec4 _brisa;\n'+inject(shader.vertexShader,'#include <begin_vertex>',
       'v2Data=_brisa;v2Local=position;')
     shader.fragmentShader=varying+'uniform vec4 v2Power,v2Settings;uniform vec3 v2Stripe;\n'+shader.fragmentShader
     shader.fragmentShader=inject(shader.fragmentShader,'#include <color_fragment>',`
       int v2Code=int(v2Data.b*255.+.5);
       if(v2Code==5)diffuseColor.rgb*=v2Stripe;
       float v2Grain=0.;
       float fixing=0.;
       if(v2Settings.y>.5){
         ${palm?`
           // Follow the exported 7.2 m S-curve so old leaf sockets wrap
           // around the stem, even after scaling the whole tree.
           vec3 localPalm=v2Local*float(${units});
           float t=clamp(localPalm.y/7.2,0.,1.);
           vec2 axis=vec2(.35*sin(2.2*t)*t,-.12*sin(3.1*t));
           vec2 polar=localPalm.xz-axis;
           float phase=atan(polar.y,polar.x)*1.59154943;
           float ring=t*31.+.031*sin(phase*6.)+.028*sin(3.*phase);
           vec2 socket=vec2(phase+ring*.5,phase-ring*.5);
           vec2 cell=fract(socket)-.5;
           float ridge=2.*max(abs(cell.x),abs(cell.y));
           float detail=1.-smoothstep(.047,.3,fwidth(t)*31.);
           float seam=1.-smoothstep(.68,.999,ridge);
           float fibre=sin(phase*50.2655+12.*sin(ring*.77)+.31*sin(ring*23.));
           float bevel=.82+.48*seam-.36*(cell.x-cell.y)*seam+.065*fibre;
           float mottling=.96+.11*sin(phase*6.283+floor(ring+.32)*7.3);
           diffuseColor.rgb*=vec3(.88,.81,.76)*mix(1.,bevel*mottling,detail);
           v2Grain=detail*(.036*fibre+.072*seam);
         `:type==='trunk'?`
           float furrow=sin(v2Local.x*281.+v2Local.z*177.+sin(v2Local.y*35.));
           v2Grain=.061*furrow;
           diffuseColor.rgb*=vec3(.75,.68,.59)*(.91+v2Grain+.09*sin(v2Local.y*301.));
         `:type==='foliage'?`
           float crown=.78+.27*smoothstep(.3,1.,v2Local.y);
           float spray=.95+.109*cos(v2Local.z*103.+v2Local.x*76.+sin(v2Local.y*29.));
           if(v2Code==8)diffuseColor.rgb*=vec3(.81,.698,.53);
           else diffuseColor.rgb*=vec3(.98,.95,1.02)*crown*spray;
         `:type==='finish'?`
           if(v2Code==10){
             float phi=atan(v2Local.x,v2Local.z);
             float straw=length(v2Local.xz)*352.;
             float weave=sin(264.*phi+1.23*sin(straw));
             float ribs=.064*smoothstep(.8,1.,cos(20.*phi));
             diffuseColor.rgb*=.89-ribs+(.071*weave+.048*sin(straw))*(1.-smoothstep(1.,3.,fwidth(straw)));
           }
         `:''}
       }
     `)
     shader.fragmentShader=inject(shader.fragmentShader,'#include <metalnessmap_fragment>',`
       roughnessFactor=mix(clamp(v2Data.r+v2Grain,.055,1.),.29,fixing);
       metalnessFactor=mix(v2Data.g,.74,fixing);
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
