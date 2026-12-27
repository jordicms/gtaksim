import {cone,texture,PI} from './art.js'
import {random} from './geo.js'
import {offset} from './ratlla.js'
import {kit} from './hotelGardens.js'
import {streetFrame,cafeSet} from './coastProps.js'
import {brickwork} from './brickwork.js'
import {planeTree,play} from './estacioView.js'
import {playground} from './corts.js'
import {bikeRack} from './nordHotel.js'
import {streetPlates} from './streetPlates.js'
import {poolCourts} from './playingFields.js'
import {poolDoor,cafeDoor,sportsDoor,deck,playArea,parking,spaces,pitch} from './aquatic.js'

const white='#fbfaf3',cap='#d8d8cf',silver='#aeb5b6',iron='#464b50',steel='#727879',dark='#343436',
 ochre='#d9a551',peach='#d89466',sand='#e2c69a',clay='#b96751',lemon='#e9cd42',blue='#255491',
 leaf='#74844b',warm='#fff0bb',green='#396a4b',red='#b83b34',pair=[-1,1],half=PI/2
const lights=['#354954','#395360','#3e5257','#5c7077','#667a80','#80929b']

function signs(view){
 const map=texture(c=>{
   c.textAlign='center';c.textBaseline='middle'
   const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
   const words=(color,s,x,y,w,font)=>{c.fillStyle=color;c.font=font;c.fillText(s,x,y,w)}
   const disc=(color,x,y,r)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()}
   rect('#fbfbf8',0,0,1024,92)
   words('#254067','Piscina Municipal Benicàssim',512,48,947,'bold 72px Arial')
   rect(white,0,96,544,319)
   for(let j=0;j<20;j++)disc('#6798c7',12+j*29,103+11*Math.sin(j),21)
   words(blue,'EL BAR',134,185,203,'bold 50px Arial')
   words(blue,'DE LA',134,243,203,'bold 50px Arial')
   words(blue,'PISCINA',134,301,203,'bold 50px Arial')
   rect('#6ba9ce',260,137,5,212)
   words('#426c99','CAFETERÍA',405,212,227,'bold 36px Arial')
   words('#426c99','TERRAZA',405,269,223,'bold 36px Arial')
   rect('#d0d7d0',550,96,474,319)
   for(let j=0;j<28;j++)rect(j%5?'#bfbcb3':'#d9d4c8',550+(j*87)%440,96+j*11,21+j%8,4)
   for(let i=0;i<34;i++){
     c.beginPath()
     c.strokeStyle=['#a9a791','#958d7a','#bcb7a8'][i%3]
     c.lineWidth=i%5+1
     const x=557+(i*91)%403,y=128+i%5*35
     c.moveTo(x,y);c.bezierCurveTo(x-29,y+88,x+44,y+150,x+27,y+17);c.stroke()
   }
   rect('#494946',551,383,473,32)
   rect('#fbefd8',0,416,512,96)
   words('#82373e','cafetería',259,463,444,'italic bold 78px Georgia')
 },1024,512)
 return streetPlates(view,map,j=>[[0,0,1024,92],[0,96,544,319],[550,96,474,319],[0,416,512,96]][j])
}

// A shallow silver grid in front of recessed dark panes. The cool upper
// panes are also visible from the far pavement and behind the branches.
function glazing({b},x,z,y,w,h,n,m){
 b(iron,x,z,y,w,h,.119)
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const col=lights[Math.min(5,Math.round(4*j/m)+(i*47+j)%3)]
   b(col,x+w*((i+.5)/n-.5),z+.066,y+h*((j+.5)/m-.5),w/n-.044,h/m-.054,.055)
 }
 for(let i=0;i<=n;i++)b(silver,x+w*(i/n-.5),z+.11,y,.066,h+.06,.106)
 for(let i=0;i<=m;i++)b(silver,x,z+.108,y+h*(i/m-.5),w+.08,.074,.109)
}
function pavilion(view,walls){
 const k=kit(view,sportsDoor)
 const {b,t,point}=k,wall=walls.at(k)
 const v=11.26
 // The upper roof spans the three cadastral bays. The front edge of
 // the lower awning is rolled sheet metal, with white tubular columns.
 b(white,-7.89,-24.83,v,65.6,.33,56.12)
 b(cap,-7.89,2.983,v-.213,65.48,.169,.426)
 for(let i=-38;i<25;i+=2.61)b('#c8c9c4',i,1.37,v-.237,.127,.146,3.55)
 wall(-23.832,-.036,6.682,31.29,8.17,.23)
 wall(15.993,-.038,6.889,15.872,6.46,.21)
 glazing(k,0,.052,6.05,20.72,4.8,9,3)
 // Faldón gris oscuro que vuela en curva sobre la cristalera.
 for(let i=0;i<7;i++){
   const a=i/7,c=(i+1)/7,z=q=>.12+2.5*(1-Math.cos(q*half*.86)),y=q=>8.5+2.62*Math.sin(q*half)
   const dz=z(c)-z(a),dy=y(c)-y(a)
   b(i%2?'#4b4f52':'#46494c',-1.5,(z(a)+z(c))/2,(y(a)+y(c))/2,46,Math.hypot(dz,dy)+.03,.09,0,Math.atan2(dz,dy))
 }
 b(ochre,0,.085,3.669,15.998,.137,.263)
 for(const x of [-21.62,16.734]){
   const w=x<0?22.39:12.624
   b('#767573',x,.23,4.14,w,2.24,.184)
   const n=Math.ceil(w/.281)
   for(let i=0;i<n;i++)b(silver,x+w*((i+.5)/n-.5),.396,4.14,.074,2.27,.342,.473)
   b(cap,x,.339,3.056,w,.091,.491)
 }
 for(let i=0;i<3;i++)glazing(k,-23.48,.156,6.224+1.79*i,20.88,1.017,12,1)
 b('#d5a348',-36.34,.073,5.64,6.41,9.163,.226)
 b(cap,0,2.291,4.823,21.376,.267,4.761)
 t(silver,0,4.597,5.289,.663,21.38,.663,0,0,half)
 for(let i=0;i<81;i++)t(steel,(i-40)*.262,4.597,5.289,.681,.019,.681,0,0,half)
 for(let i=0;i<8;i++){
   const a=(i+.5)*PI/8
   b('#959b99',0,4.596+.658*Math.sin(a),5.289+.658*Math.cos(a),21.25,.025,.024)
 }
 for(const x of [-9.43,-4.71,4.71,9.43])b(white,x,2.254,4.629,.157,.21,4.416)
 for(const x of [-7,-2.36,2.36,7]){
   b(steel,x,2.191,4.678,.883,.09,.356)
   b(warm,x,2.191,4.623,.797,.037,.31)
   view.lights.push(point(x,2.191,3.79,true))
 }
 // The high side of the building is visible through the gap between
 // the pool and the pavilion. A raster of fins breaks up the south wall.
 const west=kit(view,[-745.95,-41.75,-half+.087])
 walls.at(west)(0,.015,4.981,51.77,11.488,.219)
 // The vertical fins continue around the corner facing the laundry.
 for(const x of [-19.11,-6.37,6.37,19.11]){
   glazing(west,x,.184,7.291,11.28,3.92,8,2)
   for(let j=0;j<12;j++)west.b('#d8d6ca',x-5.337+j*.962,.392,7.374,.086,4.278,.499,.5)
   for(let j=-1;j<=1;j++)glazing(west,x+3.031*j,.156,2.534,1.783,.863,1,1)
 }
 const side=kit(view,[-682.8,-47.15,half+.085])
 walls.at(side)(0,-.071,5.852,51.57,11.798,.235)
 for(const x of [-17,0,17]){
   glazing(side,x,.159,7.592,14.31,4.165,9,3)
   for(let i=-9;i<=9;i++)side.b('#d9d6cb',x+i*.769,.428,7.604,.097,4.31,.514,.609)
   for(let i=-3;i<=3;i++)glazing(side,x+i*2.087,.122,2.416,1.38,.62,1,1)
 }
}

function pool(view,walls,sign){
 const {b,t,o,point}=kit(view,poolDoor)
 b(white,0,.696,3.659,4.486,.123,1.416)
 for(const x of [-2.143,2.143])b(white,x,.145,1.85,.143,3.75,.365)
 b(white,0,1.362,3.763,4.503,.366,.12)
 sign(poolDoor,0,0,1.429,3.763,4.494,.36)
 // The dot, figure and three waves stand proud of the lintel.
 t(white,0,1.037,4.649,.698,.126,.698,0,half)
 o(blue,.161,1.107,4.925,.137,.039,.137)
 for(let j=0;j<13;j++){
   const u=j/12-.5
   o('#4384b5',-.096-.64*u*u,1.121,4.69+u*.927,.125-.28*u*u,.033,.066)
 }
 for(let j=0;j<19;j++)for(let i=0;i<3;i++){
   const u=(j-9)*.081
   b(i===1?'#357da6':white,u,1.169,4.031+i*.073+.066*Math.sin(u*4.77),.099,.054,.085,0,0,.304*Math.cos(u*4.77))
 }
 view.lights.push(point(0,.869,3.382,true))
 const cafe=kit(view,cafeDoor)
 cafe.b('#706052',0,1.532,3.416,3.28,.162,3.171)
 cafe.b('#b6a48b',0,3.115,3.411,3.33,.217,.078)
 cafe.b('#fbefd8',0,.174,2.811,3.14,.453,.066)
 sign(cafeDoor,3,0,.221,2.793,2.526,.452)
 for(let i=0;i<16;i++)cafe.b('#93877b',i*.201-1.501,1.532,3.32,.063,.078,3.12)
 view.lights.push(cafe.point(0,1.563,2.852,true))
 sign([-647.621,-79.686,PI-.051],1,0,.14,1.415,1.636,.963)
 const edge=kit(view,[-662.35,-76.4,PI+.0957])
 edge.b(cap,0,.038,3.747,12.72,.143,.264)
 for(const x of [-5.073,0,5.073]){
   edge.b(iron,x,-.242,3.933,.356,.249,.09,0,.441)
   edge.b(warm,x,-.187,3.914,.286,.19,.037,0,.441)
 }
 const lip=kit(view,[-653.975,-69.552,PI+.094])
 walls.at(lip)(.032,.053,3.658,9.546,.622,.155)
 lip.b(cap,0,.066,4.024,9.672,.117,.274)
 const parapet=kit(view,[-660.29,-70.887,PI+.095])
 walls.at(parapet)(.081,-.034,4.887,10.951,2.294,.381)
 parapet.b(cap,.081,-.028,6.069,11.12,.099,.399)
 const wing=kit(view,[-641.35,-74.3,PI+.0915])
 wing.b(cap,0,.051,4.404,11.194,.152,.262)
 walls.at(wing)(0,.023,4.035,11.029,.637,.133)
 const plant=kit(view,[-670.52,-64.626,.091])
 for(const x of [-3.6,-.21,3.21]){
   plant.b(silver,x,0,4.063,2.187,1.182,1.126)
   for(let j=0;j<8;j++)plant.b(steel,x,-.586,3.655+j*.117,1.951,.057,.093)
   plant.t(iron,x,0,4.667,.478,.041,.478)
 }
}

// On the aerial view the eight long collectors run parallel to the
// side facing the padel courts. Use one shadowed plate per string.
function collectors(view,walls){
 const p=[-650.62,-41.24,.096]
 const k=kit(view,p),{b}=k
 const top=view.height(-637.5,-19.6)+9.16-k.y0
 b(white,0,0,top+.033,22.356,.197,41.605)
 for(let i=0;i<8;i++){
   const x=(i-3.5)*2.617
   b('#abb0ad',x,0,top+.372,1.996,.149,36.083,0,0,.098)
   b('#364b6a',x,0,top+.459,1.918,.027,35.998,0,0,.098)
   b('#718592',x,0,top+.488,.061,.027,35.998)
   for(let j=0;j<20;j++)b(silver,x,(j-9.5)*1.8,top+.487,1.941,.026,.057,0,0,.098)
 }
 const side=kit(view,[-639.8,-43.55,half+.096])
 const high=view.height(-637.5,-19.6)+9.16-side.y0
 walls.at(side)(0,.002,high-.693,39.562,1.364,.217)
 for(let i=-2;i<=2;i++)glazing(side,i*7.68,.112,high-4.418,7.36,5.41,5,4)
 for(let j=-2;j<4;j++)side.b(white,j*7.68-3.84,.184,high*.5-.396,.263,high+.855,.482)
 const back=kit(view,[-648.15,-18.62,.094])
 glazing(back,0,.108,3.34,19.73,3.94,15,3)
}

function pavements(view){
 const {strip,paving,paint}=view
 // The path diverges gradually from the brick buildings. Using the
 // street centre line here would cause a gap behind the last tree.
 const lane=(x1,x2,z1,z2,w,color,y=.032)=>strip(paving,[x1,z1],[x2,z2],w,0,y,color,.03)
 lane(-747.1,-684.13,-80.213,-79.138,9.82,'#8f7468')
 lane(-684.23,-595.1,-80.31,-76.54,5.144,'#cf906d')
 const sports=kit(view,sportsDoor)
 sports.floor('#896e62',-7.94,4.36,63.541,9.45,.04,'#8f7468')
 // Hiedra a ras bajo los plátanos, a la izquierda de la entrada, con su seto y
 // el murete gris. Se puede atravesar.
 sports.floor('#5f7440',-22.6,7.2,20.6,4.7,.052,'#6b7f49')
 for(let j=0;j<44;j++)sports.seto(['#6d8148','#5d7340','#7c8a50'][j%3],-32.4+j%22*.92,5.4+(j<22?0:2.1)+.7*Math.sin(j*2.4),.13,1.15,.26,1.2,j)
 for(let j=0;j<20;j++)sports.seto('#4f6638',-32.2+j*.96,4.72,.45,1.06,.95,.62,0)
 sports.b('#8d9190',-28.4,9.72,.2,8.6,.42,.34)
 const patio=kit(view,[-652.93,-74.26,.092])
 patio.floor('#cd8062',.193,-.217,15.26,12.42,.046,'#d28766')
 for(let j=0;j<20;j++)patio.floor('#ddad91',.194,j*.58-5.975,14.881,.024,.054)
 const front=kit(view,[-669.05,-76.47,.085])
 front.floor('#b87f65',0,-.743,18.092,7.37,.038)
 // Two parallel dashed dividers and the white edge of the cycle lane.
 for(const [x,z,u,v] of [[-749,-90.75,-685.14,-87.5],[-677.76,-87.106,-596.27,-83.018]]){
   const laneWidth=2.493
   const frame=kit(view,[(x+u)/2,(z+v)/2,Math.atan2(z-v,u-x)])
   const span=Math.hypot(u-x,v-z)
   frame.floor('#b3735b',0,2.218+laneWidth/2,span,laneWidth,.051)
   for(const a of [2.26,4.661])frame.floor(white,0,a,span,.097,.06)
   for(let j=1.84;j<span-1.6;j+=3.8)frame.floor('#eee9dd',j-span*.5,3.456,1.08,.078,.059)
 }
 const cafe=kit(view,deck)
 cafe.floor('#d8bca0',-.591,-3.458,16.765,22.17,.029,'#ddc1a8')
 cafe.floor('#bcaa92',-10.611,1.466,8.42,10.679,.021)
 const lawn=kit(view,playArea)
 lawn.floor('#dcc4a1',-.181,-.198,21.64,10.971,.023)
 lawn.floor('#58b0ac',0,0,18.847,6.52,.045)
 for(let j=0;j<14;j++){
   const x=(j%7)*2.647-8.016,z=j<7?-2.07:2.07
   const q=a=>lawn.point(x+.562*Math.sin(a),z+.562*Math.cos(a),.053)
   for(let i=0;i<14;i++)paint.tri(lawn.point(x,z,.053),q(i*PI/7),q((i+1)*PI/7),j%3?'#98cebe':'#e3dbab')
 }
 const courts=kit(view,poolCourts)
 for(const x of [-22.34,22.38])courts.floor('#dbc9aa',x,1.14,3.18,54,.034)
 courts.floor('#acb57c',-9.78,18.154,19.1,17.41,.032)
 courts.floor('#d7ccbc',.364,-15.86,1.125,12.32,.031)
 const bays=kit(view,parking)
 bays.floor('#938779',-.026,-9.173,4.74,21.382,.015)
 for(let j=0;j<=spaces;j++)bays.floor(white,-.074,(.5-j)*pitch,4.438,.101,.04)
 bays.floor('#c6b7a5',-2.643,-9.273,.858,21.371,.031)
}

// Keep the net vertical and the plinth flush with changing ground.
function grille(view,{p,type,w}){
 const wood=type==='picket',open=type==='rail',withLeaves=type==='hedge'
 const {b,point}=kit(view,p),y0=view.height(p[0],p[1])
 const y=x=>point(x,0,0)[1]-y0
 const n=Math.ceil(w/(wood?.249:open?1.17:.232))
 const colors=[lemon,blue,red,green]
 for(let j=0;j<=n;j++){
   const x=w*(j/n-.5),post=j%8===0||j===n
   const h=wood?.843:open?1.056:1.858
   const d=wood?.147:open||post?.072:.021
   const col=wood?colors[j%4]:open?steel:silver
   b(col,x,0,y(x)+h*.49,d,h+.06,post?.081:.046)
   if(wood)b(col,x,0,y(x)+h,.135,.119,.052,0,0,.785)
 }
 const parts=Math.ceil(w/2.39),step=w/parts
 for(let j=0;j<parts;j++){
   const x=w*((j+.5)/parts-.5),a=y(x-step/2),c=y(x+step/2)
   const slope=Math.atan2(c-a,step),dy=(a+c)*.5
   for(const h of wood?[.206,.68]:open?[.096,.454,1.063]:[.229,.617,.993,1.371,1.721]){
     b(open?steel:silver,x,wood?-.053:0,dy+h,step+.013,open||wood?.066:.032,open||wood?.058:.041,0,0,slope)
   }
   if(withLeaves){
     b('#64783b',x,0,dy+.335,step+.031,.751,.422,0,0,slope)
     for(let i=0;i<3;i++){
       const u=x+step*(i-1)/3
       view.local(p,view.plants.Seto,i===1&&j%3===0?'#ab6741':'#637443',u,0,y(u)+.578,step*.594,.712,.736,i*.24)
     }
   }
 }
}

function towers(view,p){
 const {b,t,o}=kit(view,p)
 for(const x of [-.24,2.471]){
   const h=x<0?2.54:2.91
   for(const i of pair)for(const j of pair)t('#996139',x+i*.538,j*.552,h/2,.076,h+.104,.076)
   b('#986649',x,0,1.64,1.259,.127,1.276)
   for(const j of pair){
     b(j<0?lemon:blue,x,j*.521,2.028,.989,.567,.091)
     b('#763d29',x+j*.373,0,h+.269,.929,.109,1.513,0,0,-.583*j)
     b(red,x+j*.373,0,h+.331,.94,.068,1.59,0,0,-.583*j)
     o(white,x+j*.242,.591,2.151,.146,.146,.049)
     o(dark,x+j*.242,.64,2.132,.068,.086,.029)
   }
 }
 b(steel,1.11,0,1.584,1.697,.101,.948)
 for(const j of pair){
   b(green,1.105,j*.496,2.192,1.746,.087,.089)
   for(let i=0;i<10;i++)b(i%2?lemon:red,.39+i*.157,j*.496,1.898,.067,.634,.067)
 }
 for(let i=0;i<6;i++)b(lemon,3.005,0,.224+i*.243,.109,.084,.896)
 playground(view,offset(p,-2.015,0),'slide',{rail:blue,chute:'#bfcbca'})
}

function prop(view,item,sign,wall){
 const {p,type,w,d}=item
 const k=kit(view,p),{b,t,o,point}=k
 const add=(...args)=>view.local(p,...args)
 if(['picket','fence','hedge','rail'].includes(type))return grille(view,item)
 if(type==='column'||type==='post'){
   const tall=type==='column',base=tall?sportsDoor:cafeDoor
   const h=view.height(base[0],base[1])-k.y0+(tall?4.752:3.352)
   t(tall?white:steel,0,0,(h-.079)/2,w*.5,h+.118,w*.5)
   t(steel,0,0,.117,w*.67,.255,w*.67)
 }else if(type==='rack'){
   bikeRack(k)
   for(const x of [-1.122,-.382,.382,1.122]){
     for(const z of [-.343,.343])t(silver,x,z,.367,.037,.79,.037)
     b(silver,x,0,.749,.076,.073,.758)
   }
 }else if(type==='palm'){
   for(const i of pair){
     b(cap,0,i*.53,.101,1.141,.089,.092)
     b(cap,i*.53,0,.101,.092,.089,1.031)
   }
   b(leaf,0,0,.058,1.031,.057,1.036)
   view.palm(p[0],p[1],p[0]<-652?4.894:4.362,.546,random(Math.round(-p[0]*277)))
 }else if(type==='cypress'){
   t(iron,0,0,.546,.116,1.295,.116)
   for(let i=0;i<5;i++)add(view.plants.Seto,i%2?green:'#537348',0,0,1.08+i*.766,1.27-i*.132,1.952-i*.076,1.198-i*.108,i*1.791)
 }else if(type==='plane'||type==='tree'){
   if(type==='plane')planeTree(add,view.stamp,view.plants,p[1],.062)
   else{
     t('#93745b',0,0,1.489,.117,3.151,.116)
     for(let i=0;i<3;i++)add(view.plants.Seto,'#91a64c',.48*Math.sin(i*2),.62*Math.cos(i*2),3.458+i*.289,1.877,1.67,1.862,2*i)
   }
 }else if(type==='bin'){
   t(iron,0,0,.56,.248,1.023,.248);t(dark,0,0,1.09,.216,.047,.216)
   t(silver,0,0,.986,.258,.047,.258)
 }else if(type==='bench'){
   add(view.props.Banco,0xffffff,0,0,.036,1,1,1,PI)
 }else if(type==='lamp'){
   t(iron,0,0,2.388,.068,4.921,.069)
   t(steel,0,0,.632,.11,1.37,.11)
   b(iron,0,.421,4.766,.054,.072,.881)
   b(iron,0,.912,4.78,.44,.079,.684)
   b(warm,0,.925,4.723,.408,.051,.572)
   view.lights.push(point(0,.88,4.652,true))
 }else if(type==='table'){
   const light=item.i%3!==2
   cafeSet(view.local,p,light?dark:cap,light?white:silver,light?white:steel)
   for(const i of pair){
     const x=.203*i
     t(cap,x,.034,.796,.089,.025,.089)
     t(white,x,.034,.856,.06,.107,.06)
     t('#593b29',x,.034,.912,.046,.006,.046)
   }
 }else if(type==='sunshade'){
   t(silver,0,0,1.511,.038,3.117,.039)
   t(steel,0,0,.12,.231,.135,.228)
   add(cone,white,0,0,2.289,.256,1.831,.256)
   t('#dbcdb2',0,0,1.818,.195,.162,.196)
   o(white,0,0,3.142,.068,.066,.071)
 }else if(type==='swing')playground(view,p,'swing')
 else if(type==='spring')play(view.local,item)
 else if(type==='tower')towers(view,p)
 else if(type==='cabinet'){
   b(white,0,0,1.26,w,2.634,d)
   b(cap,0,0,2.578,w+.101,.131,d+.096)
   for(let j=0;j<10;j++)b(silver,0,d*.5+.013,1.577+.069*j,1.876,.026,.057)
   b(iron,0,d*.5+.043,.679,1.864,.049,.061)
   for(const x of [-1.29,0,1.29]){
     b(steel,x,-d/2,1.172,1.212,2.175,.087)
     b(silver,x,-d/2-.022,1.171,1.162,2.115,.086)
     b(iron,x+.461,-d/2-.071,1.097,.064,.175,.038)
   }
 }else if(type==='wall'){
   wall.at(k)(0,0,1.117,w,2.827,d)
   b(cap,0,0,2.524,w+.017,.123,d+.072)
   for(let j=0;j<6;j++)sign(p,2,(j-2.5)*w/6,.105,1.178,w/6,2.472)
 }
}

export function aquaticView(view,items){
 const forms=streetFrame(view)
 const walls=brickwork(view,poolDoor,'#edd3ac')
 // El pabellón es de bloque blanco, con las hiladas marcadas cada metro y medio.
 const bloque={at:({b})=>(x,z,y,w,h,d)=>{
   b('#f1efe8',x,z,y,w,h,d)
   for(let v=y-h/2+1.5;v<y+h/2-.3;v+=1.5)b('#d3d0c6',x,z,v,w+.012,.022,d+.012)
 }}
 const signsSheet=signs(view)
 pavements(forms)
 pavilion(forms,bloque)
 pool(forms,walls,signsSheet.panel)
 collectors(forms,walls)
 for(const item of items)prop(forms,item,signsSheet.panel,walls)
 signsSheet.flush()
 walls.finish()
}
