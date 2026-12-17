import {cone,texture} from './art.js'
import {random} from './geo.js'
import {kit} from './hotelGardens.js'
import {streetFrame} from './coastProps.js'
import {planeTree} from './estacioView.js'
import {curvedLight} from './torresView.js'
import {brickwork} from './brickwork.js'
import {streetPlates} from './streetPlates.js'
import {desert,peral,quay,diagonal,sections,loading,roofs,streetSide} from './naves.js'

const white='#fbfaf3',ivory='#e4e0d4',cream='#d0c8b7',concrete='#adaba5',steel='#999d9e',pink='#bb8678',
 silver='#c4c7c6',asphalt='#787975',iron='#525960',slate='#34393e',coal='#232528',glazing='#3a515c',
 blue='#235598',red='#b5342a',orange='#d96a27',yellow='#e6b753',wood='#94623e',grain='#c19162'
const sides=[-1,1],half=Math.PI/2

// One sheet for the front wall, vehicle doors and small gate signs.
function signs(view){
 const sheet=texture(c=>{
   c.textAlign='center';c.textBaseline='middle'
   const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
   const word=(color,font,x,y,w,label)=>{c.font='bold '+font+'px Arial';c.fillStyle=color;c.fillText(label,x,y,w)}
   rect(white,0,0,512,512)
   word(red,79,256,66,489,'CHAPA Y PINTURA')
   word(red,74,256,192,486,'EVENTOS MOLIMAR')
   word(blue,68,256,314,490,'Fobesa')
   word(blue,24,256,361,491,'M E D I O   A M B I E N T E')
   rect(blue,22,400,34,93)
   c.beginPath();c.moveTo(61,492);c.lineTo(140,400);c.lineTo(140,492);c.fillStyle=red;c.fill()
   word(coal,51,317,431,312,'MIGUEL ASIN')
   word(coal,25,317,473,312,'CONSTRUCCIONS')
   const emblem=(x,y,n)=>{
     rect(white,x,y,256,256)
     if(n===0){
       c.beginPath();c.arc(x+147,y+109,79,0,2*Math.PI)
       c.fillStyle=yellow;c.fill();c.strokeStyle=slate;c.lineWidth=7;c.stroke()
       for(let j=0;j<21;j++){
         const a=j*2.39,r=10+2.55*j
         rect([red,white,'#8e9943'][j%3],x+142+Math.cos(a)*r,y+104+Math.sin(a)*r,10,9)
       }
       rect(blue,x+49,y+98,62,107)
       c.save();c.translate(x+79,y+97);c.rotate(.57)
       rect(blue,-7,-75,14,150);rect(blue,-73,-6,146,12);c.restore()
       for(let j=0;j<2;j++)rect(blue,x+35,y+203+10*j,193,6)
     }else{
       word(red,87,x+128,y+96,223,'OBRAS')
       word(slate,36,x+128,y+176,222,'BENICÀSSIM')
       rect(red,x+17,y+200,219,9)
     }
   }
   emblem(512,0,0);emblem(768,0,1)
   for(let j=0;j<2;j++){
     rect(j?white:blue,512+256*j,256,256,256)
     word(j?coal:white,156,640+256*j,392,204,j?'9':'1·3')
   }
 },1024,512)
 return streetPlates(view,sheet,i=>i<4?[0,i*128,512,128]:[512+(i%2)*256,Math.floor((i-4)/2)*256,256,256])
}

function yards(view){
 const {strip,paint}=view
 const {floor,q}=kit(view,desert)
 floor('#beb8aa',91.88,14.098,147.2,17.92,.025,'#bdb7aa')
 floor('#b9ae9f',89.37,4.848,153.36,2.798,.046)
 floor(pink,89.37,4.713,153.36,.63,.053)
 floor(cream,89.37,3.546,153.36,.163,.067)
 for(let j=0;j<6;j++){
   const x=34.55+j*6.084
   floor(concrete,x,14,.034,15.95,.039)
 }
 for(const [a,b] of [[34.94,40.93],[59.48,66.43],[78.62,85.21],[103.2,109.21],[140.47,144.58],[154.88,162.07]]){
   floor('#aaa79f',(a+b)/2,4.88,b-a,2.828,.075)
   for(const x of [a,b])strip(paint,q(x,3.81),q(x,6.21),.091,0,.089,white)
 }
 for(let j=0;j<=4;j++)strip(paint,q(151.95+j*3.23,13.89),q(151.95+j*3.23,19.05),.11,0,.045,white)
 for(let j=0;j<3;j++){
   const [x,z,w,d,h]=roofs[j]
   const {b,instance}=kit(view,q(x,z))
   instance(view.stamp,0xffffff,0,0,.045,w*1.23,1,d*1.1)
   b(steel,0,0,h,w,.116,d,0,.056)
   for(const s of sides)b(iron,s*(w/2-.155),0,h-.154,.162,.241,d,0,.056)
   for(let k=0;k<=7;k++){
     const v=(k/7-.5)*d
     b(iron,0,v,h-.159-v*.056,w-.164,.158,.099)
   }
   const n=Math.floor(w/.278)
   for(let k=0;k<=n;k++)b(silver,w*(k/n-.5),0,h+.062,.061,.061,d,0,.056)
 }
}
function enclosures(view,{type,p,w,j},bricks,badges){
 const k=kit(view,p),{b,t,instance}=k
 if(type==='stripe'||type==='pillar'){
   b(white,0,0,1.05,w,2.18,w)
   if(type==='stripe'){
     for(let i=0;i<5;i++)b(red,0,-.271,.272+i*.394,w*1.023,.139,.014,0,0,.422)
   }
   b(steel,0,0,2.164,w+.064,.076,w+.04)
 }else if(type==='leaf'){
   b(wood,0,0,1.06,w,2,.096)
   for(let i=-6;i<=6;i++)b(grain,.229*i,j?-.05:.05,1.06,.169,1.95,.022)
   for(const s of sides)b(iron,0,0,1.06+s*.881,w,.08,.134)
   badges.panel(p,3,0,j?-.072:.072,1.42,2.24,.553,j?Math.PI:0)
 }else if(type==='verge'){
   b('#e9e4d7',0,0,.138,w+.029,.692,.262)
   b(white,0,0,.515,w+.037,.091,.317)
   b('#c4bcaf',w*.475,0,.276,.143,.528,.288)
 }else if(type==='rail'){
   b(cream,0,0,.149,w+.04,.486,.346)
   b(ivory,0,0,.383,w+.056,.092,.373)
   for(const y of [.718,1.11])t(white,0,0,y,.041,w+.052,.041,0,0,half)
   for(const a of [-.5,0])t(white,w*a,0,.744,.043,.822,.043)
 }else if(type==='partition'||type==='wood'){
   const fence=type==='wood',n=Math.ceil(w/(fence?.182:.234))
   b(fence?wood:concrete,0,0,.98,w,2.13,.164)
   for(let i=0;i<n;i++)b(fence?(i%4?grain:'#b57b4b'):silver,((i+.5)/n-.5)*w,0,1,w/(n*1.22),1.983,.205)
   b(iron,0,0,2.033,w,.061,.234)
 }else if(type==='post'){
   const top=roofs[j][4]-.03
   b(iron,0,0,top*.5,.135,top+.474,.136)
   b(steel,0,0,.186,.344,.453,.344)
 }else{
   const depot=type==='depot',classic=type==='classic',wall=depot?'#cda695':white,col=classic?slate:depot?'#ad473c':blue
   const high=classic?.96:.76,top=depot?2.16:1.923
   const a=bricks.at(k)
   if(depot)b(wall,0,0,.299,w,.964,.218)
   else a(0,0,(high-.23)/2,w,high+.23,.218)
   b(ivory,0,0,high,w,.103,.25)
   const n=Math.ceil(w/2.39)
   for(let j=0;j<=n;j++){
     const x=(j/n-.5)*w
     b(col,x,0,(high+top)/2,.077,top-high+.081,.079)
   }
   const count=Math.floor(w/(depot?.161:.147))
   for(let j=0;j<count;j++){
     const x=((j+.5)/count-.5)*(w-(classic?.238:.04))
     b(col,x,0,(high+top)/2,depot?.015:.026,top-high,.028,0,0,classic?.231:0)
   }
   for(let i=0;i<=(depot?5:1);i++)b(col,0,0,high+.116+(top-high-.122)*i/(depot?5:1),w,.04,.05)
   if(classic&&w<10)badges.panel(p,0,0,-.113,.503,6.34,.69,Math.PI)
   if(depot&&w>4&&w<6)badges.panel(p,7,-1.92,-.118,.474,.49,.49,Math.PI)
   if(type==='blue'&&w>9&&w<11)badges.panel(p,6,-4.5,-.116,.448,.537,.537,Math.PI)
   instance(view.stamp,0xffffff,0,0,.046,w*1.02,1,.843)
 }
}

// Service vehicles in the work yards are stationary scenery. Share the
// wheel, mirrors and cab between the tipper and the delivery vans.
function vehicle(view,{p,type,w,d,j},badges){
 const {b,t,instance}=kit(view,p),lorry=type==='lorry',camper=!lorry&&j===1
 const paint=lorry&&j?orange:white,end=w/2-.039,cab=-end+1.052,track=d/2-.107
 const r=lorry?.448:.352,h=lorry?2.731:2.324
 instance(view.stamp,0xffffff,0,0,.079,w*1.25,1,d*1.29)
 b(coal,0,0,.556,w*.896,.346,d*.846)
 for(const s of sides){
   for(const x of [cab,end-1.189]){
     t(coal,x,s*track,r+.055,r,.281,r,0,half)
     t(steel,x,s*(track+.149),r+.055,r*.626,.04,r*.626,0,half)
     t(iron,x,s*(track+.179),r+.055,r*.336,.024,r*.336,0,half)
   }
   b(iron,cab-.19,s*(track+.185),1.455,.29,.145,.264)
   b(slate,cab-.269,s*(track+.31),1.56,.157,.391,.174)
   b(silver,cab-.207,s*(track+.31),1.56,.045,.346,.149)
 }
 b(paint,cab,0,1.023,2.1,.818,d-.149)
 b(paint,cab+.286,0,(h+1.427)/2,1.49,h-1.414,d-.19)
 b(slate,-end,0,.667,.126,.237,d-.112)
 b(slate,-end-.019,0,.948,.086,.341,d*.6)
 for(let i=0;i<3;i++)b(silver,-end-.067,0,.867+.079*i,.033,.026,d*.53)
 b(glazing,cab-.556,0,(h+1.347)*.5,.07,h-1.332,d-.29,0,0,-.307)
 b(white,cab+.334,0,h-.021,1.502,.127,d-.092)
 for(const s of sides){
   b('#fff5cc',-end-.019,s*d*.381,1.062,.056,.204,.331)
   b(glazing,cab+.232,s*(d/2-.089),1.734,.99,.549,.034)
   b(iron,cab+.723,s*(d/2-.064),1.32,.196,.05,.033)
   b(red,end,s*track,.876,.041,.289,.148)
 }
 const start=cab+1.011,span=end-start,x=(end+start)/2
 if(lorry){
   b(iron,x,0,.878,span,.194,d)
   b(steel,x,0,1.056,span,.162,d)
   for(const s of sides){
     b(paint,x,s*track,1.37,span,.567,.156)
     for(let k=0;k<5;k++)b(iron,x+(k-2)*span*.222,s*(track+.084),1.37,.057,.559,.062)
     if(j)badges.panel(p,5,cab+.29,s*(d/2-.063),1.066,.389,.39,s<0?Math.PI:0)
     b(orange,cab+.13,s*.662,h+.09,.199,.156,.186)
   }
   b(steel,end-.028,0,1.34,.075,.541,d)
   return
 }
 const cap=camper?2.794:2.51
 b(white,x,0,(cap+.593)/2,span,cap-.593,d-.1)
 b(slate,x,0,.753,span,.152,d-.02)
 b(silver,end+.012,0,(cap+.75)/2,.023,cap-.79,.028)
 b(iron,end+.037,-.111,1.438,.049,.043,.19)
 b(coal,end-.03,0,.549,.172,.158,d-.019)
 for(const s of sides){
   b(red,end+.025,s*(track-.02),.984,.065,.696,.142)
   b(white,end+.061,s*(track-.02),1.11,.021,.118,.123)
   b(iron,x-.916,s*(track+.062),1.334,.161,.048,.045)
   if(camper){
     b(glazing,x+.29,s*(track+.066),1.871,1.547,.648,.069)
     b('#ad6831',x,s*(track+.064),1.213,span,.174,.036)
   }else if(j===2||j===3){
     const a=s<0?Math.PI:0
     badges.panel(p,j===2?2:1,x,s*(track+.062),2.132,2.897,.463,a)
     if(j===3)badges.panel(p,4,x+.403,s*(track+.062),1.542,.766,.683,a)
   }
 }
 if(j===3){
   badges.panel(p,1,end+.033,0,2.18,1.85,.352,half)
   badges.panel(p,4,end+.04,.398,1.482,.711,.703,half)
 }else if(camper){
   b(white,cab+.617,0,2.566,1.991,.473,d-.133)
   b(steel,x,0,cap+.077,.976,.149,1.038)
 }
}
function stockpile(view,{type,p,w,d,j}){
 const {b,t,instance}=kit(view,p)
 if(type==='skip'){
   const col=j?blue:orange
   b(iron,0,0,.173,w*.891,.269,d*.846)
   for(const s of sides){
     b(col,0,s*.939,.691,w,1.094,.109,0,s*.107)
     b(col,s*1.939,0,.691,.118,1.146,d,0,0,-s*.299)
     b(col,0,s*.991,1.23,w,.09,.121)
     for(let i=-2;i<=2;i++)b(col,i*.718,s*.99,.69,.067,1.168,.111,0,s*.107)
   }
   for(let i=0;i<18;i++)b([cream,concrete,wood][i%3],(i%6-2.52)*.553,((i%3)-1)*.471,1.127+(i%7)*.035,.518,.343,.468,i*1.13,.37*i)
 }else if(type==='cone'){
   b(iron,0,0,.076,.307,.064,.304)
   instance(cone,orange,0,0,.398,.157,.603,.157)
   t(white,0,0,.372,.099,.063,.099)
 }else{
   const n=j%2?7:4
   for(let i=0;i<n;i++){
     if(j%2){
       b(i%2?wood:grain,0,0,.212+.197*i,3.98,.171,2.251)
       for(const s of sides)b('#745234',s*1.21,0,.101+.197*i,.146,.069,2.263)
     }else{
       for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){
         b(j?cream:concrete,u*1.24,v*.927,.324+.54*i,1.18,.482,.888)
       }
     }
   }
 }
}

function paving(view){
 const {strip,paint}=view
 const {floor,q}=kit(view,peral)
 floor(asphalt,80.8,4.96,151.6,5.55,.026)
 floor(asphalt,81.29,-4.11,150.26,3.98,.026)
 floor(cream,81.42,-7.23,148.39,2.77,.035)
 floor(ivory,81.42,-5.854,148.39,.166,.064)
 floor(concrete,80.8,7.435,151.6,.641,.037)
 for(let j=0;j<=quay.length;j++){
   const k=kit(view,diagonal(quay[0]+(j-.5)*(quay[1]-quay[0])))
   const col=j>6&&j<12?yellow:white
   strip(paint,k.q(-2.713,0),k.q(2.694,0),.087,0,.057,col)
 }
 for(const [x,w] of loading){
   strip(paint,q(x-w/2,2.42),q(x+w/2,2.42),.097,0,.051,white)
   for(const s of sides)strip(paint,q(x+s*w/2,2.42),q(x+s*w/2,4.959),.096,0,.052,white)
 }
 for(let j=0;j<12;j++){
   const x=52.82+1.204*j
   strip(paint,q(x,j%2?-3.55:-5.653),q(x+1.204,j%2?-5.653:-3.55),.104,0,.055,yellow)
 }
 for(const [i,{p,length}] of sections.entries()){
   const k=kit(view,p),left=i===2?3.646:0,right=i===0?0:3.37
   const x=(left+length-right)/2,w=length-right-left
   k.floor(asphalt,length/2,-4.801,length,3.08,.022)
   k.floor(cream,length/2,-7.862,length,3.257,.04)
   k.floor('#9e995f',length/2,-11.146,length-1.6,3.088,.023,'#949454')
   k.floor(concrete,x,5.68,w,4.83,.036)
   k.floor(cream,x,4.38,w,1.81,.06)
   k.floor(ivory,x,3.44,w,.17,.074)
   for(let j=1.6;j<length-1.6;j+=4.5)strip(paint,k.q(j-.85,0),k.q(j+.85,0),.096,0,.045,white)
   for(let j=4;j<length-2;j+=6.22)strip(paint,k.q(j,-3.56),k.q(j,-5.958),.083,0,.054,white)
 }
 // The paired windows end in a single raised service entrance.
 const bay=kit(view,[-1233.25,369.25,-1.499])
 bay.b('#b4b1a7',0,-.771,.061,5.83,.157,1.601,0,-.114)
 const bend=kit(view,[-1236.2,282.68,-1.414])
 bend.floor('#8c9758',0,0,3.09,4.208,.037)
}
function vegetation(view,{p,type,j}){
 const {b,t,instance,seto}=kit(view,p)
 if(type==='palm'){
   view.palm(p[0],p[1],5.687+j%3,.758,random(j+37))
 }else if(type==='plane'){
   planeTree(instance,view.stamp,view.plants,j,.051)
 }else if(type==='mast'){
   t(steel,0,0,4.177,.124,8.41,.124)
   b(slate,0,0,6.912,.431,.735,.516)
   for(let i=0;i<4;i++)b(iron,0,0,7.375+i*.25,1.339,.054,.107)
 }else{
   const olive=type==='olive',pine=type==='pine',h=olive?1.48+.172*(j%3):pine?5.5:3.2
   instance(view.stamp,0xffffff,0,0,.079,4.91,1,4.91)
   t('#807058',0,0,h/2,.132,h+.116,.132)
   for(let i=0;i<5;i++){
     const a=j+i*2.39,x=Math.sin(a),z=Math.cos(a)
     const r=olive?1.1:pine?2.36:1.324
     if(pine)seto(i%2?'#3e6237':'#4e733a',x*1.836,z*1.836,h+.831+(i%3)*.51,2*r,3.498,2*r,a)
     else seto(olive?'#939563':i%2?'#587345':'#637e52',x*r*.39,z*r*.39,h+(olive?.6:1.06)+(j%4)*.26,r*1.633,olive?1.95:5.7+(i%3)*1.13,r*1.58,a)
     t('#685841',x*.411,z*.411,h-.166,.093,1.459,.093,a,.671)
   }
 }
}
function bank(view){
 const roll=random(8529)
 for(let j=0;j<86;j++){
   const x=8+j*1.731
   const {o,seto}=kit(view,streetSide(peral,x,8.41+roll()*(4.91+x*.061)))
   const sz=.189+roll()*.386
   o(j%2?'#9e8d77':'#b8a28b',0,0,.042,sz,sz*.49,sz*.81,j)
   if(j%3===0)seto(j%4?'#839457':'#6d803c',0,.417,.197,1.6,1.08+roll(),1.54,j)
 }
}

export function navesView(input,items){
 const view=streetFrame(input)
 const bricks=brickwork(view,desert),badges=signs(view)
 yards(view)
 paving(view)
 bank(view)
 for(const item of items){
   const {p,type}=item
   if(type==='lamp')curvedLight(view,p)
   else if(type==='bin')view.local(p,view.props.Papelera,0xffffff,0,0,.065,1,1,1)
   else if(type==='van'||type==='lorry')vehicle(view,item,badges)
   else if(type==='stock'||type==='skip'||type==='cone')stockpile(view,item)
   else if(['olive','mast','poplar','plane','palm','pine'].includes(type))vegetation(view,item)
   else enclosures(view,item,bricks,badges)
 }
 bricks.finish()
 badges.flush()
}
