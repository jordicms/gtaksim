import {piezasCasco} from './cascoPiezas.js'
import * as T from 'three'
import {Batch,Surface,ball,box,tube,cone,texture,PI,contactPatch} from './art.js'
import {dist,random} from './geo.js'
import {patioMaterials} from './patioFloors.js'
import {montornesView} from './montornesView.js'
import {miradorView} from './miradoresView.js'
import {parqueView} from './parqueView.js'
import {salaView} from './salaView.js'
import {kartView} from './kartView.js'
import {ocioView} from './ocioView.js'
import {navesView} from './navesView.js'
import {torresView} from './torresView.js'
import {gualView} from './gualView.js'
import {aquaticView} from './aquaticView.js'
import {clotView} from './clotView.js'
import {salinesView} from './salinesView.js'
import {estacioView} from './estacioView.js'
import {caminsDetails,oliveresMarks} from './caminsDetails.js'
import {desertDetails} from './desertDetails.js'
import {mestreDetails} from './mestreDetails.js'
import {civicCentre} from './civicView.js'
import {vivero,pesoPropio} from './acabado/piloto/zona.js'
import {rayaColon} from './viario/casco.js'
import {ejes} from './viario/ejes.js'
import {bayWidth,station,plaza,schoolGate,localPoint} from './town.js'

// Pavements are measured from the running lane. Keep the centre of the
// crossings flush and add the parking strip on the correct side only.
export function centreRoad(road,kind,a,b,{asphalt,paving,gravel,strip,paint}){
 const w=road.w,z=(a[1]+b[1])*.5,l=dist(a,b)
 const tomas=kind==='tomas',bayer=kind==='bayer',shared=kind==='shared'
 const segarra=kind==='segarra'
 // L'Estatut al sur del parque y la Sequiota a poniente son de hormigón; el resto
 // de l'Estatut, de adoquín.
 const hormigon=road.id===105892229&&z>57||road.id===23957692
 const tiled=(bayer||shared||segarra)&&!hormigon
 const surface=hormigon?gravel:tiled?paving:asphalt
 const point=d=>[a[0]+(b[0]-a[0])*d/l,a[1]+(b[1]-a[1])*d/l]
 strip(surface,a,b,w,0,hormigon?.016:tiled?.014:0,hormigon?'#bab7ae':tiled?'#9ca5a6':'#ffffff',.19)
 if(segarra){
   const path=road.walk?3.29:3.58
   for(const k of [-1,1]){
     const edge=w*.5,axis=k*(edge+path*.5)
     strip(paving,a,b,path,axis,-.008,'#ccc6bb',.16)
     for(const m of [.08,.66])strip(paving,a,b,.135,k*(edge+m),.014,'#8e8d86',.09)
     for(let t=1.5;t<l-.3;t+=2.82)
       strip(paving,point(t),point(t+.16),path,axis,.011,'#afa89c')
   }
   return
 }
 if(shared){
   const warm=road.id===43941624||road.id===23957548
   for(const k of [-1,1]){
     const path=road.id===23995531?(k>0?4.65:2.99):1.94
     strip(paving,a,b,path,k*(w*.5+path/2),-.012,road.id===23957548?'#cbbfb8':warm?'#debeaa':road.id===105892229?'#d6c1b6':'#d7cabe',.14)
     strip(paving,a,b,.124,k*(w*.5+.062),.016,'#f3e5d1',.04)
     if(road.id===23995531){
       strip(paving,a,b,.154,k*(w*.5+.72),-.004,'#9b8c83',.12)
       for(let t=.98;t<l-.2;t+=2.72)
         strip(paving,point(t),point(t+.15),path-.74,k*(w*.5+path*.5+.37),-.004,'#a39788')
     }
     if(road.id===23995531&&a[0]===-910.1&&k>0){
       // A single reserved bay interrupts the bands in front of the oven.
       strip(paint,point(42.4),point(47.8),1.89,w*.5+1.01,.016,'#507aa1')
       for(const t of [42.4,47.73])strip(paint,point(t),point(t+.075),1.9,w*.5+1.01,.018,'#f6efe0')
       strip(paint,point(42.4),point(47.8),.07,w*.5+1.92,.018,'#f6efe0')
     }
     if(warm||road.id===23957721)for(let t=.34;t<l-.3;t+=1.02)
       strip(paving,point(t),point(t+.29),1.12,k*(w*.5+.73),.019,road.id===23957548?'#bcb1aa':'#b09889')
   }
   return
 }
 for(const k of [-1,1]){
   const bay=bayWidth(road,z,k),edge=w*.5+bay
   const walk=kind==='oliveres'?2.97:kind==='camins'?2.28:kind==='sanguesa'?2.54:kind==='desert'?4.72:kind==='tarrega'||kind==='cubells'?2.51:kind==='colon'?3.63:kind==='albeniz'?4.08:kind==='sequiota'?4.51:kind==='bodolz'?3.72:tomas?3.31:bayer?2.16:kind==='comba'||kind==='agueda'?3.69:2.08
   // En la Sequiota se aparca sobre adoquín, sin rayas.
   if(bay&&road.id===23957692)strip(paving,a,b,bay,k*(w+bay)/2,.012,'#9ca5a6',.13)
   else if(bay)strip(asphalt,a,b,bay,k*(w+bay)/2,-.004,'#dcd8cc',.13)
   strip(paving,a,b,walk,k*(edge+walk*.5),-.014,bayer?'#dfdcd7':tomas?'#ede2ca':'#ded6ca',.22)
   strip(paving,a,b,.17,k*(edge+.084),.013,bayer?'#b8b2a1':'#dedcd0',.09)
   if(kind==='sequiota'){
     strip(paving,a,b,.26,k*(edge+.47),-.005,'#a5998d',.045)
     for(let t=1.1;t<l-.5;t+=3.13)strip(paving,point(t),point(t+.13),3.7,k*(edge+2.42),-.005,'#bfada0')
   }
   if(kind==='desert'||kind==='tarrega'||kind==='cubells'){
     const span=kind==='desert'?1.32:.58
     strip(paving,a,b,span,k*(edge+span*.5+.32),-.005,'#b67e72',.089)
     for(let t=2.2;t<l-.48;t+=3.8)strip(paving,point(t),point(t+.41),walk-.21,k*(edge+walk*.5+.105),-.003,'#c38e81')
   }
   if(kind==='colon'&&k<0)rayaColon({strip,paint},[a,b],k*(edge-.2))
   if(kind==='colon'||kind==='albeniz'){
     strip(paving,a,b,.49,k*(edge+1.02),-.005,'#bd8a7a',.087)
     for(let t=1.27;t<l-.23;t+=3.14)
       strip(paving,point(t),point(t+.21),walk-.23,k*(edge+walk*.5+.115),-.004,'#c39687')
     // The marked bays on Colón face the corner of Roots and the hotel.
     const start=road.id===23957571&&a[0]===-873.8&&k>0?30.19:
       road.id===23957571&&a[0]===-991.7&&k<0?10.37:
       road.id===24020079&&a[0]===-993.6&&k<0?25.41:0
     if(start){
       const d=k*(w+bay)*.5
       for(const t of [start,start+5.88])strip(paint,point(t),point(t+.09),bay,d,.024,'#f9efcb')
       strip(paint,point(start),point(start+5.97),.108,k*(w*.5+.07),.022,'#3f7bbb')
     }
   }
   if(kind==='camins'||kind==='oliveres'||kind==='sanguesa'){
     const span=kind==='camins'?.95:.53
     strip(paving,a,b,span,k*(edge+span*.5+.29),-.005,'#be8472',.09)
     strip(paving,a,b,.186,k*(edge+span+.41),-.003,'#f5dab1',.047)
     if(bay>4)for(let t=6.24;t<(road.id===586081335?l-6:42);t+=2.72)
       strip(paint,point(t),point(t+.096),bay-.15,k*(w+bay)*.5,.024,'#f8f6df')
   }
   if(kind==='bodolz'){
     // The terracotta lines meet at the two lowered pedestrian crossings.
     strip(paving,a,b,.21,k*(edge+.32),-.005,'#ba8672',.04)
     for(let t=1.3;t<l-.3;t+=4.5)strip(paving,point(t),point(t+.19),2.69,k*(edge+1.57),-.004,'#bd8b76')
   }
   if(tomas){
     for(const off of [.39,2.54])strip(paving,a,b,.36,k*(edge+off),.008,'#bb7c70',.07)
     for(let i=3;i<l-.3;i+=4.5)strip(paving,point(i),point(i+.26),2.02,k*(edge+1.47),.013,'#c78172')
   }
   if(bay&&kind!=='sequiota')for(let i=1;i<l-.5;i+=4.2)if(!(kind==='colon'&&k<0&&point(i)[0]>-848&&point(i)[0]<-826))strip(paint,point(i),point(Math.min(l,i+2.35)),.09,k*(w*.5-.09),.02,'#fff7e2')
 }
 if(kind==='oliveres')oliveresMarks(road,a,point,strip,paint)
 if(!ejes(road,a,b,strip,paint)&&!road.one&&w>=6)for(let i=2;i<l-.5;i+=7.5)strip(paint,point(i),point(Math.min(l,i+3.1)),.108,0,.022,'#fff6df')
}
function brick(){
 return texture((c,w,h)=>{
   const rng=random(33)
   c.fillStyle='#cca083';c.fillRect(0,0,w,h)
   for(let j=0;j<40;j++)for(let i=-1;i<14;i++){
     c.fillStyle='hsl('+(18+rng()*6)+' 44% '+(46+rng()*11)+'%)'
     c.fillRect((i+(j%2)*.5)*w/14,j*h/40,w/14-1.6,h/40-1.2)
   }
 })
}
const treeScale=kind=>({desert:.745,segarra:.57,albeniz:.65,sequiota:.63,bodolz:.69,shared:.59,bayer:.67,comba:.83})[kind]??1
export function centre({scene,plan,outcrop,breezes,props,plants,height,lights,palm,materials,buildings,paving,strip,paint,asphalt}){
 const batch=new Batch(scene,112),rng=random(5198),stamp=contactPatch()
 const iron='#263636',white='#fffae8',bronze='#776956'
 const pt=(x,z,v=0)=>[x,height(x,z)+v,z]
 const add=(g,c,x,z,y,w,h,d,...args)=>batch.add(g,c,...pt(x,z,y),w,h,d,...args)
 const block=(...args)=>add(box,...args)
 function letters(text,x,y,z,yaw,w,h,back,ink){
   const map=texture((c,a,b)=>{
     if(back){c.fillStyle=back;c.fillRect(0,0,a,b)}
     c.textAlign='center';c.textBaseline='middle'
     c.font='900 96px Arial'
     c.fillStyle='#1c2936aa';c.fillText(text,a/2+5,b*.56,a*.96)
     c.fillStyle=ink;c.fillText(text,a/2,b*.5,a*.96)
   },1024,128)
   const g=new T.PlaneGeometry(w,h).rotateY(yaw).translate(x,y,z)
   const m=new T.Mesh(g,new T.MeshLambertMaterial({map,alphaTest:.28,emissiveMap:map,emissive:0x393631}))
   g.computeBoundingSphere();buildings.push(m);scene.add(m)
 }
 function lamp(x,z,kind){
   const old=kind==='tomas',round=kind==='bayer'||kind==='shared',h=old?4.07:round?3.9:5.11
   const color=old?iron:'#6b7779'
   add(tube,color,x,z,h*.5,.062,h+.16,.062)
   add(tube,color,x,z,.46,.115,1.08,.115)
   if(old){
     for(const y of [.22,.97,1.13,h-.39])add(tube,'#344140',x,z,y,.14,.103,.14)
     add(tube,iron,x,z,h-.28,.25,.075,.25)
     for(const u of [-1,1])for(const v of [-1,1])block(iron,x+u*.154,z+v*.154,h,.031,.54,.031)
     // The shared luminous insert sits between the four iron uprights.
     add(cone,iron,x,z,h+.37,.37,.31,.37)
     add(ball,iron,x,z,h+.55,.062,.1,.062)
   }else if(!round)block('#595b5e',x,z,h+.061,.65,.124,.36)
   lights.push([...pt(x,z,old||round?h:h-.04),kind])
 }
 const huerto=vivero.huerto,aparte=huerto&&new Batch(huerto.grupo(scene),112)
 // `copa`: el radio medido en la ortofoto; 2,3 m es el del árbol de siempre.
 function tree(x,z,kind,copa){
   // La Pau lleva olivos jóvenes en alcorque, no árboles de copa redonda.
   if(kind==='shared'&&x>-945&&x<-870&&z>-133&&z<-125){
     const h=2.3+.35*rng();for(let i=0;i<5;i++)rng()
     block('#7f6d54',x,z,-.022,.88,.084,.88)
     return void batch.add(props.Olivo,0xffffff,...pt(x,z,-.04),h*.34,h*.42,h*.34,x*3)
   }
   // Los naranjos de Els Dolors no pasan de tres metros.
   const naranjo=kind==='albeniz'&&copa<1.8
   const talla=copa?Math.max(.62,Math.min(1.75,copa/2.3/treeScale(kind))):1
   if(huerto&&pesoPropio(x,z)>.5){huerto.puestos.push({p:pt(x,z,0),kind,copa,ancho:treeScale(kind)*talla,...copa&&{alto:naranjo?.6:.62+.38*talla}});return plantar(aparte,x,z,kind,talla)}
   plantar(batch,x,z,kind,talla)
 }
 function plantar(arbolado,x,z,kind,talla=1){
   const copa=(g,c,x,z,y,...args)=>arbolado.add(g,c,...pt(x,z,y),...args)
   const scale=treeScale(kind)*talla
   const h=2.58+.47*rng()
   copa(tube,'#74685c',x,z,h*.5,.108,h+.14,.108)
   add(stamp,0xffffff,x,z,.033,2.9,1,2.9)
   if(kind==='segarra'){
     add(tube,'#7c7772',x,z,.026,.577,.046,.577)
     add(tube,'#785d43',x,z,.047,.516,.043,.516)
   }else block('#7f6d54',x,z,-.022,.88,.084,.88)
   for(let i=0;i<5;i++){
     const a=i*2.39+z,dx=Math.sin(a)*scale,dz=Math.cos(a)*scale
     copa(tube,'#736558',x+dx*.32,z+dz*.32,h-.24,.055,1.47,.055,a,.54)
     copa(plants.Seto,i%2?'#cfcd9f':'#a2b896',x+dx*.82,z+dz*.82,h+.95+rng()*.46,1.8*scale,1.63*scale,1.89*scale,a)
   }
 }
 for(const {type,p:[x,z],kind,yaw,k,copa} of plan.fixtures){
   if(type==='tree')tree(x,z,kind,copa)
   if(type==='lamp')lamp(x,z,kind)
   if(type==='bench'&&kind==='segarra'){
     add(box,'#bab5a7',x,z,.21,1.08,.41,1.08,-yaw)
     add(box,'#564538',x,z,.415,1.05,.05,1.05,-yaw)
     for(let i=-4;i<=4;i++){
       const t=i*.116
       add(box,i%2?'#8f5b39':'#996746',x+t*Math.cos(yaw),z+t*Math.sin(yaw),.47,.102,.069,1.06,-yaw)
     }
   }else if(type==='bench')add(props.Banco,0xffffff,x,z,.022,1,1,1,-yaw-k*PI/2)
   if(type==='post'||type==='stone'){
     const stone=type==='stone'||k<0&&z> -259&&z< -224
     // Los de l'Estatut ante el colegio son cilindros de acero, más gruesos.
     const acero=kind==='shared'&&z>58&&z<157&&x<-912&&x>-930
     const r=stone?.157:acero?.085:.046,h=type==='stone'?.42:stone?.56:.78
     add(tube,stone?'#c3b9a2':kind==='desert'||kind==='tarrega'?'#dca829':kind==='sequiota'||acero?'#abb0b3':iron,x,z,h/2,r,h+.05,r)
     add(tube,stone?'#938978':acero?'#c3c6c6':'#d5cfbc',x,z,h-.084,r+.004,.04,r+.004)
     add(stamp,0xffffff,x,z,.042,.69,1,.69)
   }
 }
 desertDetails({batch,plants,height,stamp,paving,strip})
 caminsDetails({batch,plants,height,stamp,palm,letters})
 const patios=patioMaterials()
 const hillside={batch,scene,props,plants,height,stamp,paving,strip,lights,palm,paint,asphalt}
 if(plan.miradores)miradorView(hillside,plan.miradores,patios)
 if(plan.montornes)montornesView(hillside,plan.montornes,patios)
 if(plan.parque)parqueView({batch,scene,props,plants,height,stamp,paving,strip,lights,palm,paint,asphalt},plan.parque)
 if(plan.sala)salaView({batch,scene,props,plants,height,stamp,paving,strip,lights,palm,paint,asphalt},plan.sala)
 if(plan.kart)kartView({batch,scene,props,plants,height,stamp,paving,strip,lights,palm,paint,asphalt},plan.kart)
 if(plan.ocio)ocioView({batch,scene,props,plants,height,stamp,paving,strip,lights,palm,paint},plan.ocio.items)
 if(plan.naves)navesView({batch,scene,props,plants,height,stamp,paving,strip,lights,palm,paint},plan.naves.items)
 if(plan.torres)torresView({batch,scene,props,plants,height,stamp,paving,strip,lights,paint},plan.torres.items)
 if(plan.gual)gualView({batch,scene,props,plants,height,stamp,paving,strip,lights,palm,paint},plan.gual.items)
 if(plan.aquatic)aquaticView({batch,scene,props,plants,height,stamp,paving,strip,lights,palm,paint},plan.aquatic.items)
 if(plan.clot)clotView({batch,scene,outcrop,props,plants,height,stamp,paving,strip,lights,paint},plan.clot.items)
 if(plan.salines)salinesView({batch,scene,props,plants,height,stamp,paving,strip,lights,palm,paint},plan.salines.items)
 if(plan.estacio)estacioView({batch,scene,props,plants,height,stamp,paving,strip,lights,breezes},plan.estacio)
 mestreDetails({batch,plants,height,stamp,paving,strip,letters,lights})
 // The two small squares on either side of Sant Tomàs and the strip
 // between the existing pergola and Carrer Bayer.
 const square=(a,b,w,shade)=>strip(paving,a,b,w,0,-.039,shade,.03)
 square([-963,-236],[-960,-262.6],13.4,'#eadac0')
 square([-990.6,-259.5],[-975.4,-258.2],10,'#ecddc6')
 square([-915.1,-226],[-918.4,-257.4],16.8,'#dfd6c2')
 for(const [x,z] of plaza.palms){
   palm(x,z,6.85+rng()*2.2)
   block('#a57460',x,z,-.042,1.38,.127,1.38,-.09)
   add(stamp,0xffffff,x,z,.04,3.8,1,3.8)
 }
 for(const [x,z,a] of plaza.benches){
   add(props.Banco,0xffffff,x,z,.029,1,1,1,a)
 }
 for(const [x,z,a] of plaza.ladrillo){block('#b57a5c',x,z,.16,2.1,.4,.54,a);block('#cbc1b0',x,z,.41,2.26,.1,.68,a)}
 for(const [x,z,h] of plaza.datileras){
   props.palmeral?.planta({x,y:height(x,z),z,h,especie:'datilera',talla:1,giro:h*3,vence:.03})
   block('#7fa04e',x,z,.03,2.6,.09,2.6,-.09)
 }
 for(const [x,z] of plaza.lamps)lamp(x,z,'tomas')
 terrazaVacachopo(block)
 piezasCasco({add,plants})
 // Stone basin and curved tile back at the western fountain.
 const [fx,fz]=plaza.fountain
 for(let i=-7;i<=7;i++){
   const a=i*.14,x=fx-1.55+.98*Math.cos(a),z=fz+2.73*Math.sin(a)
   const y=1.38+.53*Math.cos(a*2)
   block('#c8c0ab',x,z,y/2,.27,y,.43,0)
   block('#647e88',x+.066,z,y-.19,.28,.11,.44,0)
   block(white,x,z,y+.025,.35,.08,.44,0)
 }
 block('#c4b8a0',fx,fz,.33,1.14,.72,4.14)
 block('#6a9c9b',fx+.01,fz,.72,.92,.032,3.86)
 for(const z of [fz-1,fz,fz+1])add(tube,bronze,fx-.3,z,1.15,.048,.42,.048,0,0,PI/2)
 // School sign and iron gates aligned with the actual long school boundary.
 const [gx,gz,gateYaw]=schoolGate,gy=height(gx,gz)
 const local=(u,d)=>[gx+Math.cos(gateYaw)*u+Math.sin(gateYaw)*d,gz-Math.sin(gateYaw)*u+Math.cos(gateYaw)*d]
 for(const k of [-1,1])block('#f4ebde',...local(k*3.93,.23),1.69,.55,3.54,.56,gateYaw)
 for(let i=-17;i<=17;i++)block('#435056',...local(i*.209,.14),1.44,.062,2.92,.095,gateYaw)
 for(const y of [.26,1.23,2.74])batch.block('#4a585b',gx,gy+y,gz-.22,7.88,.124,.13,gateYaw)
 letters('CEIP   SANTA  ÀGUEDA',gx-.06,gy+3.08,gz-.54,gateYaw,7.82,.74,'#246774',white)
 const schoolRoad=plan.streets.find(s=>s.r.id===23970425&&s.l>100)
 if(schoolRoad){
   const point=localPoint(schoolRoad)
   for(let j=7;j<107;j+=2.5){
     const x=point(j,-7.95),q=point(j+2.5,-7.95)
     const slope=Math.atan2(height(...q)-height(...x),2.5)
     block('#c8b698',...point(j+1.25,-7.95),.267,2.55,.97,.29,-.121,0,slope)
     if(j%5===2)for(let k=0;k<4;k++){
       const p=point(j+k*.84,-9.6-rng()*3)
       add(plants.Seto,'#c7c594',...p,.67,.91,1.27+rng(),1.1,k)
     }
   }
   const tri=[point(69,-1.34),point(73,0),point(69,1.34)]
   for(let i=0;i<3;i++)strip(paint,tri[i],tri[(i+1)%3],.143,0,.038,white)
   for(const k of [-1,1]){
     const d=k*.33
     strip(paint,point(69.52,d-.21),point(70.68,d+.13),.18,0,.039,white)
     strip(paint,point(69.52,d+.21),point(70.35,d+.04),.156,0,.04,white)
     strip(paint,point(71,d+.13),point(71.3,d+.13),.27,0,.04,white)
   }
 }
 // Station concourse and elevation. The arch is a continuous glazed fan
 // with its own mullions and reflected light, below the projecting canopy.
 const brickwork=new Surface(),glass=new Surface()
 const [a,b]=[station[2],station[4]],w=dist(a,b),ux=(b[0]-a[0])/w,uz=(b[1]-a[1])/w
 const yaw=-Math.atan2(uz,ux),y0=height(...station[3])-.18
 const point=(u,y,v)=>[a[0]+ux*u-uz*v,y0+y,a[1]+uz*u+ux*v]
 const slab=(c,u,y,v,w,h,d)=>batch.block(c,...point(u,y,v),w,h,d,yaw)
 for(let i=0;i<station.length;i++){
   const p=station[i],q=station[(i+1)%station.length]
   const v=(p,y)=>[p[0],y0+y,p[1]]
   brickwork.quad(v(p,-2),v(q,-2),v(q,8.2),v(p,8.2),'#ffffff',dist(p,q)/3.2,3.2)
 }
 const roof=new Surface()
 for(const tri of T.ShapeUtils.triangulateShape(station.map(p=>new T.Vector2(...p)),[])){
   roof.tri(...tri.map(i=>[station[i][0],y0+8.29,station[i][1]]),'#b2aba2')
 }
 for(let i=0;i<station.length;i++){
   const p=station[i],q=station[(i+1)%station.length]
   batch.block('#cbc2b6',(p[0]+q[0])/2,y0+8.2,(p[1]+q[1])/2,dist(p,q)+.18,.21,.23,-Math.atan2(q[1]-p[1],q[0]-p[0]))
 }
 slab('#dddcd4',-11,3.03,-1.29,22,7.98,.52)
 slab('#868379',-11,5.61,-.95,21.9,2.06,.14)
 for(let j=0;j<11;j++)slab('#e4dfd0',-11,4.65+j*.19,-.84,21.9,.086,.18)
 for(let j=0;j<7;j++)slab(white,-1.66-3.18*j,5.61,-.77,.063,2.1,.08)
 for(let i=0;i<10;i++){
   slab('#dfb598',2.15+i*2.06,6.86,.066,.79,.78,.12)
   slab('#383735',2.15+i*2.06,6.89,.139,.61,.58,.033)
 }
 const arch=(x)=>.46+2.64*(1-((x-6.1)/5.11)**2)
 for(let j=0;j<48;j++){
   const x=.99+j*10.22/48,u=.99+(j+1)*10.22/48
   glass.quad(point(x,.46,.102),point(u,.46,.102),point(u,arch(u),.102),point(x,arch(x),.102),'#34474c')
   const angle=Math.atan2(arch(u)-arch(x),u-x)
   batch.block('#f2e7cf',...point((x+u)/2,(arch(x)+arch(u))/2,.16),(u-x)/Math.cos(angle)+.016,.087,.11,yaw,0,angle)
 }
 for(let j=-3;j<=3;j++){
   const x=6.1+j*1.29
   slab('#ebdecb',x,(arch(x)+.46)*.5,.161,.104,arch(x)-.46,.125)
 }
 slab('#fcf2db',6.1,.42,.15,10.36,.108,.12)
 glass.quad(point(13.71,.12,.1),point(21.3,.12,.1),point(21.3,3.39,.1),point(13.71,3.39,.1),'#293f46')
 for(let j=0;j<6;j++)slab('#edece5',13.7+1.52*j,1.72,.17,.091,3.41,.108)
 slab('#e3e1da',12.92,3.8,.46,19.5,.55,1.1)
 slab('#8e8982',12.92,3.47,.45,19.5,.11,1.06)
 letters('B E N I C À S S I M',...point(7.6,5.13,.21),yaw,11.38,1.26,null,'#fffdf0')
 // Marca de Adif: triángulo verde y letra oscura.
 for(let i=0;i<24;i++)slab(i%9>6?'#e9ede6':'#1f6a3d',14.35,4.74+i*.035,.17,1.16*(1-i/24),.036,.1)
 letters('adif',...point(16.25,5.05,.21),yaw,2.3,.9,null,'#23262a')
 letters('ESTACIÓ',...point(17.42,3.81,1.04),yaw,4.29,.49,'#133f55',white)
 for(let t=-17;t<=20;t+=3.8){
   if(t>12)continue
   const [x,,z]=point(t,0,1.48)
   add(tube,'#aba392',x,z,.24,.155,.62,.155)
 }
 for(const t of [-15,-7]){
   const [x,,z]=point(t,0,.22)
   add(props.Banco,0xffffff,x,z,.02,1,1,1,yaw)
 }
 for(const t of [5,11,17])lights.push(point(t,3.34,.8))
 square([-1559.5,8],[-1554.63,-39.2],4.15,'#e5dbca')
 civicCentre({batch,glass,letters,height,lights,palm,square,plants,roof})
 const masonry=brickwork.flush(scene,brick(),true),windows=glass.flush(scene,null,true)
 windows.material.onBeforeCompile=materials.shop
 for(const mesh of [masonry,windows,roof.flush(scene,null,true)]){mesh.geometry.computeBoundingSphere();buildings.push(mesh)}
 batch.flush();aparte?.flush()
}

// Terraza del Vacachopo pegada al bordillo: toldo crema con faldón rojo sobre
// postes blancos. Largo y fondo, estimados en la foto. Se pasa por debajo.
function terrazaVacachopo(block){
 const giro=-(Math.PI/2+.0766),en=(u,v)=>[-970.15-.0765*u+v,-222.9+.997*u+.0765*v]
 const b=(c,u,v,y,l,h,d)=>{const [x,z]=en(u,v);block(c,x,z,y,l,h,d,giro)}
 for(const u of [-2.6,0,2.6])for(const v of [-.95,.8])b('#efece4',u,v,1.3,.12,2.6,.12)
 for(const v of [-.95,.8])b('#efece4',0,v,2.62,5.4,.12,.12)
 for(let i=0;i<4;i++)b('#efe0bd',0,-.95+.25+i*.45,2.74+.05*(1.5-Math.abs(i-1.5)),5.6,.06,.47)
 b('#c23a36',0,-1.02,2.5,5.6,.36,.04)
 for(const u of [-2.82,2.82])b('#c23a36',u,-.07,2.5,.04,.36,1.84)
 // Zócalo y barandilla de la terraza, solo del lado de la calzada.
 b('#efece4',0,-.95,.12,5.3,.18,.08);b('#efece4',0,-.95,.95,5.3,.07,.08)
}
