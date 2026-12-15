import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {visits} from './visits.js'
import {random} from './geo.js'
const PI=Math.PI, cream='#f7e9ca',milk='#fff8e9',ochre='#d89961',tile='#b55335',iron='#293f43',glass='#244352',sky='#74969b',wood='#714334',stone='#c8ad87'
const bellTower=[-6.06,18.96,8.93],handShape=new T.BoxGeometry()
export function model(id,liveClock=false){
 const parts=[],rng=random(67+id),finishes=[]
 function put(g,c,x,y,z,ry=0,rx=0,rz=0){
  if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
  finishes.push([g.attributes.position.count,c===sky||c===glass?1:c===tile?2:c===wood?3:c==='#cf9065'?4:c===iron?6:id===0||c===stone?5:0])
  g.deleteAttribute('uv')
  const a=new Float32Array(g.attributes.position.count*3),color=new T.Color(c)
  for(let i=0;i<a.length;i+=3)color.toArray(a,i)
  g.setAttribute('color',new T.BufferAttribute(a,3))
  g.rotateZ(rz);g.rotateX(rx);g.rotateY(ry);g.translate(x,y,z);parts.push(g)
 }
 const b=(c,x,y,z,w,h,d,...rot)=>put(new T.BoxGeometry(w,h,d),c,x,y,z,...rot)
 const cyl=(c,x,y,z,r,h,rt=r,n=16,...rot)=>put(new T.CylinderGeometry(rt,r,h,n),c,x,y,z,...rot)
 function windowAt(x,y,z,w=1.5,h=2.2,shutters=false){
  b(cream,x,y,z,w+.28,h+.3,.2);b(wood,x,y,z+.12,w+.06,h+.07,.11)
  b(rng()<.45?glass:sky,x,y,z+.184,w-.12,h-.12,.04)
  b(milk,x,y,z+.21,.06,h,.055);b(milk,x,y+h*.22,z+.21,w,.07,.055)
  b(milk,x,y-h/2-.06,z+.1,w+.42,.12,.43)
  if(shutters)for(const s of [-1,1]){
   const u=x+s*(w*.73+.09)
   b('#426158',u,y,z+.09,w*.44,h,.12)
   for(let j=1;j<11;j++)b('#567665',u,y+(j/11-.5)*h,z+.16,w*.41,.044,.05)
  }
 }
 function column(x,z,h,y=0,r=.19){
  cyl(milk,x,h/2+y,z,r,h,r*.88,12)
  for(const a of [.13,h-.13])b(cream,x,y+a,z,r*2.7,.26,r*2.7)
  cyl(cream,x,h-.35+y,z,r*1.23,.14)
 }
 function arch(x,y,z,r,c){
  const n=19
  for(let i=0;i<n;i++){
   const a=(i+.5)*PI/n
   b(i===9?milk:c,x+Math.cos(a)*r,y+Math.sin(a)*r,z,i===9?.42:.28,r*PI/n+.04,.46,0,0,a)
  }
 }
 function rail(x,y,z,w,c=iron){
  for(const h of [.14,1])b(c,x,y+h,z,w,.071,.079)
  const n=Math.ceil(w/.33)
  for(let i=0;i<=n;i++)b(c,x+w*(i/n-.5),y+.52,z,i%6?.034:.082,1.02,.054)
 }
 function roof(x,y,z,w,d,h=1.95){
  const g=new T.CylinderGeometry(.13,1,h,4)
  g.rotateY(PI/4);g.scale(w/Math.SQRT2,1,d/Math.SQRT2)
  put(g,tile,x,y+h/2,z)
  b(cream,x,y-.12,z,w,.26,d)
  for(const s of [-1,1])b('#ce7147',x,y+.05,z+d*.496*s,w,.13,.15)
 }
 function gate(x,z,w,h){
  b(stone,x,h*.5,z,w+.56,h+.36,.26);b(wood,x,h*.5,z+.19,w,h,.15)
  for(let i=0;i<8;i++)b('#583323',x+w*(i/8-.5),h*.5,z+.28,.048,h,.065)
  for(const s of [-1,1])for(const a of [.32,.72])b('#81573d',x+s*w*.25,a*h,z+.29,w*.42,h*.32,.08)
 }
 if(id===0){
  b('#968065',0,5.9,0,10.7,12.05,10.7)
  for(let k=0;k<4;k++){
   let a=k*PI/2
   for(let j=0;j<29;j++)for(let u=-5.4;u<5.37;){
    const w=Math.min(5.4-u,.37+rng()*.91),m=u+w/2
    b(['#b59872','#c4a683','#af9471','#a68a67','#d2b798'][Math.floor(rng()*5)],m*Math.cos(a)+5.36*Math.sin(a),.2+j*.398,5.36*Math.cos(a)-m*Math.sin(a),Math.max(.01,w-.018),.374,.05+rng()*.086,a)
    u+=w
   }
   for(let j=0;j<21;j++)b(j%2?'#dbc29b':'#cdb08a',5.09*(Math.cos(a)+Math.sin(a)),.28+j*.55,5.09*(Math.cos(a)-Math.sin(a)),.76,.53,.76,a)
  }
  for(let i=0;i<4;i++)b(i%2?stone:'#a88c68',0,11.4+i*.18,0,10.95+i*.21,.19,10.95+i*.21)
  b(stone,0,12.42,0,11.1,.98,11.1)
  for(const s of [-1,1]){
   cyl(stone,5.1,10.96,s*5.1,.38,1.86,1.22)
   cyl('#d5b58c',5.1,12.83,s*5.1,1.24,2.1)
   cyl('#a8805c',5.1,14.22,s*5.1,1.31,.84,.18)
   for(const k of [-1,1])b('#392f27',5.1,12.95,s*5.1+k*1.23,.17,.62,.045)
   b(iron,s*2.4,8.35,5.47,.27,1.15,.1);b(iron,-5.47,6.6,s*2.4,.11,.93,.29)
  }
  gate(0,5.47,1.82,2.94);arch(0,2.9,5.54,1.09,stone)
  b(wood,-5.47,1.81,0,.1,3.62,2.22)
  for(let i=0;i<11;i++)b('#452c23',-5.533,1.8,i*.21-1.05,.05,3.62,.023)
  for(const h of [.65,2.96])b(iron,-5.56,h,0,.056,.127,2.29)
  for(const s of [-1,1])for(let i=0;i<8;i++)b(cream,-5.51,.225+i*.46,s*1.29,.34,.437,.34)
  for(let i=0;i<6;i++)b(stone,-5.53,3.87,(i-2.5)*.51,.49,.5,.5)
 }else if(id===1){
  for(let i=0;i<2;i++){
   const y=i*3.35,r=i?4.7:6.25
   b(milk,0,y+1.62,-2,2*r,3.37,14)
   cyl(milk,0,y+1.62,5,r,3.37,r,40)
   cyl(cream,0,y+3.32,5,r+.48,.24,r+.48,40)
   b(cream,0,y+3.32,-2,r*2+.96,.24,14)
   for(let j=-4;j<=4;j++){
    const a=j*.34
    b('#274556',r*Math.sin(a),y+1.89,5+r*Math.cos(a),r*.29,1.47,.22,a)
   }
   for(let j=-21;j<=21;j++){
    let a=j*PI/42
    for(let k=0;k<2;k++)b(iron,Math.sin(a)*(r+.26),y+3.77+k*.42,5+Math.cos(a)*(r+.26),.55,.055,.064,a)
    if(j%2===0)cyl(iron,Math.sin(a)*(r+.26),y+3.81,5+Math.cos(a)*(r+.26),.029,.89)
   }
  }
  cyl(milk,-1,7.23,-4,.59,2.51);cyl(iron,-1,8.47,-4,.63,.24)
 }else if(id===2){
  b('#edba81',0,2.55,-1.7,12.4,5.35,14.9)
  roof(0,5.29,-1.7,13.3,15.8,2.4)
  b(ochre,1,6.6,-1,4.35,2.9,4.56);roof(1,8.15,-1,5,5,1.02);windowAt(1,7,1.3,1,.97)
  b(cream,0,.24,7.15,13,.5,4.6)
  for(let j=-3;j<=3;j++)column(j*2.03,8.81,4.25,.4)
  for(const s of [-1,1])windowAt(s*3.58,2.52,5.85,1.67,2.75,true)
  gate(0,5.85,1.66,3.6);roof(0,4.84,7.3,13.52,4.55,.91)
  for(let i=0;i<3;i++)b(stone,0,.08+i*.15,9.94-i*.3,5,.16,.48)
 }else if(id===3){
  b('#f0b987',0,3.48,-3,24,7.1,17.8);roof(0,7.14,-3,25.4,19.1,2.52)
  b('#e4b583',0,2,7.1,25,4,5.8)
  for(let j=-3;j<=3;j++){
   windowAt(j*3,5.48,5.97,1.39,2.36,true)
   if(Math.abs(j)<3){
    b('#483d35',j*3,1.5,10.04,2.75,3.02,.15)
    arch(j*3,2.36,10.17,1.43,cream)
    column(j*3-1.5,10.15,2.4);column(j*3+1.5,10.15,2.4)
   }
  }
  b(cream,0,4.09,7.7,25,.32,6);rail(0,4.2,10.46,18)
  for(const s of [-1,1]){
   const x=s*10.4
   b('#e7a776',x,5.31,6.5,6.2,10.8,6.58)
   for(const y of [1.71,5.23,8.66]){
    for(const k of [-1,1])windowAt(x+k*1.24,y,9.86,1.04,2.12)
    b(cream,x,y+1.68,6.55,6.5,.23,6.98)
   }
   for(const k of [-1,1])b(cream,x+k*2.92,5.41,9.83,.38,10.6,.24)
   roof(x,10.77,6.56,7.33,7.4,2.28)
   for(const k of [-1,1])cyl(milk,x+3.03*k,11.24,9.67,.17,1.24,.08)
  }
  for(let i=0;i<4;i++)b(stone,0,.07+i*.13,11.66-i*.34,7,.14,.46)
 }else if(id===4){
  b(milk,0,6.46,-5,18.3,13.1,32);b(cream,0,3.29,-18.5,19,6.64,13)
  for(let j=0;j<4;j++){
   let y=j*3.2
   for(let i=-2;i<=2;i++)windowAt(i*3.44,y+1.55,11.04,2.61,2.52)
   for(let k=-4;k<=4;k++)for(let s of [-1,1]){
    b(glass,9.17*s,y+1.59,k*3.35-4,.16,2.4,2.55)
    b(cream,9.3*s,y+1.59,k*3.35-4,.14,2.4,.08)
   }
   b(milk,0,y+.04,12.35,20,.26,3.1)
   if(j)rail(0,y+.16,13.8,20)
   for(const s of [-1,1]){
    b(milk,s*10.13,y,-5,2.28,.25,32)
    b('#628287',s*11.16,y+.58,-5,.083,.9,32)
    b(milk,s*11.16,y+1.1,-5,.086,.084,32)
   }
  }
  b(cream,0,13,-5,22,.45,38);b(milk,-3,14.4,-5,7,3,7)
  b('#f7efe0',0,3.15,16,22,.33,9.55)
  for(let i=-4;i<=4;i++)column(i*2.55,20,3.16,0,.105)
  b('#14676e',0,3.61,20.72,22,.8,.15)
  for(let j=-3;j<=3;j++){
   cyl(wood,j*2.8,.47,17,.084,.95);cyl(cream,j*2.8,.95,17,.7,.089)
  }
 }else{
  const brick='#cf9065',trim='#eac49f',slate='#234f86'
  b(brick,0,5.22,0,16.3,10.65,24.5)
  b('#d7996d',0,10.34,0,10.8,5.1,24.4)
  for(const side of [-1,1]){
   b(stone,side*8.15,.62,0,.24,1.32,24.67)
   b(tile,side*2.87,13.4,0,6.1,.31,25,0,0,-side*.31)
   b(tile,side*6.86,10.77,0,3.28,.27,25,0,0,-side*.31)
   b(trim,side*8.19,10.24,0,.53,.42,24.95)
   for(let j=-3;j<=3;j++){
    const v=j*3.94
    b('#deaa80',side*8.11,5.26,v,.46,10.34,.58)
    b(trim,side*8.16,9.76,v,.61,.41,.81)
    if(j===3)continue
    b(trim,side*8.16,7.42,v+1.97,.25,2.38,1.62)
    b(glass,side*8.31,7.42,v+1.97,.07,2.06,1.28)
    b(stone,side*8.36,7.42,v+1.97,.08,2.06,.08)
   }
  }
  for(const s of [-1,1]){
   b(trim,s*8,5.07,-12.24,.42,10.41,.4)
   b(stone,0,.62,s*12.23,16.43,1.31,.28)
   b(trim,0,10.22,s*12.23,16.6,.38,.48)
   b(tile,2.72*s,13.69,-12.18,5.82,.38,.57,0,0,-s*.31)
  }
  // Blue ceramic dome, drum, lantern and glazed ribs.
  cyl(brick,0,14.31,-5.75,4.89,3.48,4.89,16)
  for(const h of [13.23,15.76,16.13])cyl(trim,0,h,-5.75,5.09,.23,5.09,16)
  for(let i=0;i<32;i++){
   const a=PI*i/16
   put(new T.SphereGeometry(4.93,4,14,a,PI/16,0,PI/2),i%2?slate:'#315f9a',0,16.22,-5.75)
   if(i%2===0){
    put(new T.TorusGeometry(4.94,.063,5,18,PI/2),cream,0,16.22,-5.75,PI-a)
    b(trim,4.84*Math.sin(a),14.71,-5.75+4.84*Math.cos(a),.28,1.93,.32,a)
   }
  }
  for(const [y,r,h,c] of [[21.16,.71,.37,trim],[21.73,.42,.98,ochre],[22.31,.55,.26,cream],[22.85,.068,1.12,iron]])cyl(c,0,y,-5.75,r,h)
  b(iron,0,23.08,-5.75,.65,.085,.085)
  b(brick,0,7,12.35,16,14,.67)
  for(const [y,h] of [[4.41,8.42],[11.52,4.6]]){
   for(const x of [-7.4,-3.15,3.15,7.4]){
    b(trim,x,y,12.89,.8,h,.55)
    for(const u of [-1,1])b(milk,x,y+u*(h/2-.23),12.97,1.12,.43,.85)
   }
   for(let i=0;i<3;i++)b(i===1?stone:cream,0,y+h/2+i*.18,12.7,16.6+i*.35,.22,1.2+i*.24)
  }
  const ped=new T.Shape();ped.moveTo(-8.6,14);ped.lineTo(8.6,14);ped.lineTo(0,17.1);ped.closePath()
  put(new T.ExtrudeGeometry(ped,{depth:.67,bevelEnabled:false}),'#e9bf90',0,0,12.3)
  for(const s of [-1,1])b(milk,4.32*s,15.56,12.8,9.46,.44,1.54,0,0,-s*.349)
  gate(0,12.81,3.35,5.32);arch(0,5.29,13.02,1.94,cream);windowAt(0,11.58,12.78,2.01,2.6)
  b(iron,0,18,12.64,.15,2.01,.16);b(iron,0,18.25,12.64,1,.15,.16)
  const [x,,z]=bellTower
  b('#d99e6e',x,10.11,z,4.51,20.36,4.51)
  for(let y of [10.38,14.4,17.69,20.23,24.25,24.72])b(trim,x,y,z,5.06,.33,5.06)
  b(brick,x,22.17,z,4.38,4,4.38)
  for(let j=0;j<4;j++){
   const a=j*PI/2,u=Math.sin(a),v=Math.cos(a)
   const face=(c,dx,y,d,w,h,l)=>b(c,x+d*u+dx*v,y,z+d*v-dx*u,w,h,l,a)
   face(iron,0,21.68,2.21,1.65,2.05,.08)
   cyl(iron,x+2.21*u,22.7,z+2.21*v,.825,.08,.825,24,a,PI/2)
   for(const k of [-1,1])face(trim,k*1.78,22.21,2.23,.37,3.87,.33)
   for(const [c,r,d] of [[iron,1.13,2.26],[milk,1.01,2.33]])cyl(c,x+u*d,18.96,z+v*d,r,.096,r,32,a,PI/2)
   for(let i=0;i<12;i++)face(iron,.85*Math.sin(i*PI/6),18.96+.85*Math.cos(i*PI/6),2.394,.082,.14,.034)
   if(!liveClock){
     face(iron,0,19.29,2.43,.075,.68,.038)
     face(iron,.23,18.96,2.43,.56,.09,.04)
   }
  }
  cyl(brick,x,25.89,z,1.85,2.24,1.64,8)
  cyl(slate,x,28,z,2.12,2.31,.13,8)
  cyl(iron,x,29.4,z,.075,1.45)

 }
 const g=mergeGeometries(parts)
 for(const p of parts)p.dispose()
 const m=new T.Mesh(g,new T.MeshStandardMaterial({roughness:.82,vertexColors:true}))
 const codes=new Float32Array(g.attributes.position.count)
 let offset=0
 for(const [count,kind] of finishes){codes.fill(kind,offset,offset+count);offset+=count}
 g.setAttribute('finishId',new T.BufferAttribute(codes,1))
 m.name=visits[id][0];m.receiveShadow=m.castShadow=true
 return m
}
// One instanced draw for the eight hands. Only update when the HUD minute
// changes, including when a jump loads the church with the day already set.
export function clockHands(x,y,z,rotation){
 const hands=new T.InstancedMesh(handShape,new T.MeshLambertMaterial({color:iron}),8)
 hands.name='Rellotge de Sant Tomàs'
 const origin=new T.Vector3(...bellTower).applyAxisAngle(new T.Vector3(0,1,0),rotation).add(new T.Vector3(x,y,z))
 const pose=new T.Object3D()
 let last=-1
 function setMinute(time){
   const minute=Math.floor(time)%720
   if(last===minute)return
   last=minute
   for(let j=0;j<4;j++)for(let k=0;k<2;k++){
     const angle=2*PI*minute/(k?60:720)
     pose.rotation.set(0,rotation+j*PI/2,-angle,'YXZ')
     pose.position.copy(origin)
     pose.translateZ(k?2.48:2.43)
     pose.translateY(k?.337:.216)
     pose.scale.set(k?.076:.098,k?.76:.53,.036)
     pose.updateMatrix()
     hands.setMatrixAt(j*2+k,pose.matrix)
   }
   hands.instanceMatrix.needsUpdate=true
 }
 setMinute(0)
 return {hands,setMinute}
}

export function landmarks(root,cx,cz,size,height,materials){
 visits.forEach(([, [x,z],a],i)=>{
  if(x>=cx&&x<cx+size&&z>=cz&&z<cz+size){
   const m=model(i,i===5)
   if(i===5){
     const {hands,setMinute}=clockHands(x,height(x,z),z,a)
     root.add(hands);root.userData.setMinute=setMinute
   }
   if(materials)m.material.onBeforeCompile=materials.monument
   m.geometry.rotateY(a).translate(x,height(x,z),z)
   root.add(m)
  }
 })
}
