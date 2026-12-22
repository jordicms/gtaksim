// Relevo del vuelo ligero al juego: misma cámara, fundido corto y bajada
// hasta los ojos de quien va en la bici. Se corta con un toque o una tecla.
import {Vector3,Quaternion,Matrix4,MathUtils} from 'three'
import {hover,descend,lens} from './ruta.js'

export const seconds=2.4
export function descent(view,flight,hud){
 if(!flight)return
 // Sin vista 3D no hay relevo posible: se retira el vuelo y ya está.
 if(!view)return flight.end()
 const from=new Vector3(...hover.eye),target=new Vector3(...hover.look),up=new Vector3(0,1,0)
 const start=new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(from,target,up))
 const eye=new Vector3(),turn=new Quaternion()
 let ready=false,falling=false,k=0,steady=0,since=0
 const pads=()=>(navigator.getGamepads?.()||[]).some?.(p=>p?.buttons.some(b=>b.pressed))
 function finish(){
   if(!view.arrival)return
   view.arrival=null;clearTimeout(limit)
   removeEventListener('keydown',finish,true);removeEventListener('pointerdown',finish,true)
   hud.classList.remove('llegando')
   flight.end()
   performance.mark('brisa-suelo')
 }
 hud.classList.add('llegando')
 addEventListener('keydown',finish,true);addEventListener('pointerdown',finish,true)
 performance.mark('brisa-jugable')
 const limit=setTimeout(finish,15000)
 flight.invite()
 flight.land().then(()=>{ready=true})
 view.arrival={
   outside:true,air:1,plane:{h:from.y},
   place(camera,dt){
     if(pads())return finish()
     eye.copy(camera.position);turn.copy(camera.quaternion)
     // Una partida recuperada puede empezar en otro barrio: sin viaje.
     if(Math.hypot(eye.x-from.x,eye.z-from.z)>480){flight.fade();return finish()}
     if(!falling){
       // Unas imágenes seguidas sin tirones, o un segundo como mucho.
       since||=performance.now();steady=dt>0&&dt<.055?steady+1:0
       if(ready&&(steady>2||performance.now()-since>1000)){falling=true;flight.fade()}
     }else k=Math.min(1,k+dt/seconds)
     const pose=descend(k,hover.eye,eye.toArray()),fov=camera.fov
     camera.position.fromArray(pose.eye)
     camera.quaternion.slerpQuaternions(start,turn,pose.turn)
     camera.fov=MathUtils.lerp(lens(camera.aspect),fov,pose.turn);camera.updateProjectionMatrix()
     const over=pose.eye[1]-eye.y
     this.outside=over>2.3
     this.air=Math.min(1,over/60);this.plane.h=pose.eye[1]
     if(k===1)finish()
   }
 }
}
