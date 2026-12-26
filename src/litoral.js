import {relevo,sube,subeSiCambia} from './relevo.js'
import {streetColor} from './vehicles.js'
import {contactPatch} from './art.js'
import {suspension} from './suspension.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {dist} from './geo.js'
import {waveLift} from './pools.js'
import {seatedAt} from './evening.js'

export const vehicles=['Cala','Serra','Pinar']
export const people=['Alex','Ona']
const shirts=['#f4b52d','#1b9099','#f37357','#f5ede1','#38487c','#799749','#ab5588','#fa7450']
const lamps={Faro:2,Freno:3,Intermitente:4}

// Merge primitives of one rigid piece only. The local joint stays in the source hierarchy.
export const modules=['Coral','Marina','Agave','Cipres','Olivo','Semaforo','Fachada','Balcon']
export async function litoral(buffer,paseo){
 const sources=await Promise.all([buffer,paseo].filter(Boolean).map(b=>new GLTFLoader().parseAsync(b,'')))
 const scenes=sources.flatMap(g=>g.scenes)
 const parts=new Map()
 function part(name){
   if(parts.has(name))return parts.get(name)
   // Alex rests his backpack before sitting. Keep the same hip joint,
   // shirt and neck, and leave the original walking mesh untouched.
   const seated=name==='AlexSentado'
   const model=seated?'AlexTorso':name
   const obj=scenes.map(s=>s.getObjectByName(model)).find(Boolean)
   if(!obj)throw new Error('Falta el modelo '+name)
   const pieces=obj.isMesh?[obj]:obj.children.filter(o=>o.isMesh&&o.name.startsWith(model+'Mesh'))
   const primitives=seated?pieces.filter(p=>['253753','TelaAlex','e2a06d'].includes(p.material.name)):pieces
   if(!primitives.length)throw new Error('Malla vacía '+name)
   const merged=mergeGeometries(primitives.map(({geometry:g,material:m})=>{
     const h=new T.BufferGeometry(),n=g.attributes.position.count
     h.setAttribute('position',g.attributes.position)
     h.setAttribute('normal',g.attributes.normal)
     h.setIndex(g.index)
     const colors=new Float32Array(3*n)
     for(let i=0;i<n;i++)m.color.toArray(colors,3*i)
     h.setAttribute('color',new T.BufferAttribute(colors,3))
     const kind=/^(Tela|Laca)/.test(m.name)?1:['284850','558181','345869'].includes(m.name)?5:
       ['85482b','d69554','735741','76583f','664b35'].includes(m.name)?6:lamps[m.name]||0
     h.setAttribute('finish',new T.BufferAttribute(new Float32Array(n).fill(kind),1))
     return h
   }))
   merged.name=name
   const result={geometry:merged,offset:obj.position.clone()}
   parts.set(name,result)
   return result
 }
 const props=Object.fromEntries(['Banco','Papelera','Boreal',...(paseo?modules:[])].map(k=>[k,part(k).geometry]))
 return {props,part}
}

function surface(){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.55})
 mat.onBeforeCompile=shader=>{
   shader.vertexShader='attribute float finish; attribute vec3 lamps; attribute vec4 dent; attribute vec4 centre; varying float intensity;\n'+shader.vertexShader.replace('#include <color_vertex>',`
     vColor = finish == 1.0 ? instanceColor : color;
     vec2 front=vec2(centre.x,-1.),rear=vec2(centre.y,1.);
     vec2 leftPanel=vec2(-1.,centre.z),rightPanel=vec2(1.,centre.w);
     vec2 dims=vec2(.84,2.1);
     vec4 depth=dent*max(vec4(0.),1.-vec4(
       length(position.xz-front*dims),length(position.xz-rear*dims),
       length(position.xz-leftPanel*dims),length(position.xz-rightPanel*dims))/1.85);
     vec2 compression=front*depth.x+rear*depth.y+leftPanel*depth.z+rightPanel*depth.w;
     float crush=min(1.,dot(depth,vec4(1.)));
     vColor *= 1.-crush*.76;
     intensity = finish == 2.0 ? lamps.x : finish == 3.0 ? lamps.y : finish == 4.0 ? (abs(lamps.z)>3.5 || position.x*lamps.z>0.0 ? abs(lamps.z) : 0.) : 0.;
   `)
   shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',T.ShaderChunk.begin_vertex+`
     transformed.xz-=compression*vec2(.47,.88);
     transformed.y+=crush*(.19+.13*sin(position.z*12.+position.x*9.));
   `)
   shader.fragmentShader='varying float intensity;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
     totalEmissiveRadiance += diffuseColor.rgb * intensity;
   `)
 }
 return mat
}

export function crowd(scene,height,models,footHeight=()=>0,interior=false,releva=false){
 const patch=contactPatch(),contacts=new T.InstancedMesh(patch,patch.userData.finishMaterial,320)
 contacts.frustumCulled=false;contacts.name='Contacto';scene.add(contacts)
 const carsOnRoad=new T.InstancedMesh(patch,patch.userData.finishMaterial,224)
 carsOnRoad.frustumCulled=false;carsOnRoad.name='Contacto del tráfico';scene.add(carsOnRoad)
 if(releva)relevo.contacto=carsOnRoad
 contacts.layers.enable(2);carsOnRoad.layers.enable(2)
 const footprint=new T.Matrix4()
 const groups=[],material=surface(),tint=new T.Color()
 function batch(name,capacity){
   if(interior)capacity=3
   const {geometry,offset}=models.part(name)
   const lamp=new T.InstancedBufferAttribute(new Float32Array(capacity*3),3)
   const mesh=new T.InstancedMesh(geometry.clone(),material,capacity)
   const dent=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4)
   const centre=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4)
   mesh.geometry.setAttribute('centre',centre)
   mesh.geometry.setAttribute('dent',dent)
   mesh.geometry.setAttribute('lamps',lamp)
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
   mesh.name=name;mesh.count=0;mesh.visible=false
   mesh.frustumCulled=false;mesh.castShadow=mesh.receiveShadow=true
   mesh.layers.enable(2)
   scene.add(mesh);groups.push(mesh)
   const joint=new T.Object3D(),wheel=/^(Cala|Serra|Pinar)[ID][FT]$/.test(name)
   if(!name.endsWith('Lejos')||name.endsWith('CabezaLejos'))joint.position.copy(offset)
   return (base,color,rx=0,rz=0,lights=null,ry=0,lift=0)=>{
     const i=mesh.count++
     if(i>=capacity)throw new RangeError(name)
     if(wheel)joint.position.y=offset.y+lift
     joint.rotation.set(rx,ry,rz,'ZXY')
     joint.updateMatrix()
     joint.matrixWorld.multiplyMatrices(base,joint.matrix)
     mesh.setMatrixAt(i,joint.matrixWorld)
     mesh.setColorAt(i,tint.set(color))
     if(lights){
       lamp.setXYZ(i,lights.front,lights.rear,lights.flash)
       for(let j=0;j<4;j++){
         const panel=lights.v.panels?.[j]
         dent.array[i*4+j]=panel?.depth||0
         centre.array[i*4+j]=panel?.centre||0
       }
     }
     return joint.matrixWorld
   }
 }
 const origin=new T.Object3D(),lights={},nearby=new WeakSet()
 const cars=interior?[]:vehicles.map(name=>{
   const body=batch(name+'Chasis',112),far=batch(name+'Lejos',112)
   // Far assets are on a separate presentation layer and use the car origin.
   const positions=['IF','DF','IT','DT'].map(s=>models.part(name+s).offset)
   const wheels=['IF','DF','IT','DT'].map(s=>batch(name+s,112))
   return {body,far,wheels,radius:positions[0].y,fit:suspension(origin,positions)}
 })
 const walkers=people.map(name=>({
   head:batch(name+'Cabeza',160),far:batch(name+'CabezaLejos',160),
   torso:batch(name+'Torso',160),
   dining:name==='Alex'&&!interior?batch('AlexSentado',160):null,
   sides:['I','D'].map(side=>['Muslo','Pierna','Brazo','Mano'].map(j=>batch(name+j+side,160)))
 }))
 function base([x,z],a,y,scale=1,level=height){
   origin.position.set(x,level(x,z)+y,z)
   origin.rotation.set(0,-a,0)
   origin.scale.setScalar(scale)
   origin.updateMatrix()
   return origin.matrix
 }
 function vehicle(v,s,p,range){
   if(v.model?.solo)return
   const d=dist(p,v.p),model=cars[v.seed<.43?0:v.seed<.79?1:2]
   const color=streetColor(v)
   const level=s.bridge?.heightFor(v)||height
   const lift=model.fit(v.p,v.a,level,v.pose)
   origin.scale.setScalar(1)
   origin.updateMatrix()
   const matrix=origin.matrix
   if(d<range+12&&(!v.pose||v.pose.up>.94&&v.pose.y-level(...v.p)<.15)){
     footprint.makeScale(3.21,1,6.1)
     footprint.setPosition(0,.044,0).premultiply(matrix)
     carsOnRoad.setMatrixAt(carsOnRoad.count++,footprint)
   }
   lights.v=v
   lights.front=v.parked||v.damage>=1?0:.35+(1-s.rhythm.light)*2.5
   lights.rear=v.parked?0:v.v<1||v.braking?3:.27
   lights.flash=Math.sin(s.t*6)>0?(v.waiting||s.t<v.schoolUntil||v.damage>.6?4:(v.blink||0)*3.4):0
   if(d>range+(nearby.has(v)?6:0)){
     nearby.delete(v)
     return model.far(matrix,color,0,0,lights)
   }
   nearby.add(v)
   model.body(matrix,color,0,0,lights)
   for(let i=0;i<model.wheels.length;i++){
     model.wheels[i](matrix,color,-(v.travelled||0)/model.radius,0,null,0,lift[i])
   }
 }
 function walker(w,s,player=false){
   const {p,a,seed,v}=w
   const actor=walkers[player||seed<.5?0:1]
   const seated=w.type==='diner',swimming=w.type==='swimmer'
   const flinch=w.flinch||0
   const dance=w.type==='party'||(!player&&!w.type&&s.rhythm.party&&s.event.startsWith('Verbena'))
   const shirt=Math.floor(seed*43)%shirts.length
   const color=player?'#158f96':w.shirt||shirts[w.type==='beach'&&shirt===1?2:shirt]
   const stride=Math.min(1,Math.abs(v)),phase=(w.travelled||0)*4.7+seed*37
   const scale=player?1:seated?.942+.08*(seed*17%1):.9+.13*(seed*17%1)
   const running=player?T.MathUtils.smoothstep(Math.abs(v),4,9.5):0
   // At the outdoor club, keep the shoes on the floor. A small knee
   // bend takes the hips down by the lost vertical length of the legs.
   const club=dance&&w.venue==='buddha-benicassim'
   const music=club?s.t*6.42+seed*3.1:0
   const bend=club?.155+.09*Math.sin(music)+.032*Math.sin(2*music):0
   const bounce=club?-.85*scale*(1-Math.cos(bend)):dance?.115*Math.abs(Math.sin(s.t*5+seed*17)):stride*.032*(Math.cos(2*phase)-1)/2+running*.064*(1-Math.cos(2*phase))
   const paddle=swimming?s.t*1.825+seed*17:0
   const pavement=swimming?.126-1.153*scale+.057*Math.sin(paddle)+waveLift(p,s.t,w.bank):seated?(w.sitting??.57)-.855*scale+height(...w.origin)-height(...p):w.type==='beach'?0:footHeight(w.p)
   const level=s.bridge?.heightFor(player?s.foot:w)||height
   const kerb=level!==height&&s.bridge.pavement(p)
   const matrix=base(p,a,(kerb||pavement)+bounce,scale,level)
   if(!seated&&!swimming){
     footprint.makeScale(.82,1,.62)
     footprint.setPosition(0,(.015-bounce)/scale,-.054).premultiply(matrix)
     contacts.setMatrixAt(contacts.count++,footprint)
   }
   const idle=1-stride,chat=seated||w.type==='local',beat=s.t*2.7+seed*37
   const lean=swimming?-.161+.097*Math.cos(paddle):club?(w.style==='dj'?-.24:-.054)+.043*Math.sin(music):seated?.084+.035*Math.sin(beat*.53):-.46*flinch-.043*stride-.167*running+.012*idle*Math.sin(beat)
   const torso=((seated||club)&&actor.dining||actor.torso)(matrix,color,lean,
      dance?.08*Math.sin(phase+s.t*5):.025*stride*Math.sin(phase),null,club?.156*Math.sin(music*.5):.075*stride*Math.sin(phase))
   const head=player||dist(p,s.player())<24?actor.head:actor.far
   const headPose=head(torso,color,(chat?.065:.018)*Math.sin(beat*1.6),.024*Math.sin(beat*.4),null,
        idle*(chat?.17:.32)*Math.sin(beat*.52)-.06*stride*Math.sin(phase))
   if(w.hat){
     w.hat.matrix.copy(headPose);w.hat.matrixWorldNeedsUpdate=true
     w.uniform.matrix.copy(torso);w.uniform.matrixWorldNeedsUpdate=true
   }
   for(let j=0;j<2;j++){
     const [thigh,shin,arm,hand]=actor.sides[j],k=j?1:-1
     if(seated){
       // The hip stays above the chair and the knee over the shoes.
       // Cancel the moving torso's pitch to leave both feet on the ground.
       const hip=Math.acos((.57/scale-.476)/.379)-.038
       const leg=thigh(torso,color,hip-lean)
       shin(leg,color,-hip-.1)
       const talk=j===(seed<.5?1:0)?.5+.5*Math.sin(beat*.9):0
       const upper=arm(torso,color,.91-lean+.094*talk,-k*.078)
       hand(upper,color,.43+talk*.562)
       continue
     }
     if(swimming){
       // The submerged legs are not submitted. Relax the elbow as
       // the forearm sweeps outwards on alternating strokes.
       const stroke=.5+k*.5*Math.sin(paddle)
       const upper=arm(torso,color,.69+.62*stroke,k*(.492+.56*stroke))
       hand(upper,color,1.3-.88*stroke)
       continue
     }
     if(club&&!flinch){
       const leg=thigh(torso,color,bend-lean,k*.091-.08*Math.sin(phase+s.t*5))
       shin(leg,color,-bend*1.86)
       const wave=.5+.5*Math.sin(music*.5+k*.74+seed*4)
       const high=w.style==='reach'||w.style==='wave'&&j===(seed<.5?1:0)
       const desk=w.style==='dj',pulse=w.style==='pulse'
       const raise=desk?.041:high?1.76+.648*wave:pulse?.24+.26*wave:.088+.21*wave
       const pitch=desk?.93-.254*wave:high?.43:pulse?.35+.326*wave:.27+.22*wave
       const upper=arm(torso,color,pitch,k*raise)
       hand(upper,color,desk?.59+.217*wave:high?.435+.377*wave:pulse?1.14+.26*wave:.59)
       continue
     }
     const swing=k*Math.sin(phase)*stride
     const leg=thigh(torso,color,(.43+.34*running)*swing+.105*stride+.256*running)
     shin(leg,color,-stride*(.11+.104*running+(.54+.76*running)*Math.max(0,k*Math.cos(phase))))
     const upper=arm(torso,color,dance?.62:-(.33+.36*running)*swing-.13-.13*running,flinch?k*1.35*flinch:dance?k*(1.9+.38*Math.sin(phase+s.t*6)):k*.04)
     const gesture=chat&&j===(seed<.5?1:0)?.78+.42*Math.sin(beat):0
     hand(upper,color,dance?.64:.2+stride*.25+gesture+.83*running)
   }
 }
 const avatar={seed:0,travelled:0}
 return (s,dt,high,first=false)=>{
   contacts.count=carsOnRoad.count=0
   for(const m of groups)m.count=0
   const p=s.player()
   const parked=s.cerca??s.parked,reach=high?155:89
   const fuera=releva&&!s.flight&&!s.room,sinCoches=fuera&&relevo.coches,sinGente=fuera&&relevo.gente
   if(parked&&!sinCoches)for(let i=0;i<parked.length;i++){
     const v=parked[i],q=v.p
     if(Math.abs(p[0]-q[0])<reach&&Math.abs(p[1]-q[1])<reach&&dist(p,q)<reach)vehicle(v,s,p,high?38:25)
   }
   if(!sinCoches)for(const v of s.traffic)vehicle(v,s,p,high?55:33)
   if(!sinGente){
   if(s.guests&&p[0]<-770&&p[0]>-1155&&p[1]>-255&&p[1]<-52){
     for(const w of s.guests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.hotelGuests&&p[0]>-530&&p[0]<-143&&p[1]>948&&p[1]<1660){
     for(const w of s.hotelGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.eurosolGuests&&p[0]>-320&&p[0]<-70&&p[1]>1520&&p[1]<2160){
     for(const w of s.eurosolGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.miradorGuests&&p[0]< -2450){
     for(const w of s.miradorGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.parque&&p[0]>-1140&&p[0]<-837&&p[1]>982&&p[1]<1315){
     for(const w of s.parque.guests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.sala&&dist(p,s.sala.lamps[0])<99){
     for(const w of s.sala.guests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.kartGuests&&Math.abs(p[0]+1226)<98&&Math.abs(p[1]-815)<90){
     for(const w of s.kartGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.ocioGuests&&Math.abs(p[0]+805)<92&&Math.abs(p[1]-900)<94){
     for(const w of s.ocioGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.patioGuests&&Math.abs(p[0]+995)<92&&Math.abs(p[1]-422)<85){
     for(const w of s.patioGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.poolGuests&&Math.abs(p[0]+624)<86&&Math.abs(p[1]+63)<86){
     for(const w of s.poolGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.clotGuests&&Math.abs(p[0]+822)<96&&Math.abs(p[1]+514)<96){
     for(const w of s.clotGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.bayerGuests&&p[0]<-762&&p[0]>-1200&&p[1]>-570&&p[1]<274){
     for(const w of s.bayerGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.tomasGuests&&p[0]<-800&&p[0]>-1150&&p[1]>-570&&p[1]<83){
     for(const w of s.tomasGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.pinarGuests&&p[1]<-451&&p[1]>-1610){
     for(const w of s.pinarGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.nordGuests&&p[1]<-428&&p[1]>-2250){
     for(const w of s.nordGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.plazaGuests&&(p[1]<286&&p[1]>-176||p[1]>4063&&p[1]<4429)){
     for(const w of s.plazaGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.ribaltaGuests&&p[0]>-521&&p[0]<131&&p[1]>2110&&p[1]<2901){
     for(const w of s.ribaltaGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   if(s.summerGuests&&p[0]>-177&&p[0]<497&&p[1]>2350&&p[1]<3390){
     for(const w of s.summerGuests)if(seatedAt(w,s.rhythm.h)&&dist(p,w.p)<(high?73:49))walker(w,s)
   }
   for(const list of [s.people,s.extras])for(const w of list)if(dist(p,w.p)<(high?115:72))walker(w,s)
   }
   if(s.foot&&!s.photos?.lens&&!first){
     avatar.p=p;avatar.a=s.facing??s.angle;avatar.v=s.speed
     const pitch=T.MathUtils.lerp(.64,.328,T.MathUtils.smoothstep(Math.abs(s.speed),4,9))
     avatar.travelled+=dt*s.speed*pitch
     walker(avatar,s,true)
   }
   sube(contacts.instanceMatrix,contacts.count);sube(carsOnRoad.instanceMatrix,carsOnRoad.count)
   for(const m of groups){
     m.visible=m.count>0
     if(!m.visible)continue
     const {lamps,dent,centre}=m.geometry.attributes
     sube(m.instanceMatrix,m.count)
     for(const a of [m.instanceColor,lamps,dent,centre])subeSiCambia(a,m.count)
   }
 }
}
