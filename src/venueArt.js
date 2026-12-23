import * as T from 'three'
import {Batch,ball,tube,texture} from './art.js'
import {random} from './geo.js'

export const cream='#f7e7c2',oak='#af693e',walnut='#643321',iron='#25343b',brass='#e5b969'
const tau=2*Math.PI

// Original screen-printed illustrations. The stage and the gallery share
// the same three inks without downloading images or fonts.
export function print(c,w,h,kind){
 const blue='#205071',sea='#2c9091',paper='#ffe9b7',rust='#c95d43',night='#143743'
 const rect=(color,...args)=>{c.fillStyle=color;c.fillRect(...args)}
 const disc=(color,x,y,r)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
 const polygon=(color,...pts)=>{
   c.fillStyle=color;c.beginPath()
   for(const p of pts)c.lineTo(...p)
   c.closePath();c.fill()
 }
 c.save();c.scale(w/800,h/900)
 rect(paper,0,0,800,900)
 c.save();c.beginPath();c.rect(25,25,750,767);c.clip()
 const coast=kind==='mar',town=kind==='poble'
 rect(coast?'#77bfbb':town?'#efa56d':'#edc781',0,0,800,800)
 disc('#ffdb85',550,225,129);disc('#fff0be',550,225,102)
 for(let i=0;i<6;i++)rect(paper,i%2?70:500,131+i*44,i%2?99+i*23:204+i*27,6)
 for(let layer=0;layer<3;layer++){
   const line=[]
   for(let x=0;x<=820;x+=20){
     const y=380+layer*90+81*Math.sin(x*.008+layer*1.6)+51*Math.sin(x*.014+1.4*layer)
     line.push([x,y-(!town&&!coast?97:0)])
   }
   polygon(['#d98c4e',sea,blue][layer],...line,[810,802],[0,802])
 }
 if(coast){
   rect(blue,0,493,800,320)
   for(let i=0;i<32;i++)rect(i%4?sea:paper,(i*211)%820-70,499+i*9,67+i*3,5+i%4)
   polygon(paper,[400,540],[495,375],[495,540])
   polygon(rust,[507,540],[507,410],[565,540])
   polygon(night,[365,557],[590,557],[551,584],[402,584])
   polygon('#e5b45e',[-50,586],[857,830],[-50,801])
   for(const [x,y] of [[120,233],[235,417]]){
     polygon(night,[x,794],[x+38,y],[x+30,y],[x-24,794])
     for(let i=0;i<8;i++){
       const a=i/8*tau
       polygon(night,[x+35,y],[x+107*Math.cos(a+.46),y+107*Math.sin(a+.46)],
          [x+201*Math.cos(a),y+146*Math.sin(a)+60])
     }
   }
 }else if(town){
   for(let i=0;i<8;i++){
     const x=i*109,y=481+(i%3)*49
     rect(i%2?paper:'#f7c28c',x,y,107,300)
     rect(rust,x-5,y-12,117,25)
     for(let j=0;j<3;j++)rect(night,x+14+j*28,y+43,18,44)
   }
   rect(paper,233,238,167,570);rect('#ca7346',371,238,41,588)
   for(const y of [224,352,397])rect(night,220,y,201,17)
   polygon(blue,[220,222],[314,97],[420,222])
   for(const x of [259,318]){disc(blue,x+17,280,17);rect(blue,x,280,34,41)}
   disc(night,310,469,42);disc(paper,310,469,32)
   rect(night,304,445,8,28);rect(night,310,465,20,7)
   polygon(rust,[326,783],[572,569],[811,776])
 }else{
   for(let i=0;i<20;i++){
     const x=i*51-64,y=688-122*Math.cos(i*.47)
     rect(night,x,y,12,243)
     disc(night,x,y-52,82);disc(i%3?sea:night,x+18,y-72,46)
   }
   polygon('#ecb154',[97,824],[250,680],[502,612],[380,564],[391,536],[558,606],[374,692],[312,825])
   rect(night,174,121,15,201);rect(night,130,157,101,15)
 }
 c.restore()
 c.fillStyle=night;c.font='bold 45px Arial';c.textAlign='center'
 c.fillText(coast?'L A   M A R':town?'E L   P O B L E':'E L   B A R T O L O',400,863)
 c.restore()
}

function floorMap(v){
 return texture((c,w,h)=>{
   const rng=random(273)
   const [x,z]=v.half,stage=v.id==='teatre',hall=v.id==='estacion'
   c.translate(w*.5,h*.5);c.scale(w/(2*x),h/(2*z))
   c.fillStyle=stage?'#682c25':hall?'#918675':'#90624d';c.fillRect(-x,-z,x*2,z*2)
   const gap=stage?.19:hall?.82:.55
   for(let j=-z;j<z;j+=gap)for(let i=-x;i<x;i+=stage?3.11:gap){
     c.fillStyle=stage?'hsl(21 45% '+(23+rng()*9)+'%)':
       hall?'hsl(39 34% '+(79+rng()*7)+'%)':'hsl(21 48% '+(48+rng()*13)+'%)'
     c.fillRect(i+.005,j+.007,(stage?3.11:gap)-.011,gap-.011)
   }
   c.fillStyle=stage?'#912631':hall?'#285456':'#ffe6c3'
   c.fillRect(-x+.52,-z+.52,2*x-1.04,.186);c.fillRect(-x+.52,z-.706,2*x-1.04,.186)
   for(const k of [-1,1]){
     c.fillRect(k*(x-.61)-.093,-z+.52,.186,2*z-1.04)
     if(hall)c.fillRect(1.63*k,-2.83,.084,z+2.83)
   }
   if(stage){
     c.fillRect(-1.16,-3.86,2.32,z+3.86)
     c.fillStyle='#d3a158'
     for(const k of [-1,1])for(const x of [.96,1.02])c.fillRect(k*x,-3.85,.024,z+3.85)
   }
   for(const [,a,b,w,d] of v.solids){
     c.save();c.translate(a,b);c.scale(w*.73+.12,d*.73+.12)
     const shade=c.createRadialGradient(0,0,.2,0,0,1.24)
     shade.addColorStop(0,'#1c130f96');shade.addColorStop(.58,'#29140a42');shade.addColorStop(1,'#29140a00')
     c.fillStyle=shade;c.fillRect(-1.3,-1.3,2.6,2.6);c.restore()
   }
   for(let i=0;i<15000;i++){
     c.fillStyle=i%2?'#ffffff19':'#230d0812'
     c.fillRect(x*(rng()*2-1),z*(rng()*2-1),stage?.21:.023,.012)
   }
 },1024)
}

export function setDesign(v){
 const scene=new T.Scene(),batch=new Batch(scene,Infinity)
 const [w,d]=v.half,theatre=v.id==='teatre',station=v.id==='estacion'
 const height=theatre?6.5:station?5.8:5.25
 const block=(...args)=>batch.block(...args)
 const pole=(color,x,y,z,r,h,rx=0,rz=0)=>batch.add(tube,color,x,y,z,r,h,r,0,rx,rz)
 const bulb=ball.clone()
 bulb.userData={}
 bulb.userData.finishMaterial=new T.MeshBasicMaterial({color:new T.Color(2.48,2.19,1.78)})
 const lamp=(x,y,z,r=.126)=>batch.add(bulb,'#ffecb3',x,y,z,r,r,r)
 function panel(x,y,z,width,height,angle,draw,pixels=512,rows=256){
   const map=texture(draw,pixels,rows)
   map.wrapS=map.wrapT=T.ClampToEdgeWrapping
   const mesh=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map}))
   mesh.position.set(x,y,z);mesh.rotation.y=angle;scene.add(mesh);return mesh
 }
 function sign(title,x,y,z,width,height,angle=0,bg=iron,fg=cream){
   return panel(x,y,z,width,height,angle,(c,a,b)=>{
     c.fillStyle=bg;c.fillRect(0,0,a,b);c.fillStyle=fg;c.textAlign='center'
     c.font='bold '+Math.round(.59*b)+'px Arial';c.textBaseline='middle'
     c.fillText(title,a/2,b*.529,a*.91)
   },512,Math.max(50,Math.round(512*height/width)))
 }
 function picture(kind,x,y,z,l,a=0){
   const h=l*1.125
   block(walnut,x,y,z,l+.23,h+.23,.113,a)
   const at=f=>[x+Math.sin(a)*f,y,z+Math.cos(a)*f]
   block(brass,...at(.06),l+.124,h+.124,.048,a)
   return panel(...at(.088),l,h,a,(c,w,h)=>print(c,w,h,kind),640,720)
 }
 const floor=new T.Mesh(new T.PlaneGeometry(2*w,2*d),new T.MeshStandardMaterial({map:floorMap(v),roughness:.71}))
 floor.receiveShadow=true;floor.rotation.x=-Math.PI/2;scene.add(floor)
 const wall=theatre?'#61242b':station?'#ead6af':'#f1deb6'
 const skirting=theatre?'#3d1c25':station?'#205256':oak
 for(const k of [-1,1]){
   block(wall,0,height/2,k*(d+.095),2*w+.2,height+.05,.19)
   block(wall,k*(w+.095),height/2,0,.19,height+.05,2*d+.2)
   block(skirting,0,.552,k*(d-.027),2*w,1.11,.059)
   block(skirting,k*(w-.027),.552,0,.059,1.11,2*d)
   for(const y of [.137,1.1,height-.28]){
     block(brass,0,y,k*(d-.072),2*w,.05,.106)
     block(brass,k*(w-.072),y,0,.106,.05,2*d)
   }
 }
 block(theatre?'#291b26':'#e6cca2',0,height+.06,0,w*2,.12,d*2)
 block(iron,0,1.428,d-.11,3.54,2.88,.124)
 for(const k of [-1,1]){
   block(theatre?'#824338':'#365864',.829*k,1.403,d-.181,1.58,2.696,.07)
   for(const x of [.37,1.22])block(theatre?walnut:'#7ba8a5',x*k,1.678,d-.243,.635,1.831,.077)
   pole(brass,.129*k,1.16,d-.306,.038,.783)
 }
 sign('SORTIDA',0,3.256,d-.162,1.902,.447,Math.PI,'#166452','#fffbcd')
 for(const [kind,x,z,width] of v.solids){
   if(kind==='plant'){
     pole('#ae5b3e',x,.387,z,.394,.772);pole(cream,x,.671,z,.409,.083)
     for(let i=0;i<18;i++)batch.add(ball,i%2?'#427247':'#5f874d',x+.27*Math.sin(i*2.7),1.08+i*.031,z+.27*Math.cos(i*2.7),.12,.62,.152,i*2.7,.53)
   }
   if(kind==='desk'){
     block(walnut,x,.499,z,width,.99,.662)
     for(let u=-width/2+.065;u<width/2;u+=.118)block(oak,x+u,.49,z+.344,.079,.94,.036)
     block(brass,x,.213,z+.365,width,.032,.031)
     block(cream,x,1.023,z,width+.092,.092,.8)
     block(iron,x-.81,1.315,z,.61,.41,.059)
     pole(iron,x-.81,1.199,z,.034,.287)
     for(let i=0;i<4;i++)block(i%2?cream:'#417677',x+.83,1.081+i*.025,z,.35,.024,.262,.031*i)
   }
 }
 const shade=new T.HemisphereLight(theatre?'#ffe6e4':'#fff6e5',theatre?'#f49274':'#efbc9a',theatre?.86:1.55)
 const key=new T.SpotLight('#fff0d6',theatre?29:51,16,1.244,.71,1.75)
 key.position.set(0,height-.42,1.3)
 key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.00015;key.shadow.normalBias=.019
 key.shadow.camera.near=.23
 scene.add(key,key.target,shade)
 function spot(x,y,z,c,intensity,r=8){
   const light=new T.PointLight(c,intensity,r,1.8)
   light.position.set(x,y,z);scene.add(light);return light
 }
 return {scene,batch,block,pole,lamp,panel,picture,sign,spot,height}
}
