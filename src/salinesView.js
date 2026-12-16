import {box,tube,ball,PI,Surface,texture} from './art.js'
import {streetFrame} from './coastProps.js'
import {offset} from './ratlla.js'
import {salines,avenida,bailen,cabana,tauro} from './salines.js'
import {planeTree,play} from './estacioView.js'
import {camper} from './castelloView.js'

const ivory='#f3ead5',white='#fbfaf5',sand='#e9cf89',steel='#aeb8b7',ash='#787d78',
 iron='#3c4849',ink='#213033',cedar='#75462f',oak='#af7046',clay='#b96943',lemon='#eab730',
 navy='#143957',blue='#257fc2',red='#bc4439',teal='#149ea8',green='#496334',
 tile='#d6cbb9',rim='#a26a5e',grass='#97ab63',shadow='#675745',pair=[-1,1]

// Split the paving into small strips so each corner follows the grade.
// The shop fronts lie on a straight line. The kerb bends at the park.
function pavingOf({strip,paving,paint,height}){
 const row=(p,x,u,z,w,c,y=.03,surface=paving)=>strip(surface,offset(p,x,z),offset(p,u,z),w,0,y,c)
 const across=(p,x,z,v,w,c,y=.044)=>strip(paving,offset(p,x,z),offset(p,x,v),w,0,y,c)
 const shape=(frame,vertices,c,y=.044,surface=paint)=>{
   const at=([u,v])=>{
     const [x,z]=offset(frame,u,v)
     return [x,height(x,z)+y,z]
   }
   for(let j=2;j<vertices.length;j++)surface.tri(at(vertices[0]),at(vertices[j-1]),at(vertices[j]),c)
 }
 const kerb=x=>2.28+Math.max(0,x-64.25)*.068
 for(const [a,b] of [[-35,64.25],[64.25,94.1]]){
   for(let x=a;x<b;x+=3.14){
     const u=Math.min(b,x+3.14)
     const end=x<27?7.22:x<31?6.92:15.16
     const near=kerb(x),far=kerb(u)
     strip(paving,offset(salines,x,near),offset(salines,u,far),end-near,(end-near)/2,.027,tile,.023)
     for(const m of [.15,.73])strip(paving,offset(salines,x,near),offset(salines,u,far),.148,m,.046,rim,.016)
     if(x>31){
       row(salines,x,u,12.86,.19,rim,.047)
       across(salines,x,near+.73,12.86,.142,rim)
     }
   }
 }
 row(salines,-35,62,-4.24,4.01,tile)
 for(const z of [-2.46,-5.77])row(salines,-35,62,z,.159,rim,.044)
 for(let x=-34;x<62;x+=3.19)across(salines,x,-5.84,-2.36,.134,rim)
 strip(paving,offset(salines,64.25,0),offset(salines,99.32,2.38),4.34,-4.43,.032,tile)
 for(const z of [-2.42,-6.32])strip(paving,offset(salines,64.25,0),offset(salines,99.32,2.38),.163,z,.044,rim)
 // Thin gravel walks and a circular rubber pad on grass.
 for(let x=66.03;x<99.04;x+=5.5)row(salines,x,x+5.51,-28.43,43.58,grass,.016)
 const path=points=>{
   for(let i=1;i<points.length;i++)strip(paving,offset(salines,...points[i-1]),offset(salines,...points[i]),2.08,0,.033,'#dac3a0',.156)
 }
 path([[63,-21.76],[68,-21.76],[73,-22.46],[77,-24.39],[82,-25.13],[87,-25.12],[93,-23.48],[99.71,-22.29]])
 path([[77.98,-6.38],[76.02,-10.51],[74.85,-16.34],[75.41,-21.71],[77.83,-26.44],[81.27,-30.68],[82.02,-36.64],[80.41,-44.3],[80,-50.51]])
 const radial=(i,r)=>[81.44+r*Math.cos(i*PI/16),-17.21+r*Math.sin(i*PI/16)]
 for(let i=0;i<32;i++)for(const [r,c,y] of [[5.47,'#d7c299',.045],[5.16,'#a7644f',.053]])
   shape(salines,[radial(0,0),radial(i,r),radial(i+1,r)],c,y)
 const pavement=(p,u,v,d)=>{
   row(p,u,v,d*.5,d,tile)
   for(const z of [.19,d-.263])row(p,u,v,z,.179,rim,.045)
   for(let j=u;j<v;j+=3.4)across(p,j,.25,d-.28,.146,rim)
 }
 pavement(avenida,-17.4,21.2,2.34)
 pavement(cabana,-18.46,9.42,3.04)
 pavement(tauro,-29.4,-20.4,2.69)
 pavement(tauro,-20.4,-5.92,1.71)
 pavement(tauro,.81,22.64,1.39)
 pavement(bailen,-15.58,13.4,1.31)
 for(let x=-4;x<4;x+=2)across(avenida,x+1,-11,3.18,2.02,'#ceb69b',.048)
 for(let j=0;j<7;j++)row(avenida,-2.61,1.37,4.14+j*.96,.432,white,.04,paint)
 row(avenida,3.94,15.77,-4.44,8.85,'#d6b788')
 row(cabana,-13.7,7.58,-4.57,9.12,'#ba9b7c')
 row(bailen,-12.7,1.53,-3.84,7.66,'#c28760')
 row(tauro,-27.1,-10,-4.71,9.39,'#ebe0cd')
 row(tauro,1.41,7.74,-5.21,10.36,grass)
 across(tauro,3.84,-10.4,0,1.88,'#c58165')
 // The camping road is already part of the drivable network.
 for(let z=-19;z<1;z+=2.38)across(tauro,-2.42-(z+.22)*.023,z,z+1.12,.113,white,.046)
 for(let k of pair){
   const u=-2.31+k*1.48
   const arrow=(x,z)=>[x+u,-5.48+z*k]
   shape(tauro,[arrow(-.56,.6),arrow(.56,.6),arrow(0,1.79)],white)
   shape(tauro,[arrow(-.12,-1.9),arrow(.12,-1.9),arrow(.12,.6),arrow(-.12,.6)],white)
 }
}

// A single small sheet for all garden numbers and street furniture.
// The two gates of the camping use exactly the same lettering.
function enamel({scene,height}){
 const faces=new Surface()
 const plates=[
   [128,navy,'BAR   RESTAURANTE',white],[256,teal,'La Tendeta',white],
   [384,'#e6e1d3','CAMPING  TAURO','#226c56'],[512,ink,'Menú del día',ivory],
   [640,'#8fa53e','CAMPING   Gran Avenida',white]
 ]
 const map=texture(c=>{
   c.textAlign='center';c.textBaseline='middle'
   for(let j=0;j<32;j++){
     const x=j%8*64,y=Math.floor(j/8)*64
     c.fillStyle=ivory;c.fillRect(x,y,64,64)
     c.strokeStyle=navy;c.lineWidth=2;c.strokeRect(x+5,y+5,54,54)
     c.font='bold 36px Georgia';c.fillStyle=navy;c.fillText(j,x+32,y+33,48)
   }
   for(const [top,bg,text,col] of plates){
     c.fillStyle=bg;c.fillRect(0,top+128,512,128)
     c.strokeStyle=col;c.lineWidth=3;c.strokeRect(10,top+137,492,110)
     c.font=top===256||top===512?'italic bold 75px Georgia':'bold 64px Arial'
     c.fillStyle=col;c.fillText(text,256,top+195,454)
   }
   for(let j=0;j<5;j++){
     const y=128*j
     c.fillStyle=['#6d3637','#752537',iron,iron,blue][j];c.fillRect(512,y,512,128)
     c.fillStyle=[ivory,white,'#58a1db','#5ac4ce',white][j]
     if(j===1){
       c.fillStyle=white;c.fillRect(512,y,512,59)
       c.font='italic 49px Georgia';c.fillStyle='#742936'
       c.fillText('Cafetería   Panadería',768,y+33,449)
       c.font='italic bold 59px Georgia';c.fillStyle=white
       c.fillText('Vivi’s',768,y+96,189)
       for(let i=0;i<2;i++){
         const x=590+i*356
         c.beginPath();c.ellipse(x,y+93,44,15,0,0,PI*2);c.fill()
         if(!i){c.fillRect(x-25,y+71,50,21);c.fillStyle='#f0da9a'}
       }
     }else{
       c.font=j===0?'italic bold 112px Georgia':j===2?'bold 95px Arial':'bold 64px Arial'
       c.fillText(['maros','','PetCenter','CLÍNICA VETERINARIA','CAMPING  TAURO'][j],768,y+65,470)
     }
   }
 },1024,896)
 function panel(p,index,x,z,y,w,h,angle=0){
   const q=offset(p,x,z)
   q[2]+=angle
   const middle=height(...p.slice(0,2))+y
   const v=(dx,dy)=>{
     const [a,b]=offset(q,w*dx,0)
     return [a,middle+h*dy,b]
   }
   const [u,t,a,b]=index<32?[index%8*64,Math.floor(index/8)*64,64,64]:index>=37?[512,(index-37)*128,512,128]:[0,128+plates[index-32][0],512,128]
   const uv=(dx,dy)=>[(u+3+dx*(a-6))/1024,1-(t+3+dy*(b-6))/896]
   const corners=[v(-.5,-.5),v(.5,-.5),v(.5,.5),v(-.5,.5)]
   faces.tri(corners[0],corners[1],corners[2],white,[uv(0,1),uv(1,1),uv(1,0)])
   faces.tri(corners[0],corners[2],corners[3],white,[uv(0,1),uv(1,0),uv(0,0)])
 }
 return {panel,flush:()=>faces.flush(scene,map)}
}
function garden({local,plants,lights,height,panel},{p,w,gate,number}){
 const b=(...args)=>local(p,box,...args)
 const t=(...args)=>local(p,tube,...args)
 const globe=number%3!==0
 const base=height(p[0],p[1])
 const body=number%5?'#efd392':'#ebca81'
 const span=(left,right)=>{
   const u=(left+right)*.5,width=right-left
   if(width<.054)return
   b(body,u,0,.329,width,.892,.194)
   b(ivory,u,0,.768,width,.097,.241)
   b(ash,u,0,1.14,width,.71,.041)
   for(let j=0;j<8;j++)b(white,u,.028,.863+j*.089,width,.071,.077,0,-.116)
   b(ivory,u,0,1.536,width,.057,.168)
   const n=Math.max(1,Math.ceil(width/1.82))
   for(let j=1;j<n;j++)b(white,left+j*width/n,.048,1.18,.065,.75,.115)
   if(width<1.46)return
   const tall=number%4===0
   local(p,plants.Seto,tall?'#82906a':'#96a967',u,-.787,1.36,width+.132,tall?1.38:1.04,1.28)
   if(number%3===2){
     for(let j=0;j<6;j++){
       const x=u+width*(j%3-1)*.233
       local(p,plants.Seto,'#839c6e',x,-.308,1.785+Math.sin(j)*.25,.931,.875,.73,j*2.35)
       local(p,ball,j%2?'#ca427b':'#8c2855',x,-.004,1.94+Math.sin(j)*.26,.237,.152,.19,j)
     }
   }else if(tall){
     local(p,plants.Seto,'#57765a',u,-1.62,2.24,1.27,4.14,1.33)
     local(p,plants.Seto,'#637e5b',u,-1.62,3.55,.927,2.69,.881)
   }
 }
 span(-w/2,gate-.818);span(gate+.818,w/2)
 for(let k of pair){
   const u=gate+k*.661
   b(body,u,0,.869,.322,1.99,.306)
   b(white,u,0,1.87,.39,.099,.395)
   b('#e2c986',u,0,1.956,.324,.082,.311)
 }
 b(steel,gate,-.026,.916,1.025,1.787,.074)
 for(let i=0;i<9;i++)b(white,gate+(i-4)*.109,.011,.943,.098,1.723,.054)
 b(ash,gate+.377,.082,.873,.146,.039,.083)
 b(iron,gate-.667,.17,1.155,.284,.258,.108)
 b(steel,gate-.667,.223,1.251,.302,.073,.109)
 b(ink,gate-.667,.283,1.25,.184,.023,.02)
 panel(p,number,gate+.654,.168,1.468,.258,.258)
 if(number%4!==1){
   const x=gate+(gate>0?-1.237:1.237)
   b('#c6bc9d',x,.118,.398,.699,.72,.127)
   b('#dedbd1',x,.173,.404,.623,.648,.065)
   b(ash,x+.225,.208,.42,.052,.061,.03)
 }
 if(globe){
   t(iron,gate-.66,0,2.073,.065,.198,.065)
   local(p,ball,'#ffeabd',gate-.66,0,2.242,.156,.174,.156)
   t(iron,gate-.66,0,2.407,.121,.046,.121)
   const [x,z]=offset(p,gate-.66,0)
   lights.push([x,base+2.251,z,'shared'])
 }
}

function table(local,p){
 const b=(...args)=>local(p,box,...args)
 b(ivory,0,0,.739,.711,.074,.71)
 b(iron,0,0,.408,.081,.701,.08)
 b(steel,0,0,.067,.403,.061,.41)
 for(const k of pair){
   b(iron,k*.573,0,.416,.392,.054,.394)
   b(steel,k*.717,0,.671,.049,.366,.382)
   for(let j of pair)b(iron,k*.53,j*.171,.209,.366,.405,.036)
 }
}
function terrace({p,w,d},{local,panel,glass}){
 const b=(...args)=>local(p,box,...args)
 const t=(...args)=>local(p,tube,...args)
 for(let i=0;i<4;i++){
   const x=(i-1.5)*w/4
   for(const z of [-1.24,1.05])table(local,offset(p,x,z))
   b(ivory,x,0,2.664,w/4+.016,.098,d+.144,0,-.055)
   t('#eee4cb',x,-d/2-.117,2.263,.128,w/4-.065,.132,0,0,PI/2)
   local(p,glass,'#a3b9bc',x,-d/2,1.297,w/4,1.9,.02)
   b('#e5decb',x,-d/2,.287,w/4,.557,.071)
   for(const y of [.57,1.109,1.647,2.21])b(ivory,x,-d/2-.019,y,w/4,.032,.054)
   for(let j=1;j<4;j++)b(ivory,x+w*(j-2)/16,-d/2-.019,1.381,.031,1.649,.055)
 }
 for(let i=0;i<5;i++){
   const x=(i/4-.5)*w
   for(const k of pair)b('#5a554a',x,k*d/2,1.24,.088,2.59,.096)
   b(ash,x,0,2.553,.089,.12,d,0,-.055)
 }
 for(const k of pair){
   const x=k*w/2
   b(ivory,x,0,2.286,.104,.438,d,0,-.055)
   b(ivory,x,-.561,.322,.07,.577,d-1.122)
   local(p,glass,'#bfc4b7',x,-.561,1.392,.014,1.551,d-1.122)
   for(let i=0;i<7;i++)b(ivory,x,-d*.5+i*(d-1.122)/6,1.384,.054,1.604,.035)
   for(const y of [.647,1.12,1.62,2.108])b(ivory,x,-.561,y,.058,.032,d-1.122)
 }
 panel(p,32,-w/2-.064,0,2.327,3.47,.378,-PI/2)
 b(ivory,0,-d/2,2.414,w+.159,.27,.12)
}
function hedge({local,plants,height},{p,w,d,type}){
 const b=(...args)=>local(p,box,...args)
 const long=type==='hedge'||type==='boxwood'||type==='fence'||type==='rails'
 const count=Math.ceil(w/(long?1.54:2.33))
 const span=w/count
 const h0=height(p[0],p[1])
 for(let i=0;i<count;i++){
   const x=(i-(count-1)*.5)*span
   const [u,v]=offset(p,x,0)
   const y=height(u,v)-h0
   if(long){
     const low=type==='hedge',bail=type==='fence'
     const h=low?.843:bail?2.459:1.951
     b(low?'#708d43':green,x,-.12,y+h*.47,span+.036,h,.838)
     local(p,plants.Seto,low?'#aac774':'#6c8447',x,-.086,y+h*.828,span*1.54,h*.661,1.036,i%2*PI)
     if(type==='rails'){
       b(white,x,d/2,y+.238,span,.625,.184)
       for(let j of [.791,1.156])b(cedar,x,d/2,y+j,span+.021,.16,.122)
       b(ivory,x+span/2,d/2,y+.626,.239,1.409,.281)
     }else if(bail){
       b('#a88e72',x,.349,y+.46,span+.017,1.047,.192)
       for(let j=0;j<4;j++)for(let k=0;k<3;k++){
         const dx=x+(k-1)*span/3
         b(['#c2af93','#b7ab92','#c6b393','#afa389'][(i*3+j*5+k+Math.floor(j*k/2))%4],dx,.459,y+.123+j*.231,span*.319,.21,.051)
       }
       b('#d5ac80',x,.378,y+1.013,span,.086,.315)
       local(p,plants.Seto,'#749262',x,.334,y+1.617,span*1.586,2.098,1.134)
       if(i%2)local(p,plants.Seto,'#6a8753',x,.477,y+.974,span*1.286,1.857,1.059)
     }
   }else if(type==='lemon'){
     b(lemon,x,0,y+.282,span,.717,.209)
     b(white,x,0,y+.652,span,.114,.245)
     for(let j=0;j<10;j++)b(white,x,0,y+.768+j*.096,span,.074,.079,0,-.195)
     b(white,x+span/2,0,y+1.197,.076,1.126,.133)
   }else{
     b(sand,x,0,y+.662,span,1.598,.19)
     b(ivory,x,0,y+1.462,span,.09,.241)
   }
 }
}
function canopy({local,plants,stamp},p,pine){
 const b=(...args)=>local(p,tube,...args)
 b('#775a43',0,0,1.933,.23,4.048,.236)
 local(p,stamp,0xffffff,0,0,.056,6.78,1,6.78)
 for(let i=0;i<7;i++){
   const a=p[0]+i*2.39,x=Math.sin(a),z=Math.cos(a)
   const y=3.085+(i%3)*.51
   b('#927153',x*.814,z*.814,y,.123,3.56,.096,a,.555)
   local(p,plants.Seto,pine?'#617847':'#acc685',x*1.66,z*1.66,y+1.561,3.654,pine?2.34:3.71,3.75,a)
 }
 local(p,plants.Seto,pine?'#6d894d':'#b0c575',0,0,6.434,3.953,2.54,4.319)
}
function marquee({local,panel},{p,style,span:w,depth:d}){
 const b=(...a)=>local(p,box,...a)
 const bar=style==='bar',timber=style==='wood',wood=timber?cedar:bar?'#8b9b32':white
 b(wood,0,d*.5,2.541,w,.191,.135)
 const n=Math.ceil(w/(timber?.57:.287))
 for(let i=0;i<n;i++){
   const x=((i+.5)/n-.5)*w
   const color=timber?oak:bar&&i%2?'#e4dbac':ivory
   b(color,x,0,2.773,timber?.113:w/n+.008,.088,d+.261,0,.092)
   if(!timber)b(color,x,d*.5+.105,2.433,w/n+.009,.284,.037)
 }
 if(bar){
   b('#96a633',0,-d*.32,3.718,6.074,1.342,.174)
   panel(p,36,0,-d*.32+.091,3.718,6.012,1.306)
 }else if(timber&&w<5){
   b(blue,0,d*.5,2.489,3.59,.537,.168)
   panel(p,41,0,d*.5+.092,2.491,3.55,.517)
 }
}

// The ribbon of shop windows stands in front of one continuous upper
// storey, not six buildings. Its stair boxes rise behind the parapet.
function upperFloors({local,panel}){
 const frame=(p,x,z,h,w,y,t=0)=>{
   const b=(...a)=>local(p,box,...a)
   b(white,x,z,h,w,y,.128,t)
   const pos=(u,d)=>[x+Math.cos(t)*u+Math.sin(t)*d,z-Math.sin(t)*u+Math.cos(t)*d]
   b('#536a71',...pos(0,.071),h,w-.113,y-.134,.032,t)
   for(let j=1;j<3;j++)b(white,...pos(w*(j/3-.5),.09),h,.063,y,.041,t)
 }
 for(let j=0;j<6;j++){
   const x=38.33+10*j,z=j===4?17.008:j===5?17.715:18.068-j*.028
   const p=offset(salines,x,z)
   const b=(...a)=>local(p,box,...a)
   for(const k of pair){
     frame(p,k*2.35,-.091,5.091,3.126,1.079,PI)
     const h=[.25,.77,.53][(j+k+3)%3]
     b('#d5d4cb',k*2.35,-.182,5.62-h/2,3.051,h,.053)
   }
   b(white,0,-.157,6.212,9.97,.584,.339)
   b('#e5dfd3',0,-.123,6.515,10,.091,.389)
   b(white,-4.961,-2.14,4.104,.199,1.27,4.42)
   // A narrow canopy joins the reveals at lintel level. Above it the
   // shop sign is in the parapet plane and stays readable from below.
   const wall=offset(salines,x,13.153)
   local(wall,box,ivory,0,.81,3.486,10,1.046,1.631)
   local(wall,box,white,0,-.077,3.112,10,.126,.369)
   if(j===0){
     local(wall,box,'#70263a',1.64,-.036,3.556,4.369,.802,.147)
     panel(wall,38,1.64,-.119,3.557,4.33,.795,PI)
   }else if(j===1){
     local(wall,box,'#6d3637',-3.18,-.037,3.595,3.754,.869,.148)
     panel(wall,37,-3.18,-.12,3.594,3.723,.835,PI)
   }else if(j===2){
     local(wall,box,'#965c49',0,-.047,3.613,9.98,1.132,.15)
   }else if(j===4){
     local(wall,box,iron,0,-.052,3.561,9.964,1.147,.134)
     panel(wall,39,1.846,-.127,3.566,4.628,.885,PI)
     panel(wall,40,-2.637,-.128,3.566,3.73,.611,PI)
   }
   b(white,0,j===4?-3.63:-3.96,3.983,10,1.031,.176)
   b(ivory,0,j===4?-3.71:-4.036,4.522,10,.098,.292)
   for(let k=0;k<=7;k++)b(steel,k*1.41-4.935,-.081,6.953,.043,.818,.056)
   for(let y of [6.731,7.014,7.326])b(ash,0,-.081,y,9.927,.042,.044)
   if(j===0||j===3){
     for(let k=0;k<6;k++){
       const u=(k-2.5)*.972
       b('#486070',u,1.877,7.187,.962,.081,1.639,0,-.326)
       b(steel,u-.467,1.877,7.233,.035,.027,1.643,0,-.326)
       b(ash,u,2.54,6.953,.045,.821,.044)
     }
   }
   if(j%2===0){
     b(ash,-1.377,2.81,7.845,.039,2.574,.039)
     for(let t=0;t<3;t++)b(ash,-1.377,2.81,8.35+t*.29,1.125,.034,.034,.637)
   }
   b(ivory,3.783,2.538,8.151,2.58,.133,3.153)
 }
 const end=offset(salines,93.39,17.79)
 frame(end,0,1.216,5.122,2.23,1.337,PI/2)
 local(end,box,white,-.078,-1.477,4.009,.187,1.074,2.982)
 const house=(...a)=>local(bailen,box,...a)
 for(let j=0;j<4;j++){
   const x=.238-j*4.565
   frame(bailen,x,-11.495,5.051,2.431,1.572)
   house('#e9e9dc',x,-11.344,5.481,2.348,.661,.037)
   for(let i=0;i<5;i++)house('#b9b8a9',x,-11.316,5.237+i*.123,2.296,.027,.02)
   house(white,x,-11.11,4.048,3.992,1.063,.786)
   house('#bd5f35',x,-11.142,5.91,2.629,.119,.783,.0,.118)
 }
 // Timber gable, two barred windows and central king post of the cabin.
 const slab=(...a)=>local(cabana,box,...a)
 for(let j=0;j<23;j++){
   const y=3.562+j*.211,span=Math.min(9.33,(8.63-y)*4.41)
   slab(j%3?'#7b4a34':'#794633',-1.89,-13.922,y,span,.201,.154)
 }
 for(let x of [-4.47,.65]){
   const w=x<0?1.296:.998
   slab('#ab8156',x,-13.788,5.373,w,1.218,.108)
   for(let j=0;j<=5;j++){
     slab(ink,x+(j/5-.5)*w,-13.71,5.373,.045,1.255,.048)
     slab(ink,x,-13.71,4.767+j*.242,w,.041,.046)
   }
 }
 for(let k of [-1,1]){
   slab(cedar,-1.88+1.31*k,-13.738,6.241,.116,3.099,.213)
   slab('#52311f',-1.88+2.35*k,-13.725,7.58,5.423,.187,.246,0,0,-k*.428)
   slab('#5d3823',-4.266+1.145*k,-6.211,4.48,3.149,.161,.218,0,0,-k*.692)
 }
 slab(cedar,-1.883,-13.741,6.816,.153,3.697,.195)
 slab('#512f24',-4.266,-6.223,4.404,.141,2.066,.165)
 for(let j=0;j<8;j++)slab('#865036',-4.267,-6.35,3.602+j*.195,4.248-j*.449,.183,.081)
}

function fixture(view,item){
 const {p,w,d,type,style,index}=item
 const {local,stamp,plants,props,panel}=view
 const add=(...args)=>local(p,...args),b=(...a)=>add(box,...a),t=(...a)=>add(tube,...a)
 switch(type){
 case 'garden':garden(view,item);break
 case 'plane':planeTree(add,stamp,plants,p[1],.047);break
 case 'canopy':case 'pine':canopy(view,p,type==='pine');break
 case 'spring':case 'slide':play(local,item,blue);break
 case 'van':camper(view,p,item);break
 case 'terrace':terrace(item,view);break
 case 'porch':marquee(view,item);break
 case 'table':table(local,p);break
 case 'boundary':case 'lemon':case 'rails':case 'hedge':case 'boxwood':case 'fence':
   hedge(view,item);break
 case 'post':
   b(style==='bar'?'#95a732':style==='tent'?white:cedar,0,0,1.39,w,2.904,d)
   break
 case 'bin':case 'bench':
   add(stamp,0xffffff,0,0,.063,type==='bench'?2.419:.993,1,1.15)
   add(type==='bench'?props.Banco:props.Papelera,0xffffff,0,0,.046,1,1,1)
   break
 case 'pot':case 'palm':{
   const palm=type==='palm'
   t(palm?'#cdc0a9':clay,0,0,.302,w*.458,.588,w*.458)
   t(palm?tile:oak,0,0,.552,w*.503,.147,w*.503)
   t(shadow,0,0,.636,w*.435,.042,w*.435)
   if(palm)view.palm(p[0],p[1],5.74)
   else{
     add(plants.Seto,'#91ba6a',0,0,.827,.617,.683,.623)
     add(plants.Flor,white,0,0,1.026,.476,.548,.526)
   }
   break
 }
 case 'mirror':
   t(ash,0,0,1.276,.053,2.649,.053)
   t(red,0,0,2.467,.407,.084,.407,-.613,PI/2)
   t('#b4ccce',-.021,-.044,2.467,.356,.087,.356,-.613,PI/2)
   break
 case 'bollard':
   t('#d57321',0,0,.413,.085,.842,.085)
   t(white,0,0,.667,.089,.148,.089)
   break
 case 'container':{
   const colors=['#495755','#2e7053','#d6ae29','#306995']
   const c=colors[index]
   b(c,0,0,.726,w,1.108,d)
   for(let j=0;j<4;j++)b(c,(j-1.5)*.291,.536,.733,.069,.842,.048)
   for(const k of pair){
     b(c,0,k*.263,1.35,w+.062,.12,.593,0,k*.297)
     for(const m of pair)t(iron,k*.467,m*.405,.178,.14,.123,.14,0,0,PI/2)
   }
   b(ivory,0,.561,.886,.435,.249,.056)
   break
 }
 case 'planter':
   b('#ad6b49',0,0,.226,w,.455,d)
   b('#cc8b5a',0,0,.453,w+.062,.133,d+.059)
   add(plants.Seto,'#94a753',0,0,.564,w+.048,.467,d+.031)
   add(plants.Flor,white,0,0,.768,w,.302,d)
   break
 case 'board':{
   const market=item.grocery,menu=item.menu
   const c=market?teal:menu?ink:blue
   const face=market?2:1.04
   for(const k of pair)b(menu?oak:ash,k*w*.417,0,.587,.067,1.271,.071,0,.08*k)
   b(c,0,0,face*.5+.321,w,face,.118)
   if(market||menu)panel(p,market?33:35,0,.066,face*.831+.31,w-.066,face*.244)
   else for(const x of [-.124,0,.124])add(ball,white,x,0,.983-Math.abs(x)*.453,.047,.055,.077)
   for(let i=0;i<5;i++)b(i%2?white:ivory,0,.063,face*(.232+i*.086)+.263,w*(.472+i%2*.198),.029,.025)
   break
 }
 case 'barrel':
   t(oak,0,0,.538,.333,1.042,.333)
   for(let y of [.128,.791,.998])t(ink,0,0,y,.344,.072,.344)
   t(cedar,0,0,1.089,.428,.079,.428)
   break
 case 'flag':{
   t(steel,0,0,3.376,.043,6.918,.043)
   add(ball,lemon,0,0,6.89,.084,.087,.084)
   for(let i=0;i<7;i++){
     const x=-.129-i*.236,z=.089*Math.sin(i)
     for(let j=0;j<4;j++){
       const c=index===0?navy:index===1?(j===0||j===3?red:lemon):i===0?blue:j%2?lemon:red
       b(c,x,z,6.598-j*.244-i*.042,.254,.258,.026,Math.cos(i)*.359,0,.146)
     }
   }
   if(!index)for(let j=0;j<12;j++){
     const a=j*PI/6
     add(ball,lemon,-.869+.255*Math.sin(a),.019,6.075+.262*Math.cos(a),.028,.028,.115)
   }
   break
 }
 case 'gate':
   for(const k of pair){
     b(clay,k*1.448,0,.944,.319,1.954,.388)
     b(ivory,k*1.448,0,1.95,.408,.147,.454)
     for(let i=1;i<13;i++)b('#dc9c65',k*1.448,.195,i*.141,.318,.017,.024)
   }
   panel(p,7,1.449,.214,1.483,.241,.241)
   b(ash,0,-.013,.897,2.616,1.64,.073)
   for(let i=0;i<20;i++)b(white,(i-9.5)*.128,.041,.904,.115,1.681,.098)
   b(iron,-.098,.114,.841,.167,.051,.056)
   break
 case 'iron':
   for(const k of pair){
     b(ink,k*1.537,0,1.16,.116,2.376,.119)
     for(let j=0;j<10;j++)b(ink,k*1.531,-.081-j*.137,1.062,.039,2.061,.042)
     for(const y of [.152,1.866])b(ink,k*1.531,-.719,y,.057,.063,1.429)
     add(ball,'#ffd994',k*1.537,0,2.421,.092,.146,.092)
   }
   break
 case 'tauro':
   for(let k of pair)t(iron,k*1.027,0,1.192,.063,2.466,.063)
   b(white,0,0,2.113,w,.817,d)
   panel(p,34,0,.091,2.112,w-.041,.792)
   break
 case 'slats':
   for(let i=0;i<12;i++)b(blue,0,0,.23+i*.143,w,.076,.073)
   for(let j=0;j<5;j++)b('#316397',(j*.25-.5)*w,.035,1.003,.078,1.842,.083)
   break
 case 'parasol':
   table(local,p)
   t(steel,0,0,1.32,.048,2.58,.048)
   for(let j=0;j<12;j++){
     const a=j*PI/6
     b(white,.13*Math.sin(a),.13*Math.cos(a),1.999,.088,1.254,.096,a,-.137)
   }
   break
 }
}

export function salinesView(view,items){
 pavingOf(view)
 const {panel,flush}=enamel(view)
 const frame=streetFrame({...view,shadow:view.stamp,panel})
 upperFloors(frame)
 for(const item of items)fixture(frame,item)
 flush()
}
