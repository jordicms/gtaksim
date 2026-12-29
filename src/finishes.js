import {deCerca} from './reflejoCerca.js'
import * as T from 'three'
import {random} from './geo.js'
import {signStart,atlasSize} from './shopStyle.js'
import {skins,courses} from './housing.js'
import {relief} from './relief.js'
import {neutralSurfaces} from './surfaceMaps.js'
import {texture} from './art.js'

// One repeatable, tileable detail map. Channels encode render grain, long
// streaks and a coarse weave for plaster, timber and awnings respectively.
export function grainPixels(){
   const rng=random(261),w=512,h=512,pixels=new Uint8ClampedArray(w*h*4)
   const lattice=(a,b)=>{
     const grid=Float32Array.from({length:a*b},()=>rng()-.5)
     return (x,y)=>{
       const u=x*a/w,v=y*b/h,i=Math.floor(u),j=Math.floor(v)
       const f=u-i,g=v-j,k=(i+1)%a,l=(j+1)%b
       return (grid[j*a+i]*(1-f)+grid[j*a+k]*f)*(1-g)+(grid[l*a+i]*(1-f)+grid[l*a+k]*f)*g
     }
   }
   const big=lattice(8,8),fine=lattice(64,64),drip=lattice(124,5)
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
     const i=(y*w+x)*4
     pixels[i]=128+big(x,y)*58+fine(x,y)*55+(rng()+rng()-1)*119
     pixels[i+1]=130+drip(x,y)*188+big(x,y)*33
     pixels[i+2]=128+Math.cos(x*Math.PI/2)*49+Math.sin(y*Math.PI/2)*37+54*(rng()-.5)
     pixels[i+3]=255
   }
   return pixels
}
export function detailMap(){
 return texture((c,w,h)=>{
   const img=c.createImageData(w,h)
   img.data.set(grainPixels())
   c.putImageData(img,0,0)
 },512)
}

const reflectionGLSL=`
 uniform samplerCube streetCube;
 uniform float streetStrength;
 uniform float uLit;
 vec3 streetReflection(vec3 V,vec3 N){
    vec3 R=inverseTransformDirection(reflect(-V,N),viewMatrix);
    vec3 ambient=mix(vec3(.076,.112,.128),vec3(.39,.61,.82),smoothstep(-.075,.45,R.y));
    ambient*=1.-uLit*.92;
    vec3 city=textureCube(streetCube,R).rgb;
    float nearField=${deCerca};
    return mix(ambient,city,streetStrength*nearField*.84);
 }
`
function reflect(shader,env){
 Object.assign(shader.uniforms,{streetCube:env.cube,streetStrength:env.strength,uLit:env.night})
 shader.fragmentShader=shader.fragmentShader.replace('void main() {',reflectionGLSL+'\nvoid main() {')
}

export function finishes(props,compressed,shops=0,maps=neutralSurfaces(),survey,localShops){
 const extraFacades={value:null}
 const signEnd=(1-signStart/atlasSize(shops)[1]).toFixed(7)
 const grain=compressed||detailMap()
 grain.colorSpace=T.NoColorSpace
 const env={cube:{value:null},strength:{value:0},night:{value:0},vuelta:{value:0}}
 function building(shader){
   reflect(shader,env)
   shader.uniforms.renderGrain={value:grain}
   shader.vertexShader='varying vec3 worldBlock;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nworldBlock=position;')
   shader.fragmentShader='varying vec3 worldBlock; uniform sampler2D renderGrain;\n'+shader.fragmentShader
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
     // High V bits select the elevation. Keep continuous derivatives of
     // the original coordinates when crossing a floor or sector boundary.
     float storey=mod(vMapUv.y,${courses}.);
     float band=floor(vMapUv.y/${courses}.);
     vec2 uv=vec2(vMapUv.x,1.-(band+.984-.968*fract(storey))/${skins.length}.);
     vec2 slope=vMapUv*vec2(1.,.968/${skins.length}.);
     vec4 skin=textureGrad(map,uv,dFdx(slope),dFdy(slope));
     diffuseColor.rgb*=skin.rgb;
     float glazing=1.-smoothstep(.42,.93,skin.a);
     float layer=band==6.?2.:(band==2.||band==11.)?1.:band==7.?5.:0.;
   `).replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=mix(.92,.29,glazing);
   `).replace('#include <normal_fragment_maps>',`
     vec3 facadeNormal=inverseTransformDirection(normal,viewMatrix);
     #include <normal_fragment_maps>
   `).replace('#include <emissivemap_fragment>',`
     #include <emissivemap_fragment>
     vec2 cell=floor(vMapUv*vec2(2.,1.));
     vec2 pane=fract(vMapUv*vec2(2.,1.));
     vec2 wallAxis=vec2(facadeNormal.z,-facadeNormal.x);
     vec2 metres=vec2(dot(worldBlock.xz,wallAxis),worldBlock.y);
     vec2 grain=texture2D(renderGrain,metres*.46).rg-.5;
     float soot=texture2D(renderGrain,metres*vec2(.085,.126)).g;
     diffuseColor.rgb*=.99+grain.r*.22+grain.g*.09-.25*soot*(1.-smoothstep(.0,.32,pane.y));
     diffuseColor.rgb*=.77+.23*smoothstep(.03,.51,storey);
     float seed=fract(sin(dot(cell,vec2(12.9898,78.233))+vColor.g*134.)*43758.545);
     float paneMask=glazing;
     // A shallow recess with curtains behind the glass. Fade folds before they alias.
     vec3 V=normalize(vViewPosition);
     vec3 worldEye=inverseTransformDirection(V,viewMatrix);
     float shift=dot(worldEye.xz,wallAxis)*.078;
     float inside=pane.x+shift;
     float edge=min(pane.x-.107,.893-pane.x);
     float curtains=smoothstep(.15,.168,abs(inside-.477)+seed*.093);
     float folds=.65+.23*cos(inside*125.+seed*15.)*(1.-smoothstep(.007,.03,fwidth(inside)));
     vec3 linen=mix(vec3(.71,.55,.39),vec3(.69,.78,.72),seed);
     diffuseColor.rgb=mix(diffuseColor.rgb,linen*folds,paneMask*curtains*.73);
     diffuseColor.rgb*=1.-paneMask*.58*(1.-smoothstep(.0,.084,min(edge,.851-pane.y)));
     float closed=step(.924-seed*.79,pane.y)*step(seed,.65);
     float slat=fract(pane.y*40.);
     float contrast=1.-smoothstep(.009,.051,fwidth(vMapUv.y));
     float blind=.84+.16*contrast*smoothstep(.14,.41,slat);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.57,.49)*blind,closed*paneMask);
     if(seed>.68)totalEmissiveRadiance+=vec3(1.,.51,.19)*uLit*(.11+.42*seed)*paneMask*smoothstep(.21,.56,pane.y);
   `).replace('#include <opaque_fragment>',`
     vec3 eye=normalize(vViewPosition);
     float fres=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
     vec3 exterior=streetReflection(eye,normal);
     outgoingLight=mix(outgoingLight,exterior*vec3(.71,.86,.92),paneMask*(1.-closed)*(.30+.49*fres)*(1.-uLit*.7));
     #include <opaque_fragment>
   `)
   relief(shader,maps,'worldBlock','layer','(1.-glazing)*(layer==0.?.81:1.)')
 }
 // A second atlas keeps the smaller pubs and their upper storeys sharp.
 // U selects the sheet on each quad. Sample the correct sheet once using
 // the original derivatives, including where two quads meet on screen.
 const sampleStore=`
     float second=step(1.,vMapUv.x);
     vec2 st=vMapUv-vec2(second,0.);
     vec2 dx=dFdx(vMapUv),dy=dFdy(vMapUv);
     vec2 localDx=dFdx(closePage.xy),localDy=dFdy(closePage.xy);
     vec4 pane=closePage.z>-.5?textureGrad(nearPages,closePage,localDx,localDy):
        second>.5?textureGrad(extraFacades,st,dx,dy):textureGrad(map,st,dx,dy);
     diffuseColor*=pane;
     float lettering=second*(1.-smoothstep(.15,.295,pane.a));
 `
 function facadeGlass(shader,store,pierced=false){
   reflect(shader,env)
   shader.uniforms.renderGrain={value:grain}
   shader.vertexShader='varying vec3 streetPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstreetPos=position;')
   if(store){
     shader.uniforms.extraFacades=extraFacades
     localShops.bind(shader)
   }
   shader.fragmentShader=(store?'uniform sampler2D extraFacades;\n':'')+'varying vec3 streetPos; uniform sampler2D renderGrain;\n'+shader.fragmentShader
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
     ${store?sampleStore:'#include <map_fragment>\n float lettering=0.;'}
     ${pierced?'if(diffuseColor.a<.2)discard;':''}
     float glazed=(1.-lettering)*(1.-smoothstep(.41,.94,diffuseColor.a));
     diffuseColor.a=1.;
     vec2 local=vec2(streetPos.x+streetPos.z*.81,streetPos.y);
     float patina=texture2D(renderGrain,.44*local).r-.5;
     diffuseColor.rgb*=1.+patina*.19*(1.-glazed)*(1.-lettering);
     float plaque=${store||pierced?'0.':'step(.75,vMapUv.x)*step(.0625,vMapUv.y)'};
     float shopMask=${store?'mix(.24,1.,max(glazed,(1.-second)*(1.-step('+signEnd+',vMapUv.y))))':'0.'};
     float nightSeed=fract(sin(dot(floor(streetPos/3.2),vec3(13.71,7.99,51.57)))*8457.);
   `).replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=mix(.89,.22,glazed);
   `).replace('#include <emissivemap_fragment>',`
     #include <emissivemap_fragment>
     float lightsOn=max(shopMask,step(.58,nightSeed));
     totalEmissiveRadiance+=uLit*(vec3(${store?'.14,.08,.04':'.69,.38,.16'})*glazed*lightsOn+
       diffuseColor.rgb*(shopMask*(.85+.53*glazed)+.22*plaque+2.7*lettering));
   `).replace('#include <opaque_fragment>',`
     vec3 V=normalize(vViewPosition);
     float fres=pow(1.-clamp(dot(V,normal),0.,1.),3.);
     outgoingLight=mix(outgoingLight,streetReflection(V,normal)*vec3(.78,.89,.97),
       glazed*(${store?'.11+fres*.47':'.28+fres*.48'})*(1.-.7*uLit));
     #include <opaque_fragment>
   `)
   relief(shader,maps,'streetPos','0.','(1.-glazed)*(1.-lettering)*'+(store?'.36':'.7'))
 }
 function town(shader){facadeGlass(shader,false)}
 function pierced(shader){facadeGlass(shader,false,true)}
 function retail(shader){facadeGlass(shader,true)}
 function shop(shader){
   reflect(shader,env)
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 eye=normalize(vViewPosition);
     float f=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
     vec3 sky=streetReflection(eye,normal);
     outgoingLight=mix(outgoingLight,sky*vec3(.82,.93,.97),(.29+.49*f)*(1.-.56*uLit));
     #include <opaque_fragment>
   `)
 }
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 mat.userData.sharedBlock=true
 mat.onBeforeCompile=shader=>{
   reflect(shader,env)
   shader.uniforms.detailMap={value:grain}
   shader.vertexShader='attribute float finish; varying float coating; varying vec3 localPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncoating=finish;localPos=position;')
   shader.fragmentShader='varying float coating; varying vec3 localPos; uniform sampler2D detailMap;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
     #include <emissivemap_fragment>
     vec2 UV=vec2(localPos.x+.71*localPos.z,localPos.y+.45*localPos.z);
     vec3 micro=texture2D(detailMap,UV*.67).rgb-.5;
     float fibre=texture2D(detailMap,UV*vec2(.41,.084)).g-.5;
     diffuseColor.rgb*=1.+micro.r*.31+(coating==6.?fibre*.69:micro.b*.18);
     diffuseColor.rgb*=.76+.24*smoothstep(.0,.29,localPos.y);
   `).replace('#include <opaque_fragment>',`
     if(coating==5.){
       vec3 eye=normalize(vViewPosition);
       float f=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
       outgoingLight=mix(outgoingLight,streetReflection(eye,normal)*vec3(.76,.87,.94),.41+.36*f);
     }
     #include <opaque_fragment>
   `)
 }
 for(const name of ['Balcon','Fachada','Banco','Coral','Marina','Agave','Olivo','Cipres','Papelera'])props[name].userData.finishMaterial=mat
 function monument(shader){
   reflect(shader,env)
   shader.uniforms.finishNoise={value:grain}
   shader.vertexShader='varying vec3 sitePos; varying vec3 siteN; attribute float finishId; varying float surfaceId;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     sitePos=position;siteN=normal;surfaceId=finishId;
   `)
   shader.fragmentShader='varying vec3 sitePos; varying vec3 siteN; varying float surfaceId; uniform sampler2D finishNoise;\n'+shader.fragmentShader
     .replace('#include <color_fragment>',`
       #include <color_fragment>
       vec2 metres=abs(siteN.y)>.68?sitePos.xz:vec2(dot(sitePos.xz,normalize(vec2(-siteN.z,siteN.x))),sitePos.y);
       vec3 grain=texture2D(finishNoise,metres*.49).rgb-.5;
       float tileMask=1.-step(.4,abs(surfaceId-2.));
       float glassMask=1.-step(.4,abs(surfaceId-1.));
       float ceramic=1.-step(.4,abs(surfaceId-4.));
       float timber=1.-step(.4,abs(surfaceId-3.));
       float masonry=1.-step(.4,abs(surfaceId-5.));
       float metal=1.-step(.4,abs(surfaceId-6.));
       float grout=(1.-smoothstep(.01,.08,fract(metres.y*8.6)))*(1.-smoothstep(.035,.17,fwidth(metres.y)*8.6));
       diffuseColor.rgb*=1.+grain.r*.22+grain.g*(.09+timber*.8)-.13*ceramic*grout;
       diffuseColor.rgb*=.71+.29*smoothstep(-.1,.84,sitePos.y);
     `).replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(clamp(.77+grain.r*.24-tileMask*.16,.4,1.),.17,glassMask);
     `).replace('#include <opaque_fragment>',`
        vec3 eye=normalize(vViewPosition);
        float fres=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
        outgoingLight=mix(outgoingLight,streetReflection(eye,normal)*vec3(.63,.81,.94),glassMask*(.39+.46*fres));
        #include <opaque_fragment>
     `)
   relief(shader,maps,'sitePos','tileMask*4.+masonry*2.+ceramic*3.',
     '(1.-glassMask-timber-metal)*(.72+tileMask*.28+masonry*.23)')
 }
 function coating(shader){
   shader.uniforms.roofChart=survey?.roofs||{value:null}
   shader.uniforms.roofAmount=survey?.amount||{value:0}
   shader.vertexShader='varying vec3 shellPos; varying vec2 ridge;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     shellPos=position; ridge=uv;
   `)
   shader.fragmentShader='uniform sampler2D roofChart; uniform float roofAmount; varying vec3 shellPos; varying vec2 ridge;\n'+shader.fragmentShader
     .replace('#include <color_fragment>',`
       #include <color_fragment>
       float cap=floor(ridge.x+.00012);
       float layer=cap>2.?cap-1.:0.;
       float angle=(floor(ridge.y+.00012)-64.)*.0490873852;
       vec3 axis=cap>2.&&layer!=4.?vec3(cos(angle),0.,sin(angle)):vec3(0.);
       vec2 tile=fract(ridge);
       vec2 stepPx=fwidth(ridge)*2048.;
       float level=clamp(log2(max(max(stepPx.x,stepPx.y),1.)),0.,1.3);
       if(roofAmount>.5&&cap>2.&&tile.x>.0005&&tile.x<.9995){
         float detail=textureLod(roofChart,tile,level).r;
         float fade=1.-smoothstep(191.,438.,length(vViewPosition));
         diffuseColor.rgb*=1.+(detail*(255./128.)-1.)*fade;
       }
     `)
   relief(shader,maps,'shellPos','layer','cap>2.?1.:.77','axis',true)
 }
 // The underpass reuses the measured stone, concrete and plaster from
 // the façades. Project them in metres, including across the cut arch.
 function passage(shader){
   const header='varying vec3 passagePos; varying vec2 finish;\n'
   shader.vertexShader=header+shader.vertexShader.replace('#include <begin_vertex>',
     '#include <begin_vertex>\n passagePos=position;finish=uv;')
   shader.fragmentShader=header+shader.fragmentShader
   relief(shader,maps,'passagePos','finish.x','finish.y','vec3(0.)',true)
 }
 function terracotta(shader){
   shader.vertexShader='varying vec3 tilePos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntilePos=position;')
   shader.fragmentShader='varying vec3 tilePos;\n'+shader.fragmentShader
   relief(shader,maps,'tilePos','4.','1.')
 }
 return {env,building,shop,monument,town,pierced,retail,extraFacades,coating,passage,terracotta}
}
