import {displayProfile,adaptiveScale,pageZoom} from './resolution.js'
import {alivio} from './alivio.js'
import {airborne,ranges} from './stream.js'
import {aircraftView} from './aircraft.js'
import {opticsAngles} from './photos.js'
import {effects,skidMarks} from './impactView.js'
import {rearView} from './mirrors.js'
import {raceView} from './hillView.js'
import {insideView} from './venues3d.js'
import {keepPrograms,warmPrograms} from './programs.js'
import {quieto} from './quieto.js'
import {llamadas,lucesApagadas} from './llamadas.js'
import {reloj} from './reloj.js'
import {ritmo,turnos} from './acabado/piloto/obra.js'
import {showroom} from './showroom.js'
import {shutters} from './ferrocarrilView.js'
import {inBay} from './ferrocarril.js'
import {playerCars} from './roadCars.js'
import {optics} from './optics.js'
import {reflections,lightsAtNight} from './lighting.js'
import {sinSombraLejana} from './reflejoCerca.js'
import {updateSky,sunlight,flightLight} from './sky.js'
import {solQuieto,saltaHora} from './momentos.js'
import {footHeight} from './paseo.js'
import {privatePools} from './privatePools.js'
import {walkingAim} from './trips.js'
import {crowd} from './litoral.js'
import * as T from 'three'
import {mundoPorPartes} from './world.js'
import {deUna} from './porPartes.js'
import {guardado} from './guardado.js'
import {soltado} from './copias.js'
import {prensa} from './prensa.js'
import {laminas} from './art.js'
import {aprietaMallas} from './packSurface.js'
import {trabajador} from './trabajador.js'
import {contactShadow} from './actors.js'
import {diff,move,sin,PI} from './sim.js'
import {clamp,dist,elevation} from './geo.js'

// Entera de una vez, para el laboratorio gráfico.
export const createView=(...todo)=>deUna(vistaPorPartes(...todo))
export function* vistaPorPartes(canvas,map,s,mobile,gt,models,options){
 const graphics=options?.graphics,suave=!!options?.suave
 // Solo la tiene quien abre la ciudad desde otro juego (src/ciudad.js): su cámara, su
 // tamaño, su niebla, y sin el coche ni la figura de Brisa. En Brisa no existe.
 const fuera=s.ciudad,ancho=()=>fuera?.ancho??innerWidth,alto=()=>fuera?.alto??innerHeight
 const renderer=new T.WebGLRenderer({canvas,antialias:!mobile||suave,powerPreference:'high-performance'})
 const holdPrograms=keepPrograms(renderer)
 const camera=new T.PerspectiveCamera(59,1,.12,11500),scene=new T.Scene()
 renderer.toneMapping=T.NeutralToneMapping;renderer.toneMappingExposure=1.065
 const sun=new T.DirectionalLight('#fff0cc',2.24),fill=new T.HemisphereLight('#fffaff','#e9c3aa',1.72)
 scene.add(sun,sun.target,fill)
 for(const lamp of [sun,fill]){lamp.layers.enable(1);lamp.layers.enable(2)}
 scene.fog=new T.FogExp2(0xffefd7,.0025)
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:240})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.022;sun.shadow.bias=-.00013;sun.shadow.radius=1.4
 const survey=map.street||map.inland,pass=survey?.pass
 const groundLevel=survey?.height||elevation(map),world=yield* mundoPorPartes(scene,map,groundLevel,models.props,{...options,small:mobile,furniture:s.furniture,canvas,desde:mobile?s.player():null})
 yield 'mundo'
 const upper=pass?.roadHeight||groundLevel,paving=map.street?.pavement||footHeight(map,groundLevel)
 const poolDeck=privatePools(map).level
 const footSurface=p=>{
   if(s.underpass&&p===s.foot)return .043-pass.lift(...p)
   const level=poolDeck(p)
   return level==null?paving(p):level-upper(...p)
 }
 const actors=crowd(scene,upper,models,footSurface,false,true)
 const playerHeight=()=>s.bridge?.heightFor(s.foot||s)||upper
 const aircraft=map.airfield?aircraftView(scene,upper):null
 const impacts=effects(scene,(x,z)=>playerHeight()(x,z)),tracks=skidMarks(scene)
 const fleet=playerCars(gt,models)
 fleet.cycle.surface=footSurface
 scene.add(fleet.root,fleet.parked)
 const shadow=contactShadow(fleet.root),showRamp=trialRamp(scene)
 const nightLights=lightsAtNight(scene,world.lights)
 const head=new T.SpotLight('#fff4c9',0,62,.54,.56,1.14)
 head.position.set(0,1,-1.7);head.target.position.set(0,0,-13);fleet.root.add(head,head.target)
 const goal=new T.Group();scene.add(goal)
 const mat=new T.MeshBasicMaterial({color:'#fff16f',side:T.DoubleSide,transparent:true,opacity:.83})
 const ring=new T.Mesh(new T.RingGeometry(5.5,6.2,64),mat);ring.rotation.x=-PI/2;ring.position.y=.12;goal.add(ring)
 const gem=new T.Mesh(new T.OctahedronGeometry(1.35),mat);goal.add(gem)
 const beam=new T.Mesh(new T.CylinderGeometry(6.2,6.2,2.4,48,1,true),new T.MeshBasicMaterial({color:'#ffdc52',transparent:true,opacity:.16,side:T.DoubleSide,depthWrite:false}));beam.position.y=1.2;goal.add(beam)
 const parcel=new T.Group();scene.add(parcel)
 function luggage(parent,x,y,z){
   const b=new T.Mesh(new T.BoxGeometry(.8,.58,.34),new T.MeshStandardMaterial({color:'#3fc0c1'}))
   b.position.set(x,y,z);parent.add(b)
   for(const k of [-1,1]){
     const strap=new T.Mesh(new T.BoxGeometry(.055,.60,.37),new T.MeshLambertMaterial({color:'#162535'}))
     strap.position.set(x+k*.25,y,z);parent.add(strap)
   }
 }
 luggage(parcel,0,.4,0)
 const rack=new T.Group();fleet.root.add(rack);luggage(rack,0,.313,.34)
 const path=new T.InstancedMesh(new T.CylinderGeometry(.13,.14,.026,10),new T.MeshBasicMaterial({color:'#ffe777',transparent:true,opacity:.88}),65)
 path.frustumCulled=false;scene.add(path)
 for(const o of [fleet.root,path,goal,parcel])o.userData.jugador=true
 sinSombraLejana(fleet.root)
 const obj=new T.Object3D()
 let heading=s.angle,range=450
 const culled=[...world.buildings]
 for(const m of scene.children)if(m.isInstancedMesh&&m.frustumCulled){
   m.computeBoundingSphere();if(m.boundingSphere.radius<540)culled.push(m)
 }
 if(mobile)aprietaMallas(scene,world.mountains)
 const rounds=new Float64Array(culled.length*4),sways=new Set()
 culled.forEach((m,i)=>{
   const {center,radius}=m.boundingSphere||m.geometry.boundingSphere
   rounds.set([center.x,center.z,radius,m.userData.detail?1:0],i*4)
   if(m.material.userData.breeze)sways.add(m.material.userData.breeze)
 })
 // En el móvil, lo que queda lejos se guarda comprimido.
 const guarda=mobile?guardado(culled,trabajador.pide):null
 // Y las láminas grandes pasan a ocupar la cuarta parte en la gráfica.
 const aprieta=mobile?prensa(renderer,laminas,trabajador.pide):null
 // Static batches above store world-space bounds. The articulated doors
 // have local bounds, which Three transforms with their parent at draw time.
 const shutter=s.bayDoor&&shutters(scene,upper)
 const reflectionsAt=reflections(scene,renderer,fleet,world)
 const atmosphere=world.dome.material.uniforms
 const interiors=insideView(models)
 const race=raceView(scene,upper,fleet.cars)
 const mirrors=rearView(renderer,scene,fleet.root,world.dome)
 const post=optics(renderer,camera,graphics?.post),walker=new T.Vector3()
 graphics?.attach?.({scene,camera,renderer,sun,fill,world})
 const sitios=quieto(scene),antelar=warmPrograms(renderer,scene,camera)
 lucesApagadas()
 const envio=llamadas(renderer,scene,{movil:mobile})
 let resolution
 function buffer(high){
   const lens=s.photos.lens
   const w=lens?900:ancho(),h=lens?600:alto(),dpr=lens?1:graphics?.resolution??resolution.value
   if(canvas.width!==Math.floor(w*dpr)||canvas.height!==Math.floor(h*dpr)||renderer.getPixelRatio()!==dpr)
     renderer.setDrawingBufferSize(w,h,dpr)
   post.resize(graphics?.post?.enabled??high)
 }
 function resize(high,mode='auto',stage,maxPixels){
   if(!high||graphics?.reflections===false)reflectionsAt.release()
   range=graphics?.ground?.draw??(high?450:260)
   const profile=displayProfile({mobile,high,mode,suave,stage,maxPixels,width:ancho(),height:alto(),dpr:devicePixelRatio,zoom:mobile?pageZoom({width:innerWidth,height:innerHeight,screen:globalThis.screen}):1})
   if(graphics?.stable){
     const top=Math.min(1,devicePixelRatio,Math.sqrt(780000/Math.max(1,ancho()*alto())))
     resolution=adaptiveScale({steps:[top*.75,top*.85,top],start:1})
   }else resolution=adaptiveScale(profile)
   buffer(high)
   camera.aspect=s.photos.lens?1.5:ancho()/alto();camera.updateProjectionMatrix()
   renderer.shadowMap.enabled=graphics?.shadows??high;renderer.shadowMap.type=T.PCFShadowMap
 }
 function adapt(ms,active,sube=false){
   if(!mobile&&!graphics?.stable||!resolution?.frame(ms,active&&!s.photos.lens,!alivio.paso&&!turnos.montando,turnos.pendiente,sube))return
   buffer(range>300)
 }
 // El vigía avisa con el cuadro ya dibujado: cambiar entonces el lienzo lo borraría
 // y saldría un fogonazo. Se cambia al empezar el siguiente.
 let encoge=false
 function menosPuntos(){
   if(!mobile||s.photos.lens||!resolution?.baja())return false
   return encoge=true
 }
 // Hasta dónde se dibuja, con lo que pida el alivio del teléfono.
 const cortos=new WeakMap()
 function corto(r){
   if(alivio.dibujo===1&&alivio.detalle===1)return cortos.has(r)?Object.assign(cortos.get(r),r):r
   if(!cortos.has(r))cortos.set(r,{...r})
   const q=cortos.get(r);q.draw=r.draw*alivio.dibujo;q.detail=r.detail*alivio.detalle;return q
 }
 const solFijo=solQuieto()
 let sombraVieja=0,vistoX=1e9,vistoZ=1e9,tanda=0
 let lines
 function drawColliders(lab){
   if(lines)lines.visible=false
   if(!lab?.debug||!lab.engine)return
   const vertices=lab.engine.debug()
   if(!lines){
     lines=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({
       color:0x19ffdd,depthTest:false,depthWrite:false,transparent:true,opacity:.84,toneMapped:false
     }))
     lines.renderOrder=100;lines.frustumCulled=false;scene.add(lines)
   }
   let pos=lines.geometry.getAttribute('position')
   if(!pos||pos.array.length<vertices.length){
     lines.geometry.dispose()
     lines.geometry=new T.BufferGeometry()
     pos=new T.BufferAttribute(new Float32Array(vertices.length*2),3).setUsage(T.DynamicDrawUsage)
     lines.geometry.setAttribute('position',pos)
   }
   for(let i=0;i<vertices.length;i+=3){
     const x=vertices[i]+lab.start[0],z=vertices[i+2]+lab.start[1]
     pos.setXYZ(i/3,x,vertices[i+1],z)
   }
   pos.needsUpdate=true
   lines.geometry.setDrawRange(0,vertices.length/3);lines.visible=true
 }
 function draw(dt,mode,orbit,lift){
   if(encoge){encoge=false;buffer(range>300)}
   if(s.room)return post.render(interiors(s,dt,camera,mode,orbit,lift,range>300))
   turnos.cuadro()
   const {light,party,h}=s.rhythm,p=s.player(),a=s.angle
   if(shutter){
     shutter(s.bayDoor.open)
     // Keep the eye below the lintel without overwriting the chosen camera.
     if(!s.flight&&inBay(p,s.foot?.464:3.85))mode=3
   }
   // Stay below the vault while passing through it, then restore the
   // player's chosen camera as soon as the path opens up.
   if((s.underpass||s.bridge?.under(s.foot||s))&&!s.flight)mode=3
   const height=playerHeight(),carHeight=s.bridge?.heightFor(s)||height
   const flying=s.flight,highFlight=!!flying&&flying.h>26
   const alcance=range*alivio.dibujo
   world.updateBulbs?.(p[0],p[1],highFlight?1250:alcance)
   world.signs?.update(...p,highFlight?0:alcance)
   if(!highFlight)world.localShops.update(...p)
   world.stream.update(...p,range>300,s.time,highFlight,highFlight?graphics?.air:corto(graphics?.ground??(range>300?ranges.high:ranges.eco)),flying?.v??s.speed,flying?.a??a,turnos)
   // A stepped shopping court and the road above it have different
   // walking heights. Keep the camera and the route dots with the feet.
   const pavement=s.foot&&!flying&&!s.photos.lens?footSurface:null
   const ground=height(...p)+(s.foot&&height!==upper&&s.bridge.pavement(p)||pavement?.(p)||0)
   const {dome,clubs}=world
   if(world.mountains)world.mountains.material.color.setScalar(.68+light*.32)
   const hora=s.rhythm.sol??h
   updateSky(atmosphere,hora,light,s.t)
   const arrival=api.arrival
   const spread=flightLight(sun,flying||arrival?.plane,ground)
   const shift=spread*131,shadowHeading=flying?.a||0
   sunlight(atmosphere,sun,fill,p[0]+Math.sin(shadowHeading)*shift,
     flying?T.MathUtils.lerp(flying.h,ground+19,spread):ground,p[1]-Math.cos(shadowHeading)*shift,solFijo(hora,dt))
   aircraft?.update(s,dt,mode)
   // En pasos que no se ven (menos de medio tono): si no, la niebla cambia una
   // pizca en cada cuadro y hay que mandarla otra vez a cada sombreador.
   const mountains=Math.round(T.MathUtils.smoothstep(ground,38,132)*512)/512
   const air=flying?T.MathUtils.smoothstep(flying.h,1,44):arrival?.air||0
   world.horizon(flying,range>300)
   world.farView(flying,(graphics?.air??(range>300?airborne.high:airborne.eco)).draw,T.MathUtils.smoothstep(flying?.h||0,14,54))
   const coastHaze=map.airfield?T.MathUtils.smoothstep(p[1],5200,5950):0
   const density=(range<300?.0056:.00345)/alivio.dibujo*(1.-.56*mountains)*(1.-coastHaze*.34)
   scene.fog.density=T.MathUtils.lerp(density,range>300?.00125:.00194,air)
   scene.fog.color.copy(atmosphere.skyEdge.value).multiplyScalar((.58+.42*light)*(1.-.19*mountains))
   if(fuera?.niebla){
     scene.fog.density=fuera.niebla.densidad
     if(fuera.niebla.color)scene.fog.color.copy(fuera.niebla.color)
   }
   const car=fleet.select(s,carHeight)
   const cycling=!!s.vehicle.bike&&!s.foot
   fleet.cycle.shadows=range>300
   head.intensity=s.foot?0:(1-light)*(cycling?38:96)*((s.detached&1?0:1)+(s.detached&16?0:1))
   const first=mode===3&&!!s.foot&&!s.photos?.lens
   const inside=mode===3&&!s.foot
   car.update(dt,s,light,inside&&!arrival?.outside)
   car.fragments(scene,s,carHeight)
   world.windows.value=1-light
   world.signals(s.t,light)
   const lamp=T.MathUtils.smoothstep(1-light,.12,.88)
   world.lampMat.color.setRGB(.89+1.88*lamp,.82+1.02*lamp,.66+.31*lamp)
   clubs.forEach((v,i)=>{
     const {sala,square}=v.userData
     const patio=sala&&Math.abs(p[0]-sala.x)<90&&Math.abs(p[1]-sala.z)<90
     if(sala)v.position.copy(patio?sala:square)
     const on=patio?h>=20.5||h<3.35:party
     v.intensity=!on?0:patio?56+22*sin(s.t*2.75+i):79+36*sin(s.t*7+i)
   })
   const pose=s.lab?.pose
   car.place(s.car,s.foot?s.parkAngle:a,carHeight,pose)
   shadow.visible=!s.vehicle.bike&&(!pose||(pose.up>.96&&pose.y-ground<.18))
   if(fuera)fleet.root.visible=shadow.visible=false
   showRamp(s.lab?.engine&&s.lab.ramp)
   const era=reloj.pon?.('figuras')
   actors(s,dt,range>300,first||!!flying||!!fuera);impacts(s,inside)
   reloj.pon?.(era)
   parcel.visible=s.job===0&&s.step===1
   rack.visible=s.job===0&&s.step===2
   rack.position.y=s.vehicle.roof+.02
   if(parcel.visible)parcel.position.set(s.goal.p[0],height(...s.goal.p),s.goal.p[1])
   race(s)
   const lens=s.photos.lens,shot=lens&&opticsAngles(lens)
   const marker=s.foot&&s.goal?.trail?s.goal.walk:s.goal?.p
   goal.visible=!!marker&&!lens&&!s.race&&dist(p,marker)<260&&(!s.goal.airfield||!s.tour&&dist(p,marker)>(s.foot?5.9:14))
   if(goal.visible){
     goal.position.set(marker[0],(s.bridge?.heightFor(s.goal)||height)(...marker)+(pavement?.(marker)||0),marker[1]);gem.position.y=4.2+sin(s.t*2)*.38;gem.rotation.y=s.t
     const walking=s.foot&&(s.culture.active()||s.goal.trail)
     goal.scale.setScalar(s.goal.airfield?(walking?.19:.54):s.job===4||s.photos.active()?.54:walking?.28:1)
     if(walking)gem.position.y+=4.4
   }
   path.count=0
   const spacing=s.foot?.8:s.race?2.45:3.8
   obj.scale.setScalar(s.foot?.72:1)
   let carry=0
   for(let i=1;!lens&&i<s.route.length&&path.count<65;i++){
     const u=s.route[i-1],v=s.route[i],l=dist(u,v)
     const level=s.bridge?.routeHeight(u,v)||height
     for(;carry<l&&path.count<65;carry+=spacing){
       const x=u[0]+(v[0]-u[0])*carry/l,z=u[1]+(v[1]-u[1])*carry/l
       if(dist(p,[x,z])<spacing*1.35)continue
       obj.position.set(x,level(x,z)+(pavement?.([x,z])||0)+.10,z);obj.updateMatrix();path.setMatrixAt(path.count++,obj.matrix)
     }
     carry-=l
   }
   path.instanceMatrix.needsUpdate=true
   if(!dt)heading=a
   heading+=diff(a,heading)*(cycling?1-Math.exp(-dt*6.8):Math.min(1,dt*6.8))
   // While parked, dragging the chase camera brings the car into close-up.
   const inspect=mode===0&&!s.foot?T.MathUtils.smoothstep(Math.abs(orbit),0,.5)*(1-T.MathUtils.smoothstep(Math.abs(s.speed),0,5)):0
   // La bici abre un poco el campo de visión al correr.
   const wide=cycling&&!flying&&!lens?fleet.cycle.widen(s,dt):0
   const fov=wide+(flying?(mode===3?camera.aspect<1?94:78:mode===2?60:63):shot?shot.fov:first?(camera.aspect<1?88:69):inside?cycling?camera.aspect<1?86:70:76:59-17*inspect)
   if(!fuera&&(camera.fov!==fov||camera.near!==(inside?.045:.12))){
     camera.fov=fov;camera.near=inside?.045:.12;camera.updateProjectionMatrix()
   }
   if(fuera)camera.updateMatrixWorld()
   else if(flying)aircraft.frame(camera,flying,mode,orbit,lift,heading)
   else if(lens){
     const {look,height:h}=lens.subject
     camera.position.set(p[0],ground+1.79,p[1])
     camera.lookAt(look[0],height(...look)+h,look[1])
     camera.rotateY(shot.yaw);camera.rotateX(shot.tilt)
   }else if(first){
     const angle=heading+orbit,[x,z]=move(p,angle,5)
     camera.position.set(p[0],ground+1.66,p[1])
     camera.lookAt(x,ground+2.21+lift,z)
   }else if(inside)car.cockpit(camera,orbit,lift,s,dt)
   else{
     const ramp=s.lab?.ramp
     const jump=pose?Math.max(0,pose.y-ground):0
     const ang=(ramp&&mode===0||s.lab?.mode==='derrape'&&mode===1?s.lab.angle:heading)+orbit
     // The first part of the tilt keeps the regular walking camera.
     // Pull back farther to take in the next few rows of houses. The
     // existing obstruction test still keeps walls behind the camera.
     const raised=mode===1&&s.foot&&!s.tour&&!s.lab?T.MathUtils.smoothstep(lift,1.35,6):0
     let back=mode===1?14+raised*4:mode===2?cycling?2.7:3.4:s.foot?4.7:cycling?4.5+Math.min(.7,Math.abs(s.speed)*.06):7.45+Math.min(.86,Math.abs(s.speed)*.024)
     let y=(mode===1?10+raised*15:mode===2?2.3:s.foot||cycling?2.3:2.74+s.vehicle.roof-1.35)+lift
     if(ramp&&mode===0){back+=2.6;y+=.9}
     back=T.MathUtils.lerp(back,cycling?3:5.25,inspect)
     y-=.97*inspect
     if(camera.aspect<1)back*=Math.max(1.24,inspect*1.25/camera.aspect)
     // Stay inside the esplanade while turning towards the tower.
     if(s.tour?.walk&&mode===0)back=T.MathUtils.lerp(3.47,back,T.MathUtils.smoothstep(Math.abs(p[1]-13),16,37))
     for(let d=1.5;d<back;d+=.6)if(s.blocked(...move(p,ang,-d),.4)){back=d-.55;y+=2.6;break}
     const [x,z]=move(p,ang,-back)
     const onRamp=s.foot&&p[1]>1400&&p[1]<1742&&p[0]>-216&&p[0]<-119
     const grade=s.foot&&!onRamp?0:clamp((height(...move(p,ang,3))-height(...move(p,ang,-3)))/6,-.19,.19)
     const eye=Math.max(ground+Math.max(1.2,y)-back*grade,height(x,z)+(pavement?.([x,z])||0)+1.04)
     camera.position.set(x,eye+jump*.66+(cycling?fleet.cycle.calm?0:.4:1)*s.crash*sin(s.t*70)*.12,z)
     const ahead=mode===2?9:mode===1?4+raised*10:5*(1-inspect)
     const [tx,tz]=move(p,ang,ahead)
     const eyeLevel=s.foot?walkingAim(p):.92+(s.vehicle.roof-1.35)*.33
     camera.lookAt(tx,ground+jump*.85+grade*ahead+(mode===2?1.1:mode===1?raised*2.4:eyeLevel),tz)
     if(cycling)fleet.cycle.chase(camera,s)
   }
   arrival?.place(camera,dt)
   graphics?.camera?.(camera)
   // Desde fuera se mide alrededor del centro: la cámara puede estar muy alta.
   const {x,z}=fuera?{x:p[0],z:p[1]}:camera.position
   dome.position.copy(camera.position)
   for(const m of dome.userData.ridges||[]){m.position.set(p[0],0,p[1]);m.material.color.setScalar(.12+light*.88)}
   // Los centros van en una tabla seguida: son miles, y mirar pieza por pieza
   // costaba más que la cuenta.
   // En el móvil, un cuarto en cada cuadro; de golpe si se ha saltado de sitio.
   guarda?.paso(x,z,alcance+(flying||arrival?1100:0))
   aprieta?.paso()
   const salto=Math.hypot(x-vistoX,z-vistoZ)>9||!mobile||air!==0?1:4
   vistoX=x;vistoZ=z;tanda=(tanda+1)%4
   for(let i=salto===1?0:tanda,j=i*4;i<culled.length;i+=salto,j+=salto*4){
     const radius=rounds[j+2]+(rounds[j+3]?(range>300?149:88)*alivio.detalle:alcance+air*(range>300?639:472))
     culled[i].visible=(rounds[j]-x)**2+(rounds[j+1]-z)**2<radius*radius&&!guarda?.falta[i]
   }
   for(const sway of sways)sway.value=s.t
   for(const time of world.breezes)time.value=s.t
   world.palms.actualizar(x,z,alcance)
   world.glow.update(x,z,1-light)
   nightLights(camera,1-light,graphics?.lighting??range>300)
   graphics?.light?.(s.rhythm,!!api.arrival||!!fuera)
   reflectionsAt(graphics?.reflections??range>300,light,s.t,s.foot?walker.set(p[0],ground,p[1]):null)
   tracks(s.lab)
   drawColliders(s.lab)
   const rear=mirrors(s,car,inside&&!cycling,range>300)
   graphics?.present?.()
   // Stagger the extra rear pass and the 2048² sun map. Reuse a single
   // recent shadow for one frame only, never on a camera cut or fast jump.
   const quieta=range>300&&dt>0&&dt<.1&&Math.abs(s.speed)*dt<.55&&!!sun.shadow.map
   sombraVieja=quieta&&(rear&&dt<.04||sombraVieja+1<alivio.sombras)?sombraVieja+1:0
   if(sombraVieja){
     const old=renderer.shadowMap.autoUpdate
     renderer.shadowMap.autoUpdate=false
     try{post.render(scene,antelar.paso)}finally{renderer.shadowMap.autoUpdate=old}
   }else post.render(scene,antelar.paso)
   holdPrograms()
 }
 // Un viaje a un sitio lejano se monta antes de enseñarlo. El juego espera quieto
 // detrás de un velo: primero los sectores, de uno en uno y sin dibujar, y luego
 // unos cuadros para acabar las calles y subir lo nuevo a la tarjeta.
 //   nada      se juega
 //   'monta'   todavía no se dibuja: en pantalla sigue la imagen de antes
 //   'pinta'   hay que dibujar con el juego parado
 const SALTO=120,VELO=130,LEJOS=mobile?420:560,TOPE=2500,PASO=mobile?12:16,PRISA=mobile?20:30
 // Elegir otra hora también va tras el velo: cambian a la vez sombras, cielo y reflejos.
 let estaba=null,eran=null,viaje=null
 function travel(){
   if(s.room)return null
   const p=s.player(),hora=s.rhythm.sol??s.rhythm.h
   const salta=!!estaba&&(dist(p,estaba)>SALTO||saltaHora(eran,hora))
   estaba=[p[0],p[1]];eran=hora
   if(s.flight||s.photos.lens){viaje=null;ritmo.prisa=0;return null}
   const now=performance.now()
   if(salta)viaje={desde:now,pinta:0,libres:0}
   if(!viaje)return null
   const lleva=now-viaje.desde
   if(!viaje.pinta){
     const listo=world.stream.approach(...p,range>300,graphics?.ground,now+PASO,lleva<LEJOS)
     const puestas=guarda?.cerca(p[0],p[1],range*alivio.dibujo+15)??true
     if(lleva<VELO||!(listo&&puestas)&&lleva<2*TOPE)return 'monta'
     ritmo.prisa=PRISA
   }
   // Lo que está al lado se vería a medio hacer al girarse: eso se espera algo más.
   // Lo que espera a su sombreador tampoco está a la vista todavía.
   const {esperas}=antelar.estado
   viaje.libres=graphics?.pending?.()||esperas!==viaje.esperas?0:viaje.libres+1
   viaje.esperas=esperas
   if(viaje.pinta++<2||viaje.libres<2&&lleva<(graphics?.beside?.()?TOPE+1500:TOPE))return 'pinta'
   viaje=null;ritmo.prisa=0
   return null
 }
 const point=new T.Vector3()
 function project(p,h){
   const y=s.room?0:playerHeight()(...p)+(footSurface?.(p)||0)
   point.set(p[0],y+h,p[1]).project(camera)
   if(point.z< -1||point.z>1)return
   return [(point.x+1)*ancho()/2,(1-point.y)*alto()/2]
 }
 let preview
 // La bajada enseña desde lo alto 1100 m más de lo que se ve a pie.
 const guardaLejos=()=>guarda?.antesDeEmpezar(...s.player(),range*alivio.dibujo+15+(fuera?0:1100))
 // La altura a la que pisa quien está en s.foot.
 const pisa=p=>{const h=playerHeight();return h(...p)+(h!==upper&&s.bridge.pavement(p)||footSurface(p)||0)}
 const api={guardaLejos,pisa,dome:world.dome,menosPuntos,draw,travel,resize,adapt,project,scene,camera,renderer,stream:world.stream,signs:world.signs,sitios,antelar,envio,guarda,aprieta,
   restored(){
     post.resize(false);aprieta?.restaura()
     // La cercana y la de lejos: las dos vuelven vacías.
     for(const {shadow} of scene.children.filter(o=>o.isDirectionalLight)){shadow.map?.dispose();shadow.map=null;shadow.needsUpdate=true}
     reflectionsAt.release()
     mirrors.reset()
     preview?.dispose();preview=null
     world.localShops.restore()
     // Los edificios se levantan de nuevo detrás del velo, como al llegar de un viaje.
     if(soltado()){world.stream.rehace();viaje={desde:performance.now(),pinta:0,libres:0}}
   },
   preview(...args){if(renderer.getContext().isContextLost())return;preview??=showroom(renderer,fleet.cars);preview(...args)}
 }
 return api
}

// A removable, one-sided wedge. Its local dimensions match the convex hull.
function trialRamp(scene){
 let group
 return ramp=>{
   if(group)group.visible=!!ramp
   if(!ramp)return
   if(!group){
     group=new T.Group()
     scene.add(group)
     const {length,width,rise}=ramp
     const w=width/2,l=length/2
     const geometry=new T.BufferGeometry()
     geometry.setAttribute('position',new T.Float32BufferAttribute([
       -w,0,l,w,0,l,-w,0,-l,w,0,-l,-w,rise,-l,w,rise,-l
     ],3))
     geometry.setIndex([0,1,5,0,5,4,0,4,2,1,3,5,2,4,5,2,5,3])
     geometry.computeVertexNormals()
     const steel=new T.Mesh(geometry,new T.MeshStandardMaterial({color:0x344354,flatShading:true,side:T.DoubleSide}))
     steel.castShadow=steel.receiveShadow=true
     group.add(steel)
     const stripes=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({color:0xffbd29}),14)
     const bar=new T.Object3D()
     bar.rotation.x=Math.atan2(rise,length)
     const slope=Math.hypot(length,rise)
     for(let i=0;i<14;i++){
       const t=i<2?.5:(i-1)/13
       bar.position.set(i<2?(i?1:-1)*(w-.055):0,t*rise+.012,l-t*length)
       bar.scale.set(i<2?.085:width-.26,.022,i<2?slope:.135)
       bar.updateMatrix();stripes.setMatrixAt(i,bar.matrix)
     }
     group.add(stripes)
   }
   group.position.set(ramp.p[0],ramp.base,ramp.p[1])
   group.rotation.y=-ramp.a
 }
}
