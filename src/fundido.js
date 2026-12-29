import * as T from 'three'

// Pasa la vista nueva de la calle a la que leen los cristales, poco a poco y sobre
// la misma textura. Cambiar una por otra de golpe se veía en todos los de cerca.
// `parte` es cuánto se acerca a la nueva esta vez: con 1 queda igual que ella.
export function fundido(renderer){
 const mat=new T.ShaderMaterial({uniforms:{nueva:{value:null},parte:{value:1}},transparent:true,depthTest:false,depthWrite:false,side:T.BackSide,
   vertexShader:'varying vec3 rumbo;void main(){rumbo=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform samplerCube nueva;uniform float parte;varying vec3 rumbo;void main(){gl_FragColor=vec4(textureCube(nueva,rumbo).rgb,parte);}'})
 const caja=new T.Scene(),ojos=new T.CubeCamera(.1,10,null)
 caja.add(new T.Mesh(new T.BoxGeometry(4,4,4),mat))
 return (nueva,puesta,parte)=>{
   if(ojos.coordinateSystem!==renderer.coordinateSystem){
     ojos.coordinateSystem=renderer.coordinateSystem;ojos.updateCoordinateSystem();ojos.updateMatrixWorld()
   }
   const destino=renderer.getRenderTarget(),cara=renderer.getActiveCubeFace(),nivel=renderer.getActiveMipmapLevel(),borra=renderer.autoClear,xr=renderer.xr.enabled
   mat.uniforms.nueva.value=nueva.texture;mat.uniforms.parte.value=parte
   renderer.autoClear=renderer.xr.enabled=false
   try{for(let i=0;i<6;i++){renderer.setRenderTarget(puesta,i);renderer.render(caja,ojos.children[i])}}
   finally{renderer.autoClear=borra;renderer.xr.enabled=xr;renderer.setRenderTarget(destino,cara,nivel)}
 }
}
