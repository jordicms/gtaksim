import {MeshPhongMaterial,Color} from 'three'
import {box,tube,ball,label,painting} from './art.js'
import {offset} from './ratlla.js'

// En el paseo del sur los bancos son de tubo gris y las papeleras, negras (noviembre
// de 2024). Es el mismo mueble: el tinte apaga la madera sin cambiarle la forma.
export const acero=new Color(.54,1.07,2.15),chapa=new Color(.1,.13,.2)
const white='#fbf5e5',iron='#2c3f41',blue='#18558e',yellow='#ffd24e'
export function streetFrame(view){
 const {at,height,batch,scene}=view
 // Use a single local frame per object. Placing the two ends of a
 // shelter independently on the road spline would skew its roof.
 const local=(origin,shape,c,dx,dz,y,w,h,l,rot=0,rx=0,rz=0)=>{
   const [x,t,a]=offset(origin,dx,dz)
   batch.add(shape,c,x,height(origin[0],origin[1])+y,t,w,h,l,a+rot,rx,rz)
 }
 const letter=(text,[x,t,a=0],y,w,h,rot=0,bg=blue,fg=white)=>label(scene,text,x,height(x,t)+y,t,a+rot,w,h,bg,fg)
 const sign=(text,z,d,...args)=>letter(text,at(z,d),...args)
 const glass=box.clone()
 glass.userData={finishMaterial:new MeshPhongMaterial({transparent:true,opacity:.32,depthWrite:false,shininess:54})}
 const paintedWall=(...args)=>painting(scene,...args)
 return {...view,local,letter,sign,glass,paintedWall}
}

export function cafeSet(local,p,top,seat,frame,gap=.573,open=false){
 const b=(...args)=>local(p,box,...args)
 b(top,0,0,.739,.711,.074,.71)
 b(seat,0,0,.408,.081,.701,.08)
 b(frame,0,0,.067,.403,.061,.41)
 for(const k of [-1,1]){
   b(seat,k*gap,0,.416,.392,.054,.394)
   if(open){
     // Moulded terrace chair. Leave room under the seat and between
     // the slats so the legs and shoulders of a diner show through.
     for(const side of [-1,1]){
       for(const end of [-1,1])b(seat,k*(gap+end*.167),side*.167,.211,.041,.421,.042,0,0,k*end*.121)
       b(seat,k*(gap+.191),side*.175,.658,.044,.481,.047,0,0,-k*.152)
       b(seat,k*(gap-.097),side*.184,.548,.036,.204,.039)
       b(seat,k*(gap+.052),side*.186,.653,.313,.036,.047)
     }
     for(const z of [-.079,0,.079])b(seat,k*(gap+.21),z,.747,.027,.257,.049,0,0,-k*.152)
     b(seat,k*(gap+.227),0,.878,.044,.071,.382,0,0,-k*.152)
     continue
   }
   b(frame,k*(gap+.144),0,.671,.049,.366,.382)
   for(let j of [-1,1])b(seat,k*(gap-.043),j*.171,.209,.366,.405,.036)
 }
}

export function crossingSign({place,pole},z,off){
  const b=(...args)=>place(box,...args),ink='#29393d'
  pole(z+1.9,off,2.91)
  b(blue,z+1.9,off,2.62,.76,.76,.07)
  // Por detrás la chapa va sin pintar.
  b('#9ea4a6',z+1.858,off,2.62,.76,.76,.02)
  for(let i=0;i<10;i++)b(white,z+1.94,off,2.36+i*.055,.64-i*.061,.058,.02)
  place(ball,ink,z+1.96,off,2.66,.047,.048,.025)
  for(const s of [-1,1]){
   b(ink,z+1.97,off+.059*s,2.46,.036,.16,.026,0,0,s*.65)
   b(ink,z+1.97,off+.055*s,2.57,.034,.14,.026,0,0,s*1.03)
  }
  b(ink,z+1.97,off,2.57,.064,.149,.025)
 }

export function curvedLight({at,height,place,pole,lights},z,d){
 const b=(...args)=>place(box,...args)
   pole(z,d,4.52,.059);pole(z,d,.73,.121)
   for(let j=0;j<10;j++){
     const a=(j+.5)*Math.PI/10
     b(iron,z,d+.59*(1-Math.cos(a)),4.52+.59*Math.sin(a),.209,.083,.086,0,0,Math.PI/2-a)
   }
   place(ball,'#fffada',z,d+1.18,4.3,.185,.224,.185)
   place(tube,iron,z,d+1.18,4.51,.3,.11,.3)
   const light=([x,t],h)=>lights.push([x,height(x,t)+h,t])
   light(at(z,d+1.18),4.3)
}

export function waterTap({place},z,d){
 const b=(...args)=>place(box,...args)
   b('#416361',z,d,.66,.29,1.07,.31)
   place(tube,'#bac5bf',z,d,1.19,.239,.095,.239)
   place(tube,iron,z,d-.159,1.293,.025,.165,.025)
   b('#9ba8a4',z,d-.105,1.356,.142,.037,.039)
   b('#85a8ae',z,d+.15,.67,.085,.29,.12)
}

export function archedShelter({local,props,letter,glass},base,name){
 const b=(...args)=>local(base,box,...args)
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
 letter(name,offset(base,0,2.14),2.41,1.72,.319)
 local(base,tube,'#c7c6ba',-.81,3.53,1.72,.042,3.44,.042)
 b(blue,-.81,3.53,3.2,.69,.77,.086)
 letter('BUS',offset(base,-.81,3.58),3.201,.659,.413)
 local(base,props.Papelera,0xffffff,.75,-3.84,.12,1,1,1)
}
export function busPaint({place},z,side=1,d=0){
 // Orient the painted letters towards the approaching bus.
 const letters=['111101110101111','101101101101111','111100111001111']
 for(const [j,glyph] of letters.entries())for(let i=0;i<15;i++)if(glyph[i]==='1'){
   place(box,yellow,z+side*Math.floor(i/3)*.255,d+side*(.03+j*.61+i%3*.15),.038,.153,.02,.322)
 }
}
