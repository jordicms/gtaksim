import {box,tube,ball,texture} from './art.js'
import {MeshLambertMaterial} from 'three'
import {offset} from './ratlla.js'
import {random} from './geo.js'

const white='#fbfaf5',ivory='#f6edd6',navy='#163e78',blue='#266aa7',teal='#37827f'
const rail='#e6e9e9',iron='#687374',sand='#d6bb92',straw='#a78057',dark='#654532'
const half=Math.PI/2

function cafeteria(v){
 const {plan:{cafe:{origin:p,tables,posts,card}},local,letter,shadow}=v
 const b=(...args)=>local(p,box,...args)
 // The split canopy is open along the middle. Keep the public path level
 // as far as the short return to the footway at the edge of the road.
 for(let j=0;j<20;j++){
   const x=-4.5+j*.572
   b(j%3?'#d9bfa0':'#ccb594',x,0,.037-.011*x,.572,.141,15.46)
 }
 for(const q of posts){
   local(q,box,white,0,0,1.486,.126,3.126,.133)
   local(q,box,navy,0,0,.173,.159,.299,.166)
 }
 for(const k of [-1,1]){
   const mid=k*4.24
   for(const side of [-1,1]){
     const z=mid+side*1.686
     b(white,1.03,z,3.345,11.67,.121,3.533,0,side*.258)
     b('#d5dfdf',1.06,mid+side*3.351,2.899,11.61,.189,.119)
     for(const x of [-4.56,-1.69,1.03,3.83,6.697])b('#e1e4df',x,z,3.281,.119,.149,3.536,0,side*.258)
     for(const x of [6.671,6.814])b(white,x,z,3.488,.14,.123,3.552,0,side*.258)
   }
   for(let j=0;j<14;j++)b(white,6.683,mid,2.904+j*.069,.146,.071,6.762-j*.469)
   b(navy,6.846,mid,2.798,.178,.239,6.78)
   b(white,6.919,mid,2.951,.112,.3,6.782)
   letter('BORA  ~  BORA',offset(p,6.987,mid),3.181,4.282,.627,half,white,navy)
   letter(k>0?'HELADERÍA':'CAFETERÍA',offset(p,6.989,mid),2.79,4.573,.304,half,navy,white)
   b(white,1.04,mid,3.837,11.61,.129,.125)
   b('#e5e9e5',1.18,7.597*k,.64,10.899,1.129,.088)
   for(let i=0;i<5;i++){
     b(white,-3.857+i*2.559,7.61*k,.689,.085,1.241,.131)
     b('#31888f',-3.815+i*2.559,7.61*k,1.383,1.57,.351,.452)
     for(const u of [-.47,0,.47])local(p,ball,'#568449',-3.815+i*2.559+u,7.61*k,1.616,.358,.296,.341)
   }
 }
 for(const q of tables){
   local(q,shadow,0xffffff,0,0,.147,2.5,1,2.91)
   local(q,tube,iron,0,0,.149,.335,.072,.335)
   local(q,tube,'#c9cbbe',0,0,.55,.061,.803,.061)
   local(q,box,'#b3b0a7',0,0,.881,.789,.085,.8)
   local(q,box,ivory,0,0,.932,.785,.02,.797)
   local(q,tube,teal,.197,0,.996,.087,.119,.087)
   for(const k of [-1,1]){
     const z=k*.741
     local(q,box,straw,0,z,.528,.512,.125,.479)
     for(const x of [-.203,.203]){
       for(const y of [-.149,.176])local(q,tube,dark,x,z+y,.293,.023,.383,.023)
       local(q,tube,dark,x,z+k*.169,.755,.028,.48,.028,k*.052)
     }
     local(q,box,straw,0,z+.221*k,.804,.477,.364,.082,k*.028,k*.141)
     for(const h of [.687,.777,.87,.986])local(q,box,dark,0,z+k*(.224+.134*(h-.81)),h,.496,.019,.082,k*.018)
   }
 }
 local(card,box,teal,0,0,1.075,.099,1.398,.775,0,0,.117)
 local(card,box,white,0,0,.285,.122,.591,.128)
 local(card,box,iron,0,0,.109,.474,.101,.777)
 letter('BORA BORA',offset(card,.021,0),1.557,.789,.224,half,teal,white)
 for(let i=0;i<7;i++)local(card,box,ivory,.043*i/3,0,1.297-i*.111,.039,.037,.602-i%3*.061)
}
function grounds({plan,local,plants,palm,shadow}){
 const {palms,lawns,kon,hawai}=plan.courts
 for(const [q,h] of palms){
   palm(q[0],q[1],h)
   local(q,shadow,0xffffff,0,0,.179,3.47,1,3.49)
 }
 // Slope with the garden so that neither edge floats at the footway.
 for(const [i,[q,w,l]] of lawns.entries()){
   local(q,box,i%2?'#8f9e54':'#819d56',0,0,-.071,w,.26,l,0,0,-.01)
   for(const k of [-1,1]){
     local(q,box,'#b4a07e',0,k*l*.5,.087,w,.124,.105,0,0,-.01)
     local(q,box,'#b4a07e',k*w*.5,0,.093-k*w*.005,.109,.124,l)
   }
 }
 for(const k of [-1,1]){
   for(let j=0;j<12;j++){
     const x=-1.52-1.11*j
     local(kon,plants.Seto,'#91a45b',x,k*3.372,.58-.009*x,1.56,1.16,1.42,.37*j)
   }
   for(let j=0;j<13;j++){
     const z=k*(3.25+j*.89)
     local(kon,plants.Seto,'#7c9c4c',-1.075,z,.959,1.39,1.55,1.42,.17*j)
   }
   for(let j=0;j<5;j++)local(hawai,plants.Seto,'#82a049',-1.18,k*(3.01+j*.945),1.292,1.71,1.89,1.51,.286*j)
 }
}
function entrance({plan:{at,courts},local,letter}){
 const {hawai:p,swing,kon,steps}=courts
 const b=(...args)=>local(p,box,...args)
 // Cream rendered cheeks, globe lights and a tiled sign at the central stair.
 for(const k of [-1,1]){
   b(ivory,-.008,k*4.98,1.002,.478,2.169,5.749)
   b(sand,-.008,k*4.99,2.091,.511,.154,5.886)
   for(const z of [k*2.128,k*7.597]){
     b('#e5cda9',0,z,1.14,.568,2.417,.565)
     b('#f9efce',0,z,2.428,.643,.121,.644)
     local(p,tube,iron,0,z,2.545,.092,.259,.092)
     local(p,ball,white,0,z,2.891,.298,.301,.298)
   }
   b(ivory,-4.257,k*2.107,1.026,8.243,2.013,.29)
   b('#d2b799',-4.251,k*2.107,2.015,8.356,.126,.329)
   b('#d5d3c8',.243,k*4.883,1.198,.083,1.105,3.951)
   for(const z of [k*3.43,k*6.32]){
     b(dark,.297,z,1.18,.047,.584,.075,0,k*.135)
     for(let j=-2;j<=2;j++)b(teal,.299,z+j*.079,1.54-.055*Math.abs(j),.052,.08,.374,0,j*.63)
   }
   letter('HAWAI',offset(p,.312,k*4.876),1.266,2.414,.616,half,'#f3ede1','#174f80')
 }
 for(const [i,[x,w,y]] of steps.entries())b(i%2?'#c2af9e':'#d7c6af',x,0,y*.5-.041,w,y+.082,3.983)
 // Low return wall around the children's sand court south of the entrance.
 const q=at(2947.7,-6.165)
 for(let i=0;i<10;i++){
   local(q,box,i%2?ivory:'#ece4d6',0,(i-4.5)*2.19,1,.202,2.042,2.203)
   local(q,box,'#c8beae',0,(i-4.5)*2.19,2.031,.252,.089,2.203)
 }
 local(swing,box,'#d7b682',0,0,.096,8.58,.114,8.28)
 for(const dz of [-2.46,2.46])for(const k of [-1,1])local(swing,box,'#2c8689',k*.698,dz,1.418,.124,3.08,.157,0,0,k*.469)
 local(swing,box,'#be5d34',0,0,2.786,.179,.159,5.67)
 for(const dz of [-1.12,1.12]){
   for(const t of [-.323,.323])local(swing,tube,iron,0,dz+t,1.74,.026,2.1,.026)
   local(swing,box,navy,0,dz,.669,.369,.135,.765)
 }
 for(const k of [-1,1]){
   local(kon,box,'#e1d1b3',0,k*3.922,.754,.42,1.53,3.048)
   local(kon,box,'#f5e1c0',0,k*2.387,1.191,.57,2.487,.501)
   for(let j=0;j<11;j++)local(kon,box,iron,-2.066-j*.356,k*2.38,1.129,.051,2.446,.066)
   for(const y of [.191,2.318])local(kon,box,iron,-3.857,k*2.38,y,4.238,.087,.076)
   letter('KON-TIKI',offset(kon,.217,k*3.904),1.171,2.654,.577,half,ivory,'#347053')
 }
}

function ceramic(){
 const map=texture((c,w,h)=>{
   c.fillStyle='#414c54';c.fillRect(0,0,w,h)
   for(let x=0;x<w;x+=32)for(let y=0;y<h;y+=32){
     c.fillStyle='#d9d4c3';c.fillRect(x,y,32,5);c.fillRect(x,y,5,32)
     c.fillStyle='#fff9ed';c.fillRect(x+4,y+4,28,5);c.fillRect(x+4,y+4,5,28)
     c.fillStyle='#89969b';c.fillRect(x+9,y+9,23,5);c.fillRect(x+9,y+9,4,23)
   }
 },512,512)
 const tile=box.clone()
 tile.userData={finishMaterial:new MeshLambertMaterial({map})}
 return tile
}

function galleries({local},p,w,type,lattice,seed){
 const rand=random(seed),kon=type==='kon',mid=kon?.25:4.19
 const b=(...args)=>local(p,box,...args)
 const hx=kon?1.467:1.393,canopy=kon?'#30856e':'#286eac'
 const band=(w-mid)/2
 // The old tower has ten rows of windows above the shop or the raised lobby.
 // Two recessed panes, a sliding shutter and an independent folding awning
 // make an individual gallery. The common lattice hides the central stair.
 if(!kon){
   b('#bda887',.102,0,1.63,.619,3.456,w)
   for(const z of [-3.745,3.745]){
     b('#45626c',.536,z,1.653,.277,2.637,5.269)
     for(let j=-2;j<=2;j++)b(rail,.694,z+j*1.02,1.66,.114,2.764,.104)
   }
 }
 const h=3.132
 for(let j=1;j<=10;j++){
   const y=j*h
   b(white,.751,0,y+.021,1.928,.201,w+.13)
   b('#c4bcb1',1.736,0,y+.119,.061,.064,w+.14)
   for(const side of [-1,1]){
     const z=side*(mid+band)*.5
     const cell=(c,x,u,v,t,r,s,rx=0)=>b(c,x,z+u,y+v,t,r,s,0,rx)
     cell(kon?'#ae6347':'#eadbc7',.048,0,h*.5,.547,h,band)
     cell('#395064',.321,0,1.403,.062,2.548,band-.497)
     for(let k=0;k<4;k++){
       const dz=(k-1.5)*(band-.539)/4
       const color=rand()<.52?'#66808d':'#3e5b6b'
       cell(color,.359,dz,1.453,.026,2.296,(band-.597)/4-.042)
       cell(rail,.398,dz+(band-.54)/8,1.453,.072,2.425,.051)
     }
     const drop=rand()<.37?2.156:.17+rand()*1.14
     cell(rand()<.42?'#c7c9ba':'#efe8d8',.427,0,2.65-drop/2,.095,drop,band-.341)
     for(let r=.11;r<drop;r+=.165)cell('#ada399',.486,0,2.659-r,.021,.022,band-.338)
     cell(rail,hx,0,1.064,.108,.073,band)
     cell('#e2e4df',hx,0,.238,.089,.092,band)
     const count=kon?19:17
     for(let i=0;i<=count;i++)cell(rail,hx,(i/count-.5)*band,.65,.045,.821,.043)
     for(const k of [-1,1])cell(white,.833,k*(band-.08)/2,1.5,1.439,2.934,.155)
     cell(canopy,1.442,0,h-.291,.184,.198,band-.225)
     if(rand()<.567){
       const w=.983+rand()*1.13
       b(canopy,1.568+w*.25,z,y+h-.27-.414*w,.088,w,band-.216,0,0,.532)
       cell(kon?'#276952':'#1e5594',1.603+w*.5,0,h-.41-.85*w,.082,.211,band-.224)
     }else if(rand()<.64){
       cell(['#dfa861','#2faeaa','#f1e2d7'][Math.floor(rand()*3)],hx+.073,side*.55,.704,.052,.748,1.015)
       cell(ivory,hx+.102,side*.55,.398,.018,.052,1.018)
     }
   }
   if(kon)b(white,.759,0,y+h*.5,1.898,h,.245)
   else{
     local(p,lattice,0xffffff,-.14,0,y+h*.5,.57,h,mid-.095)
     for(const u of [-1,1])b(white,.276,u*mid*.483,y+h*.5,1.056,h,.194)
   }
 }
 b(white,.717,0,34.476,2.124,.334,w+.246)
 b(white,1.573,0,34.779,.168,.573,w+.161)
}
export function hawaiView(v){
 const {at}=v.plan
 cafeteria(v)
 grounds(v)
 entrance(v)
 const tile=ceramic()
 galleries(v,at(2917.86,-24.934),15.89,'hawai',tile,2194)
 galleries(v,at(2944.83,-24.944),16.824,'hawai',tile,194)
 galleries(v,at(3022.46,-23.255),12.48,'kon',tile,200)
}
