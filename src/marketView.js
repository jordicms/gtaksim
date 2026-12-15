import {box,tube,ball} from './art.js'
import {offset} from './ratlla.js'
import {frontages} from './eurosol.js'
import {terraceTable} from './beachBusinessView.js'

const white='#fbfaf3',linen='#e8dfce',black='#262729',gold='#ffd46c',pine='#40796a'
const iron='#495555',brown='#805645',cream='#eedfbd',leaf='#647b40'
const half=Math.PI/2

function planter({local},p,x,z,h=1,y=0){
 local(p,tube,brown,x,z,y+.34*h,.316*h,.679*h,.301*h)
 local(p,tube,cream,x,z,y+.667*h,.342*h,.144*h,.33*h)
 local(p,tube,'#765037',x,z,y+1.11*h,.075*h,.87*h,.078*h)
 for(let i=0;i<8;i++){
   const a=i*Math.PI/4,d=.272*h
   local(p,ball,i%3?leaf:'#91a956',x+d*Math.cos(a),z-d*Math.sin(a),y+(1.414+i%2*.25)*h,
     .078*h,.503*h,.086*h,a,0,-1.23+i%2*.53)
 }
}

function outlet(view){
 const {plan,local,letter,plants}=view
 const q=frontages.onAir,b=(...args)=>local(q,box,...args)
 for(const {q:r,l,type} of plan.runs){
   if(type==='bamboo')continue
   const c=(...args)=>local(r,box,...args)
   c('#887257',0,0,.389,.296,.855,l)
   const n=Math.ceil(l/.429)
   for(let j=0;j<3;j++)for(let i=0;i<n;i++)c(i%4===0?'#c6ad90':(i+j)%3?'#d8bd9f':'#e6d3bd',
     .013,(i+.5-n/2)*l/n,.304+j*.192,.298,.17,l/n-.024)
   c(linen,0,0,.827,.346,.111,l)
   for(const z of [-l/2,l/2])c(white,0,z,1.103,.162,.642,.14)
   for(const y of [.916,1.389])c(white,0,0,y,.145,.074,l)
   if(type==='outlet'){
     letter('360° ON AIR',offset(r,.109,0),1.241,l-.136,.619,half,white,black)
     c(black,-.08,-1.236,2.088,.072,3.966,.075)
     c('#8c5141',-.08,-.767,3.023,.065,1.906,.843,0,.09)
     c(brown,-.054,-.761,3.988,.065,.247,.568,0,.079)
     letter('360°',offset(r,-.023,-.763),3.207,.812,.419,half,brown,white)
     letter('ON AIR',offset(r,-.023,-.763),2.82,.8,.329,half,brown,white)
   }else if(type==='shade'){
     for(let i=0;i<8;i++)c('#e3e3da',0,0,1.126+.161*i,.1,.152,l)
   }else{
     c('#658477',0,0,1.147,.058,.436,l)
     if(l<6)letter('OUTLET',offset(r,.103,0),1.152,l-.115,.521,half,cream,brown)
   }
 }
 // The path, garden walls and shade run back at an angle from the gates.
 for(const [x,z,w,l] of [[8.32,-3.848,7.05,3.343],[8.35,5.79,9.91,3.984],[13.63,9.505,3.973,2.551]]){
   b(white,x,z,.337,w,.513,l)
   b('#83903d',x,z,.581,w-.16,.12,l-.16)
   for(let k=0;k<6;k++)local(q,plants.Seto,k%3?leaf:'#9aaf58',x+(k-2.5)*w/6.03,z+.355*Math.sin(k),.887,w*.257,.854,l*.51)
 }
 for(const z of [-4.84,4.84])planter(view,q,1.117,z,.846,.16)
 for(let j=0;j<6;j++){
   const y=3.509+j*3.072
   b(white,-.883,0,y,3.472,.213,11.44)
   for(const h of [.367,1.154])b(white,.822,0,y+h,.151,.117,11.35)
   for(let i=0;i<36;i++)b(white,.816,(i-17.5)*.315,y+.668,.064,1.058,.061)
   if(j===0)continue
   for(const z of [-3.65,0,3.65])b(white,-.745,z,y-1.397,.185,2.881,.2)
 }
 for(const k of [-1,1])b(white,-.968,5.519*k,11.203,3.666,15.531,.166)
}

function restaurant(view){
 const {local,letter,glass}=view,q=frontages.sanLuis
 const b=(...args)=>local(q,box,...args)
 // The curved return in Calle de la Punta wraps around the cadastral
 // arc. Keep the entrance, glass windscreens and restaurant fascia free.
 for(let i=0;i<13;i++){
   const a=(i+.5)*half/13,u=Math.cos(a),v=Math.sin(a)
   const x=-2.24+2.333*u,z=3.83+2.333*v
   b(black,x,z,1.276,.213,2.621,.313,-a)
   b('#92928c',x+.058*u,z+.058*v,1.081,.167,.077,.311,-a)
   b(black,x,z,3.161,.257,.773,.325,-a)
   if(i%3===0)planter(view,q,x-.3*u,z-.3*v,.648,2.387)
 }
 for(let i=0;i<6;i++){
   const z=4.608-i*1.436
   if(i!==3)b(black,.071,z,.364,.266,.714,1.457)
   if(i<2||i>4){
     local(q,glass,'#a2c2d1',.203,z,1.527,.053,1.588,1.43)
     b(iron,.193,z+.69,1.489,.083,1.782,.09)
   }
 }
 for(const x of [-.42,-3.96,-7.39])for(const z of [-4.949,3.21])
   b(white,x,z,4.929,.184,3.312,.188)
 b(linen,-3.964,-.831,6.107,7.821,.118,8.981,0,0,-.041)
 for(let j=0;j<9;j++)b(white,-3.911,-5.173+1.074*j,6.03,7.899,.143,.115,0,0,-.041)
 b(black,-.102,-.826,5.841,.168,.52,8.949)
 letter('SAN LUIS   restaurante y pizzería',offset(q,-.001,-.826),5.859,8.944,.519,half,black,white)
 for(let j=0;j<6;j++)local(q,glass,'#c1d6d3',-.38,j*1.378-4.34,4.108,.06,1.169,1.357)
 b('#454544',-.399,-.961,3.574,.086,.328,8.289)
 for(const x of [-2.121,-5.446])for(const z of [-3.753,-.925,1.94]){
   terraceTable(view,q,x,z,3.65,[white,white,'#e0c099'])
   local(q,tube,'#eac291',x,z,5.451,.297,.411,.297)
   local(q,tube,black,x,z,5.777,.021,.368,.021)
 }
 for(const z of [-5.088,3.127])planter(view,q,-1.013,z,.852,3.574)
 const corner=offset(q,-10.07,1.241)
 corner[2]-=2.175
 // Continue the dark base and horizontal windows down the side street.
 for(let j=0;j<6;j++){
   const z=(j-2.5)*2.365
   local(corner,box,black,0,z,.786,.222,1.746,2.381)
   local(corner,box,'#5e716b',0,z,2.392,.214,1.571,2.365)
   local(corner,box,white,0,z-1.16,2.368,.265,1.845,.087)
 }
 local(corner,box,black,0,0,3.312,.301,.411,14.315)
}

function benisol(view){
 const {local,letter,glass}=view
 const q=frontages.market,b=(...args)=>local(q,box,...args)
 // The white diagonals span the glazed public staircase from 136.
 // Their feet meet at the outside of the shop, off the through path.
 b(white,-1.271,.833,3.635,14.448,.354,15.156)
 b(white,5.97,.735,3.987,.18,.624,15.376)
 for(const h of [4.444,4.862])b(white,5.973,.74,h,.084,.085,15.237)
 for(let i=0;i<=7;i++)b(white,5.973,.74+(i-3.5)*2.161,4.451,.083,.948,.085)
 for(const [start,end] of [[-6.314,-2.682],[4.843,-2.682]]){
   const angle=Math.atan2(3.64,end-start)
   b(white,5.671,(start+end)/2,1.977,.331,.337,Math.hypot(end-start,3.64),0,-angle)
 }
 for(let i=0;i<8;i++){
   const z=-5.765+i*1.334
   if(i!==4)b(white,5.42,z-.652,1.271,.158,2.309,.119)
   if(i!==3&&i!==4)local(q,glass,'#90afae',5.412,z,1.284,.031,2.243,1.277)
 }
 b(white,5.41,-.994,2.453,.218,.14,10.854)
 for(const x of [2.41,5.212])for(const z of [-6.314,5.131])b(white,x,z,1.827,.174,3.69,.176)
 b(pine,6.127,-.414,3.829,.19,.743,6.046)
 letter('MERCA   BENISOL',offset(q,6.245,-.414),3.841,6.022,.711,half,pine,gold)
 b(iron,5.951,-6.391,3.699,.088,7.264,.11)
 for(const k of [-1,1]){
   const y=k===1?6.877:6.087
   b(pine,5.357,-6.446,y,1.954,.774,.106)
   for(const s of [-1,1])letter(k>0?'MERCA':'BENISOL',offset(q,5.357,-6.446+.074*s),y,1.927,.757,s>0?0:Math.PI,pine,gold)
 }
 for(let j=0;j<4;j++)planter(view,q,4.981,-5.712+j*3.163,.923,3.846)
 // The dark barber's blade can be read from either direction on the street.
 const corner=offset(q,3.487,-9.489)
 for(const k of [-1,1])local(corner,box,iron,-.612,k*.517,2.973,2.164,.089,.092)
 local(corner,box,black,.508,0,2.899,.13,.722,2.652)
 letter('CABAÑERO',offset(corner,.597,0),2.902,2.651,.699,half,black,white)
}

function exotic(view){
 const {plan,local,letter,plants}=view,q=frontages.bocaPez
 const b=(...args)=>local(q,box,...args)
 const cocoa='#382930',bamboo='#764735',ivory='#e7d6b1'
 for(const {q:r,l,type} of plan.runs){
   if(type!=='bamboo')continue
   const c=(...args)=>local(r,box,...args)
   c(white,0,0,.603,.311,1.289,l)
   c(cocoa,0,0,1.61,.111,.803,l)
   const n=Math.max(2,Math.round(l/3.6))
   for(let j=0;j<n;j++){
     const z=(j+.5-n/2)*l/n
     if(j%2===0){
       for(let i=0;i<14;i++){
         const a=z+(i-6.5)*l/n/14
         for(let u=0;u<3;u++)c((u+i)%3?bamboo:'#935a45',u%2?-.023:.021,a,1.371+.302*u,
           .219,.288,.169,0,0,(u+i)%2?.136:-.099)
       }
     }else{
       letter('· P · E · Z ·',offset(r,-.077,z),1.574,l/n*.506,.347,-half,cocoa,ivory)
       for(const k of [-1,1])for(let i=0;i<4;i++)c(ivory,-.073,z+k*l/n*(.432-.033*i),
         1.53-.031*i,.022,.423-i*.049,.055,0,k*(.172+.19*i))
     }
   }
 }
 for(const [x,z,w,l] of [[-3.03,-5.06,5.15,3.939],[-4.87,3.893,4.86,2.466]]){
   b('#d5b084',x,z,.39,w,.578,l)
   for(let i=0;i<8;i++){
     const x1=x+(i-3.5)*w/8
     local(q,plants.Seto,i%2?leaf:'#50874b',x1,z+.487*Math.cos(5*i),.952,1.284,1.45,1.512)
     for(let j=0;j<3;j++)local(q,ball,(i+j)%3?'#5c7935':'#829c47',x1,z+.254*j,1.753+.253*Math.cos(i+j),
       .132,.988,.293,i+j,.347,.675*Math.cos(j+i))
   }
 }
 for(const z of [-3.319,3.557]){
   b(bamboo,-3.684,z,1.863,.201,3.857,.162)
   b(bamboo,1.689,z,3.714,11.337,.169,.149)
 }
 for(let i=0;i<29;i++)b(i%4?'#a16c45':'#c89661',1.871,(i-14)*.298,3.864,11.674,.107,.177)
 for(const x of [-3.446,-1.944]){
   const side=x< -2?-2.198:2.197
   local(q,tube,cocoa,x,side,3.236,.023,1.227,.023)
   local(q,ball,ivory,x,side,2.759,.305,.366,.326)
   local(q,tube,bamboo,x,side,2.692,.339,.099,.346)
 }
}

function gap(view){
 const {local}=view,q=frontages.villalmar,b=(...args)=>local(q,box,...args)
 const top=3.401
 b(white,9.886,19.914,top,9.978,.192,.216)
 for(let i=0;i<=6;i++){
   const x=5.015+i*1.553
   b(white,x,19.885,1.841,.113,3.201,.203)
   if(i<6)b('#65817b',x+.741,19.861,1.867,1.439,2.913,.182)
 }
 for(const z of [22.038,25.673]){
   b('#b89873',.72,z,.699,.548,1.351,.503)
   b(cream,.72,z,1.366,.614,.13,.61)
   b(black,.72,z,1.732,.103,.771,.106)
   b(black,.72,z,2.069,.298,.487,.311)
   b('#ffebb9',.72,z,2.068,.314,.344,.314)
   b(black,.72,z,2.346,.386,.134,.393)
 }
 for(const k of [-1,1])b(white,1.911,23.853+k*1.658,.761,2.244,.143,.122)
 // Shade the exposed underside of the terracotta eaves and support it.
 b('#e5d7c2',2.213,9.906,3.559,2.288,.191,7.598)
 b(white,1.158,9.906,3.522,.154,.318,7.736)
 for(const z of [6.203,13.607])b(white,1.195,z,1.837,.241,3.36,.214)
}

function apron(view){
 const {paving,height,plan}=view
 for(const {q,ax,bx,az,bz,color,h} of plan.aprons){
   const point=(x,z)=>{
     const [a,b]=offset(q,x,z)
     return [a,height(a,b)+h,b]
   }
   for(let z=az;z<bz;z+=1.662){
     const u=Math.min(bz,z+1.662)
     paving.quad(point(ax,z),point(ax,u),point(bx,u),point(bx,z),color)
   }
 }
}

export function marketView(view){
 apron(view)
 outlet(view)
 restaurant(view)
 benisol(view)
 exotic(view)
 gap(view)
}
