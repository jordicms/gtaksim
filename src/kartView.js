import {CylinderGeometry} from 'three'
import {box,tube} from './art.js'
import {kit} from './hotelGardens.js'
import {streetFrame} from './coastProps.js'
import {random} from './geo.js'
import {kartBase} from './kartTrack.js'
import {kartBays,kartKerb} from './kart.js'
import {raceway,barriers,vergeTyres} from './kartRoad.js'
import {kartSigns} from './kartSigns.js'
import {clubhouse} from './kartDeck.js'
import {pitLane,pitRows} from './kartPits.js'

const white='#fbfaf3',black='#1b1b20',stone='#d1caba',grey='#b1b7b7',iron='#363b40',slate='#566264',
 wood='#946744',oak='#765037',blue='#2258b0',leaf='#557445'
const half=Math.PI/2

function parking(view){
 const {strip,paint,paving}=view
 const {point,floor,q}=kit(view,kartBase)
 // Share every edge of the trapezoids along the varying grade. The far
 // row is almost parallel to the exit, the near one angled to Frares.
 const boundary=[[-96,13.19],[-44.12,13.19],[-5.7,8.17],[-5.69,.019],[25.1,.019],[27.73,.019],
   [27.74,5.279],[45.46,5.279],[45.47,15.36],[61.86,21.88],[96.81,30.01],[122.34,37.81]]
 for(let i=1;i<boundary.length;i++){
   const [x0,z0]=boundary[i-1],[x1,z1]=boundary[i]
   if(x1-x0<.04)continue
   const n=Math.ceil((x1-x0)/2.15),m=5
   function p(a,b){
     const u=a/n,x=x0+u*(x1-x0),z=z0+u*(z1-z0)
     return point(x,z+(kartKerb(x)-2.165-z)*b/m,.041)
   }
   for(let j=0;j<n;j++)for(let k=0;k<m;k++)
     paving.quad(p(j,k),p(j+1,k),p(j+1,k+1),p(j,k+1),'#a6a199')
 }
 const stripe=(a,b,w=.094,color=white)=>strip(paint,a,b,w,0,.088,color)
 for(const [j,p] of kartBays.entries()){
   const {q}=kit(view,p),l=j<14?2.45:2.68
   const w=j<14?1.235:1.524
   for(const k of [-1,1])stripe(q(w*k,-l),q(w*k,l))
   stripe(q(-w,-l),q(w,-l))
 }
 for(const x of [-3.78,1.79,4.783,7.776,10.769,17.24,21.45,24.45,27.45,30.45,33.45])
   stripe(q(x,7.78),q(x,13.282))
 for(const [a,b] of [[-3.78,10.769],[17.24,33.45]])stripe(q(a,7.78),q(b,7.78))
 floor(blue,7.962,3.301,2.947,5.374,.064)
 stripe(q(6.471,.62),q(6.471,6.035))
 stripe(q(9.455,.62),q(9.455,6.035))
 const symbol=kit(view,q(7.934,3.316))
 for(let i=3;i<15;i++){
   const p=j=>symbol.q(.626*Math.sin(j*Math.PI/8),.16+.626*Math.cos(j*Math.PI/8))
   stripe(p(i),p(i+1),.115)
 }
 stripe(symbol.q(-.04,-.79),symbol.q(-.04,.151),.155)
 stripe(symbol.q(-.04,.151),symbol.q(.577,.151),.155)
 stripe(symbol.q(.577,.151),symbol.q(.889,.61),.155)
 symbol.t(white,-.039,-1.055,.091,.156,.014,.156)
 // Entrance is in the pedestrian gap between parking rows.
 for(let i=0;i<5;i++)floor(white,14.381,11.233+i*.785,2.252,.304,.083)
 floor('#417755',34.035,1.841,12.679,6.819,.051)
 floor('#c2b9a2',42.768,-6.59,5.39,23.746,.038)
}

// Subdivide the welded wire screens and follow the terrain between
// posts. Separate sections keep the green carpet behind its gates.
function fence(view,{type,p,w}){
 if(type==='grid'&&w>30)vergeTyres(view,p,w)
 const {q,point}=kit(view,p)
 const gate=type!=='grid',n=Math.ceil(w/(gate?2.88:2.69))
 const h=gate?2.37:1.544
 function span(shape,c,x,y,z,len,t,d,rot=0,rx=0,rz=0){
   const a=q(x,z)
   view.batch.add(shape,c,a[0],view.height(a[0],a[1])+y,a[1],len,t,d,a[2]+rot,rx,rz)
 }
 for(let i=0;i<=n;i++){
   const x=(i/n-.5)*w
   span(tube,gate?black:white,x,h*.5,0,.055,h+.189,.055)
   if(i===n)break
   const u=w/n,grade=Math.atan2(point(x+u,0,0)[1]-point(x,0,0)[1],u)
   const bar=(c,y,dy,d)=>span(box,c,x+u/2,y,0,u/Math.cos(grade)+.009,dy,d,0,0,grade)
   if(gate){
     for(const y of [.137,1.75,h])bar(black,y,.069,.083)
     const count=Math.ceil(u/.169)
     for(let j=1;j<count;j++)span(box,iron,x+u*j/count,h*.5,0,.027,h,.029)
   }else{
     bar(white,.089,.215,.126)
     bar(grey,h,.038,.045)
     for(let j=1;j<=4;j++)bar(slate,.165+j*.262,.017,.024)
     for(let j=1;j<=7;j++)span(box,slate,x+u*j/8,h*.5,0,.013,h,.018)
   }
 }
}

function tree(view,{p,type,j}){
 const {t,instance,seto,o}=kit(view,p)
 if(type==='olive'){
   instance(view.props.Olivo,0xffffff,0,0,-.071,1.066,1.297,1.066,.82)
   instance(view.stamp,0xffffff,0,0,.092,3.7,1,3.7)
   t(stone,0,0,.081,.732,.126,.732)
   t('#8e775e',0,0,.158,.68,.041,.68)
   return
 }
 if(type==='palm'){
   view.palm(p[0],p[1],j?9.26:9.83,.941,random(1834+j))
   instance(view.stamp,0xffffff,0,0,.064,3.2,1,3.2)
   t(white,0,0,.214,.894,.411,.894)
   t('#916849',0,0,.431,.789,.043,.789)
   return
 }
 const h=2.042+(j%4)*.102
 t('#998272',0,0,h*.5,.204,h+.061,.196,.12,0,.029)
 instance(view.stamp,0xffffff,0,0,.079,2.19,1,2.19)
 for(let i=0;i<5;i++){
   const a=i*2.39+j*.361,x=Math.sin(a),z=Math.cos(a),r=.449+(j+i)%3*.07
   t(i%2?'#736150':'#856e59',x*r*.5,z*r*.5,h+.214,.094,.877,.094,a,.842)
   o('#75614f',x*r,z*r,h+.499,.189,.221,.182)
   for(const k of [-1,1])t(oak,x*(r+.099),z*(r+.099),h+.724,.031,.509,.032,a+k*.472,.431)
   if(j>4&&j<9&&(i+j)%3===1)seto(i%2?leaf:'#607e46',x*(r+.311),z*(r+.311),h+1.009,1.427,1.049,1.323,a)
 }
}

function roadside(view,{p,type},panel){
 const {b,t,point}=kit(view,p)
 if(type==='bin'){
   b('#4f5552',0,0,.658,1.451,.939,.758)
   for(const x of [-.61,.61])for(const z of [-.329,.329])t(black,x,z,.141,.122,.061,.118,0,0,half)
   b('#2c3941',0,0,1.162,1.55,.116,.853)
   b(iron,0,.413,1.062,.952,.043,.083)
   b(white,0,.397,.821,.61,.331,.033)
   for(let i=0;i<4;i++)b(grey,0,.419,.721+i*.057,.493,.023,.013)
 }else if(type==='lamp'){
   t(iron,0,0,2.919,.078,5.892,.078)
   b(iron,0,.45,5.928,.109,.13,1.292)
   b(white,0,.863,5.866,.324,.086,.588)
   view.lights.push(point(0,.866,5.78,true))
 }else{
   b(wood,0,0,1.145,3.429,2.299,2.931)
   for(let i=0;i<22;i++)b(oak,(i-10.5)*.155,1.469,1.153,.022,2.201,.021)
   for(const k of [-1,1]){
     b('#7b4732',0,.929*k,2.667,3.842,.117,1.991,0,.342*k)
     b(wood,k*1.737,0,1.295,.184,2.593,3.087)
   }
   b(iron,0,1.503,1.446,2.677,1.224,.111)
   b(wood,0,1.672,.985,2.825,.135,.416)
   panel(p,'fares',0,1.568,1.604,1.851,.851)
   for(const x of [-1.47,1.47])t(oak,x,1.509,1.26,.072,2.52,.072)
   b(wood,0,0,2.344,3.412,.272,2.97)
   b(wood,0,0,2.576,3.389,.193,1.82)
   b(wood,0,0,2.761,3.367,.198,.867)
 }
}

function masts(view,{p,type,j},panel){
 const {t,b,point}=kit(view,p)
 if(type==='board'){
   t(black,0,0,1.73,.143,3.519,.143)
   b(black,0,0,4.258,2.669,2.895,.215)
   panel(p,'clock',0,.112,4.258,2.62,2.81)
   panel(p,'club',0,-.116,4.258,2.536,1.378,Math.PI)
   return
 }
 const h=j%2?9.72:10.08
 b(stone,0,0,.183,1.136,.438,1.126)
 for(let i=0;i<4;i++){
   const k=i%2?1:-1,u=i<2?1:-1
   b(slate,k*.326,u*.326,h*.49,.062,h,.062)
   for(let z=0;z<12;z++){
     const a=z%2?.671:-.671,y=(z+.5)*h/12
     if(i<2)b(grey,0,k*.326,y,1.082,.041,.046,0,0,a+.202*Math.sign(a))
     else b(grey,k*.326,0,y,.046,.041,1.087,0,a+.202*Math.sign(a))
   }
 }
 b(iron,0,0,h,2.533,.139,1.396)
 for(const x of [-.928,-.313,.313,.928])for(const k of [-1,1]){
   b(iron,x,.56*k,h+.286,.557,.473,.226,0,k*.474)
   b(white,x,.662*k,h+.231,.475,.394,.085,0,k*.474)
 }
 view.lights.push(point(0,0,h+.24,true))
}


// The far side of the road has a low stony bank rather than a kerb.
// Keep the openings into the allotments and the Repsol road clear.
function parcels(view){
 const {q}=kit(view,kartBase),rng=random(11387)
 for(const [x,z,h] of [[-96,31,1.12],[-82,49,.95],[-53,61,1.25],[-24,48,1.03],[-6,29,.83],
   [9,40,1.07],[25,26,1.08],[31,51,.88],[47,41,1.19],[54,34,1.03],[65,55,.91]]){
   const {instance}=kit(view,q(x,z))
   instance(view.props.Olivo,0xffffff,0,0,-.074,h,h,h,rng()*6)
 }
 for(const [a,b] of [[-113,-42],[-33,-7],[2,51]]){
   for(let x=a;x<b;x+=.82+.81*rng()){
     const {o,t,seto}=kit(view,q(x,kartKerb(x)+3.62+rng()*.78))
     const h=.14+rng()*.29
     o(x%5<2?'#9c7951':'#a58565',0,0,.052,.87,h,.691,rng()*.27)
     if(rng()<.73)seto(rng()>.57?'#89824b':'#aba45e',0,.368,h,.638,.669,.727,rng()*3)
     if(rng()>.45)o('#c4b397',rng()*.3,-.36,.19,.276,.24,.315)
     if(rng()<.26)for(let i=0;i<5;i++)t('#bc9954',i*.053,0,h+.16,.012,.73,.011,rng()*3,.33)
   }
 }
 for(const [x,z] of [[-88,24.76],[-62,23.89],[-28,23.284],[6,22.26],[39,26.61],[58.48,33.8]]){
   const {t,b}=kit(view,q(x,z))
   t(wood,0,0,2.991,.091,6.118,.091)
   b(iron,0,0,5.87,.114,.081,.592)
   for(const k of [-1,1])t(white,0,k*.207,5.973,.038,.16,.038)
 }
 // Cypress windbreak and stone wall behind the back straight.
 for(let i=0;i<30;i++){
   const u=-87+5.995*i
   const {b,instance}=kit(view,q(u,-55.89-u*.02,.021))
   b('#a59c80',0,0,.417,6.022,1.292,.387,0,0,-.023)
   if(i%4!==1)instance(view.props.Cipres,0xffffff,0,-.99,-.102,.83,.917+rng()*.49,.83,rng()*6)
 }
 const {b}=kit(view,q(-105.288,-13.603,-.098))
 b(white,0,0,1.412,9.43,2.831,2.39)
 for(let j=0;j<20;j++)b(grey,j*.46-4.446,1.219,1.546,.073,2.633,.072)
 b(iron,0,1.252,.179,9.48,.247,.028)
}

function circuitFurniture(view,panel){
 const {b,t,q}=kit(view,kartBase)
 // Mark the start both on the ground and overhead. Keep the two
 // gantry feet outside the asphalt and its painted edge.
 for(const k of [-1,1]){
   for(const x of [43.63,44.317])t(iron,x,-47.98+k*4.77,2.206,.089,4.713,.089)
   b(white,44,-47.98+k*4.77,4.595,.946,.181,.446)
 }
 for(const y of [3.698,4.576])b(iron,44,-47.98,y,.591,.128,9.728)
 panel(kartBase,'pit',43.669,-47.98,4.129,5.056,.949,-half)
 panel(kartBase,'pit',44.326,-47.98,4.129,5.056,.949,half)
 for(const k of [-1,1])panel(kartBase,'grid',44.326,-47.98+3.521*k,4.129,1.995,.949,half)
 for(const k of [-1,1])panel(kartBase,'grid',43.669,-47.98+3.521*k,4.129,1.995,.949,-half)
 for(let j=0;j<12;j++){
   const p=q(-8+j*7.78,-53.33-j*.166,.021),{b}=kit(view,p)
   b(white,0,0,.906,7.672,1.743,.152)
   panel(p,j%3===0?'wide':'banner',0,.083,.941,7.524,1.536)
 }
 // Flag poles stand on the island between the grid and the pit lane.
 for(let j=0;j<5;j++){
   const p=q(7.7+4.05*j,-37.25+j*.233),{t}=kit(view,p)
   t(grey,0,0,3.195,.044,6.45,.044)
   panel(p,['flag','club','pennant'][j%3],.981,0,5.793,1.886,1.196,.294)
 }
 // A light barrel vault covers the narrow shed beyond the turn.
 const shed=q(-102.788,-5.52,-.092)
 const cap=new CylinderGeometry(1,1,1,16,1,false,-half,Math.PI)
 const {instance}=kit(view,shed)
 instance(cap,grey,0,0,3.49,2.269,11.376,1.266,0,-half)
 for(let j=0;j<=6;j++)instance(cap,slate,0,-5.537+j*1.837,3.49,2.31,.062,1.304,0,-half)
 for(let i=0;i<16;i++){
   const p=q(-115-i*.61,6.7-i*3.71)
   view.local(p,view.props.Pino,0xffffff,0,0,-.077,5.7+i%4,6.71+i%3,6.57+i%2,i*2.39)
 }
}

function trellis(view){
 const {t,b,seto}=kit(view,kartBase)
 for(let i=0;i<4;i++)for(const z of [-1.217,4.91])t(iron,27.979+2.807*i,z,1.463,.051,2.886,.051)
 for(let j=0;j<16;j++)b(iron,32.124,-1.272+j*.421,2.934,8.88,.059,.051)
 for(const x of [27.98,30.81,33.66,36.421]){
   b(iron,x,1.826,2.871,.067,.097,6.578)
   for(let i=0;i<4;i++)seto(i%2?leaf:'#6e7c42',x+.31*Math.cos(i),-.767+i*1.574,3.103,2.28,.523,1.973,i*.59)
 }
}

export function kartView(input,plan){
 const view=streetFrame(input),signs=kartSigns(view)
 const {panel}=signs
 raceway(view)
 parking(view)
 barriers(view,plan.barriers)
 circuitFurniture(view,panel)
 parcels(view)
 clubhouse(view,plan.items,panel)
 trellis(view)
 pitLane(view,panel)
 for(const item of plan.items){
   if(['grid','gate','gates'].includes(item.type))fence(view,item)
   else if(['olive','mulberry','palm'].includes(item.type))tree(view,item)
   else if(['bin','lamp','kiosk'].includes(item.type))roadside(view,item,panel)
   else if(item.type==='lights'||item.type==='board')masts(view,item,panel)
   else if(item.type==='pit')pitRows(view,item)
 }
 signs.finish()
}
