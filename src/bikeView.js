import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {contactShadow} from './actors.js'
import {bike,buzz} from './bici.js'

// Bici de paseo modelada aquí, sin archivos nuevos. Delante es -z y el
// suelo es y=0. Todo lo que no gira se une en una sola malla por material.
const v3=(x,y,z)=>new T.Vector3(x,y,z)
const R=.34,front=v3(0,R,-.53),rear=v3(0,R,.5),axle=v3(0,.29,.06)
const headTop=v3(0,.86,-.3),headLow=v3(0,.66,-.37),tilt=Math.atan2(.07,.2)
const crankLength=.17,pedalSide=.118
const hip=v3(0,.962,.25)
const grips=[-1,1].map(k=>[v3(k*.228,1.075,-.302),v3(k*.346,1.062,-.226)])
const up=v3(0,1,0),down=v3(0,-1,0)
// La mano de Alex se cierra hacia delante. En el puño se cierra hacia abajo.
const turned=new T.Quaternion(0,1,0,0)
const ink={steel:0xb9c4c8,dark:0x20282d,rubber:0x15181a,leather:0x7a4a2c,cream:0xeee3cb,skin:0xe2a06d,
 glove:0x26353c,accent:0xf2b134,shirt:0x158f96,red:0xc42a2a}

function tinted(geometry,color){
 const g=geometry.index?geometry.toNonIndexed():geometry
 g.deleteAttribute('uv')
 const c=new T.Color(color),n=g.attributes.position.count,colors=new Float32Array(n*3)
 for(let i=0;i<n;i++)c.toArray(colors,i*3)
 g.setAttribute('color',new T.BufferAttribute(colors,3))
 return g
}
function kit(){
 const list=[]
 const add=(g,color)=>{list.push(tinted(g,color));return g}
 const tube=(a,b,r,color,r2=r,sides=9)=>{
   const d=b.clone().sub(a),g=new T.CylinderGeometry(r2,r,d.length(),sides)
   g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,d.normalize()))
   g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)
   add(g,color)
 }
 const bend=(points,r,color,steps=14,sides=8)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(points),steps,r,sides),color)
 const box=(p,size,color,rx=0,ry=0,rz=0)=>{
   const g=new T.BoxGeometry(...size)
   g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(...p);add(g,color)
 }
 const ball=(p,size,color,w=10,h=7,rx=0)=>{
   const g=new T.SphereGeometry(1,w,h)
   g.scale(...size);g.rotateX(rx);g.translate(...p);add(g,color)
 }
 return {add,tube,bend,box,ball,done:()=>mergeGeometries(list)}
}
// Un aro partido, con el eje a lo largo de x.
function fender(p,from,arc,color,k){
 const g=new T.TorusGeometry(R+.032,.021,5,22,arc)
 g.scale(1,1,1.35);g.rotateZ(from);g.rotateY(Math.PI/2);g.translate(...p);k.add(g,color)
}
function wheel(){
 const k=kit(),ring=(r,t,color,sides=8,parts=34)=>{
   const g=new T.TorusGeometry(r,t,sides,parts);g.rotateY(Math.PI/2);k.add(g,color)
 }
 ring(R-.02,.02,ink.rubber);ring(R-.047,.009,ink.steel,6)
 k.tube(v3(-.045,0,0),v3(.045,0,0),.021,ink.steel)
 for(let i=0;i<14;i++){
   const a=i*Math.PI/7,s=i%2?1:-1
   k.tube(v3(s*.03,0,0),v3(0,Math.cos(a)*(R-.05),Math.sin(a)*(R-.05)),.0016,ink.steel,.0016,3)
 }
 return k.done()
}
function frame(){
 const paint=kit(),trim=kit()
 const seat=v3(0,.79,.215)
 paint.tube(headTop,headLow,.023,0xffffff)
 // Barra baja: se sube y se baja sin levantar la pierna.
 paint.bend([v3(0,.76,-.33),v3(0,.6,-.14),v3(0,.52,.03),v3(0,.53,.13)],.019,0xffffff,14,9)
 paint.bend([v3(0,.69,-.355),v3(0,.47,-.17),v3(0,.31,.02)],.023,0xffffff,12,9)
 paint.tube(axle,seat,.018,0xffffff)
 for(const s of [-1,1]){
   paint.tube(v3(s*.03,.29,.09),v3(s*.055,R,.5),.0105,0xffffff,.009)
   paint.tube(v3(s*.02,.7,.185),v3(s*.055,R,.5),.0085,0xffffff)
 }
 fender(rear,.02,2.5,0xffffff,paint)
 trim.tube(seat,v3(0,.85,.236),.0125,ink.steel)
 // Sillín de cuero, ancho atrás y estrecho delante.
 trim.ball([0,.873,.285],[.098,.03,.095],ink.leather)
 trim.ball([0,.869,.19],[.043,.024,.125],ink.leather)
 trim.box([0,.845,.25],[.05,.02,.16],ink.dark)
 // Portabultos y piloto.
 for(const s of [-1,1]){
   trim.tube(v3(s*.062,.735,.3),v3(s*.062,.735,.7),.006,ink.dark,.006,6)
   trim.tube(v3(s*.062,.735,.62),v3(s*.057,R,.5),.005,ink.dark,.005,6)
 }
 for(const z of [.34,.46,.58,.69])trim.tube(v3(-.062,.735,z),v3(.062,.735,z),.005,ink.dark,.005,6)
 trim.box([0,.71,.715],[.075,.035,.02],ink.red)
 // Cubrecadena y eje del pedalier.
 trim.tube(v3(-.06,.29,.06),v3(.06,.29,.06),.026,ink.steel)
 trim.box([.062,.325,.28],[.006,.055,.43],ink.cream,-.1)
 return [paint.done(),trim.done()]
}
function crankset(){
 const k=kit(),ring=new T.TorusGeometry(.088,.007,5,26);ring.rotateY(Math.PI/2);ring.translate(.058,0,0)
 k.add(ring,ink.steel)
 for(let i=0;i<5;i++)k.tube(v3(.058,0,0),v3(.058,Math.cos(i*1.2566)*.086,Math.sin(i*1.2566)*.086),.005,ink.steel,.005,5)
 for(const s of [-1,1])k.tube(v3(s*.07,0,0),v3(s*.075,-s*crankLength,0),.0115,ink.steel,.009,7)
 return k.done()
}
function pedal(){
 const k=kit()
 k.box([0,0,0],[.085,.018,.082],ink.dark)
 for(const z of [-.036,.036])k.box([0,0,z],[.085,.027,.011],ink.steel)
 return k.done()
}
// Todo lo que gira con el manillar, en coordenadas de la bici.
function steering(){
 const k=kit()
 for(const s of [-1,1])k.bend([v3(s*.012,.66,-.37),v3(s*.047,.63,-.385),v3(s*.05,.5,-.43),v3(s*.048,R,-.53)],.0115,ink.cream,12,7)
 k.tube(v3(-.05,R,-.53),v3(.05,R,-.53),.011,ink.steel)
 fender(front,.95,1.75,ink.cream,k)
 k.tube(headTop,v3(0,1.015,-.246),.015,ink.steel)
 k.tube(v3(0,1.012,-.247),v3(0,1.04,-.345),.016,ink.steel)
 k.bend([v3(-.346,1.062,-.226),v3(-.228,1.075,-.302),v3(-.125,1.066,-.35),v3(0,1.04,-.348),
   v3(.125,1.066,-.35),v3(.228,1.075,-.302),v3(.346,1.062,-.226)],.0118,ink.steel,40,9)
 for(const [i,[a,b]] of grips.entries()){
   const s=i?1:-1
   k.tube(a,b,.0168,ink.leather,.0178,10)
   k.tube(b,b.clone().add(b.clone().sub(a).normalize().multiplyScalar(.012)),.02,ink.dark,.019,10)
   // Maneta: sale del manillar y corre por delante del puño.
   k.box([s*.2,1.066,-.321],[.03,.026,.03],ink.dark,0,-s*.55)
   k.bend([v3(s*.2,1.058,-.332),v3(s*.235,1.045,-.347),v3(s*.318,1.04,-.297)],.0062,ink.steel,10,6)
   k.bend([v3(s*.19,1.052,-.336),v3(s*.13,.99,-.42),v3(s*.04,.86,-.39)],.0028,ink.dark,12,4)
 }
 // Timbre junto al puño izquierdo.
 k.tube(v3(-.165,1.078,-.335),v3(-.165,1.094,-.335),.025,ink.steel,.028,14)
 k.ball([-.165,1.094,-.335],[.028,.019,.028],ink.accent,14,7)
 k.box([-.139,1.094,-.324],[.022,.006,.012],ink.dark)
 // Faro redondo delante del tubo de dirección.
 k.tube(v3(0,.955,-.36),v3(0,.955,-.415),.03,ink.dark,.044,14)
 k.tube(v3(0,.9,-.31),v3(0,.945,-.375),.008,ink.dark,.008,6)
 k.box([0,1.079,-.349],[.128,.084,.017],ink.dark,-.56)
 return k.done()
}
// Mano sobre el puño: cuatro dedos que rodean la barra, pulgar y dorso.
function hand(side){
 const k=kit(),[a,b]=grips[side>0?1:0],along=b.clone().sub(a).normalize()
 const centre=a.clone().lerp(b,.5)
 // Base local: x a lo largo del puño hacia fuera, z hacia el ciclista.
 const back=v3(0,.35,1).sub(along.clone().multiplyScalar(v3(0,.35,1).dot(along))).normalize()
 const top=back.clone().cross(along).normalize().multiplyScalar(side)
 if(top.y<0)top.negate()
 const m=new T.Matrix4().makeBasis(along,top,along.clone().cross(top)).setPosition(centre)
 const z=along.clone().cross(top).dot(back)>0?1:-1
 for(let i=0;i<4;i++){
   const x=-.042+i*.0215,thick=i===3?.0078:.0092,r=.0245-(i===3?.002:0)
   for(const [from,arc,color] of [[-.35,1.75,ink.glove],[1.35,1.95,ink.skin]]){
     const g=new T.TorusGeometry(r,thick,7,7,arc)
     // El arco nace en el dorso, pasa por delante y termina debajo.
     g.rotateZ(from+Math.PI*.42);g.rotateY(z>0?Math.PI/2:-Math.PI/2);g.translate(x,0,0);k.add(g,color)
   }
   k.ball([x,.026,z*.012],[.0108,.0088,.012],ink.glove,7,5)
 }
 k.ball([-.012,.021,z*.034],[.047,.0165,.04],ink.glove,12,8)
 k.ball([-.012,.034,z*.036],[.017,.0062,.022],ink.accent,8,5)
 k.bend([v3(-.052,.012,z*.026),v3(-.064,-.006,z*.006),v3(-.058,-.022,-z*.01)],.0098,ink.glove,8,7)
 k.ball([-.056,-.023,-z*.013],[.0098,.0098,.0125],ink.skin,8,6)
 k.tube(v3(-.012,.017,z*.055),v3(-.01,.016,z*.096),.025,ink.glove,.0275,10)
 const g=k.done()
 g.applyMatrix4(m)
 const wrist=v3(-.01,.016,z*.09).applyMatrix4(m)
 return {geometry:g,wrist}
}
function sleeve(){
 // Antebrazo de longitud unidad: muñeca en 0 y codo en 1.
 const k=kit()
 k.tube(v3(0,-.02,0),v3(0,.42,0),.0225,ink.skin,.035,11)
 k.tube(v3(0,.4,0),v3(0,.43,0),.045,ink.accent,.0455,12)
 k.tube(v3(0,.425,0),v3(0,1.25,0),.0445,ink.shirt,.058,12)
 return k.done()
}
// Pantalla del cuentakilómetros. Solo se pinta cuando cambia una cifra.
function computer(){
 if(typeof document==='undefined')return {map:null,show(){}}
 const canvas=document.createElement('canvas');canvas.width=256;canvas.height=164
 const c=canvas.getContext('2d'),map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter
 let last=''
 return {map,show(speed,metres,standing){
   const n=String(Math.round(Math.abs(speed)*3.6)),km=(metres/1000).toFixed(1).replace('.',',')
   const key=n+km+standing
   if(key===last)return
   last=key
   c.fillStyle='#d5e2c4';c.fillRect(0,0,256,164)
   c.fillStyle='#14211d';c.textAlign='right';c.textBaseline='alphabetic'
   c.font='bold 122px "Arial Narrow",Arial,sans-serif';c.fillText(n,172,108)
   c.font='bold 25px Arial,sans-serif';c.textAlign='left';c.fillText('km/h',181,108)
   c.fillRect(12,122,232,3)
   c.font='bold 27px Arial,sans-serif';c.fillText(km+' km',14,152)
   c.textAlign='right';c.fillText(standing?'DE PIE':'BRISA',242,152)
   map.needsUpdate=true
 }}
}

// Ciclista con las piezas de Alex. Cadera, rodilla, codo y muñeca se
// resuelven con dos huesos para que pies y manos no se despeguen.
function cyclist(models,skin){
 const root=new T.Group(),part=name=>models.part('Alex'+name)
 root.name='Ciclista'
 const colour=new T.Color(ink.shirt)
 function piece(name,parent){
   const {geometry,offset}=part(name),g=geometry.clone(),{color,finish}=g.attributes
   for(let i=0;i<finish.count;i++)if(finish.getX(i)===1)color.setXYZ(i,colour.r,colour.g,colour.b)
   g.deleteAttribute('finish')
   const joint=new T.Group(),mesh=new T.Mesh(g,skin)
   mesh.castShadow=true;joint.position.copy(offset);joint.add(mesh);parent.add(joint)
   return joint
 }
 const torso=piece('Torso',root),head=piece('Cabeza',torso)
 const sides=['I','D'].map(k=>{
   const thigh=piece('Muslo'+k,root),shin=piece('Pierna'+k,thigh)
   const arm=piece('Brazo'+k,root),forearm=piece('Mano'+k,root)
   return {thigh,shin,arm,forearm}
 })
 const shoulder=v3(),elbow=v3(),reach=v3(),pole=v3(),aim=v3()
 const thighLength=.379,shinLength=.47,armLength=.303,foreLength=.31
 return {root,meshes(material){root.traverse(o=>{if(o.isMesh)o.material=material})},
   pose({crank,standing,hands,lean,look,foot,arms=0,seat=0,nod=0,effort=0}){
     const bob=standing*.012*Math.sin(crank*2)
     const px=standing*.028*Math.sin(crank),py=hip.y+standing*.105+bob-seat*.5-arms*standing*.6,pz=hip.z-standing*.17-nod*.4
     torso.position.set(px,py,pz)
     // Los codos ceden en un bordillo: el pecho baja hacia el manillar.
     const bow=arms*2.4+nod*1.3+effort*.07
     torso.rotation.set(-.33-.2*standing-bow,0,-px*1.2)
     head.rotation.set(.25+.2*standing+bow*.8,-look*.55,lean*.5)
     torso.updateMatrix()
     sides.forEach(({thigh,shin,arm,forearm},i)=>{
       const k=i?1:-1,a=crank+(i?0:Math.PI)
       const hx=px+k*.097,hy=py-.027
       // Con la bici parada un pie baja al suelo.
       const ground=foot*(i?0:1)
       const sy=T.MathUtils.lerp(axle.y-Math.cos(a)*crankLength*k*(i?1:-1)+.014,.005,ground)
       const sz=T.MathUtils.lerp(axle.z+Math.sin(a)*crankLength,.03,ground)
       const dy=hy-sy,dz=pz-sz
       const d=Math.min(thighLength+shinLength-.004,Math.hypot(dy,dz))
       const phi=Math.atan2(dz,dy)
       const open=Math.acos(T.MathUtils.clamp((thighLength**2+d*d-shinLength**2)/(2*thighLength*d),-1,1))
       const knee=Math.acos(T.MathUtils.clamp((thighLength**2+shinLength**2-d*d)/(2*thighLength*shinLength),-1,1))
       thigh.position.set(hx,hy,pz)
       thigh.rotation.set(phi+open,0,k*(.03+.16*ground))
       shin.rotation.set(knee-Math.PI,0,0)
       shoulder.set(k*.211,.436,0).applyMatrix4(torso.matrix)
       reach.copy(hands[i]).sub(shoulder)
       const l=Math.min(armLength+foreLength-.004,reach.length());reach.normalize()
       const along=(armLength**2+l*l-foreLength**2)/(2*l),out=Math.sqrt(Math.max(0,armLength**2-along*along))
       pole.set(k*.62,-1,.25);pole.addScaledVector(reach,-pole.dot(reach)).normalize()
       elbow.copy(shoulder).addScaledVector(reach,along).addScaledVector(pole,out)
       arm.position.copy(shoulder);arm.quaternion.setFromUnitVectors(down,aim.copy(elbow).sub(shoulder).normalize())
       forearm.position.copy(elbow);forearm.quaternion.setFromUnitVectors(down,aim.copy(hands[i]).sub(elbow).normalize()).multiply(turned)
     })
   }}
}

export const eyeHeight=1.5
const follow=(x,goal,dt,k)=>dt?goal+(x-goal)*Math.exp(-dt*k):goal
// Cuánto se mueve la mirada. Todo va en metros y radianes, es pequeño y se
// queda en cero si el sistema pide reducir el movimiento.
export const gaze={roll:.3,mostRoll:.15,kerb:.3,nod:.7,shake:.0022,chaseRoll:.075,wide:5.5}
export function bicycle(models){
 const root=new T.Group(),body=new T.Group()
 root.name=bike.name;body.name='Body';root.add(body)
 const calm=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false}
 const paint=new T.MeshStandardMaterial({name:'Paint',color:bike.paint,roughness:.3,metalness:.2})
 const glass=new T.MeshStandardMaterial({name:'Glass',color:0xfff6da,emissive:0xffedbb,emissiveIntensity:.2,roughness:.2})
 const trim=new T.MeshStandardMaterial({name:'Trim',vertexColors:true,roughness:.5,metalness:.12})
 const skin=new T.MeshStandardMaterial({vertexColors:true,roughness:.7})
 // Sin color ni profundidad: en primera persona solo proyecta la sombra.
 const shade=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false})
 const mesh=(g,m,parent,cast=true)=>{
   const o=new T.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;parent.add(o);return o
 }
 const [tubes,parts]=frame()
 mesh(tubes,paint,body);mesh(parts,trim,body)
 const tyre=wheel(),wheels=[]
 const back=mesh(tyre,trim,body);back.position.copy(rear);wheels.push(back)
 const crank=mesh(crankset(),trim,body);crank.position.copy(axle)
 const plate=pedal(),pedals=[-1,1].map(()=>mesh(plate,trim,body))
 const prop=kit();prop.tube(v3(-.04,.29,.1),v3(-.13,.03,.19),.007,ink.steel,.007,6)
 const stand=mesh(prop.done(),trim,body)
 // Giro sobre el eje inclinado del tubo de dirección.
 const column=new T.Group(),bar=new T.Group()
 column.position.copy(headTop);column.rotation.x=tilt;column.add(bar);body.add(column)
 const toColumn=new T.Matrix4().makeRotationX(-tilt).multiply(new T.Matrix4().makeTranslation(-headTop.x,-headTop.y,-headTop.z))
 mesh(steering().applyMatrix4(toColumn),trim,bar)
 const hoop=new T.Mesh(tyre,trim);hoop.castShadow=true;hoop.position.copy(front).applyMatrix4(toColumn)
 const upright=new T.Group();upright.name='Suspension_FL';upright.position.copy(hoop.position);upright.rotation.x=-tilt;hoop.position.set(0,0,0)
 upright.add(hoop);bar.add(upright);wheels.push(hoop)
 const lens=new T.CircleGeometry(.04,16);lens.rotateY(Math.PI);lens.translate(0,.955,-.4165)
 mesh(lens.applyMatrix4(toColumn),glass,bar,false)
 const meter=computer()
 const display=new T.PlaneGeometry(.118,.0755)
 display.translate(0,0,.0095);display.rotateX(-.56);display.translate(0,1.079,-.349)
 mesh(display.applyMatrix4(toColumn),new T.MeshBasicMaterial({map:meter.map,color:0xf4f4f4,toneMapped:false}),bar,false)
 // Manos de primera persona, sobre los puños.
 const hands=new T.Group();bar.add(hands)
 const wrists=[-1,1].map(side=>{
   const {geometry,wrist}=hand(side)
   mesh(geometry.applyMatrix4(toColumn),skin,hands,false)
   return wrist.applyMatrix4(toColumn)
 })
 const arms=new T.Group();body.add(arms)
 const limb=sleeve(),forearms=[-1,1].map(()=>mesh(limb,skin,arms,false))
 const elbows=[v3(-.37,.96,.16),v3(.37,.96,.16)]
 const holds=grips.map(([a,b])=>a.clone().lerp(b,.45).add(v3(0,.048,0)).applyMatrix4(toColumn))
 const rider=models&&cyclist(models,skin)
 if(rider)body.add(rider.root)
 let contact
 if(typeof document!=='undefined'){contact=contactShadow(root);contact.scale.set(.17,.25,1);contact.position.y=.02;contact.material.opacity=.45}
 const points=[v3(),v3()],spare=v3(),target=v3()
 let eye=0,view=0,settled=false,ghost=false,turn=0,wide=0
 // Por separado, la cuesta y lo que añade un bordillo: la cabeza sigue la
 // primera y amortigua lo segundo.
 const base={a:0,grade:0,kerb:0,lift:0},head={grade:0,kerb:0,lift:0}
 const tip=new T.Euler(0,0,0,'YXZ'),stance=new T.Quaternion()
 function update(dt,s,day,inside){
   const r=s.foot?null:s.ride,quiet=calm.matches
   const v=r?s.speed:0
   const standing=r?.standing||0,spin=r?.crank??2.1
   const effort=(r?.effort||0)*(1-standing),nod=r&&!quiet?r.nod||0:0,trill=r&&!quiet?buzz(r):0
   const sway=r&&!quiet?(standing*.055+effort*.02)*Math.sin(spin):0
   // Parada y sola se apoya en la pata de cabra.
   body.rotation.z=r?-r.lean+sway:.13
   body.rotation.y=r?-r.slip*.35:0
   // Al frenar carga la rueda de delante, que no se despega del suelo.
   body.rotation.x=-nod*.25
   body.position.y=nod*.25*-front.z+trill*.0022
   const wobble=r&&!quiet?Math.sin(spin)*.024*Math.max(0,1-Math.abs(v)/4)*Math.min(1,Math.abs(v)):0
   const wanted=r?T.MathUtils.clamp(-Math.atan(1.05*r.curve)-s.steer*.05+wobble-sway*.5+r.slip*.5,-.62,.62):-.42
   turn=follow(turn,wanted,dt,11)
   bar.rotation.y=turn+trill*.005
   for(const w of wheels)w.rotation.x=r?-r.rolled/R:0
   crank.rotation.x=-spin
   pedals.forEach((p,i)=>{
     const k=i?1:-1,a=spin
     p.position.set(k*pedalSide,axle.y-k*Math.cos(a)*crankLength,axle.z+k*Math.sin(a)*crankLength)
   })
   glass.emissiveIntensity=s.foot?.1:.25+(1-day)*2.6
   meter.show(v,r?.rolled||0,standing>.5)
   hands.visible=arms.visible=!!r&&inside
   stand.visible=!r
   if(inside&&r){
     bar.updateWorldMatrix(true,false);body.updateWorldMatrix(true,false)
     column.updateMatrix();bar.updateMatrix()
     forearms.forEach((m,i)=>{
       points[i].copy(wrists[i]).applyMatrix4(bar.matrix).applyMatrix4(column.matrix)
       spare.copy(elbows[i]);spare.y+=standing*.06-(quiet?0:(r.arms||0)*1.3);spare.x*=1+(r.arms||0)*3
       spare.sub(points[i])
       m.position.copy(points[i]);m.scale.set(1,spare.length(),1)
       m.quaternion.setFromUnitVectors(up,spare.normalize())
     })
   }
   if(rider){
     const shadowed=inside&&api.shadows
     rider.root.visible=!!r&&(!inside||shadowed)
     if(ghost!==shadowed){ghost=shadowed;rider.meshes(ghost?shade:skin)}
     if(rider.root.visible){
       column.updateMatrix();bar.updateMatrix()
       for(let i=0;i<2;i++)points[i].copy(holds[i]).applyMatrix4(bar.matrix).applyMatrix4(column.matrix)
       const foot=Math.abs(v)<.35&&!r.pedalling?1:0
       api.foot=follow(api.foot,foot,dt,7)
       rider.pose({crank:spin,standing,hands:points,lean:r.lean,look:T.MathUtils.clamp(r.curve*1.4,-.5,.5),foot:api.foot,
         arms:r.arms,seat:r.seat,nod:r.nod,effort})
     }
   }
   const target=quiet?0:standing*(.085+.014*Math.sin(spin*2))+Math.min(1,Math.abs(v)/3)*.0055*Math.sin(spin*2)*(r?.pedalling?1:0)
   eye=follow(eye,target,dt,15)
 }
 // Dos apoyos bajo las ruedas. El bordillo se sube en unas centésimas.
 function put(space,p,a,height,dt,heights,own){
   const s=Math.sin(a),c=Math.cos(a),level=z=>{
     const x=p[0]-s*z,y=p[1]+c*z
     return [height(x,y),api.surface?.([x,y])||0]
   }
   const pair=[level(front.z),level(rear.z)].map(([ground,kerb],i)=>{
     const old=heights[i]
     heights[i]=old==null||!dt||Math.abs(kerb-old)>.6?kerb:old+(kerb-old)*(1-Math.exp(-dt*17))
     return [ground+heights[i],heights[i]]
   }),[[f,fk],[b,bk]]=pair,mid=rear.z/(rear.z-front.z)
   const pitch=Math.atan2(f-b,rear.z-front.z)
   space.rotation.set(pitch,-a,0,'YXZ')
   space.position.set(p[0],b+(f-b)*mid+.004,p[1])
   if(!own)return
   own.a=a;own.grade=Math.atan2(f-fk-b+bk,rear.z-front.z);own.kerb=pitch-own.grade;own.lift=bk+(fk-bk)*mid
 }
 let clock=0
 const api={root,body,paint,glass,spec:bike,surface:null,shadows:false,foot:1,
   update(dt,...rest){clock=dt;update(dt,...rest)},
   placeIn:space=>{
     const heights=[null,null]
     return (p,a,height)=>put(space,p,a,height,clock,heights,base)
   },
   standIn:space=>(p,a,height)=>put(space,p,a,height,0,[null,null]),
   fragments(){},
   reset(){settled=false},
   cockpit(camera,orbit,lift,s,dt){
     const quiet=calm.matches,r=s.ride
     const step=settled?dt:0,nod=quiet?0:r.nod||0,trill=quiet?0:buzz(r)
     // El cuello corrige parte de la inclinación y suaviza los tirones.
     const roll=quiet?0:T.MathUtils.clamp(-r.lean*gaze.roll,-gaze.mostRoll,gaze.mostRoll)+trill*gaze.shake*.4
     head.grade=follow(head.grade,base.grade,step,12)
     head.kerb=follow(head.kerb,quiet?0:base.kerb*gaze.kerb,step,9)
     head.lift=follow(head.lift,base.lift,step,quiet?6:9)
     // Con sus padres: si no, los ojos irían un fotograma por detrás.
     root.updateWorldMatrix(true,true)
     tip.set(head.grade+head.kerb-nod*gaze.nod+trill*gaze.shake,-base.a,0);stance.setFromEuler(tip)
     const x=quiet?0:Math.sin(r.lean)*eyeHeight*.62
     const dip=quiet?0:T.MathUtils.clamp((r.arms||0)*.5+(r.seat||0)*.9,-.03,.03)
     camera.position.set(x,eyeHeight+eye-dip,.33-r.standing*.07-nod*1.1).applyQuaternion(stance)
     camera.position.add(spare.setFromMatrixPosition(root.matrixWorld));camera.position.y+=head.lift-base.lift
     const ahead=quiet?0:T.MathUtils.clamp(r.curve*Math.min(3.2,Math.abs(s.speed)*.55),-.22,.22)
     view=follow(view,ahead,step,5)
     settled=true
     const yaw=orbit+view,pitch=T.MathUtils.clamp(.2-lift*.19,-.7,.72)
     target.set(Math.sin(yaw)*Math.cos(pitch),-Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch))
     target.applyQuaternion(stance).add(camera.position)
     camera.up.set(0,1,0);camera.lookAt(target)
     if(roll)camera.rotateZ(roll)
   },
   // Desde atrás la cámara acompaña una pizca la inclinación y la frenada.
   chase(camera,s){
     const r=s.ride
     if(calm.matches)return
     camera.position.y-=(r.arms||0)*.3+(r.seat||0)*.4
     camera.rotateX(-(r.nod||0)*.3+buzz(r)*gaze.shake*.4)
     camera.rotateZ(-r.lean*gaze.chaseRoll)
   },
   get calm(){return calm.matches},
   // Grados que se abre el campo de visión con la velocidad.
   widen(s,dt){
     const v=Math.min(1,Math.max(0,Math.abs(s.speed)-3)/9)
     return wide=calm.matches?0:follow(wide,v*v*(3-2*v)*gaze.wide,dt,2.5)
   }}
 return api
}
