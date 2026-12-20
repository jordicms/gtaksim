import * as T from 'three'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'

// Draw on demand with the game's WebGL context. A preview never changes
// the pose, paint, camera, environment or framebuffer of the paused game.
export function showroom(renderer,cars){
 const stage=new T.Scene(),eye=new T.PerspectiveCamera(26,2,.05,30)
 const direction=new T.DirectionalLight('#fff0df',1.33)
 direction.position.set(-4,7,-4)
 const rim=new T.DirectionalLight('#c0f1ff',1.5)
 rim.position.set(1,3,4)
 stage.add(direction,rim,new T.HemisphereLight('#cfebff','#b8a496',.67))
 const studio=new RoomEnvironment(),gen=new T.PMREMGenerator(renderer)
 const environment=gen.fromScene(studio,.04,.1,100,{size:128})
 stage.environment=environment.texture
 stage.environmentIntensity=.68
 studio.dispose();gen.dispose()
 const width=800,height=400
 const target=new T.WebGLRenderTarget(width,height,{samples:Math.min(4,renderer.capabilities.maxSamples),colorSpace:T.SRGBColorSpace})
 const pixels=new Uint8Array(width*height*4),image=new ImageData(width,height)
 const models=new Map()
 function preview(car){
   const model=car.root.clone(),paint=car.paint.clone(),glass=car.glass.clone()
   glass.visible=true
   model.visible=false
   model.traverse(o=>{
     if(o.parent?.name==='Body'&&o.isMesh)o.visible=true
     if(o.material===car.paint)o.material=paint
     if(o.material===car.glass)o.material=glass
     if(o.name==='Cabina'||o.name==='Espejos'||o.name==='Bajos')o.visible=false
     if(o.name==='Body'||o.name.startsWith('Steer_'))o.rotation.set(0,0,0)
   })
   stage.add(model)
   models.set(car,{model,paint,glass})
   return {model,paint}
 }
 function draw(canvas,id,color,yaw){
   const car=cars.find(c=>c.spec.id===id)
   const {model,paint}=models.get(car)||preview(car)
   model.visible=true;paint.color.set(color)
   const {roof,size:[length]}=car.spec,r=length*2.52+1
   const aim=roof*.48
   eye.position.set(Math.sin(yaw)*r,aim+r*.276,-Math.cos(yaw)*r);eye.lookAt(0,aim,0)
   const prior=renderer.getRenderTarget(),alpha=renderer.getClearAlpha(),bg=renderer.getClearColor(new T.Color())
   try{
     renderer.setClearColor(0,0)
     renderer.setRenderTarget(target);renderer.render(stage,eye)
     renderer.readRenderTargetPixels(target,0,0,width,height,pixels)
     for(let i=0;i<height;i++){
       const start=(height-1-i)*width*4
       image.data.set(pixels.subarray(start,start+width*4),i*width*4)
     }
     canvas.getContext('2d').putImageData(image,0,0)
   }finally{
     renderer.setRenderTarget(prior);renderer.setClearColor(bg,alpha);model.visible=false
   }
 }
 draw.dispose=()=>{
   target.dispose();environment.dispose()
   for(const {paint,glass} of models.values()){paint.dispose();glass.dispose()}
   models.clear()
 }
 return draw
}
