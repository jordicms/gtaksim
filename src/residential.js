import * as T from 'three'
import {Batch,Surface,box,seto,ball,tube,texture,grain,contactPatch,label,PI} from './art.js'
import {tapia75,access,dropped,junctions,lo,hi,returns} from './survey.js'
import {random} from './geo.js'
import {medidoDSur} from './parcelasD/sur/ferrandis.js'
import {planar} from './materials.js'
import {streetFinish} from './pbr.js'
import {materialDeCopa} from './flora/follaje.js'

function crossingSign(){
 const map=texture((c,w)=>{
   c.fillStyle='#fffcf0';c.fillRect(0,0,w,w);c.fillStyle='#19508a';c.fillRect(7,7,242,242)
   c.fillStyle='#fffef4';c.beginPath();c.moveTo(128,18);c.lineTo(22,225);c.lineTo(234,225);c.fill()
   c.fillStyle=c.strokeStyle='#1b2531'
   for(let i=0;i<5;i++)c.fillRect(52+32*i,202,18,14)
   c.beginPath();c.arc(141,90,13,0,PI*2);c.fill()
   c.lineWidth=13;c.lineCap='round'
   for(const path of [[[137,112],[121,150],[96,191]],[[123,151],[159,190]],[[105,114],[132,117],[153,147]]]){
     c.beginPath();for(const p of path)c.lineTo(...p);c.stroke()
   }
 },256)
 const g=new T.PlaneGeometry(.71,.71)
 g.userData.finishMaterial=new T.MeshStandardMaterial({map,roughness:.48,side:T.DoubleSide})
 return g
}

export function residential({scene,street,built,height,props,plants,pave,lights,materials}){
 const {pos,angle,runs,marks}=street,b=new Batch(scene,102),rng=random(109)
 const shops=new Surface(),walk=new Surface(),red=new Surface(),parking=new Surface(),lines=new Surface(),earth=new Surface()
 const point=(z,d,h)=>{const [x,v]=pos(z,d);return [x,height(x,v)+h,v]}
 // The planting was laid out before the villas were measured. A trunk that
 // now falls inside a house, or against its wall, is left out.
 const libre=(z,d,r=.55)=>!built||!built(...pos(z,d),r)
 const place=(g,c,z,d,y,w,h,l,rot=0,rx=0,rz=0)=>b.add(g,c,...point(z,d,y),w,h,l,-angle(z)+rot,rx,rz)
 const block=(...args)=>place(box,...args)
 const quad=(s,a,e,d1,d2,h,c)=>{
   s.quad(point(a,d1,h),point(e,d1,h),point(e,d2,h),point(a,d2,h),c)
 }
 const stripe=(a,e,d,w,c='#f6f1dd',h=.031)=>quad(lines,a,e,d-w/2,d+w/2,h,c)
 const sign=crossingSign(),shade=contactPatch()
 // Paint the cycleway, parking strip and flush kerbs in strips following the road spline.
 for(let a=lo;a<hi;a+=.5){
   const end=Math.min(a+.5,hi),z=(a+end)*.5
   const junction=access(z,-1)
   const zebra=dropped(z),patch=Math.abs(z-833.1)<2.33
   quad(red,a,end,3.27,5.63,.011,'#ac6154')
   quad(parking,a,end,-5.64,-3.26,.009,'#77736d')
   if(patch)quad(red,a,end,-5.57,3.28,.017,'#bb806f')
   if(!zebra){
     if(!junction&&z%4<1.6)stripe(a,end,-3.30,.096)
     if(!junction||z%2<1)stripe(a,end,0,.104)
     stripe(a,end,3.36,.104)
     stripe(a,end,3.59,.094)
   }
   for(const k of [-1,1]){
     if(k<0&&junction)continue
     const h=zebra?.035:.115
     quad(walk,a,end,k*5.55,k*6.56,h,zebra?'#c88070':'#ddd8d1')
     quad(walk,a,end,k*6.56,k*7.54,.115,zebra?'#ce8e7c':'#d7cdbf')
     if(zebra)walk.quad(point(a,k*6.56,.035),point(end,k*6.56,.035),point(end,k*6.56,.115),point(a,k*6.56,.115),'#c99f8a')
     block(zebra?'#d18b78':'#c7beb0',z,k*5.58,(h-.105)*.5,.161,h+.105,end-a+.003)
   }
 }
 // Andén de contenedores del 35: firme gastado y verdoso entre bordillos amarillos.
 block('#7d8464',437.6,-4.5,.05,1.8,.12,8.6)
 for(const d of [-3.55,-5.4])block('#d6bd78',437.6,d,.06,.16,.16,8.8)
 for(const z of [433.2,442])block('#d6bd78',z,-4.48,.06,2,.16,.16)
 stripe(433.2,442,-3.3,.1,'#e1ba5c')
 // The stop, the lay-by line and the yellow no-parking box.
 for(let z=949;z<973;z++)stripe(z,z+1,-3.8,.081,'#e1ba5c')
 for(const z of [949,973])stripe(z,z+.12,-4.64,1.76,'#e1ba5c')
 for(const {z} of marks){
   for(let i=-5;i<=5;i++)stripe(z-1.77,z+1.77,i,.48,'#e1ddd2',.046)
   for(const k of [-1,1]){
     const at=z+k*2.7
     if(k<0&&access(at,k))continue
     place(tube,'#78807a',at,k*5.87,1.54,.043,2.88,.043)
     place(sign,0xffffff,at,k*5.87,2.69,1,1,1,k>0?0:PI)
   }
 }
 for(let j=-2;j<=2;j++)stripe(866.4+j-.24,866.4+j+.24,-7.2,2.76)
 for(const z of junctions){
   for(const k of [-1,1])block('#efc361',z+3.46*k,-7.22,.508,.095,.8,.095)
 }
 function flush(s,mat,scale){
   const mesh=s.flush(scene)
   if(!mesh)return
   if(scale)planar(mesh,scale)
   if(typeof mat==='function')mat(mesh)
   else mesh.material=mat
   mesh.geometry.computeBoundingSphere()
 }
 flush(walk,pave)
 const roadGrain=grain('#f0efea',53)
 const rough=streetFinish(roadGrain,'cycle',3.65)
 flush(red,rough);flush(parking,streetFinish(grain('#dedede',49),'layby',3.14))
 flush(lines,new T.MeshStandardMaterial({map:grain('#f4f3ec',64),vertexColors:true,side:T.DoubleSide,roughness:.67}),2.3)
 // Parcel walls follow the actual junction breaks. Differentiate ironwork, hedging and stone.
 const white='#ede9dc',iron='#363b3e',sand='#d6b49c'
 for(const {a,b:end,k,style} of runs){
   const count=Math.ceil((end-a)/3.18),length=(end-a)/count,d=7.42*k
   for(let i=0;i<count;i++){
     const z=a+(i+.5)*length
     const panel=(c,y,h,w=.208,off=0)=>block(c,z,d+k*off,y,w,h,length+.012)
     if(style==='park'){
       quad(earth,z-length/2,z+length/2,-7.48,-18,-.045,rng()>.57?'#7c8259':'#80865d')
       continue
     }
     if(style==='shops'){
       quad(shops,z-length/2,z+length/2,k*7.48,k*10.6,.105,'#dfd5bf')
       if(k>0)continue
       block(iron,z,d,.53,.053,.91,.047)
       for(let j=0;j<3;j++)panel(white,.5+j*.23,.051,.056)
       continue
     }
     if(style==='gate'||style==='slats'){
       const c=style==='gate'?'#565758':'#777475'
       panel(c,1.032,1.94,.11)
       for(let j=0;j<14;j++)panel('#989591',.22+j*.13,.013,.026,-.058)
       block(iron,z-length*.49,d,1,.13,2.02,.083)
       continue
     }
     const stone=['stone','timber','scallop'].includes(style)
     const low=['iron','peach','clay','timber','scallop','picket'].includes(style)
     const c=stone?'#b59981':style==='clay'||style==='peach'?sand:k<0&&end<477&&style==='iron'?'#c48a78':white
     const top=low?.71:style==='hedge'?.49:1.32
     panel(c,top/2-.045,top+.29)
     panel(stone?'#ded2ba':c,top+.14,.074,.266)
     if(stone){
       for(let j=0;j<Math.ceil(top/.25);j++){
         panel('#968476',.18+.25*j,.014,.028,-.106)
         for(let q=0;q<4;q++)block('#97867a',z+length*((q+(j%2?.28:.74))/4-.5),d-.107*k,.296+j*.25,.015,.238,.012)
       }
     }
     if(low){
       const color=style==='picket'?white:style==='timber'?'#82492b':style==='clay'?sand:iron
       if(style==='timber'){
         for(let j=0;j<4;j++)panel(color,1.02+j*.225,.135,.066)
       }else{
         const n=Math.ceil(length/.135)
         for(let q=0;q<n;q++){
           const u=(q+.5)/n-.5
           const h=style==='scallop'?.63+u*u*1.52:1.073
           block(color,z+length*u,d,.84+h*.5,.05,h,style==='clay'?.075:.03)
         }
         for(const v of [.99,style==='scallop'?1.44:1.83])panel(color,v,.06,.062)
       }
       block(c,z-length*.5,d,.939,.305,2.03,.187)
     }
     if(style==='white')for(let j=0;j<4;j++)panel('#d4cfc5',1.18+j*.085,.018,.018,-.11)
     if(style!=='stone'&&style!=='clay'){
       let h=style==='garden'?2.65:style==='hedge'?1.68:1.94+.28*Math.sin(z*.18)
       panel('#45602e',h*.5,h,1.04,.74)
       for(let j=0;j<3;j++)place(plants.Seto,'#a4b67f',z+length*(j-1)/3,d+k*.68,h-.12,.78,.62,.9,rng()*PI)
     }
   }
 }
 flush(shops,pave)
 flush(earth,streetFinish(grain('#deedd0',81),'lawn',2.24))
 // Jardín público del 75: césped con calvas sueltas y arbolitos con tutor (noviembre de 2024).
 const treeBed=new T.CircleGeometry(1,26).rotateX(-PI/2)
 treeBed.userData.finishMaterial=new T.MeshStandardMaterial({map:grain('#eee1ce',83),roughness:.96})
 for(let i=0;i<137;i++){
   const z=872+rng()*48,d=-7.55-rng()*9.7
   const q=[rng()>.57?'#8b8860':'#86895e',z,d,-.038+rng()*.003,.22+rng()*.96,1,.29+rng()*1.04,rng()*PI]
   if(i%4===0)place(treeBed,...q)
 }
 for(const z of [881.9,889,900.6,909.3,916.7]){
   for(let j=0;j<14;j++)place(plants.Seto,'#819d57',z+j*.23,-7.95,-.01,.32,.28,.38,rng()*PI)
 }
 // Arces rojos con tres tutores, falso pimentero, palmera y bancos, situados en la
 // vista de la calle; los del lado norte del jardín, sin foto, son estimados.
 // La copa lleva nombre y material propios: la del seto se cambia de cerca por un modelo siempre verde.
 const copa=plants.Seto.clone(),rojo=new T.Color(2.4,.24,.7),pardo=new T.Color(.95,.34,.65)
 copa.name='Arce.Copa';copa.userData={finishMaterial:materialDeCopa('Seto')};copa.userData.finishMaterial.name='Copa · Arce'
 for(const [i,[z,d,c]] of [[911.4,-13.5,pardo],[912.5,-19.7,pardo],[903.5,-13.3,pardo],[904.6,-19.8,rojo],[889.5,-12.9,rojo],[880.8,-13.6,pardo]].entries()){
   rng()
   place(treeBed,'#a58a63',z,d,-.026,.62,1,.62)
   place(tube,'#6f5a4a',z,d,1.3,.04,2.7,.04)
   for(const [u,y,r] of [[-.18,2.45,.72],[.16,2.8,.8],[0,3.3,.62]])place(copa,c,z+u,d+u*.7,y,r,r*.95,r,z+i+y)
   for(let k=0;k<3;k++)place(tube,'#a8865c',z+.36*Math.cos(k*2.09),d+.36*Math.sin(k*2.09),.85,.035,1.76,.035)
 }
 // Falso pimentero: tronco delgado y ramas que cuelgan casi hasta el suelo.
 place(tube,'#6f6048',899,-20.4,1.35,.19,2.8,.19,0,.1)
 for(let i=0;i<13;i++){
   const a=i*2.4,r=i<4?.8:2.3
   place(plants.Seto,new T.Color(1.35,1.3,.8),899+r*Math.cos(a),-20.4+r*.8*Math.sin(a),i<4?5.2:3.1+.5*(i%3),1.5,i<4?1.7:2.5,1.5,a)
 }
 // Tapia blanca con lamas pardas entre el jardín y la piscina de Vila-real 1.
 for(const [a,e] of tapia75){
   block('#f1efe8',(a+e)/2,-22.5,.45,.2,1,e-a);block('#6b5140',(a+e)/2,-22.5,1.3,.08,.7,e-a)
 }
 {const [x,y,z]=point(897.6,-24.5,0);props.palmeral?.planta({x,y,z,h:10.6,especie:'datilera',talla:.72,giro:2,vence:.02})}
 for(const [z,d] of [[902.4,-9],[880.9,-9.1],[908.3,-19.5],[890.3,-19.4]])place(props.Banco,0xffffff,z,d,-.04,1,1,1,-PI/2)
 place(props.Papelera,0xffffff,912.4,-10.1,-.02,1,1,1)
 // Whitewashed side returns at the ends of the properties.
 for(const [z,k,l=8.14] of returns){
   const d=k*(7.34+l/2)
   block(white,z,d,.45,l,1.36,.18)
   block('#d5c9ad',z,d,1.16,l,.083,.25)
   place(seto,'#476131',z+.21,d,1.64,l-.11,.96,.59)
 }
 for(const z of [923,849,690]){
   for(const j of [0,1]){
     const v=z+j*1.5
     block('#485250',v,-4.66,.645,.89,1.09,1.31)
     block('#303f44',v,-4.66,1.23,.99,.14,1.4)
     block('#d8d1b3',v,-4.204,.78,.023,.34,.51)
     for(const side of [-1,1])place(ball,iron,v+side*.49,-4.34,.127,.106,.106,.106)
   }
 }
 for(const [z,d] of [[669,10],[678,11],[694,12],[702,10],[725,-12],[748,11],[785,-14],[817,-14],[859,11],[869,13],[921,10],[931,-11],[938,12],[965,-14],[997,11],[1020,10]]){
   const h=5.8+rng()*4.6,crece=libre(z,d)
   for(let j=0;j<19;j++)rng()
   if(crece){const [x,y,v]=point(z,d,0);props.palmeral.planta({x,y,z:v,h,grueso:.22})}
 }
 for(const z of [674,681,756,812,840,853,933,946,971,1015,1024]){
   if(libre(z,9.5,.9))place(props.Cipres,0xffffff,z,9.5,-.05,1.39,1.32,1.39)
 }
 // Distinct silhouettes on the villa side. Approximate hipped clay roofs on low volumes.
 // Numbers 61 to 73 have their own surveyed roofs (parcelasD/ametlers).
 const roofs=new Surface()
 for(const [z,d,w,l,y] of [[975.2,14.4,6.31,16.9,6.5],[980.5,24.3,6.53,7.23,6.5],
      [1019,19,15,12,3.5],[917,22.4,12.6,13.2,6.5]]){
   const base=height(...pos(z,d))+y-.04
   const pt=(u,v,h=0)=>{const a=angle(z);return [street.x(z)+d+Math.cos(a)*u-Math.sin(a)*v,base+h,z+Math.sin(a)*u+Math.cos(a)*v]}
   // Measured villas already carry their own roof.
   if(medidoDSur(1,z))continue
   const ridge=Math.max(.31,l/2-w*.32)
   for(const k of [-1,1]){
     roofs.quad(pt(w/2*k,-l/2),pt(w/2*k,l/2),pt(0,ridge,1.31),pt(0,-ridge,1.31),'#bd7149',w*2,l*4)
     roofs.tri(pt(-w/2,k*l/2),pt(w/2,k*l/2),pt(0,k*ridge,1.31),'#a85836',[[0,0],[w*4,0],[w*2,9]])
     block('#ead9bd',z,d+k*w/2,y-.11,.144,.23,l)
   }
 }
 const clay=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.78,vertexColors:true})
 if(materials)clay.onBeforeCompile=materials.terracotta
 flush(roofs,clay)
 // The tall, sparse conifer at the bus stop and umbrella pine crowns in gardens.
 for(const [z,d,h] of [[936,-11,15.8],[719,-12,12.5],[952,12,10.1]]){
   if(!libre(z,d))continue
   place(tube,'#765639',z,d,h/2,.176,h,.176)
   for(let q=0;q<14;q++){
     const r=(1-q/14)*2.34+.44,y=h*(.28+q*.051)
     for(let i=0;i<7;i++){
       const a=i*PI*2/7+q*.55,dx=Math.sin(a)*r,dz=Math.cos(a)*r
       place(plants.Seto,q%3?'#78944f':'#9db266',z+dz*.65,d+dx*.65,y,.47+r*.22,.46,r*.87+.34,a)
       place(ball,'#486630',z+dz*.47,d+dx*.47,y-.11,r*.18,.18,r*.55,a)
     }
   }
 }
 for(const [z,d,h] of [[679,-12,8],[712,-14,8],[734,-13,7],[814,-12,10],[845,-14,11],[947,11,6],[985,10.5,7],[996,11,8],[1017,-14,9]]){
   const crece=libre(z,d,1.1)
   if(crece)place(tube,'#674933',z,d,h*.46,.216,h*.91,.216)
   for(let q=0;q<10;q++){
     const a=q*2.39,v=z+1.79*Math.cos(a),u=d+1.79*Math.sin(a),y=h-1.11+rng()*1.14
     // Low crowns keep clear of the walls beside them.
     if(!crece||h<8.5&&!libre(v,u,.9))continue
     place(ball,'#435f30',v,u,y,1.93,1.21,1.89)
     for(let n=0;n<6;n++)place(plants.Seto,'#819957',v+1.35*Math.cos(n),u+1.35*Math.sin(n),y+.48,1.37,1.19,1.38,a+n)
   }
 }
 // Narrow guards keep driveways and the walk to the sea open.
 for(const z of [783,840.75,1027.9]){
   for(let i=-9;i<=9;i++)block(iron,z+.14*i,5.73,.54,.037,.89,.032)
   for(const y of [.23,.995])block(iron,z,5.73,y,.052,.052,2.59)
 }
 // Suspended service lines along the seaward side of the bus stop.
 const cable=new T.CylinderGeometry(.013,.013,1,6).rotateX(PI/2)
 for(let z=853;z<1033;z+=36){
   place(tube,'#735340',z,7.16,3.8,.089,7.6,.089)
   for(const y of [6.94,7.43])for(let q=0;q<9;q++){
     const sag=u=>y-.41*Math.sin(PI*u/9)
     place(cable,'#222632',z+q*4+2,7.16,(sag(q)+sag(q+1))/2,1,1,4.14,0,Math.atan((sag(q)-sag(q+1))/4))
   }
 }
 // Galvanised streetlights with inward arms. The existing night system handles their pools.
 for(let z=428,i=0;z<hi;z+=34,i++){
   const k=i%2?1:-1
   if(dropped(z)||access(z,k))continue
   place(tube,'#9b9d96',z,5.92*k,3.35,.072,6.57,.072)
   for(let q=0;q<6;q++){
     const a=(q+.5)*PI/12
     place(box,'#a8aca4',z,k*(5.17+.75*Math.cos(a)),6.64+.75*Math.sin(a),.214,.095,.095,0,0,-k*(PI/2-a))
   }
   block('#a8aca4',z,4.51*k,7.39,1.41,.091,.087)
   block('#e8e4d7',z,3.76*k,7.35,.76,.19,.33)
   lights.push(point(z,3.76*k,7.27))
 }
 block('#566873',962.98,-6.14,1.31,.28,2.39,1.33)
 block('#e8e3cc',962.98,-5.984,1.39,.035,1.94,1.19)
 for(let i=0;i<6;i++)block(i===0?'#26618a':'#879da7',962.98,-5.957,2.18-i*.197,.026,i===0?.172:.031,.99)
 for(const z of [958.34,960,961.66])block('#2f5c80',z,-7.02,1.28,.07,2.45,.077)
 block('#235886',960,-6.76,2.535,1.24,.148,3.79)
 block('#c1d0cc',960,-7.07,1.29,.032,1.74,3.32)
 block('#275886',960,-7.023,1.95,.039,.19,3.29)
 block('#a7aeab',960,-6.85,.56,.45,.067,2.33)
 block('#284e76',962.32,-6.86,1.34,.068,2.6,.066)
 const [sx,sy,sz]=point(962.32,-6.817,2.56)
 label(scene,'BUS',sx,sy,sz,-angle(962.32)+PI/2,.74,.38,'#215489')
 // Solo los coches de esta banda. Los de otra calle con la misma Z no
 // dejan su sombra en la avenida.
 for(const car of street.parked)if(car.p[1]>=lo&&car.p[1]<=hi&&Math.abs(car.p[0]-point(car.p[1],-4.43)[0])<1.2)place(shade,0xffffff,car.p[1],-4.43,.026,2.74,1,5.59)
 b.flush()
}
