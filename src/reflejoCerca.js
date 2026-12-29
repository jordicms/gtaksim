import {ShaderChunk} from 'three'

// La calle que reflejan los cristales se mira desde el jugador y se renueva cada pocos
// metros. De cerca queda bien; de lejos ni es la suya ni se reconoce, y en cada
// renovación saltaban todas las fachadas a la vez. A partir de DESDE se va
// apagando, y pasado HASTA solo queda la luz del entorno, que no cambia al andar.
export const DESDE=5,HASTA=16
export const deCerca=`(1.-smoothstep(${DESDE}.,${HASTA}.,length(vViewPosition)))`
const nitido='geometryNormal, material.roughness )'
if(!ShaderChunk.lights_fragment_maps.includes(nitido))throw Error('three ha cambiado el reflejo de los materiales')
// En el reflejo no sale el jugador, ni lo que se mueve: se quedaría quieto en el cristal.
// Las luces no se esconden, se apagan: con otra cuenta de luces habría que preparar de
// nuevo todos los materiales. Devuelve cómo dejarlo igual.
export function sinVivos(scene){
 const ocultos=[],luces=[]
 const quita=o=>{
   if(o.isLight){luces.push([o,o.intensity]);o.intensity=0}
   else if(o.visible){ocultos.push(o);o.visible=false}
 }
 for(const o of scene.children)
   if(o.userData.jugador){for(const h of o.children)quita(h);if(o.isMesh)quita(o)}
   else if(!o.isLight&&(o.layers.isEnabled(2)||/^Contacto/.test(o.name)))quita(o)
 return ()=>{for(const o of ocultos)o.visible=true;for(const [o,v] of luces)o.intensity=v}
}
// Lo del jugador no da sombra en el mapa de lejos, que es el que se usa en el reflejo.
// De cerca se ve la del mapa del sol, que lo tiene siempre dentro.
export function sinSombraLejana(raiz){
 raiz.traverse(o=>{if(o.isMesh)o.onBeforeShadow=(r,yo,camara,luz)=>{if(luz.right>60)yo.modelViewMatrix.makeScale(0,0,0)}})
}
// Los materiales con mapa de entorno: de lejos, el mismo reflejo pero desenfocado.
export const mapasDeLuz=ShaderChunk.lights_fragment_maps.replace(nitido,`geometryNormal, max(material.roughness,.8-.8*${deCerca}) )`)
// Un cristal, además, refleja de cerca la calle de ahora mismo. `viva` es
// world.environment; en el móvil no hay calle viva y su fuerza es cero.
export function reflejoVivo(s,viva){
 if(!viva)return
 Object.assign(s.uniforms,{calleViva:viva.cube,fuerzaViva:viva.strength})
 s.fragmentShader='uniform samplerCube calleViva;uniform float fuerzaViva;\n'+s.fragmentShader.replace('#include <lights_fragment_end>',`
   #if defined(USE_ENVMAP)&&defined(RE_IndirectSpecular)
     float vivo=fuerzaViva*${deCerca};
     if(vivo>0.)radiance=mix(radiance,textureCube(calleViva,inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix)).rgb*envMapIntensity,vivo);
   #endif
   #include <lights_fragment_end>`)
}
