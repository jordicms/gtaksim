import * as T from 'three'
import {random} from './geo.js'
import {velo} from './niebla.js'
import {vivero} from './acabado/piloto/zona.js'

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
 const encima=velo(shader)
 shader.uniforms.soilDetail={value:soil}
 shader.uniforms.flightPhoto=soil.userData.flightPhoto||{value:0}
 shader.uniforms.flightExtent=soil.userData.flightExtent||{value:new T.Vector2()}
 shader.uniforms.chart=soil.userData.chart||{value:null}
 shader.vertexShader='varying vec3 locationM; varying float incline;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   locationM=position;
   incline=length(normal.xz);
 `)
 shader.fragmentShader='uniform sampler2D soilDetail,chart; uniform float flightPhoto; uniform vec2 flightExtent; varying vec3 locationM; varying float incline;\n'+shader.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 field=locationM.xz;
    float upland=smoothstep(43.,127.,locationM.y);
    vec3 grove=texture2D(soilDetail,field*.0023).rgb;
    vec3 clumps=texture2D(soilDetail,field*.0261).rgb;
    vec2 stratum=field+locationM.y*vec2(.21,-.19);
    vec3 chips=texture2D(soilDetail,stratum*.133).rgb;
    // Una sola lectura: grietas en la ladera y briznas en el llano, donde la
    // grieta no pesa nada.
    vec3 fissure=texture2D(soilDetail,incline>.2?vec2(field.x*.76+field.y*.69,locationM.y)*.129:vec2(field.x*2.7+field.y*.7,field.y*3.1-field.x*.4)).rgb;
    vec3 hebra=fissure;
    chips=mix(chips,fissure,.67*smoothstep(.22,.62,incline));
    float patchTone=grove.r*.54+grove.g*.20+clumps.r*.26;
    float rock=smoothstep(.31,.67,incline+.54*(patchTone-.46)+.34*(clumps.g-.5)+.24*(chips.r-.5));
    vec3 green=mix(vec3(.046,.089,.036),vec3(.26,.231,.086),smoothstep(.275,.68,patchTone));
    float bed=sin(locationM.y*10.+chips.r*8.+clumps.g*11.+field.x*.76);
    vec3 sandstone=mix(vec3(.194,.127,.075),vec3(.49,.397,.281),smoothstep(.2,.8,chips.r*.7+clumps.g*.3));
    sandstone*=.94+.115*bed*(1.-smoothstep(20.,90.,vFogDepth))+.42*(chips.b-.5);
    vec3 ridge=mix(green,sandstone,rock);
    float detail=1.+.67*(clumps.g-.5)+.42*(clumps.b-.5)+.64*(chips.g-.5);
    // Beyond the streamed trees, carry the darker canopy down the slope
    // using the same metre-scale noise on both the near and far terrain.
    vec3 stand=texture2D(soilDetail,field*.0057+grove.rg*.065).rgb;
    float remote=smoothstep(155.,404.,vFogDepth);
    float canopy=smoothstep(.32,.68,stand.g*.54+stand.r*.26+clumps.r*.2);
    float forest=canopy*remote*(1.-rock*.79);
    ridge=mix(ridge,vec3(.034,.083,.045)*(1.+.83*(stand.b-.5)),forest);
    float shade=1.-.28*forest;
    // Taludes y laderas bajas: tierra con regueros y manchas de hierba seca y mata.
    float ladera=smoothstep(.17,.36,incline+.1*(clumps.g-.5))*(1.-upland);
    float reguero=texture2D(soilDetail,vec2(field.x*.53+field.y*.47,locationM.y*.16)*.31).g;
    vec3 tierra=mix(vec3(.265,.178,.104),vec3(.47,.36,.235),chips.r*.55+clumps.r*.45)*(.72+.56*reguero);
    vec3 mata=mix(vec3(.088,.118,.04),vec3(.285,.262,.115),smoothstep(.3,.7,clumps.g*.6+chips.b*.4));
    float cubre=smoothstep(.43,.57,clumps.r*.5+chips.g*.36+grove.g*.14+.07-.12*smoothstep(.4,.7,incline));
    // Llano: ni la hierba ni la tierra son de un solo color. La hierba amarillea a
    // rodales y clarea; en la tierra hay piedra menuda, pisadas y hierba seca.
    vec3 fino=texture2D(soilDetail,field*.79).rgb;
    float junto=1.-smoothstep(18.,75.,vFogDepth);
    vec3 base=diffuseColor.rgb;
    float hierba=smoothstep(.02,.17,(base.g-base.r)/max(base.g,.01));
    float seco=smoothstep(.43,.6,clumps.g*.5+grove.b*.22+chips.r*.28);
    float ralo=smoothstep(.53,.66,clumps.r*.5+chips.g*.3+grove.g*.2);
    vec3 prado=mix(vec3(dot(base,vec3(.32,.56,.12))),base,.72)*vec3(.95,.9,.92);
    prado=mix(prado,prado*vec3(1.38,1.05,.95),seco*.8);
    prado=mix(prado,vec3(.29,.225,.14),ralo*.38);
    float brizna=smoothstep(.3,.7,fino.g*.55+hebra.g*.45);
    prado*=mix(1.,.62+.76*brizna,.25+.75*junto);
    vec3 suelto=mix(vec3(dot(base,vec3(.3,.5,.2))),base,.8);
    suelto*=vec3(1.)+vec3(.34,.3,.25)*(clumps.r-.5)*2.+(grove.r-.5)*.5;
    suelto=mix(suelto,mix(vec3(.2,.185,.082),vec3(.35,.3,.165),chips.b),seco*(.34+.3*smoothstep(.4,.62,fino.g)));
    // De cerca, matas ralas y guijarros con su sombra.
    float brote=smoothstep(.5,.6,fino.r*.42+clumps.g*.33+chips.g*.25)*smoothstep(.36,.6,hebra.g);
    float canto=smoothstep(.62,.72,fino.g*.7+hebra.r*.3),hoyo=1.-smoothstep(.28,.42,fino.g);
    suelto=mix(suelto,vec3(.19,.19,.075)*(.6+.9*hebra.g),brote*.72*(.3+.7*junto));
    suelto*=1.+junto*(.3*canto-.3*hoyo)+(.25+.75*junto)*.5*(fino.b-.5);
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(suelto,prado,hierba),1.-upland);
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(tierra,mata,cubre)*(.8+.42*chips.g),ladera*.86);
    diffuseColor.rgb=mix(diffuseColor.rgb,ridge*detail*shade,upland*${backdrop?'1.':'.79'});
    if(flightExtent.y>.001){
      float distanceXZ=distance(field,cameraPosition.xz);
      float rangeFade=smoothstep(flightExtent.x*.53,flightExtent.x*.94,distanceXZ);
      float surveyWeight=mix(.18,.47,smoothstep(101.,240.,distanceXZ))*flightPhoto*smoothstep(12.,102.,vFogDepth);
      rangeFade=mix(surveyWeight,1.,rangeFade);
      vec2 wideUV=(field+vec2(3664.,3992.))/vec2(6144.,12288.);
      vec2 border=smoothstep(vec2(0.),vec2(.02),min(wideUV,vec2(1.)-wideUV));
      vec3 farField=texture2D(chart,wideUV).rgb;
      float crop=.78+.48*(grove.g-.5)+.6*(stand.r-.5)+.29*(stand.g-.5);
      vec3 beyond=mix(vec3(.24,.31,.123),farField,border.x*border.y)*crop;
      diffuseColor.rgb=mix(diffuseColor.rgb,beyond,rangeFade*flightExtent.y*(1.-upland));
    }
    diffuseColor.rgb*=1.+(.17+.54*upland)*(clumps.r-.5)+.26*(chips.b-.5);
   `)
   .replace('#include <fog_fragment>',`
    float mist=1.-exp(-.00053*max(vFogDepth-42.,0.));
    vec3 scatter=fogColor*vec3(.78,.89,.98);
    gl_FragColor.rgb=mix(gl_FragColor.rgb,scatter,mist*.93);${encima}
   `)
 if(!backdrop)vivero.tierra?.(shader)
}

// Sample the rendered facets, not the underlying height function. On steep
// cuts the two can differ by a metre between grid vertices.
export function terrainBed(x,z,point,corridor){
 const u=Math.floor(x/6)*6,v=Math.floor(z/6)*6
 const y=(a,b)=>point(a,b)[1]
 if(!corridor||corridor.distance(u+3,v+3)>=14){
   const f=(x-u)/6,g=(z-v)/6,a=y(u,v),b=y(u+6,v+6)
   const c=f>g?y(u+6,v):y(u,v+6)
   return a*(1-Math.max(f,g))+b*Math.min(f,g)+c*Math.abs(f-g)
 }
 const dx=x-u-3,dz=z-v-3,d=Math.max(Math.abs(dx),Math.abs(dz))
 const center=y(u+3,v+3)
 if(!d)return center
 const vertical=Math.abs(dx)>Math.abs(dz)
 const mx=vertical?u+3+Math.sign(dx)*3:u+3
 const mz=vertical?v+3:v+3+Math.sign(dz)*3
 const t=.5+.5*(vertical?dz:dx)/d
 const end=k=>y(mx+(vertical?0:k),mz+(vertical?k:0))
 let edge
 if(corridor.distance(mx,mz)<11){
   const w=Math.abs(t*2-1)
   edge=end(0)*(1-w)+end(t<.5?-3:3)*w
 }else edge=end(-3)*(1-t)+end(3)*t
 return center+(edge-center)*d/3
}

// Smooth the normals shared by terrain triangles while keeping parcel colors
// and UV seams independent. Only inland sectors have an appreciable grade.
export function smoothSlope(g,x,z,size,hasta=g.attributes.position.count){
 const {position,normal}=g.attributes,n=size/3+1
 const sums=new Float32Array(n*n*3)
 const index=i=>3*(Math.round((position.getX(i)-x)/3)+n*Math.round((position.getZ(i)-z)/3))
 for(let i=0;i<hasta;i++){
   const j=index(i)
   sums[j]+=normal.getX(i);sums[j+1]+=normal.getY(i);sums[j+2]+=normal.getZ(i)
 }
 for(let i=0;i<hasta;i++){
   const j=index(i),u=sums[j],v=sums[j+1],w=sums[j+2]
   const l=Math.sqrt(u*u+v*v+w*w)||1
   normal.setXYZ(i,u/l,v/l,w/l)
 }
}
