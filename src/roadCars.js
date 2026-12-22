import * as T from 'three'
import {contactShadow} from './actors.js'
import {bodyDamage} from './impactView.js'
import {tyreContact} from './levante.js'
import {fastback,alloy} from './polestar.js'
import {bicycle} from './bikeView.js'
import {polestar,paints,fleet,steeringGain,streetColor} from './vehicles.js'

// The traffic batches are shared by every NPC. Give the player independent
// mutable triangles, grouped by material, without shipping another GLB.
function chassis(source,body,paint,glass,front,rear){
 const {position,normal,color,finish}=source.attributes
 const trim=new T.MeshStandardMaterial({name:'Trim',vertexColors:true,metalness:.18,roughness:.46})
 const sets=new Map(),sample=new T.Color()
 const src=source.index.array
 for(let j=0;j<src.length;j+=3){
   const i=src[j],kind=finish.getX(i)
   const mat=kind===1?paint:kind===2?front:kind===3?rear:
     sample.fromBufferAttribute(color,i).getHex()===0x244055?glass:trim
   if(!sets.has(mat))sets.set(mat,[])
   sets.get(mat).push(i,src[j+1],src[j+2])
 }
 for(const [mat,indices] of sets){
   const ids=[...new Set(indices)],lookup=new Map(ids.map((i,n)=>[i,n]))
   const g=new T.BufferGeometry()
   for(const [key,attr] of Object.entries({position,normal,color})){
     if(key==='color'&&mat!==trim)continue
     const copy=new T.BufferAttribute(new Float32Array(ids.length*3),3)
     ids.forEach((v,i)=>copy.copyAt(i,attr,v))
     g.setAttribute(key,copy)
   }
   g.setIndex(indices.map(v=>lookup.get(v)))
   const panel=new T.Mesh(g,mat)
   panel.name=mat.name;panel.castShadow=mat!==glass;panel.receiveShadow=true
   body.add(panel)
 }
}

// Coordinates are relative to the driver's eye. The Pinar has a forward
// driving position above the axle, well ahead of its opaque cargo box.
function dashboard(spec,body,paint){
 const dash=new T.Group()
 dash.name='Cabina';dash.position.set(0,spec.eye,spec.seat)
 const rubber=new T.MeshStandardMaterial({color:0x1b2530,roughness:.84})
 const steel=new T.MeshStandardMaterial({color:0xaebec3,metalness:.3,roughness:.37})
 const on=new T.MeshBasicMaterial({color:0x9bece6}),amber=new T.MeshBasicMaterial({color:0xffba57})
 const box=new T.BoxGeometry()
 function block(target,m,x,y,z,w,h,d){
   const mesh=new T.Mesh(box,m)
   mesh.position.set(x,y,z);mesh.scale.set(w,h,d);target.add(mesh)
   return mesh
 }
 block(dash,rubber,0,-.54,-.784,1.76,.403,.51)
 block(dash,paint,0,-.365,-.52,1.72,.037,.016)
 block(dash,steel,0,-.388,-.516,1.72,.005,.015)
 if(spec.electric){
   // Slim upright display, map grid and a bright route.
   block(dash,steel,0,-.286,-.492,.203,.282,.043)
   block(dash,rubber,0,-.286,-.467,.198,.277,.012)
   for(let i=0;i<5;i++){
     block(dash,steel,0,-.337+i*.039,-.459,.161,.002,.001).rotation.z=-.1
     block(dash,steel,-.073+i*.035,-.263,-.459,.002,.185,.001).rotation.z=-.1
   }
   for(const [x,y,a,l] of [[-.047,-.32,-.14,.093],[-.016,-.272,-1.48,.071],[.015,-.231,.12,.08]]){
     block(dash,on,x,y,-.456,.005,l,.003).rotation.z=a
   }
   block(dash,amber,0,-.387,-.456,.145,.011,.002)
 }else{
   block(dash,rubber,0,-.32,-.49,.288,.226,.065)
   block(dash,steel,0,-.319,-.453,.238,.16,.008)
   block(dash,rubber,0,-.319,-.446,.227,.147,.008)
 }
 // Replace the closed traffic hull in the driver's view. The painted
 // bonnet ends at the windscreen, never under the steering column.
 const nose=spec.nose-spec.seat,front=-spec.size[0]-spec.seat
 block(dash,paint,0,spec.hood-spec.eye-.04,(front+nose)*.5,1.59,.061,nose-front).rotation.x=-.048
 block(dash,rubber,0,-.348,nose+.032,1.7,.089,.133)
 block(dash,rubber,0,.302,.272,1.59,.083,1.44)
 block(dash,rubber,0,-.313,.64,1.65,.91,.11)
 block(dash,rubber,0,-.825,-.095,1.76,.145,1.67)
 for(const x of [-.365,.365]){
   block(dash,rubber,x,-.315,.338,.49,.729,.19).rotation.x=-.16
   block(dash,rubber,x,.042,.385,.334,.244,.157)
 }
 block(dash,rubber,0,.178,-.544,.042,.166,.024)
 block(dash,rubber,0,.127,-.531,.258,.081,.039)
 block(dash,steel,0,.127,-.508,.234,.063,.015)
 for(const x of [-.617,.18,.536]){
   for(let j=0;j<4;j++)block(dash,steel,x,-.433+j*.014,-.528,.116,.003,.012)
 }
 const dials=[]
 const rim=new T.TorusGeometry(.065,.004,6,40)
 let power
 if(spec.electric){
   block(dash,rubber,-.37,-.249,-.623,.326,.153,.064)
   block(dash,steel,-.37,-.249,-.589,.28,.098,.002)
   block(dash,rubber,-.37,-.249,-.587,.277,.095,.002)
   power=block(dash,on,-.37,-.26,-.584,.002,.006,.003)
   for(let i=-5;i<6;i++)block(dash,i===0?amber:on,-.37+i*.023,-.235,-.584,.002,i%5?.005:.012,.003)
 }else for(const x of [-.443,-.297]){
   const circle=new T.Mesh(rim,steel)
   circle.position.set(x,-.258,-.599);dash.add(circle)
   const face=new T.Mesh(new T.CylinderGeometry(.07,.071,.053,40),rubber)
   face.rotation.x=Math.PI/2;face.position.set(x,-.258,-.631);dash.add(face)
   for(let j=0;j<=12;j++){
     const a=-2.24+j*.37
     block(dash,j>9?amber:on,x+.052*Math.sin(a),-.258+.052*Math.cos(a),-.595,.0028,j%3?.006:.012,.003).rotation.z=-a
   }
   const pin=new T.Group();pin.position.set(x,-.258,-.591)
   block(pin,amber,0,.022,0,.0036,.05,.002);dash.add(pin);dials.push(pin)
 }
 const stem=new T.Group(),wheel=new T.Group()
 stem.position.set(-.37,-.31,-.444);stem.rotation.x=-.31;stem.add(wheel);dash.add(stem)
 wheel.add(new T.Mesh(new T.TorusGeometry(.171,.014,10,44),rubber))
 block(wheel,rubber,0,0,0,.333,.053,.036)
 block(wheel,rubber,0,-.075,0,.046,.16,.036)
 block(wheel,steel,0,-.022,.025,.115,.008,.008)
 block(wheel,paint,0,.004,.026,.046,.017,.007)
 if(!spec.electric)for(let i=0;i<11;i++)block(dash,i%4?on:amber,-.084+.0165*i,-.309,-.439,.009,.025+.018*Math.sin(i*1.1),.002)
 const mirrors=[]
 for(const side of [-1,1]){
   block(dash,rubber,.829*side,-.501,-.044,.129,.563,2)
   block(dash,paint,.757*side,-.294,-.082,.021,.047,1.76)
   block(dash,rubber,.766*side,0,.24,.085,.614,.1)
   mirrors.push([block(dash,rubber,.94*side,-.16,-.76,.194,.117,.072),
     block(dash,steel,.94*side,-.16,-.72,.18,.097,.012)])
   const r=block(dash,rubber,side*.728,-.016,(nose-.421)*.5,.063,Math.hypot(nose+.421,.622),.055)
   r.rotation.x=Math.atan2(-.421-nose,.622)
 }
 dash.visible=false;body.add(dash)
 return (inside,steer,speed,detached)=>{
   dash.visible=inside
   if(!inside)return
   mirrors.forEach((pair,i)=>{for(const m of pair)m.visible=(detached&(1<<(i+2)))===0})
   wheel.rotation.z=-steer*1.78
   if(power){
     const w=Math.min(1,Math.abs(speed)/spec.limit)*.23
     power.scale.x=w+.002;power.position.x=-.485+w/2
     return
   }
   dials[0].rotation.z=2.24-4.4*Math.abs(speed)/spec.limit
   dials[1].rotation.z=1.84-3.38*(Math.abs(speed)%8)/8
 }
}

export function roadCar(models,spec){
 const root=new T.Group(),body=new T.Group()
 root.name=spec.name;body.name='Body';root.add(body)
 const paint=new T.MeshStandardMaterial({name:'Paint',color:spec.paint??paints[spec.color][1],roughness:.25,metalness:.24})
 const glass=new T.MeshStandardMaterial({name:'Glass',color:0x244055,roughness:.16,metalness:.24})
 const front=new T.MeshStandardMaterial({name:'Front',color:0xf4ffff,emissive:0xd9fbff})
 const rear=new T.MeshStandardMaterial({name:'Rear',color:0xcf152a,emissive:0xff0a10})
 chassis(spec===polestar?fastback():models.part(spec.name+'Chasis').geometry,body,paint,glass,front,rear)
 const {deform,fragments}=bodyDamage(body,spec)
 const outer=body.children.slice()
 const instruments=dashboard(spec,body,paint)
 const rubber=new T.MeshStandardMaterial({vertexColors:true,roughness:.61})
 const wheels=['FL','FR','RL','RR'].map((key,i)=>{
   const {geometry,offset}=spec===polestar?alloy(i):models.part(spec.name+['IF','DF','IT','DT'][i])
   const hub=new T.Group(),steer=new T.Group(),wheel=new T.Mesh(geometry,rubber)
   hub.name='Suspension_'+key;steer.name='Steer_'+key;wheel.name='Wheel_'+key
   hub.position.copy(offset);wheel.castShadow=wheel.receiveShadow=true
   root.add(hub);hub.add(steer);steer.add(wheel)
   return {steer,wheel,radius:offset.y}
 })
 let previous=0
 function update(dt,s,day,inside){
   const speed=s.foot?0:s.speed,turn=s.foot?0:s.steer
   const accel=dt?T.MathUtils.clamp((speed-previous)/dt,-20,20):0
   previous=speed
   const blend=dt?1-Math.exp(-dt*9):1
   body.rotation.x=T.MathUtils.lerp(body.rotation.x,accel*.001,blend)
   body.rotation.z=T.MathUtils.lerp(body.rotation.z,turn*Math.min(Math.abs(speed)*.0024,.036),blend)
   wheels.forEach(({steer,wheel,radius},i)=>{
     if(i<2)steer.rotation.y=-turn*Math.atan(steeringGain(spec,speed)*2*Math.abs(wheels[i].steer.parent.position.z))
     wheel.rotation.x=(wheel.rotation.x-speed*dt/radius)%(2*Math.PI)
   })
   rear.emissiveIntensity=!s.foot&&s.braking?3:.27+.5*(1-day)
   front.emissiveIntensity=s.foot?.06:.62+(1-day)*1.9
   for(const mesh of outer)mesh.visible=!inside
   deform(s);instruments(inside,turn,speed,s.detached)
 }
 const target=new T.Vector3()
 function cockpit(camera,orbit,lift){
   const pitch=T.MathUtils.clamp(.154+lift*.19,-.25,.56)
   body.localToWorld(camera.position.set(-.37,spec.eye,spec.seat))
   target.set(Math.sin(orbit)-.37,spec.eye-Math.tan(pitch),spec.seat-Math.cos(orbit))
   camera.lookAt(body.localToWorld(target))
 }
 return {root,body,paint,glass,update,cockpit,fragments}
}

export function playerCars(gt,models){
 const root=new T.Group(),parked=new T.Group()
 const specs=[...fleet,polestar]
 const cars=[gt,...specs.slice(1).map(v=>roadCar(models,v))]
 for(const [i,car] of cars.entries()){
   car.spec=specs[i]
   // Wheel transforms are local. Only the common root follows the terrain.
   car.place=tyreContact(car.root,root)
   car.root.visible=false;root.add(car.root)
   if(car.spec.solo){
     const space=new T.Group()
     parked.add(space);space.visible=false
     if(typeof document!=='undefined')contactShadow(space)
     car.space=space
     car.stand=tyreContact(car.root,space)
   }
 }
 const cycle=bicycle(models),stand=new T.Group()
 cycle.place=cycle.placeIn(root);cycle.stand=cycle.standIn(stand)
 cycle.space=stand;stand.visible=false;cycle.root.visible=false
 root.add(cycle.root);parked.add(stand);cars.push(cycle)
 let active
 function select(s,height){
   const car=cars.find(c=>c.spec===s.vehicle)
   if(car!==active){
     if(active)active.root.visible=false
     if(car.root.parent!==root)root.add(car.root)
     car.root.visible=true;active=car
   }
   car.paint.color.set(s.borrowed?.paint??car.spec.paint??paints[s.lab?car.spec.color:s.garage.colors[car.spec.id]][1])
   for(const spare of cars)if(spare.space){
     const spot=spare!==car&&height&&s.parked.find(v=>v.model===spare.spec)
     spare.space.visible=!!spot&&Math.hypot(s.player()[0]-spot.p[0],s.player()[1]-spot.p[1])<170
     if(!spare.space.visible)continue
     if(spare.root.parent!==spare.space)spare.space.add(spare.root)
     spare.root.visible=true
     spare.paint.color.set(streetColor(spot))
     spare.stand(spot.p,spot.a,height)
     spare.update(0,{...spot,foot:true},s.rhythm.light,false)
   }
   return car
 }
 return {root,parked,cars,cycle,select}
}
