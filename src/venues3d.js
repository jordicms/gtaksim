import * as T from 'three'
import {Batch,ball,tube} from './art.js'
import {setDesign,cream,oak,walnut,brass,iron,print} from './venueArt.js'
import {crowd} from './litoral.js'
import {clamp,dist} from './geo.js'

const pi=Math.PI,teal='#1c545c'
const tau=2*pi
function hall({batch,block,pole,spot,sign,lamp,picture,panel,scene},v){
 const roof='#397071',brick='#c57548'
 for(let i=0;i<5;i++){
   const z=-5.66+i*2.83
   for(const k of [-1,1]){
     block(brick,k*6.28,1.71,z,.4,3.42,.47)
     block(cream,6.21*k,2.88,z,.54,.27,.68)
     if(i!==4)for(let j=0;j<4;j++){
       block(iron,6.39*k,3.18,z+.391+j*.68,.079,3.72,.651)
       block('#a1c3ba',6.339*k,3.18,z+.391+j*.68,.063,3.62,.592)
       for(const y of [2.28,3.7,4.42])block(cream,6.292*k,y,z+.391+j*.68,.096,.041,.684)
     }
   }
   for(let j=0;j<42;j++){
     const a=pi*(j+.5)/42,x=6.28*Math.cos(a),y=2.96+2.446*Math.sin(a)
     const length=Math.hypot(6.28*Math.sin(a),2.446*Math.cos(a))*pi/42
     block(j%7?roof:teal,x,y,z,length+.03,.184,.284,0,0,-Math.atan2(2.446*Math.cos(a),6.28*Math.sin(a)))
   }
   if(i%2!==0){
     for(const x of [-3.61,0,3.61]){
       pole(iron,x,4.67,z,.024,1.11);pole(teal,x,4.093,z,.358,.119)
       lamp(x,4.01,z,.225)
     }
     spot(-2,3.73,z,'#ffe4b2',13,8)
   }
 }
 // The board provides both digits of the locker clue.
 panel(0,3.62,-6.968,6.57,2.48,0,(c,w,h)=>{
   c.fillStyle='#193745';c.fillRect(0,0,w,h)
   c.fillStyle='#e7e4c6';c.font='bold 33px Arial'
   for(const [text,x] of [['EIXIDES',41],['DESTÍ',307],['VIA',839]])c.fillText(text,x,62)
   c.font='bold 56px monospace'
   for(const [i,t] of ['17:29    Castelló      1','17:48    València      2','18:04    Barcelona     1'].entries()){
     c.fillStyle=i===1?'#e9b65c':'#284c57';c.fillRect(15,86+94*i,w-30,83)
     c.fillStyle=i===1?'#162730':'#fff4d7';c.fillText(t,38,148+94*i,w-60)
   }
 },1024,390)
 block(iron,0,3.62,-7.082,6.82,2.69,.13)
 sign('B E N I C À S S I M',0,5.219,-6.91,6.58,.463,0,teal)
 sign('INFORMACIÓ',0,.628,-2.973,1.86,.328,0,teal)
 for(let i=-3;i<=3;i++){
   block(i%2?teal:roof,i*.723,.68,-5.7,.691,1.356,.544)
   block(brass,i*.723,1.014,-5.41,.177,.045,.02)
 }
 for(const [kind,x,z,,length] of v.solids)if(kind==='bench'){
   const k=Math.sign(x)
   for(let j=-2;j<=2;j++){
     block(oak,x+j*.155,.471,z,.143,.066,length)
     block(oak,x+k*(.355+.018*j),.84+j*.123,z,.067,.112,length)
   }
   for(let j=-1;j<=1;j++){
     block(iron,x,.216,z+j*(length*.5-.2),.626,.436,.118)
     block(iron,x,.672,z+j*(length*.5-.2),.764,.059,.069)
   }
 }
 // Separate the shelves so the canister is visible inside the open locker.
 block(teal,6.35,1.197,-1.18,.13,2.386,4.62)
 for(let i=0;i<4;i++)block(teal,5.96,.098+i*.737,-1.18,.84,.042,4.62)
 for(let i=0;i<=6;i++)block(teal,5.96,1.197,-3.45+i*.758,.84,2.386,.04)
 let hatch
 for(let row=0;row<3;row++)for(let col=0;col<6;col++){
   const y=.462+row*.737,z=-3.071+col*.758,id=20+(2-row)*6+col
   const door=new T.Group()
   door.position.set(5.506,y,z-.358)
   scene.add(door)
   const b=new Batch(door,Infinity)
   b.block(id===28?'#30758a':(row+col)%2?teal:'#307077',0,0,.358,.091,.706,.707)
   b.block(brass,-.067,0,.606,.047,.124,.082)
   b.flush()
   const num=sign(String(id),0,0,0,.26,.159,-pi/2,cream,iron)
   door.add(num);num.position.set(-.05,.112,.306)
   if(id===28)hatch=door
 }
 sign('CONSIGNA',5.51,2.72,-1.18,2.91,.427,-pi/2)
 pole('#2159b6',5.86,.979,-1.56,.269,.24)
 for(const y of [.883,1.067])pole(cream,5.86,y,-1.56,.273,.023)
 pole('#457cca',5.86,1.109,-1.56,.272,.039)
 pole(cream,5.86,1.135,-1.56,.161,.015)
 sign('BRISA',5.572,.973,-1.56,.257,.122,-pi/2,cream,iron)
 spot(5.58,1.431,-1.48,'#ffdea9',.68,.78)
 picture('poble',-4.77,2.27,-7.04,1.93)
 picture('cima',4.77,2.27,-7.04,1.93)
 picture('mar',3.76,2.38,7.049,2.22,pi)
 spot(4.44,3.313,-1.29,'#c7efff',21,7)
 const dial=panel(-4.75,3.31,.197,1.08,1.08,0,(c,w)=>{
   c.fillStyle='#153646';c.fillRect(0,0,w,w);c.translate(w/2,w/2)
   c.fillStyle='#ffeed6';c.beginPath();c.arc(0,0,w*.472,0,tau);c.fill()
   for(let i=0;i<60;i++){
     c.fillStyle='#243b45';c.fillRect(-3,-.438*w,i%5?3:7,i%5?8:24);c.rotate(tau/60)
   }
 },512,512)
 pole(iron,-4.75,4.147,.18,.016,1.63)
 const hands=[.278,.408].map((length,i)=>{
   const pivot=new T.Group(),hand=new T.Mesh(new T.BoxGeometry(.035,length,.026),new T.MeshBasicMaterial({color:i?0xb33e2d:0x102124}))
   pivot.position.copy(dial.position);pivot.position.z+=.033+.032*i
   hand.position.y=length/2;pivot.add(hand);scene.add(pivot);return pivot
 })
 return (room,s)=>{
   hands[0].rotation.z=-s.time*tau/720;hands[1].rotation.z=-s.time*tau/60
   hatch.rotation.y=-room.opened*1.46
 }
}

function auditorium({scene,batch,block,pole,spot,lamp,sign,panel},v){
 const velvet='#ac2340',deep='#6e142e',gold='#e6ac58'
 for(const [kind,x,z] of v.solids)if(kind==='row'){
   for(let i=-2;i<=2;i++){
     const u=x+i*.786
     block('#301b25',u,.255,z,.617,.426,.427)
     block(velvet,u,.47,z-.027,.721,.168,.595)
     block(deep,u,.774,z+.239,.724,.857,.159,.0,.137)
     batch.add(ball,velvet,u,1.123,z+.292,.395,.216,.103)
     block(gold,u,1.06,z+.36,.153,.045,.019)
     for(const k of [-1,1])block(walnut,u+.36*k,.68,z,.077,.102,.583)
   }
 }
 block(walnut,0,.422,-6.04,13.61,.841,4.61)
 block(oak,0,.868,-6.04,13.61,.095,4.62)
 for(let i=-12;i<=12;i++){
   block('#492329',i*.526,.358,-3.695,.468,.511,.064)
   if(i%2===0)lamp(i*.491,.89,-3.653,.053)
 }
 block(brass,0,.782,-3.681,13.53,.042,.068)
 panel(0,2.934,-7.795,8.38,4,0,(c,w,h)=>{
   c.save();c.scale(1.09,1.264);c.translate(-w*.043,-h*.083);print(c,w,h,'mar');c.restore()
 },1024,512)
 const curtains=[]
 for(const k of [-1,1]){
   const cloth=new T.Group(),b=new Batch(cloth,Infinity)
   for(let j=0;j<29;j++){
     const x=k*(-4.31+(j+.5)*.177)
     b.add(tube,j%2?'#9c142b':'#c02b3b',x,3.211,.073*Math.sin(j),.177,4.56,.184)
     b.add(tube,gold,x,1.14,.073*Math.sin(j),.179,.053,.186)
   }
   b.flush();cloth.position.set(k*4.29,0,-4.722);curtains.push(cloth);scene.add(cloth)
   block('#351724',k*5.87,3.06,-4.95,1.842,6.14,1.144)
   for(const y of [1.01,1.238,4.825,5.08])block(gold,k*5.87,y,-4.357,2.07,.103,.288)
   for(let i=-3;i<=3;i++)block(oak,k*5.87+i*.186,2.982,-4.33,.092,3.451,.113)
   for(let j=0;j<5;j++){
     const z=-2.73+2.352*j
     block('#54222c',6.68*k,3.071,z,.211,6.14,.368)
     block(gold,6.561*k,2.27,z,.087,.789,.141)
     for(const u of [-1,1])lamp(6.441*k,2.153+.438*u,z,.142)
     if(j%2===1)spot(5.91*k,2.41,z,'#ffb35a',6,5)
   }
   for(let j=0;j<4;j++)block(gold,k*(5.2+j*.24),5.701,-4.03,.054,1.366,.169)
 }
 block(deep,0,5.603,-4.367,10.496,1.41,.452)
 for(let j=-3;j<=3;j++){
   batch.add(ball,'#c13440',j*1.427,5.196,-4.176,1.01,.653,.238)
   pole(iron,j*1.45,5.721,-1.103,.196,.521,.38)
 }
 sign('T E A T R E',0,5.593,-4.11,4.282,.55,0,'#742134','#ffe0a2')
 for(const z of [-2.204,.828,3.86,6.892]){
   block(walnut,0,6.299,z,13.6,.416,.382)
   for(let x=-5;x<=5;x+=2)lamp(x,6.06,z,.109)
 }
 block(iron,-2.55,.508,3.94,2.72,1.02,.91)
 block('#294355',-2.55,1.059,3.94,2.758,.095,.961,0,.125)
 for(let j=0;j<14;j++){
   const x=-3.73+j*.182
   block('#0d1b25',x,1.116,3.94,.054,.074,.496,0,.125)
   const z=3.831+.163*Math.sin(2.4*j)
   block(cream,x,1.174+(3.94-z)*.128,z,.102,.076,.094)
   block(['#2bcde0','#faaa38','#5dc491'][j%3],x,1.082,4.295,.116,.039,.096)
 }
 sign('LLUMS',-2.55,.664,4.418,1.32,.338)
 const lamps=[0x3eacff,0xffac31,0x33e885].map((c,i)=>spot((i-1)*3,3.633,-3.266,c,8,7))
 spot(1.38,3.655,4.776,'#ffcf99',18,7)
 return (room,s)=>{
   const t=room.opened*room.opened*(3-2*room.opened)
   for(const part of curtains)part.scale.x=1-t*.845
   lamps.forEach((lamp,i)=>{
     lamp.intensity=room.book.opened?20+12*Math.sin(s.t*2+i*1.7):room.book.cue?([2,0,1][room.book.cue-1]===i?85:0):8
   })
 }
}

function gallery({scene,batch,block,pole,spot,sign,lamp,picture},v){
 for(let j=0;j<7;j++){
   const z=-7.65+j*2.52
   block(walnut,0,4.217,z,12.3,.215,.287)
   for(const k of [-1,1]){
     block(oak,k*3.056,4.742,z,6.314,.137,.209,0,0,-.139*k)
     block(walnut,k*5.988,2.1,z,.23,4.24,.285)
     block(walnut,k*5.344,3.586,z,2.124,.142,.228,0,0,-k*.68)
     pole(iron,k*2.88,3.83,z,.017,.813);pole(teal,k*2.88,3.386,z,.278,.154)
     lamp(k*2.88,3.26,z,.138)
   }
 }
 for(let x=-6;x<=6;x+=.31)block('#c08a5a',x,5.186,0,.225,.093,16.5)
 const images=[['cima',0,-8.07,0],['poble',-5.973,-.67,pi/2],['mar',5.973,-.67,-pi/2]]
 const seals=[],prints=[]
 for(const [kind,x,z,a] of images){
   const print=picture(kind,x,2.215,z,2.899,a)
   const card=new T.Mesh(new T.PlaneGeometry(.428,.482),print.material)
   card.rotation.x=-pi/2
   card.position.set((prints.length-1)*.505,1.076,-2.16)
   scene.add(card);prints.push(card)
   const stamp=sign('✓',x+Math.sin(a)*.152,.716,z+Math.cos(a)*.152,.487,.487,a,teal)
   seals.push(stamp)
   spot(x*.78,3.31,z*.78,'#ffd688',9,5.6)
 }
 block(walnut,0,.451,-1.7,1.71,.902,2.32)
 block(cream,0,.951,-1.7,1.838,.113,2.403)
 sign('TRES TINTES',0,.591,-.514,1.39,.321)
 for(const [i,tint] of ['#e7a43a','#bd4836','#26938c'].entries()){
   const x=(i-1)*.505
   pole(iron,x,1.113,-1.38,.162,.225)
   pole(tint,x,1.231,-1.38,.139,.014)
   block(cream,x,1.033,-2.16,.481,.045,.749)
   block(tint,x,1.064,-2.16,.384,.011,.635)
 }
 sign('MOLL DEL RAÏM',-2.071,.613,4.152,2.49,.355,0,teal)
 for(const [kind,x,z,w] of v.solids)if(kind==='crates'){
   for(let j=0;j<2;j++)for(let row=0;row<2+j;row++){
     const px=x+(j-.5)*w/2
     for(let k=-1;k<=1;k++){
       block(k===0?walnut:oak,px,.205+row*.43+k*.118,z+.381,w/2-.022,.093,.046)
       block(oak,px,.205+row*.43+k*.118,z-.381,w/2-.022,.093,.046)
     }
     for(const side of [-1,1])block(walnut,px+side*(w*.25-.041),.199+row*.43,z,.057,.414,.775)
     block(oak,px,.027+row*.43,z,w/2-.047,.054,.775)
     for(let k=0;k<14;k++)batch.add(ball,k%2?'#592b51':'#7b415d',px+.274*Math.sin(k*7.1),.344+row*.43+.067*Math.sin(k),z+.235*Math.cos(k*5.63),.113,.13,.119)
   }
 }
 for(const k of [-1,1])for(const x of [3.15,4.67]){
   block(walnut,k*x,2.16,8.122,1.293,2.011,.088)
   block('#a5ccc4',k*x,2.16,8.058,1.103,1.837,.052)
   for(let j=-1;j<=1;j++)block(cream,k*x+.301*j,2.16,8.011,.044,1.886,.059)
   block(cream,k*x,2.333,8.007,1.193,.044,.059)
 }
 spot(-1.6,3.12,5.89,'#ffecbe',19,7)
 return room=>seals.forEach((s,i)=>s.visible=prints[i].visible=i<room.book.stamps)
}

// Follow the animated neck and chest joints, including gestures.
function costume(scene,host,id){
 const hat=host.hat=new T.Group(),uniform=host.uniform=new T.Group()
 hat.matrixAutoUpdate=uniform.matrixAutoUpdate=false
 scene.add(hat,uniform)
 const h=new Batch(hat,Infinity),u=new Batch(uniform,Infinity)
 if(id==='estacion'){
   host.shirt='#254f67'
   h.add(tube,iron,0,.249,0,.146,.075,.155)
   h.add(tube,'#bc3b2f',0,.23,0,.147,.027,.156)
   h.add(ball,iron,0,.218,-.141,.135,.015,.091)
   h.block(brass,0,.253,-.156,.064,.046,.017)
   u.block('#e24b37',0,.364,-.142,.044,.219,.026)
   for(const k of [-1,1])u.block(cream,k*.043,.424,-.142,.067,.088,.021,0,0,k*.52)
 }else if(id==='teatre'){
   host.shirt='#46425d'
   for(let j=0;j<20;j++){
     const t=(j+.5)*pi/20
     h.block('#282b36',.139*Math.cos(t),.1+.224*Math.sin(t),0,.017,.041,.046,0,0,t)
   }
   for(const k of [-1,1]){
     h.add(ball,iron,.128*k,.096,0,.048,.077,.071)
     h.add(ball,brass,.163*k,.096,0,.012,.046,.04)
   }
   h.block(iron,-.139,.062,-.104,.011,.012,.186)
   h.block(iron,-.094,.06,-.194,.098,.012,.012)
   h.add(ball,iron,-.048,.06,-.19,.023,.023,.02)
   for(const k of [-1,1])u.block(brass,k*.056,.373,-.157,.01,.231,.009,0,0,-k*.42)
 }else{
   host.shirt='#497779'
   h.add(ball,'#2e475b',.01,.244,.034,.176,.088,.166,0,0,.16)
   h.add(ball,walnut,0,.012,-.056,.089,.059,.089)
   h.add(ball,'#49302a',0,.06,-.124,.043,.012,.014)
   h.block('#ffac33',-.114,.146,.014,.011,.169,.012,0,.58)
   u.block(oak,0,.117,-.172,.337,.588,.043)
   for(const k of [-1,1])u.block(oak,k*.097,.445,-.165,.04,.162,.024,0,0,-k*.28)
   for(let j=0;j<4;j++)u.add(ball,['#448a91','#ee8235','#a93c4e',cream][j],.124*Math.sin(j*4),.065+.17*Math.cos(j),-.197,.023,.028,.004)
 }
 u.block(cream,.072,.258,-.202,.113,.067,.014)
 u.block(teal,.072,.277,-.211,.113,.019,.005)
 for(let j=0;j<2;j++)u.block(iron,.091,.249-.013*j,-.211,.053,.006,.003)
 h.flush();u.flush()
}

function build(v,models){
 const set=setDesign(v),{scene,batch}=set
 const animate=({estacion:hall,teatre:auditorium,moll:gallery})[v.id](set,v)
 batch.flush()
 const actors=crowd(scene,()=>0,models,()=>0,true)
 const host={p:v.host,a:pi,v:0,seed:v.seed,type:'local'}
 costume(scene,host,v.id)
 const cast={player:()=>cast.pos,traffic:[],people:[host],extras:[],event:''}
 const pin=new T.Mesh(new T.OctahedronGeometry(.144),new T.MeshBasicMaterial({color:new T.Color(1.7,1.18,.21)}))
 scene.add(pin)
 return (s,dt,camera,mode,orbit,lift,high)=>{
   const room=s.room,[x,z]=room.p
   const aim=s.culture.focus()
   pin.visible=!!aim&&!s.dialog
   if(aim){
     const [a,b]=aim[2]
     pin.position.set(a,aim[0]==='lights'?1.66:2.22,b)
     if(aim[0]==='exit')pin.position.z-=.46
     pin.scale.setScalar(clamp(dist(room.p,aim[2])*.194,.33,1))
     pin.rotation.y=s.t*1.6;pin.position.y+=.072*Math.sin(2.4*s.t)
   }
   // Frame the actual speaker. Let the player watch the cue and the
   // curtain even if they approached the mixing desk from the side.
   const showing=s.dialog?.at||room.show
   const lights=showing==='lights',locker=showing==='locker',prints=showing==='prints'
   const speaking=s.dialog?.at==='talk'||s.dialog?.at==='delivery'
   const aimAt=lights?[0,-5.77]:speaking?v.host:null
   const angle=aimAt?Math.atan2(aimAt[0]-x,z-aimAt[1]):s.angle+orbit
   const eye=1.628+.017*Math.sin(room.travel*5.23)
   let back=aimAt||locker||prints||mode===0?0:mode===1?2.54:4.46
   const vx=Math.sin(angle),vz=-Math.cos(angle)
   if(back){
     const [width,depth]=v.half
     for(const [coord,dir,bound] of [[x,vx,width],[z,vz,depth]]){
       if(Math.abs(dir)>.001)back=Math.min(back,(bound-.38+Math.sign(dir)*coord)/Math.abs(dir))
     }
   }
   back=Math.max(0,back)
   const follow=back>.66
   if(!follow)back=0
   camera.position.set(x-back*vx,follow?clamp((mode===1?2.1:3.74)+lift,1.36,set.height-1.42):eye,z-back*vz)
   const pitch=lights?eye+.101:speaking?eye-.056:follow?1.39:eye-clamp(.064+lift*.19,-.9,1.37)
   const range=follow?2.48:1
   camera.lookAt(x+vx*range,pitch,z+vz*range)
   if(locker){
     camera.position.set(3.84,1.643,-.92)
     camera.lookAt(5.51,1.194,-1.622)
   }else if(prints){
     camera.position.set(0,2.24,-1.71)
     camera.lookAt(0,1.09,-2.055)
   }
   const fov=(locker?48:prints?53:speaking?53:lights?68:follow?66:76)+(camera.aspect<1?prints?67:10:0)
   if(camera.fov!==fov||camera.near!==.031){
     camera.fov=fov;camera.near=.031;camera.updateProjectionMatrix()
   }
   cast.pos=room.p;cast.foot=follow;cast.angle=s.angle;cast.facing=s.facing;cast.speed=s.speed;cast.t=s.t;cast.rhythm=s.rhythm
   if(dist(room.p,v.host)<5)host.a=Math.atan2(x-v.host[0],v.host[1]-z)
   else host.a=pi
   actors(cast,dt,high)
   animate(room,s)
   return scene
 }
}
export function insideView(models){
 const sets=new Map()
 return (s,...args)=>{
   const {place}=s.room
   if(!sets.has(place.id))sets.set(place.id,build(place,models))
   return sets.get(place.id)(s,...args)
 }
}
