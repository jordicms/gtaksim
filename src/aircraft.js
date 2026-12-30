import * as T from 'three'
import {Batch,Surface,texture,ball,tube} from './art.js'
import {cabin,fuselage,gold,ivory,navy} from './avioneta.js'
import {move,dist,clamp} from './geo.js'
import {planeStand,standAngle} from './airfield.js'

const {PI}=Math,tau=2*PI

function skin(root,s,props={}){
 const mesh=new T.Mesh(s.geometry(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.43,metalness:.18,...props}))
 mesh.castShadow=mesh.receiveShadow=!props.transparent
 root.add(mesh)
 return mesh
}
function panel(root){
 const strip=texture(()=>{},1024,224,false)
 const dial=new T.Mesh(new T.PlaneGeometry(1.13,.238),new T.MeshBasicMaterial({map:strip}))
 dial.position.set(0,1.373,-1.011);root.add(dial)
 const ctx=strip.image.getContext('2d')
 const round=(r,c)=>{ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.fillStyle=c;ctx.fill()}
 const text=(x,y,s,size=21,c=ivory)=>{
   ctx.fillStyle=c;ctx.font='bold '+size+'px Arial';ctx.textAlign='center';ctx.fillText(s,x,y)
 }
 let last=-1
 return (f,show)=>{
   dial.visible=show
   if(!show||last===Math.floor(f.t*12))return
   last=Math.floor(f.t*12)
   ctx.fillStyle='#283337';ctx.fillRect(0,0,1024,224)
   const heading=(Math.round(f.a*180/Math.PI+49)%360+360)%360
   const readings=[[Math.round(f.v*3.6),220,'KM/H'],null,[Math.round(f.h),680,'ALT · m'],[heading,360,'RUMBO'],[Math.round(f.engine*2700),3000,'RPM']]
   readings.forEach((v,i)=>{
     ctx.save();ctx.translate(102+i*205,112)
     round(98,'#73868a');round(92,'#131d23');round(83,'#22343c')
     if(v===null){
       round(81,'#7dcfe1');ctx.save();ctx.clip();ctx.rotate(f.bank)
       ctx.fillStyle='#c08754';ctx.fillRect(-120,f.pitch*135,240,175)
       ctx.fillStyle=ivory;ctx.fillRect(-115,f.pitch*135-2,230,4)
       for(let j=-2;j<=2;j++)ctx.fillRect(-17,f.pitch*135+j*19,34,2)
       ctx.restore();ctx.fillStyle=gold
       for(const k of [-1,1])ctx.fillRect(k*39-19,-4,38,7)
       round(6,gold)
     }else{
       for(let j=0;j<=32;j++){
         ctx.save();ctx.rotate(-2.39+4.78*j/32)
         ctx.fillStyle=j>28?'#e98c50':ivory;ctx.fillRect(-1.6,-79,j%4?2:4,j%4?9:17);ctx.restore()
       }
       text(0,-29,v[2],16,'#a4d5d5')
       ctx.save();ctx.rotate(-2.39+4.78*v[0]/v[1])
       ctx.fillStyle=gold;ctx.fillRect(-3,-74,6,84);ctx.restore();round(8,ivory)
       text(0,48,v[0],26)
     }
     ctx.restore()
   })
   strip.needsUpdate=true
 }
}

function aircraft(scene){
 const root=new T.Group(),body=new Surface(),glass=new Surface(),parts=new Batch(root,1e6)
 root.name='Brisa · Avioneta del Pinar'
 fuselage(body);cabin(body,glass,parts);parts.flush()
 skin(root,body)
 const windows=skin(root,glass,{transparent:true,opacity:.49,metalness:.1,roughness:.165,depthWrite:false})
 const pilot=new T.Group(),seat=new Batch(pilot,1e6)
 seat.add(ball,'#d7986e',-.286,1.775,-.113,.138,.178,.165)
 seat.add(ball,'#283737',-.286,1.87,-.104,.15,.117,.17)
 seat.add(ball,'#18757c',-.286,1.347,-.05,.249,.34,.196)
 for(const i of [-1,1]){
   seat.add(ball,navy,-.286+i*.138,1.775,-.1,.043,.1,.078)
   seat.add(tube,'#db9972',-.286+i*.171,1.362,-.365,.053,.488,.053,0,1.42)
 }
 seat.flush();root.add(pilot)
 const spinner=new T.Group(),blades=new T.Group(),prop=new Batch(blades,1e6)
 const hub=new Batch(spinner,1e6)
 hub.add(ball,ivory,0,0,-.06,.227,.227,.268)
 hub.add(ball,gold,0,0,-.185,.186,.186,.18)
 for(const k of [-1,1]){
   prop.add(ball,navy,k*.031,k*.571,0,.099,.568,.035,0,.044,-.066)
   prop.add(ball,gold,k*.064,k*1.014,.016,.076,.121,.038,0,0,-.066)
 }
 hub.flush();prop.flush();spinner.add(blades)
 const blur=new T.Mesh(new T.CircleGeometry(1.13,52),new T.MeshBasicMaterial({transparent:true,opacity:.14,color:'#bac3c8',side:T.DoubleSide,depthWrite:false}))
 blur.position.z=-.046;spinner.add(blur)
 spinner.position.set(0,1.26,-2.712);root.add(spinner)
 const dashboard=panel(root)
 scene.add(root)
 const patch=texture((c,n)=>{
   const f=c.createRadialGradient(n/2,n/2,1,n/2,n/2,n/2)
   f.addColorStop(0,'#1c221fee');f.addColorStop(.63,'#12262388');f.addColorStop(1,'#0e201f00')
   c.fillStyle=f;c.fillRect(0,0,n,n)
 },128)
 const shadow=new T.Mesh(new T.PlaneGeometry(10.47,6.33),new T.MeshBasicMaterial({map:patch,transparent:true,depthWrite:false}))
 shadow.rotation.order='YXZ';shadow.rotation.x=-PI/2;scene.add(shadow)
 return {root,update(s,dt,inside,ground){
   const f=s.flight,p=f?.p||planeStand,h=f?.h||0,a=f?.a??standAngle
   root.visible=!!f||dist(s.player(),p)<480
   shadow.visible=root.visible&&h<19
   if(!root.visible)return
   if(shadow.visible){
     shadow.material.opacity=.58*clamp(1-h/19,0,1)
     shadow.position.set(p[0],ground+.081,p[1]);shadow.rotation.y=-a
   }
   root.position.set(p[0],h+.064,p[1])
   root.rotation.set(f?.pitch||0,-a,-(f?.bank||0),'YXZ')
   pilot.visible=!!f&&!inside
   windows.visible=!inside
   if(f)spinner.rotation.z+=dt*(26+174*f.engine)
   else spinner.rotation.z=.658
   blur.visible=!!f
   blades.visible=!f||f.engine<.27
   dashboard(f,inside)
 }}
}
export function aircraftView(scene,height){
 let model,scenic=0
 function update(s,dt,mode){
   if(!model&&(s.flight||dist(s.player(),planeStand)<520))model=aircraft(scene)
   const f=s.flight,p=f?.p||planeStand
   if(f){
     const target=f.guided&&f.mode==='cruise'&&mode===0?.52:0
     scenic+=(target-scenic)*(1-Math.exp(-dt*1.1))
   }
   if(model)model.update(s,dt,!!f&&mode===3,height(...p))
 }
 const eye=new T.Vector3(),focus=new T.Vector3()
 function frame(camera,f,mode,orbit,lift,heading){
   const {root}=model
   const aspect=Math.max(.38,camera.aspect)
   const far=mode===1
   const up=clamp(f.h/74,0,1)
   if(mode===3){
     root.updateMatrixWorld()
     camera.position.copy(root.localToWorld(eye.set(-.128,1.843,-.188)))
     camera.quaternion.copy(root.quaternion)
     camera.rotateY(-orbit);camera.rotateX(-.148+lift*.092)
   }else if(mode===2){
     // A camera beyond the wingtip looks towards the engine. Drag to
     // change sides and look along the coast without changing course.
     const side=8.24/Math.min(1,aspect)
     const [x,z]=move(f.p,f.a+orbit,2.1,side)
     camera.position.set(x,f.h+3.49+up*2.7+lift,z)
     camera.lookAt(f.p[0],f.h+1.26,f.p[1])
   }else{
     const behind=(far?23.6:12.9)/Math.min(1,aspect*1.32)
     const direction=heading+orbit-scenic
     const [x,z]=move(f.p,direction,-behind)
     const rise=(far?13.5+up*17:4.89+up*3.3)+lift
     camera.position.set(x,Math.max(height(x,z)+1.4,f.h+rise),z)
     const [tx,tz]=move(f.p,direction,far?8:3.72)
     camera.lookAt(focus.set(tx,f.h+1.51+f.pitch*3,tz))
     camera.rotateZ(-f.bank*(far?.046:.18))
   }
 }
 return {update,frame}
}
