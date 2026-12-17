import {extend,inject} from './shader.js'

// Only the selected bench and the slatted bin use these finishes in the game.
// Also shared with the lab's wooden furniture. No vehicle or exhibition uniforms.
export function decorateStreet(m,depth,settings,hardware){
 const type=m.name,bench=type==='teak'&&hardware
 if(bench){
   // Bring the three slats in front of the uprights. Keep each board
   // rigid and apply exactly the same local offset to the shadow.
   const seatBack=shader=>{
     shader.vertexShader=inject(shader.vertexShader,'#include <begin_vertex>',`
       if(position.y>.51)transformed.z+=.027+.009*floor((position.y-.58)/.11+.5);
     `)
   }
   extend(m,'v2-seat-back',seatBack)
   if(depth)extend(depth,'v2-seat-back',seatBack)
 }
 extend(m,'v2-'+type+(bench?'-bench':''),shader=>{
   Object.assign(shader.uniforms,{v2Settings:settings})
   const varying='varying vec4 v2Data;varying vec3 v2Local;\n'
   shader.vertexShader=varying+'attribute vec4 _brisa;\n'+inject(shader.vertexShader,'#include <begin_vertex>',
     'v2Data=_brisa;v2Local=position;')
   shader.fragmentShader=varying+'uniform vec4 v2Settings;\n'+shader.fragmentShader
   shader.fragmentShader=inject(shader.fragmentShader,'#include <color_fragment>',`
     int v2Code=int(v2Data.b*255.+.5);
     float v2Grain=0.;
     float fixing=0.;
     if(v2Settings.y>.5){
       ${type==='teak'?`
         float streaks=v2Local.y*374.+v2Local.z*247.+1.78*sin(v2Local.x*12.+v2Local.y*5.);
         v2Grain=.063*sin(streaks)+.038*sin(2.71*streaks+3.4*sin(v2Local.x*19.));
         diffuseColor.rgb*=vec3(.86,.74,.62)*(1.+v2Grain);
         ${bench?`
           // Dimensions of the slats in the author's own local frame.
           bool seat=v2Local.y<.51;
           float row=seat?(.21-v2Local.z)/.088:(v2Local.y-.58)/.11;
           float plank=floor(row+.5);
           float light=1.+.117*sin(plank*1.77+float(seat));
           diffuseColor.rgb*=light*vec3(1.13,.97,.81);
           vec2 delta=vec2(abs(v2Local.x)-.72,(row-plank)*(seat?.088:.11));
           float r=length(delta);
           float aa=max(.0004,fwidth(r));
           fixing=(1.-smoothstep(.007-aa,.011+aa,r))*(1.-smoothstep(.008,.028,aa));
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.54,.56,.47)+clamp(delta.y*35.,-.23,.22),fixing);
         `:''}
       `:type==='slatted'?`
         // Channel 12 belongs only to the 20 vertical wooden staves.
         if(v2Code==12){
           float phase=atan(v2Local.x,v2Local.z)*3.18309886;
           float stripe=phase-floor(phase+.5);
           float fibre=stripe*25.+1.03*sin(v2Local.y*19.+phase*2.7)+sin(phase*30.+v2Local.y*8.);
           v2Grain=(.075*sin(fibre)+.064*cos(1.71*fibre))*(1.-smoothstep(.8,2.7,fwidth(fibre)));
           diffuseColor.rgb*=(1.+v2Grain)*(.94+.05*cos(6.283*phase))*(.75+.27*smoothstep(.15,.55,v2Local.y));
           float r=length(vec2(stripe*.066,abs(v2Local.y-.425)-.255));
           float aa=max(.0005,fwidth(r));
           fixing=(1.-smoothstep(.004-aa,.006+aa,r))*(1.-smoothstep(.005,.016,aa));
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.49,.42),fixing);
         }
       `:''}
     }
   `)
   shader.fragmentShader=inject(shader.fragmentShader,'#include <metalnessmap_fragment>',`
     roughnessFactor=mix(clamp(v2Data.r+v2Grain,.055,1.),.29,fixing);
     metalnessFactor=mix(v2Data.g,.74,fixing);
   `)
 })
}
