import {luzDeHoja} from '../../flora/lamina.js'
import {extend,inject} from '../materials/shader.js'

// Drive colour and shadow in world metres. Keep the stem, the rachis origin
// and the roots of each tuft fixed even on non-uniformly scaled instances.
export function wind(){
 const clock={value:0},gain={value:0}
 function decorate(material,asset,depth){
   if(!asset.vegetation)return
   const kind=material.name
   if(!['spray','frond','blades'].includes(kind))return
   const palm=kind==='frond'
   const amplitude=palm ? .138 : kind==='blades' ? .039 : .06
   function deform(shader){
     Object.assign(shader.uniforms,{brisaTime:clock,brisaWind:gain})
     shader.vertexShader='uniform float brisaTime,brisaWind;\n'+inject(shader.vertexShader,'#include <begin_vertex>',`
       #ifdef USE_INSTANCING
         float localBend=${palm?'max(0.,position.x*.282)':'uv.y'};
         vec3 base=instanceMatrix[3].xyz;
         float bendPhase=dot(base.xz,vec2(.31,.14))+position.x*1.3+position.z+position.y*.75;
         float gust=.63+.37*sin(.53*brisaTime+dot(base.xz,vec2(.043,.13)));
         float extent=length(instanceMatrix[1].xyz);
         float strength=brisaWind*localBend*localBend*${amplitude}*gust/max(.86,extent);
         transformed.xz+=strength*vec2(sin(bendPhase+brisaTime*1.53),.53*cos(.79*bendPhase+brisaTime*1.83));
         transformed.y+=strength*${palm?'.51':'.14'}*sin(1.47*brisaTime+bendPhase);
       #endif
     `)
   }
   extend(material,'viento-'+kind,shader=>{deform(shader);if(kind==='spray')luzDeHoja(shader,384,.3)})
   extend(depth,'viento-'+kind,deform)
 }
 return {decorate,update(time,enabled){clock.value=time;gain.value=enabled?1:0}}
}
