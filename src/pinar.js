import * as T from 'three'
import {Batch,box,tube,ball,label,texture} from './art.js'
import {clubAircraft} from './aircraft.js'
import {move,yaw,dist,random,collides,segment} from './geo.js'
import {airport,stripLength,stripAngle,runwayPoint as runway,coastLength,beachPoint,coastAngle,gate,gateWalk,wing,planeStand,standAngle,gateBooth} from './airfield.js'

const white='#fbfaf3',ivory='#dddcd0',blue='#19667c',dark='#293f45',grey='#899492',steel='#697b7d',yellow='#f3b839'
const tau=2*Math.PI
const centre=p=>p.reduce((a,v)=>a.map((x,i)=>x+v[i]/p.length),[0,0])

export function pinar({scene,lights,height,map,gravel,paving,asphalt,paint,strip,pine,plants}){
 const rng=random(914),b=new Batch(scene,240)
 const at=(p,h)=>[p[0],height(...p)+h,p[1]]
 const cube=(p,y,a,w,h,d,c,rx=0,rz=0)=>b.block(c,...at(p,y),w,h,d,-a,rx,rz)
 const rod=(p,h,r,c,y=0)=>b.add(tube,c,...at(p,y+h*.5),r,h,r)
 function panel(p,a,y,w,h,caption,bg=blue,fg=white){
   label(scene,caption,...at(p,y),-a,w,h,bg,fg)
 }
 function disc(p,r,h,surface,c,n=48){
   for(let j=0;j<n;j++){
     const a=j*tau/n,q=at(p,h)
     surface.quad(q,at(move(p,a,r),h),at(move(p,a+tau/n,r),h),q,c)
   }
 }
 function edge(p,r,h,w,start=0,end=48){
   for(let j=start;j<end;j++){
     const a=j*tau/48
     const q=(t,k)=>at(move(p,a+t*tau/48,r+k*w),h)
     paint.quad(q(0,0),q(0,1),q(1,1),q(1,0),white)
   }
 }
 function area(poly,surface,color,h){
   for(const [a,i,j] of T.ShapeUtils.triangulateShape(poly.map(p=>new T.Vector2(...p)),[])){
     const q=at(poly[a],h)
     surface.quad(q,at(poly[i],h),at(poly[j],h),q,color)
   }
 }
 // The public road ends on a turning head. Only the marked walk passes
 // the gate. Its opening is the same one used by the collision model.
 disc(gate,15.38,.026,asphalt,'#e1e2dd')
 const d=coastLength,entry=gateWalk[1],a=yaw(entry,wing)
 const road=(u,r)=>beachPoint(d+u,r)
 for(let i=0;i<36;i++){
   const p=move(gate,i*Math.PI/18,15)
   if(!map.airfield.bollards.includes(i))continue
   rod(p,.88,.12,blue)
   rod(p,.075,.121,white,.66)
   b.add(ball,grey,...at(p,.885),.126,.074,.126)
 }
 for(let i=0;i<4;i++){
   const p=road(-5+2.7*i,-8.5)
   strip(paint,move(p,coastAngle,0,-2.62),move(p,coastAngle,0,2.62),.1,0,.045,white)
 }
 strip(paint,road(-5,-11),road(3,-11),.1,0,.044,white)
 for(let i=0;i<3;i++){
   const p=road(4.5-2.7*i,4.7)
   strip(paint,p,move(p,coastAngle,0,2.75),.19,0,.043,white)
 }
 for(let i=-6;i<=6;i++){
   const p=road(10.3,1.14*i)
   if(i===4||i===5||i===6)continue
   cube(p,.118,coastAngle,.74,.19,.18,i%2?white:blue)
 }
 const drive=road(9,-.85)
 for(const i of [-1,1])rod(move(drive,coastAngle,0,i*1.72),2.59,.055,grey)
 cube(drive,2.32,coastAngle,4.83,1.36,.14,blue)
 panel(move(drive,coastAngle,-.09),coastAngle,2.54,4.68,.78,'AERÒDROM DEL PINAR')
 panel(move(drive,coastAngle,-.09),coastAngle,1.934,4.66,.47,'P    ·    AVIONETES     →',white,blue)
 strip(paving,entry,planeStand,4.55,0,.052,'#eadac0',1.3)
 const walkway=dist(entry,planeStand)
 // A low check-in kiosk, a terracotta plinth and the yellow walk connect
 // the car park to the apron. The covered window faces the turning circle.
 const booth=gateBooth
 const office=(r,y)=>move(booth,a,y,r)
 cube(booth,1.37,a,3.98,3.13,4.35,'#f3edda')
 cube(booth,.337,a,4.069,.72,4.43,blue)
 cube(booth,3.05,a,4.5,.23,5.02,steel)
 cube(office(-.76,-.77),2.82,a,5.72,.121,5.76,blue)
 const cabinGlass='#476771'
 cube(office(0,-2.187),1.86,a,3.47,1.24,.099,cabinGlass)
 cube(office(-1.992,0),1.86,a,.11,1.24,3.16,cabinGlass)
 for(let i=-1;i<=1;i++){
   cube(office(i*1.1,-2.271),1.87,a,.074,1.27,.1,white)
   cube(office(-2.086,i*1.035),1.87,a,.079,1.27,.074,white)
 }
 cube(office(-2.14,0),1.194,a,.49,.13,3.55,ivory)
 panel(office(0,-2.258),a,1.025,3.41,.379,'INFORMACIÓ   ·   LECN',blue)
 panel(office(-2.076,0),a+Math.PI/2,2.638,3.69,.314,'AEROCLUB   DE   CASTELLÓ')
 const paver=road(4.5,4.5)
 strip(paving,paver,entry,.87,0,.068,'#e1af58',.31)
 for(let i=1;i<30;i++){
   const p=move(entry,a,i*2.016)
   for(const k of [-1,1])cube(move(p,a,0,k*1.69),.087,a,.109,.016,1.42,i%2?white:'#e4ba60')
   if(i%6===1)for(const k of [-1,1])cube(move(p,a,0,.251*k),.096,a-k*.78,.149,.025,.79,'#e4ac38')
 }
 for(const v of [road(-4.4,-12.63),road(5.77,-9.6)]){
   rod(v,2.63,.045,steel)
   cube(v,2.43,coastAngle,.72,.72,.084,blue)
   panel(move(v,coastAngle,-.05),coastAngle,2.43,.646,.654,'P','#1e67a2')
 }

 for(const side of [-1,1]){
   const pt=(t,r=0)=>move(entry,a,t,side*(2.27+r))
   strip(paving,pt(1),pt(walkway-6),.21,0,.092,white)
   const tower=pt(5.4,.4)
   cube(tower,1.94,a,.52,3.98,.59,ivory)
   cube(tower,.41,a,.56,.82,.59,blue)
   for(let i=10;i<walkway-11;i+=4.5){
     const x=pt(i,.65)
     rod(x,.85,.085,steel)
     cube(x,.73,a,.15,.113,4.46,white)
     if((i-10)%18===0){
       rod(x,3.19,.058,dark)
       b.add(ball,white,...at(x,3.15),.195,.191,.195)
       lights.push(at(x,3.18))
     }
   }
   for(let i=side===1?22:10;i<walkway-20;i+=12){
     const x=pt(i+3,1.94)
     cube(x,.34,a,.81,.65,2.4,'#a26e56')
     b.add(plants.Seto,0xffffff,...at(x,.92),.94,.76+rng()*.36,2.38,-a)
     b.add(plants.Flor,0xffffff,...at(x,1.28),.87,.52,2.23,-a)
   }
 }
 const arch=move(entry,a,5.4)
 cube(arch,3.62,a,5.86,.974,.54,blue)
 panel(move(arch,a,-.285),a,3.62,4.79,.778,'AEROCLUB  ·  CASTELLÓ')
 panel(move(arch,a,.285),a+Math.PI,3.62,5.22,.84,'APARCAMENT  ↑')
 // Wire mesh on the seafront, interrupted by the portico.
 const net=texture((c,w,h)=>{
   c.clearRect(0,0,w,h);c.lineWidth=7;c.strokeStyle='#9ca198'
   for(let side of [-1,1]){
     c.beginPath();c.moveTo(0,side>0?0:h);c.lineTo(w,side>0?h:0);c.stroke()
   }
 },128)
 const netMat=new T.MeshLambertMaterial({map:net,alphaTest:.32,side:T.DoubleSide})
 const fence=(p,q)=>{
   const l=dist(p,q),a=yaw(p,q),m=move(p,a,l*.5),step=l/Math.ceil(l/3.82)
   const geo=new T.PlaneGeometry(l,1.97)
   const uv=geo.attributes.uv
   for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*l/.129,uv.getY(i)*15.26)
   const wall=new T.Mesh(geo,netMat)
   wall.position.set(...at(m,1.02))
   wall.rotation.y=-a+Math.PI/2;wall.receiveShadow=true;scene.add(wall)
   cube(m,2.02,a,.043,.071,l,grey)
   for(let t=0;t<l+.01;t+=step)rod(move(p,a,t),2.12,.052,grey)
 }
 fence(road(-35,7.36),road(-3,16))
 fence(road(-3,16),move(arch,a,0,2.82))
 fence(move(arch,a,0,-2.82),road(20,-3))
 fence(road(20,-3),[1681,6020])
 fence([1681,6020],[1750,6124])
 for(const p of [road(-23,12),road(-34,13),road(15,-13),road(18,-22),road(-16,15)])pine(...p,6+rng()*3)
 // The graphic surface of the main strip, edge lights, taxiways and
 // aprons share the long range road rendering and use the original axes.
 const light=ball.clone()
 light.userData.finishMaterial=new T.MeshBasicMaterial({color:0xffffff})
 for(const [,p] of airport.apron)area(p,gravel,'#c7c3b4',.025)
 for(const [,way] of airport.taxiway){
   for(let i=1;i<way.length;i++){
     strip(asphalt,way[i-1],way[i],6.1,0,-.013,'#c6c7c0',1.22)
     strip(paint,way[i-1],way[i],.125,0,.034,yellow,.07)
   }
 }
 const line=(surface,t,u,w,r,h,c)=>strip(surface,runway(t),runway(u),w,r,h,c)
 line(asphalt,0,stripLength,27,0,0,white)
 for(let t=50;t<stripLength-54;t+=28)line(paint,t,t+12,.37,0,.031,white)
 for(const side of [-1,1]){
   line(paint,0,stripLength,.27,13.1*side,.03,white)
   for(let i=0;i<6;i++)for(const r of [.88,stripLength-24.88])line(paint,r,r+24,1.07,side*(1.25+i*1.92),.031,white)
   for(let t=0;t<stripLength;t+=27){
     const p=runway(t,side*14.23)
     rod(p,.34,.087,yellow)
     b.add(light,t<30?'#7ceab0':t>849?'#fd8359':'#ffe6aa',...at(p,.375),.162,.121,.137)
   }
 }
 // The painted designations can be seen from the cockpit or on final.
 const number=(letter,t,r,dir)=>{
   const rows={1:['010','110','010','010','111'],8:['111','101','111','101','111'],
     3:['111','001','111','001','111'],6:['111','100','111','101','111']}[letter]
   for(let j=0;j<rows.length;j++)for(let k=0;k<3;k++){
     if(rows[j][k]!=='1')continue
     const m=t+(2-j)*dir*2.58
     line(paint,m-1.296,m+1.296,1.273,(r+(k-1)*1.264)*dir,.044,white)
   }
 }
 number(1,34,-2.76,1);number(8,34,2.76,1)
 number(3,stripLength-34,-2.76,-1);number(6,stripLength-34,2.76,-1)
 // Broad, weathered bands beside the strip follow its full length. Low,
 // irregular tufts break the edge without obstructing the taxiway.
 const tuft=new T.IcosahedronGeometry(1,0)
 const swatch=['#9c984f','#b4ae66','#beba75','#8e934a']
 for(const side of [-1,1]){
   for(let j=0;j<3;j++){
     line(gravel,.4,stripLength-.4,4.9,side*(15.88+j*4.85),-.191,swatch[(j+1)%4])
   }
   for(let i=0;i<1960;i++){
     const t=rng()*stripLength,d=side*(15.3+rng()*52)
     const p=runway(t,d)
     if(!collides(airport.aerodrome[0][1],...p,0))continue
     if(airport.taxiway.some(([,path])=>path.some((v,j)=>j&&segment(...p,path[j-1],v).d<5)))continue
     const h=.118+rng()*.205,w=h*(1.7+rng()*3.32)
     b.add(tuft,swatch[i%4],...at(p,-.119),w,h,w*.66,-stripAngle)
   }
 }

 const pad=centre(airport.helipad.find(([,p])=>p.length>1)[1])
 disc(pad,8.7,.032,gravel,'#a8aba5')
 edge(pad,7.36,.069,.29)
 for(const u of [-2,2])strip(paint,move(pad,.6,-3.3,u),move(pad,.6,3.3,u),.86,0,.071,white)
 strip(paint,move(pad,.6,0,-2),move(pad,.6,0,2),1,0,.076,white)
 helicopter(b,pad)
 for(const [, [p]] of airport.windsock){
   rod(p,6.43,.064,white)
   for(let j=0;j<6;j++){
     const r=.51-.047*j,v=move(p,1.37,j*.61)
     b.add(tube,j%2?white:'#e96232',...at(v,6.21-.11*j-.013*j*j),r,.72,r,-1.37,-1.31)
   }
 }

 // A barrel-vaulted hangar is drawn inside its oriented footprint. End
 // profiles, ribs, door leaves and low windows remain visible on approach.
 const archShape=new T.CylinderGeometry(1,1,1,20,1,false,Math.PI/2,Math.PI)
 function shed(p,i,hangar){
   const origin=centre(p)
   const longest=p.map((q,j)=>[q,p[(j+1)%p.length]]).sort((a,b)=>dist(...b)-dist(...a))[0]
   const a=yaw(...longest)
   const span=k=>{
     const x=p.map(q=>(q[0]-origin[0])*Math.sin(a+k)-(q[1]-origin[1])*Math.cos(a+k))
     return Math.max(...x)-Math.min(...x)
   }
   const w=span(Math.PI/2),l=span(0),H=hangar?Math.min(5.73,w*.45+1.5):2.96
   const door=hangar?i%3===0?'#2d6555':i%3===1?'#81938b':'#d7dbc8':blue
   const roof=hangar?'#cbcfc8':'#e0e6dc'
   const pt=(t,r=0)=>move(origin,a,t,r)
   cube(origin,H*.5-.16,a,w,H+.38,l,i%3?white:ivory)
   if(hangar){
     const rise=Math.min(3.43,w*.34)
     b.add(archShape,roof,...at(origin,H),w*.531,l+.43,rise,-a,Math.PI/2)
     for(let t=-l*.5;t<l*.5;t+=2.6)b.add(archShape,grey,...at(pt(t),H),w*.538,.089,rise+.048,-a,Math.PI/2)
   }else cube(origin,H+.11,a,w+.38,.2,l+.47,roof)
   for(const k of [-1,1]){
     cube(pt(k*(l/2+.033)),H*.46,a,w*.9,H*.91,.15,door)
     for(let j=-3;j<=3;j++)cube(pt(k*(l/2+.115),j*w*.12),H*.46,a,.057,H*.91,.08,grey)
     const n=Math.max(1,Math.floor(l/3.5))
     for(let j=0;j<n;j++){
       const t=l*((j+.5)/n-.5)
       cube(pt(t,k*(w/2+.065)),H*.67,a,.133,.97,l/n*.79,dark)
       cube(pt(t,k*(w/2+.161)),H*.67,a,.11,1.04,.073,ivory)
     }
     cube(pt(0,k*w*.5),.34,a,.132,.7,l,door)
   }
 }
 airport.hangar.forEach(([,p],i)=>shed(p,i,true))
 airport.cabins.forEach(([,p],i)=>shed(p,i,false))
 const school=[[[1619,6043],-1.93,.89,'#ffded2'],[[1733,6790],.67,.95,'#f2e7fb'],[[1742,6782],.73,.91,white],[[1822,6717],.52,1.04,'#f1f3de']]
 clubAircraft(b,height,school)
 disc(school[0][0],6.97,.012,gravel,'#c7c2ae')
 strip(gravel,[1606.7,6037.7],[1617,6042],4.7,0,.003,'#bdbcae')
 for(const [p,a] of [...school,[planeStand,standAngle]]){
   const pt=(t,r)=>move(p,a,t,r)
   for(const k of [-1,1]){
     strip(paint,pt(-2.65,k*3.86),pt(2.94,k*3.86),.128,0,.052,white)
     strip(paint,pt(3,k*3.86),pt(3,k*2.03),.124,0,.052,white)
   }
   strip(paint,pt(-2.15,0),pt(3,0),.13,0,.055,yellow)
   strip(paint,pt(1.979,-.56),pt(1.979,.56),.126,0,.055,yellow)
 }
 for(const [x,z] of [[1629,6014],[1639,6013],[1650,6021],[1658,6033],[1664,6048],[1671,6061],[1676,6075],[1689,6086],[1694,6095]]){
   pine(x,z,5.34+rng()*3.53)
 }
 for(let i=0;i<38;i++)pine(1510+rng()*412,6854+rng()*84,6+rng()*6)
 b.flush()
}

// A static two-seat helicopter marks the heliport. The player aircraft is
// the high wing monoplane on the neighbouring apron.
function helicopter(b,p){
 const a=-.64
 const add=(shape,c,t,r,y,w,h,d,x=0,z=0,u=0)=>{
   const [px,pz]=move(p,a,t,r)
   b.add(shape,c,px,y,pz,w,h,d,-a+u,x,z)
 }
 const orange='#e35627',glass='#284751'
 add(ball,orange,0,0,1.58,1.18,.97,2.1)
 add(ball,glass,.72,0,1.74,1.14,.91,1.33)
 add(ball,ivory,-.69,0,2.32,.81,.54,1.12)
 add(box,orange,-3.93,0,1.96,.29,.45,4.75,-.14)
 add(box,white,-6.14,0,2.63,.18,2,.81,-.37)
 add(box,orange,-6.45,0,3.54,.18,.24,.89)
 add(box,white,-5,0,2.21,2.4,.094,.59)
 for(const i of [-1,1]){
   add(box,white,.09,i*1.092,1.79,.06,1.35,.116,-.16)
   add(box,orange,.39,i*.98,1.16,.16,.17,1.44,.05)
   add(tube,steel,-.16,i*.97,.26,.08,3.72,.08,Math.PI/2)
   add(tube,steel,1.85,i*.97,.38,.08,.56,.08,1.05)
   for(const k of [-1,1])add(tube,steel,k*.85,i*.78,.62,.067,.88,.067,0,i*.44)
 }
 add(tube,dark,-.27,0,2.99,.113,1.14,.113)
 for(let j=0;j<3;j++){
   const angle=j*tau/3+.51
   const blade=(r,c,len)=>add(box,c,-.27+r*Math.sin(angle),r*Math.cos(angle),3.49,len,.054,.26,0,0,angle)
   blade(2.42,dark,4.83);blade(4.79,yellow,.29)
 }
 add(tube,dark,-6.16,.24,2.76,.083,.46,.083,0,Math.PI/2)
 for(let i=0;i<2;i++)add(box,dark,-6.16,.43,2.76,.057,.127,1.84,.42+i*Math.PI/2)
}
