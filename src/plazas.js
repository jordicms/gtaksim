import * as T from 'three'
import {Batch,PI,box,label,texture,contactPatch} from './art.js'
import {paseo,stateAt} from './paseo.js'


// Four recessed panes. The texture covers only the glazing, leaving the tiled
// plinth, woodwork and handles in relief. One draw call for all the shops.
function glazing(scene){
 const map=texture((c,w,h)=>{
   function fill(color,...args){c.fillStyle=color;c.fillRect(...args)}
   const grad=c.createLinearGradient(0,0,0,h)
   grad.addColorStop(0,'#2b4240');grad.addColorStop(.54,'#95603c');grad.addColorStop(1,'#362f29')
   fill(grad,0,0,w,h)
   for(let i=0;i<4;i++){
     const x=256*i
     fill('#293f3c',x+8,78,242,391)
     for(let j=0;j<4;j++){
       const y=156+j*89
       for(let n=0;n<9;n++){
         const px=x+n*26+16,ht=27+((n*43+j*7)%23)
         const col=['#c46836','#bf9857','#6c8b73','#48715c','#cdb68d'][(i+n*3+j)%5]
         fill(col,px+5,y-ht,14,ht)
         fill(col,px+9,y-ht-14,6,16)
         fill('#f1d293',px+5,y-ht*.6,14,11)
       }
       fill('#6d3925',x,y,256,11);fill('#edb05c',x,y,256,3)
     }
     fill('#4b382d',x+126,0,4,91)
     c.fillStyle='#ffde8a';c.beginPath();c.arc(x+128,94,34,0,Math.PI*2);c.fill()
     c.fillStyle='#ae5b28';c.beginPath();c.arc(x+128,91,46,Math.PI,0);c.fill()
     fill('#342524',x,452,256,17)
     for(let j=0;j<8;j++)fill('#a96d45',x+2+32*j,473,29,229)
   }
   const shine=c.createLinearGradient(0,0,120,680)
   shine.addColorStop(0,'#86cded85');shine.addColorStop(.6,'#6497a764');shine.addColorStop(1,'#102b30a8')
   fill(shine,0,0,w,h)
   for(let i=0;i<6;i++){
      c.save();c.transform(1,0,-.52,1,0,0)
      fill('#ecffff1a',179+i*301,0,53,h);fill('#ecffff1f',239+i*301,0,9,h)
      c.restore()
   }
 },1024,704)
 const mat=new T.MeshLambertMaterial({map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.07})
 const geometry=new T.BufferGeometry(),vertices=[],uv=[]
 for(let i=0;i<4;i++){
   const x=(i-1.5)*.906,b=i===0||i===3?.605:.124
   for(const [a,d] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
     const y=b+(2.329-b)*d
     vertices.push(x+(a-.5)*.846,y,0)
     uv.push((i+a)/4,(y-.124)/2.205)
   }
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.computeVertexNormals()
 const panes=new T.InstancedMesh(geometry,mat,9)
 panes.receiveShadow=true
 panes.count=0;scene.add(panes)
 return panes
}

function blackboard(style){
 const map=texture((c,w,h)=>{
   const lines=[['Esmorzar','Torrada','Café amb llet','Suc natural'],['Gelats','Pistatxo','Llima','Orxata'],['Tapes','Braves','Tellines','Esgarraet']][style]
   c.fillStyle='#15312e';c.fillRect(0,0,w,h)
   c.strokeStyle='#d5cc9d';c.lineWidth=3;c.strokeRect(16,16,w-32,h-32)
   c.textAlign='center';c.fillStyle='#ffd38d';c.font='italic bold 76px Georgia';c.fillText(lines[0],256,122,415)
   c.fillRect(136,165,240,3)
   c.font='italic 52px Georgia';c.fillStyle='#f9efd6'
   lines.slice(1).forEach((line,i)=>c.fillText(line,256,269+i*94,413))
   for(let i=0;i<3;i++){
     c.beginPath()
     for(let j=0;j<=32;j++)c.lineTo(129+8*j,535+i*24+9*Math.sin(j*.39))
     c.stroke()
   }
 },512,640)
 const g=new T.PlaneGeometry(.608,.76)
 g.userData.finishMaterial=new T.MeshLambertMaterial({map})
 return g
}

export function plazas(scene,map,height,props,materials){
 const {sites,lights}=paseo(map),batch=new Batch(scene,64)
 const cream='#ffeccc',panes=glazing(scene),shadow=contactPatch()
 panes.material.onBeforeCompile=materials.shop
 for(const {pos,a,side:k,title,color,fabric,style} of sites){
   const rot=-a+k*PI/2,y=height(...pos(0,k*7.63))+.098
   function place(mesh,t,d,h,w=1,r=1,l=1,angle=rot,c=0xffffff){
     const [x,z]=pos(t,k*d)
     batch.add(mesh,c,x,y+h,z,w,r,l,angle)
   }
   function block(c,t,d,h,w,r,l){place(box,t,d,h,w,r,l,rot,c)}
   // Continuous terrace with transverse ceramic inlays.
   block('#dfc7a6',0,10.06,-.178,14.48,.35,8.06)
   for(let j=-9;j<=9;j++)block('#c7a984',j*.754,8.47,.001,.012,.008,4.87)
   for(let j=0;j<=6;j++)block('#c7a984',0,6.11+j*.754,0,14.24,.008,.012)
   for(const d of [6.24,10.05])block(color,0,d,.004,14.29,.012,.082)
   // The blackboard faces the road, clear of the walking line.
   const sign=style===1?-5.61:5.61
   block('#854d2c',sign,6.94,.665,.69,.848,.067)
   place(blackboard(style),sign,6.9,.665,1,1,1,rot+PI)
   for(const k of [-1,1]){
     block('#764023',sign+.302*k,6.94,.14,.064,.276,.063)
     block('#875330',sign+.302*k,7.035,.042,.08,.08,.374)
   }
   const top=style===1?3.89:6.7
   block(style===2?'#e79b6a':cream,0,12.515,top/2,12,top,3.055)
   block('#e8b28a',0,12.515,3.86,12.13,.14,3.25)
   block('#fef5d6',0,12.48,top+.025,12.3,.215,3.56)
   block(color,0,12.48,top+.18,12.24,.12,3.48)
   if(style!==1){
     // Roof terrace with a recessed parapet, timber pergola and clay planters.
     block(cream,0,11.21,top+.45,12,.51,.19)
     block('#f1cf9e',0,11.21,top+.74,12.09,.09,.26)
     const centre=style===2?2.54:-2.36
     for(const side of [-1,1]){
       block(cream,side*5.91,12.58,top+.45,.18,.51,2.88)
       for(const d of [11.65,13.58])block('#855330',centre+side*2.7,d,top+1.31,.14,2.27,.14)
       block('#976037',centre,12.61+side*.97,top+2.42,5.93,.16,.17)
       place(props.Agave,-centre+side*1.1,11.79,top+.24,.97,1.31,.97)
     }
     for(let i=-7;i<=7;i++)block('#b98047',centre+.405*i,12.58,top+2.55,.14,.15,2.88)
     if(style===2)block('#eee1bd',centre,12.58,top+2.65,5.83,.07,2.62)
   }
   if(style===1){
     for(const t of [-5.64,-1.88,1.88,5.64])block('#965530',t,11.31,5.08,.16,2.38,.16)
     for(const d of [11.28,13.49])block('#82502f',0,d,6.19,11.87,.204,.188)
     for(let j=-14;j<=14;j++)block('#c18951',j*.418,12.38,6.38,.17,.19,3.34)
     for(let j=-7;j<=7;j++)block(cream,j*.807,11.05,4.59,.061,1.07,.064)
     block(color,0,11.05,5.12,11.52,.087,.09)
     for(const t of [-4.6,4.6])place(props.Agave,t,11.86,4.15,1.15,1.15,1.15)
   }
   for(const t of [-4,0,4]){
     place(props.Fachada,t,10.88,0)
     const [wx,wz]=pos(t,k*10.611)
     panes.setMatrixAt(panes.count++,new T.Matrix4().makeRotationY(rot+PI).setPosition(wx,y,wz))
     if(style!==1){
       place(props.Balcon,t,10.964,3.84,1.08,1,1)
       block(color,t,10.85,6.476,3.76,.112,.54)
       if(style===2)for(const d of [-1.88,1.88])block(cream,t+d,10.93,5.26,.152,2.72,.35)
     }
     place(shadow,t,7.63,.016,3.52,1,1.98)
     place(props[style===2&&!t?'Coral':fabric],t,7.63,.011,1,1,1,rot+t*.072)
     const [x,z]=pos(t,k*10.47)
     const name=t===0?title:t*k<0?['CAFÉ','GELATS','TAPES'][style]:['CUINA','ORXATA','VINS'][style]
     label(scene,name,x,y+3.4,z,rot+PI,3.739,.594,color,cream)
   }
   for(const side of [-1,1]){
     place(shadow,side*6.65,7.45,.016,1.62,1,1.62)
     place(props.Agave,side*6.65,7.45,.009)
     place(props.Cipres,side*6.725,11.3,-.03,1.09,1.24,1.09)
     // A low stone surround closes the strip between adjacent garden walls.
     block('#dfc7a6',side*9.39,8.52,-.193,4.29,.35,4.57)
     block('#a28a69',side*9.39,7.89,-.013,1.86,.049,1.83)
     for(const edge of [-1,1]){
       block('#d3b797',side*9.39+edge*.95,7.89,.025,.10,.096,2)
       block('#d3b797',side*9.39,7.89+edge*.95,.025,1.8,.096,.10)
     }
     place(shadow,side*9.39,7.89,.018,2.77,1,2.68)
     place(props.Olivo,side*9.39,7.89,-.016,1.21,1.23,1.21,rot+side*1.72)
   }
 }
 const lamps=new T.InstancedMesh(new T.CircleGeometry(.134,20),
   new T.MeshBasicMaterial({toneMapped:false}),lights.length*6)
 const stamps=[],transform=new T.Object3D()
 lamps.name='Luces de paso'
 const paint=(pos,angle,t,d,w,l)=>{
   const [x,z]=pos(t,d)
   batch.block('#fffbec',x,height(x,z)+.032,z,w,.012,l,-angle)
 }
 for(const {pos,a,i} of lights){
   for(let j=-3;j<=3;j++)paint(pos,a,0,j*.9,.446,3.28)
   for(const k of [-1,1]){
     paint(pos,a,-k*3.35,k*1.48,2.77,.33)
     const [x,z]=pos(-k*2.39,k*3.98)
     const y=height(x,z)+.097,rot=(k===1?PI:0)-a
     batch.add(props.Semaforo,0xffffff,x,y,z,1,1,1,rot)
     transform.rotation.set(0,rot+PI,0)
     for(const [j,key] of ['red','amber','green'].entries()){
       const [px,pz]=pos(-k*2.738,k*3.98)
       transform.position.set(px,y+3.58-j*.38,pz)
       transform.updateMatrix()
       lamps.setMatrixAt(stamps.length,transform.matrix)
       stamps.push({i,key})
     }
   }
 }
 scene.add(lamps)
 batch.flush()
 const colors={red:'#ff3320',amber:'#ffb313',green:'#26ff89'}
 const active=new T.Color(),off=new T.Color('#1c2429')
 let last=''
 function update(t,light=1){
    panes.material.emissiveIntensity=.1+.83*(1-light)
    const phases=lights.map(l=>stateAt(l.i,t)),signature=phases.join()
    if(last===signature)return
    stamps.forEach(({i,key},j)=>lamps.setColorAt(j,phases[i]===key?active.set(colors[key]):off))
    lamps.instanceColor.needsUpdate=true
    last=signature
 }
 update(0)
 return update
}
