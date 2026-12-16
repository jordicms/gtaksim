import * as T from 'three'
import {box,tube,ball,PI} from './art.js'
import {playground,spray} from './corts.js'
import {guitar} from './estacio.js'

const bronze='#875133',iron='#425258',pearl='#ede1c5',jade='#467e78',stone='#d1c5b1',dark='#594031',
 plum='#9b4f99',apple='#b84437',yellow='#e5b34a',blue='#315b95',pair=[-1,1]

// A solid back and a pierced soundboard keep the aperture dark when
// viewed across the pool. The neck and bridge lie in the same plane.
function instrument(local,p){
 const contour=new T.Shape()
 contour.moveTo(0,.37)
 contour.bezierCurveTo(-.58,.37,-.76,.81,-.43,1.14)
 contour.bezierCurveTo(-.21,1.36,-.57,1.48,-.4,1.78)
 contour.bezierCurveTo(-.34,1.89,-.14,1.93,0,1.93)
 contour.bezierCurveTo(.14,1.93,.34,1.89,.4,1.78)
 contour.bezierCurveTo(.57,1.48,.21,1.36,.43,1.14)
 contour.bezierCurveTo(.76,.81,.58,.37,0,.37)
 const hole=new T.Path()
 hole.absarc(0,1.331,.179,0,2*PI,false)
 contour.holes.push(hole)
 const front=new T.ExtrudeGeometry(contour,{depth:.257,bevelSegments:2,bevelSize:.014,bevelThickness:.016,curveSegments:9})
 const pos=(shape,c,u,h,d,w,y,l,a=0,tilt=0)=>local(p,shape,c,d,-u,h,w,y,l,PI/2,tilt,a)
 const b=(...params)=>pos(box,...params)
 pos(front,bronze,0,0,-.129,1,1,1)
 pos(tube,'#32282a',0,1.331,-.12,.185,.021,.185,0,PI/2)
 const rim=new T.TorusGeometry(.197,.017,5,28)
 pos(rim,'#bc9c62',0,1.331,.157,1,1,1)
 b(dark,0,2.284,.021,.195,1.53,.237)
 b('#633d2c',0,2.278,.147,.166,1.51,.037)
 b(jade,0,3.185,-.011,.243,.428,.186,0,-.36)
 b('#b68f58',0,.809,.165,.486,.109,.118)
 b(pearl,0,.836,.224,.299,.028,.021)
 b(pearl,0,3.005,.168,.192,.036,.034)
 for(let j=0;j<13;j++)b('#ba936b',0,1.647+j*.065+j*j*.0038,.175,.174,.017,.024)
 for(const k of pair){
   for(let j=0;j<3;j++){
     const y=3.067+.117*j
     pos(tube,'#b19b7c',k*.134,y,.031-j*.037,.017,.162,.017,PI/2)
     pos(ball,pearl,k*.193,y,.031-j*.037,.036,.045,.026)
     b(j%2?pearl:'#dbb86d',k*(.017+j*.031),1.925,.211,.008,2.18,.009,0,-.019)
   }
   // Cut metal scrolls to either side of the water spout.
   for(let j=0;j<4;j++){
     const u=k*(.34+.076*Math.sin(j+1)),y=.76+.158*j
     b(jade,u,y,.159,.055,.23,.053,k*Math.cos(j)*.41)
     pos(ball,j%2?'#ada97c':'#88aaa4',u+.075*k,y+.077,.18,.088,.051,.035,.43*k)
   }
 }
}

function fountain({batch,height,plants,scene,breezes},{p,w,d}){
 const y=height(...p),x=p[0],z=p[1]
 // The pavement slopes down towards the road, but the waterline and
 // coping are level. Sink the foundation just below the higher edge.
 const local=([a,b],g,c,u,v,h,...size)=>batch.add(g,c,a+u,y+h,b+v,...size)
 const b=(...args)=>local(p,box,...args)
 b('#b2a593',0,0,.036,w-.09,.426,d-.09)
 b('#488e91',0,0,.251,w-.49,.078,d-.49)
 for(const k of pair){
   b(stone,0,k*(d/2-.155),.176,w,.374,.306)
   b(stone,k*(w/2-.155),0,.176,.306,.374,d-.587)
   for(let j=0;j<10;j++){
     const t=(j+.5)/10-.5
     b(j%3?'#e7dcca':'#ded4be',w*t,k*(d/2-.226),.384,w/10-.008,.068,.451)
     b('#afbb90',w*t,k*(d/2-.441),.35,w/10-.006,.103,.057)
   }
   for(let j=0;j<4;j++){
     const t=((j+.5)/4-.5)*(d-.894)
     b(j%2?'#e1d7c3':'#e9dfc9',k*(w/2-.227),t,.384,.451,.069,(d-.894)/4-.009)
   }
   for(const side of pair){
     const u=k*(w/2-.363),v=side*(d/2-.368)
     b('#67533a',u,v,.42,.562,.058,.565)
     local(p,plants.Seto,'#bfd0a1',u,v,.6,.734,.541,.731,side*1.12)
   }
 }
 b(dark,guitar[0]-x,0,.365,1.05,.212,1.22)
 instrument(local,guitar)
 // One low, forward jet from the bridge and small circular ripples.
 const origin=guitar[0]+.218,h=.787
 const water=t=>h+.26*t-.749*t*t
 for(let j=0;j<16;j++){
   const a=j/16,t=(j+1)/16,dy=water(t)-water(a),dx=2.8/16
   batch.add(tube,j%3?'#91cfd4':'#c6ebeb',origin+2.8*(a+t)/2,y+(water(t)+water(a))/2,z,.022,Math.hypot(dx,dy)+.006,.022,0,0,-Math.atan2(dx,dy))
 }
 const hit=origin+2.8
 for(const [r,c,l] of [[.512,'#7ab7b2',.29],[.391,'#42888c',.304],[.227,'#bce3d6',.318]]){
   batch.add(tube,c,hit,y+l,z,r,.02,r*.74)
 }
 spray(scene,breezes,[[hit,y+.31,z,.147]])
}

// The purple chute uses the same slope and handrails as Les Corts.
// Add the low stair, the cheeks and the landing visible from the street.
export function play(local,{p,type},chuteColor=plum){
 const b=(...args)=>local(p,box,...args)
 const t=(...args)=>local(p,tube,...args)
 const s=(...args)=>local(p,ball,...args)
 if(type==='slide'){
   const chute=(p,g,c,u,v,h,w,y,d,turn=0,...rest)=>local(p,g,c,.553-u,-v,h,w,y,d,PI+turn,...rest)
   playground({local:chute},p,'slide',{chute:chuteColor,rail:'#753775'})
   b(iron,-1.035,0,1.674,.962,.107,.89)
   for(let j=0;j<6;j++)b('#938970',-2.03+.134*j,0,.187+j*.266,.197,.082,.828)
   for(let k of pair){
     for(const u of [-1.25,-.621])b(iron,u,.401*k,.854,.081,1.69,.09)
     b(iron,-1.632,.404*k,.895,.114,1.942,.119,0,0,-.478)
     b(plum,-1.332,.482*k,1.226,2.24,.354,.112,0,0,1.08)
     b(plum,-.899,.486*k,1.846,.866,.581,.112)
     s(plum,-.915,.486*k,2.118,.414,.261,.057)
     s(iron,-.889,.552*k,1.991,.044,.044,.021)
   }
 }else if(type==='board'){
   b(yellow,0,0,.477,1.28,.884,.121)
   b(yellow,0,0,.98,1.04,.131,.126)
   for(let k of pair){
     b(iron,k*.469,0,.199,.072,.44,.155)
     t(iron,.365*k,0,.653,.103,.154,.103,0,PI/2)
     t('#93b5b1',.365*k,0,.653,.076,.162,.076,0,PI/2)
   }
 }else if(type==='spring'){
   playground({local},p,'spring',{lever:yellow,coil:blue})
   for(const k of pair){
     const x=.948*k,y=.94-.041*k
     s(apple,x,0,y,.178,.207,.12)
     s(apple,x-.145*k,0,y-.06,.158,.112,.112)
     for(let side of pair)s(pearl,x-.047*k,side*.11,y+.028,.035,.038,.023)
   }
 }else{
   for(let i=0;i<5;i++)t(i%2?blue:iron,0,0,.069+i*.08,i%2?.089:.137,.085,i%2?.089:.137)
   if(type==='flower'){
     for(let j=0;j<5;j++)s(apple,.197*Math.cos(j*1.257),.197*Math.sin(j*1.257),.435,.128,.052,.129)
     t(yellow,0,0,.459,.164,.073,.164)
   }else if(type==='pony'){
     s(apple,0,0,.468,.165,.124,.457)
     s(apple,0,.267,.724,.139,.341,.116,0,.368)
     s(apple,0,.381,.905,.144,.146,.146)
     t(iron,0,.251,.729,.031,.458,.031,0,0,PI/2)
     for(const k of pair)s(pearl,k*.126,.361,.939,.031,.037,.041)
   }else{
     b('#6f9841',0,0,.539,.682,.214,.185)
     for(const k of pair)t(iron,.31*k,0,.478,.139,.196,.139,0,PI/2)
     b(apple,.241,0,.753,.121,.46,.165,0,0,-.448)
     t(iron,.324,0,.884,.038,.424,.038,0,PI/2)
   }
 }
}

function tiles({strip,paving},items){
 // Split at each change of colour so even the checkerboard follows
 // the grade towards the crossing, without stacked coplanar surfaces.
 const band=(x,u,z,v,c,y=.03)=>strip(paving,[x,z], [u,z],v-z,(v-z)*.5,y,c)
 const dark='#8d8a82',pale='#e3daca'
 const xs=[-876.24,-873.57,-872.63,-861.92,-860.96,-858.27]
 const zs=[-217.17,-214.31,-213.38,-203.55,-202.57,-196.82,-195.32]
 for(let i=1;i<xs.length;i++)for(let j=1;j<zs.length;j++){
   const x=xs[i-1],z=zs[j-1]
   if(i===5&&j===3){
     for(let a=0;a<5;a++)for(let b=0;b<18;b++)
       band(x+a*.538,x+(a+1)*.538,z+b*9.83/18,z+(b+1)*9.83/18,(a+b)%2?dark:pale)
   }else band(x,xs[i],z,zs[j],i%2===0||j%2===0?dark:pale)
 }
 for(const {type,p:[x,z],w,d} of items)if(type==='slide'||type==='spring')
   band(x-w/2-.186,x+w/2+.186,z-d/2-.174,z+d/2+.174,'#706c68',.046)
}

export function planeTree(add,stamp,plants,z,ground=0){
 const b=(...args)=>add(box,...args)
 const t=(...args)=>add(tube,...args)
 add(stamp,0xffffff,0,0,.011,4.48,1,4.48)
 b('#817361',0,0,ground-.019,1.34,.067,1.34)
 t('#93846d',0,0,1.643,.181,3.376,.181)
 for(let j=0;j<6;j++){
   const turn=j*2.39+z,dx=Math.sin(turn),dz=Math.cos(turn),h=2.93+(j%3)*.51
   t(j%2?'#b1a38b':'#9f9981',dx*.42,dz*.42,h,.081,2.189,.081,turn,.622)
   add(plants.Seto,j%3?'#a4bb8e':'#c6cb96',1.25*dx,1.25*dz,h+1.57,3.49,2.91,3.36,turn)
 }
}

export function estacioView(view,items){
 const {batch,height,plants,props,stamp,lights}=view
 tiles(view,items)
 for(const item of items){
   const {p:[x,z],p,w,d,type,a}=item
   const base=height(x,z)
   const local=(_,g,c,u,v,y,...args)=>batch.add(g,c,x+u,base+.041+y,z+v,...args)
   const add=(...args)=>local(p,...args)
   const b=(...args)=>add(box,...args)
   const t=(...args)=>add(tube,...args)
   if(type==='pool'){fountain(view,item);continue}
   if(type==='fence'){
     const span=Math.max(w,d),n=Math.ceil(span/.159)
     const bar=(c,u,y,r,h,depth)=>d>w?b(c,0,u,y,depth,h,r):b(c,u,0,y,r,h,depth)
     // Keep the square grid parallel to the slope.
     const drop=position=>height(x+(d>w?0:position),z+(d>w?position:0))-base
     for(let i=0;i<=n;i++){
       const u=(i/n-.5)*span,post=i%10===0||i===n
       bar('#637374',u,drop(u)+(post?.371:.447),post?.058:.032,post?.816:.652,.044)
     }
     for(const y of [.156,.302,.459,.616,.774]){
       const tilt=Math.atan((drop(span/2)-drop(-span/2))/span)
       b(y>.77?iron:'#758384',0,0,y,span+.035,y>.77?.063:.03,.053,d>w?-PI/2:0,0,tilt)
     }
     continue
   }
   if(type==='plane'){
     planeTree(add,stamp,plants,z)
     continue
   }
   if(type==='lamp'){
     t(iron,0,0,1.715,.063,3.47,.063)
     t(iron,0,0,.374,.121,.819,.121)
     t(iron,0,0,3.303,.046,1.167,.046,0,0,PI/2)
     for(let k of pair){
       t(iron,k*.513,0,3.381,.084,.201,.084)
       add(ball,'#fff5d5',k*.513,0,3.634,.237,.237,.237)
       lights.push([x+k*.513,base+3.689,z,'shared'])
     }
     continue
   }
   if(type==='bench'||type==='bin'){
     add(stamp,0xffffff,0,0,.009,type==='bench'?2.43:1.04,1,1.08,a)
     add(type==='bench'?props.Banco:props.Papelera,0xffffff,0,0,.007,1,1,1,a)
     continue
   }
   if(type==='bush'||type==='thuja'){
     b(stone,0,0,.24,w-.086,.547,d-.086)
     b('#e8decb',0,0,.494,w,.139,d)
     b('#6b5945',0,0,.568,w-.138,.052,d-.138)
     const tall=type==='thuja'
     add(plants.Seto,tall?'#829188':'#aabb9e',0,0,tall?1.196:.739,tall?.854:.99,tall?1.63:.669,.94,z)
     continue
   }
   play(local,item)
 }
}
