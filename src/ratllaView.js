import {MeshPhongMaterial} from 'three'
import {box,tube,ball,label} from './art.js'
import {dist,random} from './geo.js'
import {endBassot} from './bassot.js'
import {blocks,cycleAt,curbAt,stopBay,inlandCurb,bays,fences,streets,sideRoad,parada,offset,fountains,square} from './ratlla.js'
import {beach,roundabout} from './senillar.js'

const white='#fbf5e5',iron='#2c3f41',blue='#18558e',sand='#d6b898',yellow='#ffd24e'
const cycleLeft=t=>cycleAt(t)-1.2,cycleRight=t=>cycleAt(t)+1.2
const atHeight=(height,[x,z],h)=>[x,height(x,z)+h,z]
function ground({at,height,crosses,asphalt,paving,elevated,paint,batch,place}){
 const b=(...args)=>place(box,...args)
 // All ribbons share row vertices. Constant-width quads would leave
 // triangles of bare ground where the cycle track skirts the shelter.
 for(const {a,b:end,z,near,side,wall} of blocks(crosses)){
   const band=(layer,left,right,h,c)=>{
     const v=(t,d)=>atHeight(height,at(t,typeof d==='number'?d:d(t)),h)
     layer.quad(v(a,left),v(end,left),v(end,right),v(a,right),c,(end-a)/6,1)
   }
   function curb(side,h){
     const vertex=(t,y)=>atHeight(height,at(t,side(t)),y)
     paving.quad(vertex(a,-.045),vertex(end,-.045),vertex(end,h),vertex(a,h),'#c6af92')
   }
   band(asphalt,inlandCurb,-1.7,.002,'#fefefe')
   band(asphalt,1.86,curbAt,.003,'#ffffff')
   if(!side){
     const h=near?.035:.11
     band(paving,-6.32,near?-5.23:inlandCurb,.11,'#e0cbbb')
     if(near)band(paving,-5.23,inlandCurb,h,'#c27960')
     band(paving,t=>inlandCurb(t)-.18,inlandCurb,h+.009,near?'#a5644f':'#e8dccb')
     curb(inlandCurb,h+.009)
     if(!near&&!stopBay(z)&&Math.floor(z/2)%2)band(paint,-2.14,-2.025,.023,white)
   }
   curb(curbAt,.119)
   band(paving,curbAt,cycleLeft,.105,near?'#c57b61':'#d7c8ae')
   band(paving,cycleLeft,cycleRight,.105,'#b76750')
   band(elevated,cycleRight,12.32,.125,'#ffffff')
   band(paving,t=>cycleRight(t)-.07,t=>cycleRight(t)+.05,.132,'#f0cfab')
   band(paving,t=>curbAt(t)-.09,t=>curbAt(t)+.09,.12,'#e1ceb8')
   if(!near){
     if(!stopBay(z))for(const d of [1.73,2.01])band(paint,d,d+.086,.024,white)
     if(Math.floor(z/2)%2===0)band(paint,t=>cycleAt(t)-.04,t=>cycleAt(t)+.04,.126,white)
   }else band(paving,cycleRight,t=>cycleRight(t)+.83,.142,'#c37960')
   // Connect the ends of the wall along a chord, including the inside
   // of the bend. The same normal offsets form the collision polygon.
   if(wall){
     const u=at(a,12.2),v=at(end,12.2)
     const x=(u[0]+v[0])/2,t=(u[1]+v[1])/2,y=height(x,t)
     const rot=Math.atan2(v[0]-u[0],v[1]-u[1]),l=dist(u,v)+.014
     batch.block(sand,x,y+.226,t,.36,.71,l,rot)
     batch.block('#f2dfbf',x,y+.6,t,.46,.089,l,rot)
   }
 }
 const rows=square(at)
 for(let i=1;i<rows.length;i++)for(let j=0;j<3;j++){
   const p=(r,k)=>atHeight(height,rows[r][k],.125)
   if(j===1){
     paving.quad(p(i-1,j),p(i,j),p(i,j+1),p(i-1,j+1),'#b76750')
     const mid=(r,o)=>atHeight(height,[rows[r][1][0]+1.2+o,rows[r][1][1]],.145)
     if(i%2===0)paint.quad(mid(i-1,-.04),mid(i,-.04),mid(i,.04),mid(i-1,.04),white)
   }else elevated.quad(p(i-1,j),p(i,j),p(i,j+1),p(i-1,j+1),'#ffffff')
 }
 for(const {z,d} of bays(crosses)){
   const t=z-2.51*Math.cos(at(z)[2])
   b(white,t,d,.027,2.07,.014,.105)
   for(const k of [-1,1])b(white,t,d+k*.99,.027,.093,.014,.58)
 }
 for(const z of crosses)if(z>endBassot){
   const far=cycleRight(z),red=z===3798.9||z===4090
   if(red)b('#ad584a',z,-.95,.031,6.43,.014,3.8)
   for(let d=-3.86;d<far-.12;d+=.748){
     const high=d>curbAt(z)-.16
     b(white,z,d,high?.138:.052,.41,.018,3.27)
   }
   for(const d of [-4.78,far+.45]){
     for(let i=-6;i<=6;i++)b('#dc906a',z+.224*i*Math.cos(at(z)[2]),d,d<0?.054:.159,.59,.018,.064)
   }
 }
}
function furnishings({at,height,place,spot,pine,palm,pole,plants,props,lights,shadow,crosses,sign}){
 const rng=random(292),b=(...args)=>place(box,...args)
 for(const {a,b:end,z,style} of fences()){
   const len=dist(at(a,-6.29),at(end,-6.29))+.035,d=-6.29
   const brick=style==='brick',rail=style==='rail'
   b(brick?'#a85e42':'#e8d9c1',z,d,.332,.26,.88,len)
   b(white,z,d,.79,.34,.1,len)
   b(brick?'#bf765a':white,a,d,.91,.33,1.99,.23)
   b('#e3d3b7',a,d,1.95,.4,.12,.32)
   if(style==='white'){
     for(let j=0;j<8;j++){
       const t=a+(j+.5)*(end-a)/8
       place(tube,white,t,d,1.137,.052,.57,.052)
       place(ball,'#ebdfce',t,d,1.04,.096,.167,.096)
     }
     b(white,z,d,1.448,.262,.13,len)
   }else if(rail){
     for(const y of [.91,1.83])b('#718586',z,d,y,.062,.054,len)
     for(let i=1;i<=9;i++)b('#657879',a+i*(end-a)/10,d,1.37,.054,.927,.038)
   }else{
     for(let i=0;i<6;i++)b(brick?'#ede7d7':'#79543f',z,d,.942+i*.159,.12,.12,len)
   }
   place(plants.Seto,brick?'#879e56':'#99b368',z,d-.97,1+rng()*.52,1.5,1.4+rng()*.65,len*.89)
   if(rng()<.13)spot(pine,z,-9,6.3+rng()*2.2)
 }
 for(const [z,name] of streets){
   pole(z+5.68,-4.56,3.32,.055,'#b3b0a7')
   sign(name,z+5.75,-4.56,3.02,1.89,.365)
   for(const k of [-1,1])for(const d of [-5.98,-4.49])place(props.Bolardo,'#536265',z+5.23*k,d,.12,.089,.71,.089)
 }
 for(let z=3686,i=0;z<4273;z+=11.18,i++){
   if(crosses.some(t=>Math.abs(t-z)<4.25)||Math.abs(z-parada)<13)continue
   const d=10.62
   place(shadow,0xffffff,z,d,.157,4,1,4)
   b('#9a8159',z,d,.138,1.57,.048,1.57)
   if(z>4036&&z<4125||i%11===7)spot(pine,z,d,6.8+1.6*rng())
   else spot(palm,z,d,6.79+rng()*2.14)
   if(i%2===0){
     place(props.Banco,0xffffff,z+2.01,d,.136,1,1,1,Math.PI/2)
     place(props.Papelera,0xffffff,z+3.46,d+.14,.129,1,1,1)
   }
 }
 for(let z=3688;z<4272;z+=22.36){
   if(crosses.some(t=>Math.abs(t-z)<3.15)||Math.abs(z-parada)<16)continue
   const d=cycleRight(z)+.27
   pole(z,d,4.52,.059);pole(z,d,.73,.121)
   for(let j=0;j<10;j++){
     const a=(j+.5)*Math.PI/10
     b(iron,z,d+.59*(1-Math.cos(a)),4.52+.59*Math.sin(a),.209,.083,.086,0,0,Math.PI/2-a)
   }
   place(ball,'#fffada',z,d+1.18,4.3,.185,.224,.185)
   place(tube,iron,z,d+1.18,4.51,.3,.11,.3)
   const light=([x,t],h)=>lights.push([x,height(x,t)+h,t])
   light(at(z,d+1.18),4.3)
   if(sideRoad(z+5)||Math.abs(z+5-3949)<13)continue
   pole(z+5,-4.51,6.63,.068,'#a2a9a7')
   b(iron,z+5,-4.13,6.58,.88,.14,.365)
   light(at(z+5,-3.93),6.5)
 }
 for(const [z,d] of fountains){
   b('#416361',z,d,.66,.29,1.07,.31)
   place(tube,'#bac5bf',z,d,1.19,.239,.095,.239)
   place(tube,iron,z,d-.159,1.293,.025,.165,.025)
   b('#9ba8a4',z,d-.105,1.356,.142,.037,.039)
   b('#85a8ae',z,d+.15,.67,.085,.29,.12)
 }
}

function shelter({at,local,place,props,letter}){
 const base=at(parada,5.43)
 const b=(...args)=>local(base,box,...args)
 const glass=box.clone()
 glass.userData={finishMaterial:new MeshPhongMaterial({transparent:true,opacity:.32,depthWrite:false,shininess:54})}
 for(const k of [-1,1]){
   for(const x of [-.76,.76])local(base,tube,blue,x,k*1.94,1.34,.052,2.52,.052)
   local(base,glass,'#70bacb',0,k*1.93,1.434,1.39,1.95,.016)
   for(const y of [.435,1.28,2.43])b(blue,0,k*1.94,y,1.58,.075,.05)
   for(let j=-6;j<=6;j++){
     b(blue,j*.139,k*2.08,2.959-.0099*j*j,.166,.128,.071,0,0,-.139*j)
   }
 }
 for(let j=-6;j<=6;j++)b(j%3?'#d8e6e3':'#94bdd2',j*.139,0,2.947-.0099*j*j,.16,.064,4.23,0,0,-.139*j)
 for(const x of [-.89,.89])b(blue,x,0,2.566,.098,.134,4.34)
 for(const y of [.435,1.28,2.43])b(blue,.76,0,y,.07,.07,4.18)
 local(base,glass,'#75a8be',.76,0,1.43,.017,1.95,3.8)
 for(const k of [-1,0,1]){
   b(iron,.429,k*1.4,.375,.31,.527,.089)
   b('#83979c',.455,k*1.4,.757,.45,.048,.045)
   b('#83979c',.246,k*1.4,.69,.045,.18,.045)
 }
 for(let i=0;i<4;i++)b('#bf9a66',.234+.128*i,0,.626,.12,.08,3.46)
 for(let i=0;i<3;i++)b('#a97e4a',.656,0,.863+i*.129,.062,.112,3.46)
 b(white,.683,.62,1.826,.058,1.06,1.1)
 letter('BUS',offset(base,.643,.62),2.164,.93,.266,-Math.PI/2)
 for(let i=0;i<6;i++)b(i%2?blue:'#7b9899',.647,.62,1.919-i*.095,.018,.036,.774)
 b(blue,0,2.088,2.409,1.78,.339,.082)
 letter('La Curva',offset(base,0,2.14),2.41,1.72,.319)
 local(base,tube,'#c7c6ba',-.81,3.53,1.72,.042,3.44,.042)
 b(blue,-.81,3.53,3.2,.69,.77,.086)
 letter('BUS',offset(base,-.81,3.58),3.201,.659,.413)
 local(base,props.Papelera,0xffffff,.75,-3.84,.12,1,1,1)
 for(let j=0;j<7;j++)for(const k of [-1,1]){
   place(box,yellow,3952+j*2.14+k*.535,2.855,.032,.096,.018,2.18,-k*.96)
 }
 // Painted letters are horizontal and face northbound drivers.
 const letters=['111101110101111','101101101101111','111100111001111']
 for(const [j,glyph] of letters.entries())for(let i=0;i<15;i++)if(glyph[i]==='1'){
   place(box,yellow,3965.9+Math.floor(i/3)*.255,.03+j*.61+i%3*.15,.038,.153,.02,.322)
 }
}
export function ratlla(view){
 const {at,height,batch,scene}=view
 // Use a single local frame per object. Placing the two ends of a
 // shelter independently on the road spline would skew its roof.
 const local=(origin,shape,c,dx,dz,y,w,h,l,rot=0,rx=0,rz=0)=>{
   const [x,t,a]=offset(origin,dx,dz)
   batch.add(shape,c,x,height(origin[0],origin[1])+y,t,w,h,l,a+rot,rx,rz)
 }
 const letter=(text,[x,t,a=0],y,w,h,rot=0,bg=blue,fg=white)=>label(scene,text,x,height(x,t)+y,t,a+rot,w,h,bg,fg)
 const sign=(text,z,d,...args)=>letter(text,at(z,d),...args)
 const frame={...view,local,letter,sign}
 ground(frame)
 furnishings(frame)
 shelter(frame)
 beach(frame)
 roundabout(frame)
}
