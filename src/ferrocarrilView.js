import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {texture,painting} from './art.js'
import {random} from './geo.js'
import {kit} from './hotelGardens.js'
import {entrance,pairs,doorSpace} from './ferrocarril.js'
import {villaStreet,pricklyPear} from './railVillas.js'

const white='#fbfaf3',cap='#efece6',concrete='#b5b1aa',seam='#858688',metal='#525860',
 ink='#20262b',shadow='#373c43',glass='#354e58',steel='#999d9e',bronze='#967452'
const pair=[-1,1],next=3.68

// A two-metre repeating tile with a half-brick stagger. Paired diffuse
// and tangent space maps keep the courses legible at grazing angles.
function facing(){
 function tile(normal){
   const rng=random(875)
   const map=texture((c,w,h)=>{
     c.fillStyle=normal?'#8080ff':'#c6c6bf';c.fillRect(0,0,w,h)
     for(let j=0;j<24;j++)for(let i=-1;i<8;i++){
       const x=(i+(j%2)*.5)*w/8,y=j*h/24,u=w/8,v=h/24
       const tone=238+Math.floor(rng()*14)
       c.fillStyle=normal?'#8080ff':'rgb('+tone+','+tone+','+(tone-3)+')'
       c.fillRect(x+1,y+1,u-2,v-2)
       if(!normal)continue
       c.fillStyle='#5080f6';c.fillRect(x+1,y+1,1,v-2)
       c.fillStyle='#b080f6';c.fillRect(x+u-2,y+1,1,v-2)
       c.fillStyle='#80b0f6';c.fillRect(x+1,y+1,u-2,1.35)
       c.fillStyle='#8050f6';c.fillRect(x+1,y+v-2,u-2,1.35)
     }
   },512,384)
   if(normal)map.colorSpace=T.NoColorSpace
   return map
 }
 return new T.MeshStandardMaterial({map:tile(false),normalMap:tile(true),roughness:.86,normalScale:new T.Vector2(.87,.87)})
}

// Keep the mortar lines on the same datum across piers, parapet and
// chimneys. Both pairs share a material and a draw call.
function brickwork(view){
 const pieces=[]
 const datum=view.height(entrance[0],entrance[1])
 function at({p,y0}){
   const [u,v]=doorSpace(p)
   return (x,z,y,w,h,d)=>{
     const g=new T.BoxGeometry(w,h,d).translate(x,y,z)
     const {position:p0,normal:n,uv}=g.attributes
     for(let i=0;i<p0.count;i++){
       const a=n.getX(i)?-p0.getZ(i)*n.getX(i):p0.getX(i)*(n.getZ(i)||1)
       const t=n.getY(i)?p0.getZ(i):p0.getY(i)
       uv.setXY(i,a*.5,t*.5)
     }
     pieces.push(g.rotateY(p[2]-entrance[2]).translate(u,y0-datum,v))
   }
 }
 function finish(){
   const mesh=new T.Mesh(mergeGeometries(pieces),facing())
   mesh.position.set(entrance[0],datum,entrance[1]);mesh.rotation.y=entrance[2]
   mesh.receiveShadow=mesh.castShadow=true;view.scene.add(mesh)
 }
 return {at,finish}
}

function residences({b,t,wall,seto,q,y0},view,home){
 for(const s of pair){
   const centre=2.1+s*4.98,outer=centre+s*4.92
   wall(centre,-11.23,2.38,9.96,5.01,10.06)
   b(concrete,centre,-11.23,-.33,9.96,1.63,10.06)
   // Set back the upper glazing behind the timber screen and deep eave.
   wall(centre,-11.365,5.19,9.96,2.93,9.79)
   b(cap,centre,-10.98,6.392,9.99,.19,10.76)
   b(white,centre,-5.57,6.396,10,.207,.068)
   b(shadow,centre,-6.29,6.254,9.51,.059,.61)
   b(white,centre,-11.27,6.695,9.98,.061,10.13)
   wall(outer-s*.813,-8.29,6.894,.85,1.22,1.024)
   b(cap,outer-s*.813,-8.29,7.53,.909,.101,1.061)
   for(const z of [-8.04,-8.53]){
     t(shadow,outer-s*.814,z,7.69,.13,.26,.13)
     t(steel,outer-s*.814,z,7.824,.162,.04,.162)
   }
   const slats=centre-s*2.89
   b('#967352',slats,-6.36,5.307,4.14,1.975,.235)
   for(let j=0;j<36;j++)b(j%3?'#ae8052':'#ba905f',slats-2.014+j*.115,-6.214,5.308,.079,1.96,.113)
   // External blinds stop at different heights over identical openings.
   const blinds=home?(s<0?[17,8,11]:[8,4,19]):(s<0?[2,8,14]:[17,3,7])
   const glazing=[[centre+s*2.71,2.14,1.87],[centre+s*.46,.911,.847],[centre-s*1.632,1.24,1.912]]
   for(const [i,[x,w,h]] of glazing.entries()){
     const top=6.13,y=top-h/2,shut=blinds[i]
     b(ink,x,-6.171,y,w+.13,h+.122,.105)
     b(i===1?'#77939f':home?'#51717c':'#435f6a',x,-6.099,y,w,h,.05)
     if(!i)for(const k of pair)b('#769299',x+k*.827,-6.064,y,.094,h,.016)
     b(metal,x,-6.052,y,.047,h+.017,.047)
     if(!i)b(steel,x,-6.053,y+.294,w,.021,.029)
     b(shadow,x,-6.042,top-.039*shut,w,shut*.078,.059)
     for(let j=0;j<shut;j++)b(metal,x,-6,top-(j+.5)*.078,w,.059,.035)
     b(white,x,-6.058,top-h-.043,w+.225,.094,.343)
   }
   wall(outer,-6.27,4.463,.247,3.669,1.353)
   // Coping and a corner rainwater pipe return along the exposed walls.
   b('#d8d6cf',outer+s*.139,-11.275,6.609,.128,.148,10.117)
   t('#949797',outer+s*.148,-7.069,2.886,.059,6.871,.059)
   for(const h of [.546,2.706,4.866])b(metal,outer+s*.158,-7.07,h,.142,.046,.169)
   b(metal,outer-s*1.91,-6.115,1.54,2.421,2.82,.143)
   b(glass,outer-s*1.91,-6.031,1.54,2.273,2.683,.082)
   b(white,outer-s*1.91,-5.889,3.019,4.291,.217,.745)
   const x=s<0?-2.64:6.34
   b('#584738',x,-6.124,1.386,1.298,2.752,.205)
   b(steel,x+s*.384,-5.991,1.231,.046,.74,.071)
   for(let i=0;i<4;i++)seto(i%2?'#adce89':'#bfd988',x+s*(1.507+i*1.75),-1.153,.87,2.04,2.284,1.094)
 }
 // Garage at street level. The second bay is part of the neighbouring unit.
 wall(1.84,-3.117,2.998,7.427,.541,6.246)
 b(cap,1.84,-3.118,3.319,7.492,.071,6.311)
 wall(0,-6.068,1.189,3.7,3.18,.238)
 for(const x of [-1.76,1.76,5.409])wall(x,-3.181,1.235,.243,3.175,6.296)
 for(const [x,w] of [[-1.72,.298],[1.84,.601],[5.41,.349]]){
   wall(x,-.113,1.364,w,2.788,.321)
   b(seam,x,-.013,.079,w+.026,.146,.173)
 }
 b(concrete,1.84,.016,2.792,11.148,.319,.446)
 b('#d5d2cd',1.84,.038,2.96,11.17,.029,.438)
 for(const x of [-3.592,7.272]){
   b(concrete,x,-.083,1.301,.281,2.724,.524)
   b(seam,x,-.081,.19,.3,.376,.54)
 }
 for(const x of [0,next]){
   b(shadow,x,-.041,2.544,3.117,.167,.168)
   b(metal,x,.052,2.526,3.13,.098,.064)
   for(const s of pair){
     b(ink,x+s*1.521,-.091,1.298,.067,2.584,.176)
     b(metal,x+s*1.539,-.003,1.297,.049,2.582,.046)
   }
 }
 if(!home){
   panelsAt(0,'#72808f',(x,y,z,theta,w,h,d,c)=>b(c,x,z,y,w,h,d,0,theta))
   return
 }
 b(white,-1.712,.064,1.518,.272,.216,.041)
 painting(view.scene,(c,w,h)=>{
   c.fillStyle='#eeeae1';c.fillRect(0,0,w,h)
   c.fillStyle='#1b1b1c';c.font='bold 121px Arial';c.textAlign='center'
   c.fillText('61',w/2,h*.785)
 },q(-1.712,.087),y0+1.516,.249,.178,220)
 b(seam,1.838,.049,.908,.531,1.492,.033)
 b('#f0efea',1.838,.071,.907,.493,1.456,.029)
 for(const x of [1.731,1.945])b(bronze,x,.097,1.496,.104,.072,.036)
}

function gardens(garden,view,home){
 const {b,floor,q,o,t,seto}=garden
 const slats=home?metal:'#606b74'
 for(const s of pair){
   const x=s<0?-2.651:6.309
   b(ink,x,-.142,.092,1.53,.091,.092)
   b(shadow,x,-.143,1.937,1.53,.054,.084)
   for(let j=0;j<9;j++)b(slats,x-.71+j*.178,-.121,1.017,.09,1.871,.113)
   b(steel,x-s*.59,-.017,1.111,.048,.367,.059)
   const u=s<0?-8.07:11.31
   b(concrete,u,-.146,.281,8.591,1.069,.283)
   b('#d4d1cb',u,-.146,.843,8.607,.084,.307)
   b(shadow,u,-.107,1.937,8.574,.052,.086)
   for(let j=0;j<48;j++)b(slats,u-4.2+j*.179,-.106,1.378,.083,1.146,.121)
   b('#c8c0b3',s<0?-12.37:15.43,-3.968,.59,.229,2.341,8.29)
   floor('#d2cabc',x,-3.068,1.545,6.074)
   floor('#77776c',u,-3.26,8.498,6.39)
 }
 if(!home){
   pricklyPear(garden,-5.226,-.884,.194,.899)
   t('#b66843',-3.932,.057,1.63,.213,.23,.213)
   for(let j=0;j<9;j++){
     const x=-3.932+.181*Math.cos(j*2.3),z=.098+.13*Math.sin(j*2.3)
     seto('#738846',x,z,1.43+j%3*.082,.175,.42+j%4*.149,.106)
     if(j%2)o('#c85179',x,z+.052,1.23,.061,.055,.054)
   }
   for(let i=0;i<5;i++)seto('#517044',11+i*.84,-3.24,1.14,.984,2.64,.961)
 }
 const palms=home?[[-6.282,-2.631,6.85],[12.697,-3.86,5.61]]:[[8.512,-2.254,7.23]]
 for(const [x,z,h] of palms){
   const [u,v]=q(x,z)
   view.palm(u,v,h)
 }
 floor('#c0bdb7',1.84,.667,27.86,1.444,.016)
 for(let i=0;i<24;i++)for(let j=0;j<3;j++)
   floor((i+j)%3?'#dfdcd7':'#d6d3cd',-3.688+.478*i,.218+.417*j,.463,.405,.029)
 for(const x of [-1.617,1.84,5.237]){
   floor(seam,x,.614,.248,.251,.037)
   for(let i=0;i<5;i++)floor(ink,x-.079+i*.039,.611,.013,.176,.041)
 }
}

function interior({b,floor}){
 // Only the street elevation is surveyed. The inside is an original,
 // neutral parking space with an EV charger and simple strip lighting.
 floor('#9ba0a2',0,-3.123,3.349,6.182,.016)
 b('#d5d5ce',0,-2.962,2.775,3.384,.104,6.059)
 b('#b5b8b8',0,-5.911,1.072,3.372,3.241,.083)
 for(const s of pair){
   b('#e5e3db',s*1.633,-3.148,1.134,.026,3.198,5.742)
   b('#737a7f',s*1.611,-3.167,.203,.044,.998,5.729)
   b('#baa678',s*1.605,-3.167,.729,.058,.068,5.728)
   b(steel,s*1.464,-1.521,2.633,.045,.086,2.97)
   b('#f9faf3',s*1.593,-3.181,2.24,.104,.052,3.47)
   b(ink,s*1.431,-.211,1.265,.046,2.58,.072)
   floor(white,s*1.238,-3.711,.051,4.118,.024)
   b('#252932',s*.824,-5.752,-.221,.621,.242,.261)
 }
 b(shadow,0,-5.809,.33,3.288,1.307,.073)
 b(shadow,-1.578,-2.153,1.249,.121,.496,.318)
 b(white,-1.502,-2.153,1.238,.066,.429,.31)
 b('#3be7b2',-1.465,-2.153,1.296,.014,.028,.208)
 for(let i=0;i<24;i++){
   const a=(i+.5)*Math.PI/12
   b(ink,-1.511,-2.154+.139*Math.sin(a),.826+.189*Math.cos(a),.025,.024,.054,0,a)
 }
 b(steel,0,-3.812,2.66,1.37,.069,.168)
 b('#ffffff',0,-3.812,2.614,1.289,.026,.137)
}

export function railView(view){
 const bricks=brickwork(view)
 for(const p of pairs){
   const garden=kit(view,p),home=p===entrance
   residences({...garden,wall:bricks.at(garden)},view,home)
   gardens(garden,view,home)
   if(home)interior(garden)
 }
 bricks.finish()
 villaStreet(view)
}

// Track distance, in metres. Taking the two ends of each section on
// the same curve avoids gaps as the joints roll under the ceiling.
export function track(u){
 const r=.285,start=2.374
 const d=Math.max(0,u-start),a=Math.min(Math.PI*.5,d/r)
 return [.023+Math.min(u,start)+r*Math.sin(a),-.081-r*(1-Math.cos(a))-Math.max(0,d-r*Math.PI*.5)]
}

// The closed pair reuses the same sections via the street batch. Only
// the two bays next to the player need an updatable instance buffer.
function panelsAt(open,finish,draw){
 for(const door of [next,0])for(let n=0;n<6;n++){
   const travel=(door===0?open*2.855:0)+n*.414
   const [a,z]=track(travel),[c,v]=track(travel+.414)
   const theta=Math.atan2(v-z,c-a),h=Math.hypot(v-z,c-a),cos=Math.cos(theta),sin=Math.sin(theta)
   const plate=(x,y,d,w,l,b,color)=>draw(door+x,(a+c)*.5+cos*y-sin*d,(z+v)*.5+sin*y+cos*d,theta,w,l,b,color)
   plate(0,0,0,3.02,h,.063,shadow)
   plate(0,0,.033,2.999,h-.012,.016,finish)
   plate(0,h/2-.012,.042,2.997,.006,.003,'#848b92')
   if(n===0)for(const s of pair){
     plate(s*1.137,-.014,.045,.245,.144,.012,ink)
     for(let j=0;j<4;j++)plate(s*1.137,-.067+j*.036,.056,.221,.012,.014,metal)
   }
   if(n===2){
     const x=door===0?-.99:.99
     plate(x,.016,.046,.258,.066,.016,shadow)
     plate(x,.013,.055,.213,.042,.016,ink)
     plate(x,.036,.065,.185,.009,.008,steel)
   }
 }
}

export function shutters(scene,height){
 const panels=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.66}),96)
 panels.castShadow=panels.receiveShadow=true
 panels.position.set(entrance[0],height(entrance[0],entrance[1]),entrance[1])
 panels.rotation.y=entrance[2]
 // A fixed bound encloses the swept volume, including both closed doors.
 panels.boundingSphere=new T.Sphere(new T.Vector3(1.84,1.4,-1.53),4.3)
 const unit=new T.Object3D(),tint=new T.Color()
 let last=-1
 function update(open){
   if(open===last)return
   const first=last<0
   last=open
   let i=0
   panelsAt(open,'#606770',(x,y,z,theta,w,h,d,color)=>{
     unit.position.set(x,y,z)
     unit.rotation.x=theta;unit.scale.set(w,h,d);unit.updateMatrix()
     if(first)panels.setColorAt(i,tint.set(color))
     panels.setMatrixAt(i++,unit.matrix)
   })
   panels.count=i;panels.instanceMatrix.needsUpdate=true
 }
 update(0);scene.add(panels)
 return update
}
