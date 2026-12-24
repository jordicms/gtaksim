import * as T from 'three'
import {Batch,Surface,texture,ball,tube,box as blockShape,contactPatch} from './art.js'
import {move,dist,clamp} from './geo.js'
import {planeStand,standAngle} from './airfield.js'

const ivory='#f8f6e8',gold='#ffb022',ochre='#dc7516',sea='#087888',navy='#163348',steel='#808989',black='#1e2931'
const {sin,cos,PI}=Math,tau=2*PI

// X is starboard. The model's nose points down local -Z and y=0 rests
// on the tyres. A tapered airfoil and a gently rising outer wing keep
// the silhouette legible from the chase, wing and cabin cameras.
function wing(surface,side,tail=false){
 const sections=tail?[[.04,.71,.24],[1.16,.65,.25],[1.43,.57,.27],[1.56,.33,.32],[1.59,.05,.35]]:
   [[0,1.66,-.13],[2.5,1.66,-.13],[4.83,1.42,.015],[5.19,1.35,.052],[5.38,1.22,.076],[5.49,.86,.102],[5.53,.1,.132]]
 const point=([x,chord,offset],u,top)=>{
   const thickness=(.2969*Math.sqrt(u)-.126*u-.3516*u*u+.2843*u**3-.1015*u**4)*.714
   const camber=(.019*Math.sin(u*PI)+(top?1:-1)*thickness)*(tail?.44:1)*chord
   return [x*side,(tail?1.46:2.22)+x*(tail?.056:.032)+camber,(tail?2.99:0)+offset+chord*(u-.5)]
 }
 const profile=[0,.014,.054,.13,.245,.4,.59,.79,.93,1]
 for(let i=1;i<sections.length;i++)for(let j=1;j<profile.length;j++)for(const top of [true,false]){
   const pt=(k,l)=>point(sections[k],profile[l],top)
   const band=tail?i===3:i===4
   const c=band?sea:i===sections.length-1||i===sections.length-2?gold:j===8?'#dce4df':j===9?ivory:j===1?'#e7e5d7':ivory
   surface.quad(pt(i-1,j-1),pt(i,j-1),pt(i,j),pt(i-1,j),c)
 }
}
function fuselage(s){
 // z, centre, horizontal radius, vertical radius. The cabin has its own
 // glazed greenhouse above the lower shell.
 const ribs=[[-2.65,1.26,.224,.247],[-2.5,1.26,.453,.384],[-2.18,1.24,.537,.47],[-1.28,1.17,.605,.535],[-1.103,1.074,.656,.528],[-.01,.966,.715,.49],[.84,1,.65,.515],[1.32,1.13,.53,.517],[1.88,1.24,.345,.33],[2.98,1.4,.198,.205],[4.03,1.48,.104,.129],[4.22,1.48,.022,.04]]
 const sides=32
 for(let i=1;i<ribs.length;i++)for(let j=0;j<sides;j++){
   // The top half of these two sections is the cabin opening. The
   // coaming and glazing close it, leaving the view of the dials clear.
   if((i===5||i===6)&&j<sides/2)continue
   const pt=(k,t)=>{
     const [z,y,w,h]=ribs[k],a=t*tau/sides
     return [w*Math.cos(a),Math.min(y+h*Math.sin(a),k===4?1.42:k===3?1.52:1.75),z]
   }
   const c=i<3?(i===1?navy:gold):j===0||j===15?sea:j===1||j===14?gold:j>=19&&j<29?'#e4e6d9':ivory
   s.quad(pt(i-1,j),pt(i-1,j+1),pt(i,j+1),pt(i,j),c)
 }
 for(const k of [-1,1]){
   wing(s,k);wing(s,k,true)
   const tail=(z,y)=>[k*(.09-(y-1.42)*.026),y,z]
   s.quad(tail(2.84,1.47),tail(3.55,2.77),tail(4.09,2.77),tail(4.12,1.47),ivory)
   s.quad(tail(3.55,2.77),tail(3.635,2.935),tail(4.09,2.935),tail(4.09,2.77),gold)
   const stripe=(z,y)=>[tail(z,y)[0]+k*.01,y,z]
   s.quad(stripe(3.03,1.82),stripe(3.19,2.12),stripe(4.109,2.5),stripe(4.11,2.17),sea)
   s.quad(stripe(3.2,2.16),stripe(3.34,2.41),stripe(4.1,2.73),stripe(4.1,2.54),gold)
 }
 for(const [[a,y],[b,Y],c] of [[[2.84,1.47],[3.635,2.935],ivory],[[3.635,2.935],[4.09,2.935],gold],[[4.09,2.935],[4.12,1.47],sea]]){
   const u=.09-(y-1.42)*.026,v=.09-(Y-1.42)*.026
   s.quad([-u,y,a],[u,y,a],[v,Y,b],[-v,Y,b],c)
 }
}
function skin(root,s,props={}){
 const mesh=new T.Mesh(s.geometry(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.43,metalness:.18,...props}))
 mesh.castShadow=mesh.receiveShadow=!props.transparent
 root.add(mesh)
 return mesh
}
function cabin(solid,glass,b){
 const bar=(a,d,r,c)=>{
   const mid=a.map((t,i)=>(t+d[i])/2)
   const [x,y,z]=d.map((v,i)=>v-a[i])
   const l=Math.hypot(x,y,z)
   b.add(tube,c,...mid,r,l,r,Math.atan2(x,z),Math.acos(y/l))
 }
 const front=k=>[k*.6,1.5,-1.207],top=k=>[k*.586,2.142,-.72]
 for(const side of [-1,1]){
   const q=(x,y,z)=>[x*side,y,z]
   const u=front(side),v=top(side),rear=q(.565,2.142,.759)
   const rearBase=q(.635,1.4,1.1),corner=q(.686,1.407,.33),door=q(.674,1.445,-.823)
   glass.quad(front(0),u,v,top(0),'#94d0dc')
   glass.quad(v,q(.64,2.12,.34),corner,door,'#5d9daf')
   glass.tri(v,door,u,'#5d9daf')
   glass.quad(q(.64,2.12,.34),rear,rearBase,corner,'#6095a4')
   solid.quad(u,door,q(.48,.724,-.72),q(.45,.89,-1.21),ivory)
   solid.quad(door,corner,q(.576,.743,.36),q(.48,.724,-.72),ivory)
   solid.quad(corner,rearBase,q(.407,.853,1.2),q(.576,.743,.36),ivory)
   const pt=(x,y,z)=>q(.718+x,y,z)
   solid.quad(pt(-.064,1.135,-1.043),pt(-.031,1.236,-1.044),pt(-.018,1.182,.68),pt(-.02,1.075,.68),gold)
   solid.quad(pt(-.067,1.04,-1.043),pt(-.056,1.114,-1.043),pt(-.007,1.045,.68),pt(-.016,.972,.68),sea)
   bar(u,v,.042,ivory);bar(v,rear,.049,ivory);bar(door,corner,.038,ivory)
   bar(u,door,.034,ivory);bar(corner,rearBase,.045,ivory);bar(rearBase,rear,.053,ivory)
   bar(corner,q(.64,2.14,.34),.043,navy)
   bar(q(.655,.82,.345),corner,.013,steel)
   // Wing braces, landing gear legs and pitot.
   bar(q(.494,.722,-.36),q(3.64,2.313,-.21),.056,ivory)
   bar(q(.41,.761,.077),q(1.121,.295,.324),.067,steel)
   bar(q(.419,.778,.52),q(1.121,.295,.324),.051,ivory)
   bar(q(5.41,2.411,-.34),q(5.41,2.394,-.14),.065,side<0?'#f02424':'#1fcd61')
   b.block(steel,side*.714,1.32,.19,.048,.045,.18)
   b.block(steel,side*3.93,2.35,.435,.048,.044,.52)
   for(let j=0;j<3;j++)b.block(navy,side*.506,1.232,-2.36+j*.071,.036,.164,.035,0,-.18)
 }
 glass.quad([-.565,2.142,.759],[.565,2.142,.759],[.635,1.4,1.1],[-.635,1.4,1.1],'#4c8294')
 bar([-.565,2.135,.759],[.565,2.135,.759],.054,ivory)
 bar(top(-1),top(1),.057,navy)
 b.block(navy,0,1.365,-1.191,1.19,.281,.343)
 b.block(black,0,1.511,-1.119,1.208,.023,.228)
 b.block(black,0,.979,-.987,1.24,.53,.17)
 b.block(steel,0,1.73,3.966,.044,.47,.045)
 b.add(ball,'#d72f2f',0,2.974,3.83,.071,.07,.07)
 for(const i of [-1,1]){
   b.block(navy,i*.31,1.366,.249,.47,.754,.139,0,-.135)
   b.block(navy,i*.31,1.789,.352,.296,.214,.137)
   b.block(navy,i*.31,.977,-.015,.5,.136,.66)
   b.add(tube,black,i*.306,1.197,-.782,.044,.384,.061,0,PI/2)
   b.block(black,i*.306,1.204,-.582,.36,.042,.044)
   for(const k of [-1,1])b.block(black,i*.306+k*.169,1.252,-.582,.037,.132,.037)
 }
 bar([0,.253,-1.825],[0,.91,-1.785],.075,steel)
 const tyres=new T.CylinderGeometry(1,1,1,24)
 for(const [x,z,r] of [[0,-1.83,.226],[-1.13,.32,.282],[1.13,.32,.282]]){
   b.add(tyres,black,x,r,z,r,.154,r,0,0,PI/2)
   b.add(tyres,steel,x,r,z,r*.635,.17,r*.635,0,0,PI/2)
   b.add(tyres,ivory,x,r,z,r*.428,.195,r*.428,0,0,PI/2)
 }
}
// The club also has parked aircraft. Reuse the playable airframe, without
// a pilot, cockpit instruments, moving propeller or duplicate flight logic.
export function clubAircraft(b,height,stands){
 const shell=new Surface(),glass=new Surface(),fittings=[]
 const pieces={add:(...args)=>fittings.push(args),block:(...args)=>fittings.push([blockShape,...args])}
 fuselage(shell);cabin(shell,glass,pieces)
 const skin=shell.geometry(),windows=glass.geometry()
 for(const [p,a,scale,tint] of stands){
   const y=height(...p)
   const part=(shape,color,x,h,z,w,t,d,ry=0,rx=0,rz=0)=>{
     const [u,v]=move(p,a,-z*scale,x*scale)
     b.add(shape,color,u,y+.063+h*scale,v,w*scale,t*scale,d*scale,ry-a,rx,rz)
   }
   part(skin,tint,0,0,0,1,1,1)
   part(windows,'#547385',0,0,0,1,1,1)
   for(const args of fittings)part(...args)
   part(ball,gold,0,1.26,-2.729,.227,.227,.288)
   part(ball,navy,0,1.26,-2.75,.081,1.08,.039,0,0,a*.6)
   part(contactPatch(),0xffffff,0,.035,.15,9.3,.7,5.58)
 }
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
