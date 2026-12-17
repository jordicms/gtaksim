import {Color,MathUtils} from 'three'

// sky.sunlight already supplies the primary source and resets both colours
// each frame. Derive the secondary hemisphere in linear light from the same
// horizon and sun elevation, without changing their direction or timing.
const mineral=new Color('#d5b68f'),nightGround=new Color('#7f6d63')
const skyColour=new Color(),bounce=new Color()
export function daylight({world,fill,renderer,scene},rhythm,settings){
 const sky=world.dome.material.uniforms
 const {light}=rhythm
 const height=MathUtils.smoothstep(sky.sunDir.value.y,0,.62)
 if(settings.bounce){
   skyColour.copy(sky.skyEdge.value).lerp(sky.skyTop.value,.17)
   fill.color.lerp(skyColour,.18*light)
   bounce.copy(nightGround).lerp(mineral,light).multiply(sky.sunTint.value)
   fill.groundColor.lerp(bounce,.27)
   fill.intensity*=.98+.042*height
 }
 if(settings.haze){
   const distance=MathUtils.smoothstep(Math.max(0,world.dome.position.y),18,240)
   scene.fog.color.lerp(sky.skyEdge.value,.06+.12*distance)
   scene.fog.density*=.92+.19*(1-height)+.04*distance
 }
 renderer.toneMappingExposure=settings.exposure??1.065
}
