import {bodegaProp,bodegaView} from './bodegaView.js'
import {PI,texture,cone,gable} from './art.js'
import {random} from './geo.js'
import {offset} from './ratlla.js'
import {streetFrame,cafeSet} from './coastProps.js'
import {kit} from './hotelGardens.js'
import {brickwork} from './brickwork.js'
import {streetPlates} from './streetPlates.js'
import {tileRoofs} from './tileRoofs.js'
import {alley,gate,bays,house} from './gual.js'

const white='#fbfaf3',sand='#e9d8bd',rose='#cb8473',cream='#f3e7d2',stone='#b8afa0',
 coal='#272627',iron='#394045',steel='#727673',silver='#a7aba8',reed='#c48f4f',
 teja='#b95b38',ochre='#d27943',timber='#895133',bark='#6f6357',red='#c92c24',yellow='#eead2d',
 amber='#ffdc8c',both=[-1,1],half=PI/2

function tiles(view){
 const k=kit(view,alley)
 const {floor,q}=k
 const {strip,paving,paint}=view
 floor(cream,-5.22,0,66.49,3.54,.034)
 for(let j=0;j<41;j++){
   const x=-37.57+j*1.615
   floor(rose,x,0,.147,3.54,.048)
   for(const s of [-1,0,1])if((s+j)%2===0)floor('#d19d89',x+.81,s*1.072,.749,.739,.047)
 }
 for(const s of both){
   floor(rose,-5.12,s*1.675,66.67,.164,.055)
   for(const [a,b] of [[-36.5,-21.89],[-18.64,19.32],[22.73,29.4]]){
     strip(paint,q(a,0),q(b,0),1.566,s*2.489,.029,'#80974d')
     for(const z of [1.777,3.302])floor(stone,(a+b)*.5,s*z,b-a,.118,.059)
   }
   // Bays, kerb, and the strip of pink pavement by the tree grilles.
   floor('#8e8d86',-.61,s*9.101,33.618,2.185,.007)
   for(const x of bays)for(const d of [-3.317,3.317])
     strip(paint,q(x+d,s*8.112),q(x+d,s*10.062),.055,0,.03,white)
   floor(cream,-.546,s*11.837,34.091,3.29,.019)
   floor(stone,-.55,s*10.204,34.123,.203,.046)
   floor(rose,-.546,s*10.989,34.064,.337,.044)
   for(let j=0;j<9;j++)floor(rose,-17.083+j*4.095,s*11.826,.199,3.053,.043)
   for(const end of [-1,1]){
     floor(sand,end*22.785,s*9.828,11.603,3.746,.013)
     floor(rose,end*22.785,s*8.881,11.603,.41,.031)
   }
 }
 // Continue the paving to the two curved walls and around the far
 // chamfer. The strips follow the bend without covering either lane.
 const corner=kit(view,[-1084.126,399.276,-.656])
 // La punta este se corta en el bordillo: entera pisaba un metro de calzada.
 corner.floor(cream,-.875,2.467,12.75,6.102,.021)
 for(let j=0;j<4;j++)corner.floor(rose,-6.84+j*3.377,2.434,.296,5.737,.039)
 corner.floor(rose,-.981,4.432,12.562,.417,.047)
 const end=kit(view,[-1090.971,395.82,-.242])
 end.floor(cream,.481,1.67,6.942,5.836,.024)
 end.floor(rose,-.126,3.951,6.391,.321,.035)
 const bend=kit(view,[-1040.73,427.026,-.781])
 bend.floor(cream,.47,-4.247,8.225,9.277,.026)
 bend.floor(rose,0,-3.973,8.106,.371,.038)
 floor(cream,24.161,12.363,10.681,3.542,.025)
 floor(cream,23.003,-11.064,10.728,2.899,.027)
 floor(rose,23.2,-10.98,10.829,.374,.043)
 // El andén público acaba en las tangencias del bordillo de Estadi.
 // Las losetas rectangulares antiguas se metían hasta 2 m en la curva.
 // Conservar los extremos alejados y la fase de las franjas existentes.
 const v=kit(view,[-1005,408.2,.083]),oeste=kit(view,[-1021.2,415.6,1.479])
 function anden(m,a,b,c,z,d,h){
   m.floor(c,(a+b)/2,z,b-a,d,h)
 }
 anden(v,-3.48,28.235,cream,4.809,5.156,.027)
 for(const z of [2.993,5.579])anden(v,-3.48,28.235,rose,z,.501,.049)
 for(let j=3;j<12;j++)v.floor(rose,-10.751+j*3.438,4.819,.372,5.052,.049)
 anden(oeste,-19.503,-4.05,sand,8.149,9.43,.023)
 for(const z of [4.582,8.748,11.99])anden(oeste,-19.503,-4.05,rose,z,.551,.041)
 for(let j=2;j<7;j++)oeste.floor(rose,2.54-j*3.523,8.182,.422,9.361,.042)
 const yard=kit(view,house)
 yard.floor('#c5a685',-6.257,2.875,27.292,7.89,.051,'#c7ab8e')
 yard.floor('#c6aa89',9.635,-4.511,3.586,10.94,.054)
 kit(view,gate).floor('#d9c2a3',0,-1.573,8.129,3.219,.056)
 for(let j=0;j<4;j++)yard.floor('#af9077',-3.243,.583+j*1.632,21.387,.04,.063)
}

function board(view){
 const map=texture(c=>{
   const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
   const words=(s,x,y,w,font)=>{c.font=font;c.fillText(s,x,y,w)}
   c.textAlign='center';c.textBaseline='middle'
   rect('#292821',0,0,336,512)
   c.fillStyle='#f9edc9';words('Marabrasa',168,58,292,'italic 66px Georgia')
   rect(sand,42,99,252,4)
   for(let j=0;j<3;j++){
     c.fillStyle='#ffcb6b'
     words(['Menú','Brasa','Postres'][j],168,135+j*115,189,'italic 41px Georgia')
     for(let i=0;i<3;i++)rect(cream,38,172+i*19+j*115,206+(i*19+j*7)%45,4)
   }
   // Paired reed discs. Each braid follows the growing radius of the coil.
   rect('#ac7b45',343,0,510,510)
   for(let r=1;r<253;r+=4.13){
     c.lineWidth=4.83
     c.strokeStyle=['#ddb276','#c4914c','#d49c57','#e5b46d'][Math.floor(r)%4]
     c.beginPath();c.arc(598,255,r,0,2*PI);c.stroke()
     for(let j=0;j<r*.79;j++){
       const a=j*7.95/r+r
       rect(j%2?'#7b542c9c':'#fdeacbbb',598+r*Math.cos(a),255+r*Math.sin(a),3.7,2.8)
     }
   }
 },864,512)
 return streetPlates(view,map,j=>[[0,0,336,512],[343,0,510,510]][j])
}

function tree(view,{p,type,j,redondo}){
 const {o,t,b,seto}=kit(view,p),olive=type==='olive'&&!redondo
 const rand=random(233+Math.round(p[0]*73+p[1]*41))
 const h=redondo?2.9:olive?2.45:2.32+.275*rand()
 const base=olive?'#7a6f61':bark
 for(const s of both){
   b(iron,0,s*.556,.069,1.153,.047,.046)
   b(iron,s*.556,0,.069,.046,.047,1.153)
   for(let i=0;i<5;i++)b(steel,s*.348,i*.188-.376,.065,.368,.042,.044)
 }
 b('#836750',0,0,.045,1.066,.028,1.072)
 t(base,0,0,h*.41,olive?.172:.103,h*.93,olive?.207:.108,0,.064,.019)
 if(olive)o('#7a6f61',0,.073,1.453,.271,.412,.245)
 for(let i=0;i<(olive?6:4);i++){
   const a=i*2.393+rand()*.221,r=olive?1.26:.823,x=Math.sin(a)*r,z=Math.cos(a)*r
   const high=h+.503+rand()*(olive?1.24:.58)
   const d=high-h*.597
   t(base,x*.5,z*.5,high-d/2,.067,Math.hypot(r,d),.081,a,Math.atan2(r,d))
   seto(olive?['#a6b8a5','#b4c39f','#c4cba3'][i%3]:['#93ad69','#aac45b','#97b875'][(j+i)%3],
     x,z,high,olive?2.296:1.885,olive?1.32:1.86,olive?2.21:1.79,a)
   if(!olive&&!redondo)for(let k=0;k<5;k++){
     const turn=a+rand()*2.451-1.225
     o(k%2?'#f68e29':'#ea6925',x+.87*Math.sin(turn),z+.87*Math.cos(turn),high-.73+rand()*.801,.082,.084,.085)
   }
 }
}
function promenade(view,{p,type,j}){
 const {t,b,o,point}=kit(view,p)
 if(type==='palm'){
   const dice=random(j*7+241)
   view.palm(p[0],p[1],5.49+dice()*2.756,.732+dice()*.144,dice)
   t(bark,0,0,.055,.342,.075,.348)
 }else if(type==='lamp'){
   t(steel,0,0,2.635,.069,5.326,.069)
   t('#565a60',0,0,.76,.116,1.643,.116)
   b(iron,0,.387,5.219,.077,.066,.789)
   o(iron,0,.789,5.239,.243,.12,.445)
   o('#fff6de',0,.799,5.181,.217,.092,.402)
   view.lights.push(point(0,.814,5.079,true))
 }else if(type==='prohibited'){
   t(silver,0,0,1.31,.048,2.715,.045)
   t(silver,0,.083,2.573,.353,.068,.353,0,half)
   t(red,0,.124,2.573,.337,.039,.337,0,half)
   b(white,0,.15,2.573,.526,.133,.019)
 }else if(type==='bollard'){
   t(iron,0,0,.306,.098,.653,.099)
   o(iron,0,0,.622,.097,.083,.096)
   for(const h of [.449,.567])t(yellow,0,0,h,.1,.074,.1)
 }else{
   const bench=type==='bench'
   view.local(p,view.stamp,0xffffff,0,0,.061,bench?2.4:1.013,1,1.08)
   view.local(p,bench?view.props.Banco:view.props.Papelera,0xffffff,0,0,.053,1,1,1,PI)
 }
}
function boundary(view,item,masonry,panel){
 const {type,w,p}=item
 const frame=kit(view,p),{t,o,b}=frame
 const wall=masonry.at(frame)
 if(type==='pier'){
   wall(0,0,1.046,.403,2.292,.406)
   b('#e5b795',0,0,2.204,.437,.069,.446)
   b(teja,0,0,2.274,.493,.094,.488)
   b(iron,0,.212,1.861,.251,.347,.038)
   for(let j=0;j<3;j++)for(let i=0;i<3;i++)b(ochre,-.072+.071*i,.233,1.774+.086*j,.042,.046,.011)
   if(item.menu){
     b(timber,0,.274,1.221,.688,1.028,.116)
     panel(p,0,0,.336,1.221,.619,.957)
   }
   return
 }
 const gate=type==='mesh',y=gate?.111:.73
 if(!gate){
   wall(0,0,.312,w+.077,.832,.278)
   b('#de9968',0,0,.757,w+.124,.077,.341)
 }
 const n=Math.ceil(w/(gate?.083:.153))
 for(let i=0;i<=n;i++)b(coal,(i/n-.5)*w,0,(y+2.071)*.5,.034,2.071-y,.062)
 for(const h of [y+.031,1.978,2.062])b(coal,0,0,h,w,.043,.082)
 if(gate){
   for(const x of [-.664,.664]){
     for(const h of [.63,1.551]){
       const r=.433
       t(reed,x,.097,h,r,.078,r,0,half)
       // A square crop just inside the woven rim. The outer arcs remain round.
       panel(p,1,x,.144,h,.604,.604)
       for(let j=0;j<21;j++){
         const a=j*2*PI/21
         o(j%3?'#dca460':'#c89157',x+Math.sin(a)*.38,.123,h+Math.cos(a)*.38,.064,.026,.067)
       }
     }
   }
   b(coal,0,0,1.034,.093,2.063,.106)
 }
}
function patio(view,{p,type,i}){
 const {b,t,o}=kit(view,p)
 if(type==='table'){
   cafeSet(view.local,p,i%3?timber:'#b99567',reed,iron)
   for(const s of both){
     const x=.206*s
     t(white,x,.058,.804,.131,.021,.131)
     t(cream,x,.058,.818,.116,.019,.116)
     t('#c0cbc0',x,-.207,.867,.042,.14,.043)
     for(let j=0;j<5;j++)b(sand,.726*s,0,.542+j*.055,.045,.02,.376)
   }
   t('#3c562f',.041,-.136,.915,.051,.23,.053)
   t('#3c562f',.041,-.136,1.045,.027,.161,.027)
 }else if(type==='column'){
   const h=3.082+view.height(house[0],house[1])-view.height(p[0],p[1])
   b(white,0,0,(h-.044)*.5,.124,h+.07,.122)
   b(steel,0,0,.193,.143,.273,.139)
 }else if(type==='parasol'){
   t(timber,0,0,1.69,.041,3.39,.041)
   t(stone,0,0,.162,.213,.219,.213)
   view.local(p,cone,white,0,0,2.423,.254,1.838,.251)
   t(sand,0,0,1.968,.191,.132,.188)
   o(white,0,0,3.353,.072,.062,.074)
 }else{
   t(teja,0,0,.382,.312,.635,.318)
   t(ochre,0,0,.673,.367,.114,.362)
   t(bark,0,0,.735,.342,.023,.341)
   for(let j=0;j<9;j++){
     const a=j*2.398,r=.398+j%2*.276,h=1.12+j*.111
     t('#386336',Math.sin(a)*r/2,Math.cos(a)*r/2,(h+.735)*.5,.023,Math.hypot(h-.735,r),.023,a,Math.atan2(r,h-.735))
     o(['#467845','#5c8e41','#386638'][j%3],Math.sin(a)*r,Math.cos(a)*r,h,.207,.623,.097,a,.867)
   }
 }
}
function villa(view){
 const {q,t,o,b,point}=kit(view,house)
 const roof=tileRoofs(view)
 const top=view.height(-998.3,432)+6.5-view.height(house[0],house[1])
 const centre=q(0,-4.046),h=1.181
 roof.saddle(centre,16.58,8.794,top+.036+view.height(house[0],house[1])-view.height(centre[0],centre[1]),h)
 for(const s of both){
   view.local(house,gable,cream,s*7.933,-4.046,top,8.587,h+.023,.742,half*s)
   b(sand,s*7.901,-4.046,top-.051,.288,.189,8.744)
   b(teja,0,-4.046+s*4.37,top,16.585,.115,.144)
   for(let j=0;j<75;j++)t(j%3?teja:ochre,-8.16+j*.22,-4.046+s*4.29,top+.08,.087,.344,.086,0,half+.231*s)
 }
 t(ochre,0,-4.046,top+h+.062,.131,16.66,.111,0,0,half)
 // A short lower addition hides a stepped return below the west gable.
 // Fill the setback only above its flat roof, preserving the patio below.
 b(cream,6.133,-6.135,(top+3.26)*.5,3.618,top-3.23,4.378)
 b(cream,7.912,-4.042,top-.179,.193,.437,8.565)
 for(let i=0;i<2;i++){
   const z=-5.134-i*2.013
   b(white,7.963,z,top-1.451,.087,1.574,.904)
   b('#4f6168',8.018,z,top-1.463,.058,1.47,.814)
   for(let j=0;j<6+i*7;j++)b(sand,8.068,z,top-.777-j*.096,.054,.084,.832)
 }
 bodegaView(view,roof)
 roof.finish()
 // Only the left half is unfurled, the timber entry remains visible.
 b(white,-5.166,2.073,3.206,6.826,.088,4.207,0,.093)
 b(cream,-5.166,4.135,2.946,6.826,.216,.12)
 for(let j=0;j<8;j++)b(sand,-8.47+j*.937,2.083,3.133,.083,.075,4.18,0,.093)
 for(const x of [-7.19,-3.66,4.618]){
   const z=x>0?.651:2.232
   t(iron,x,z,2.842,.016,.726,.018)
   o(reed,x,z,2.457,.338,.233,.332)
   o(amber,x,z,2.397,.294,.202,.297)
   for(let j=0;j<14;j++){
     const a=j*PI/7
     t(reed,x+Math.sin(a)*.281,z+Math.cos(a)*.281,2.402,.017,.243,.015,a,.293)
   }
   view.lights.push(point(x,z,2.189,true))
 }
}
export function gualView(view,items){
 const forms=streetFrame(view)
 const walls=brickwork(view,gate,'#8a4a38')
 const signs=board(view)
 tiles(forms)
 villa(forms)
 for(const item of items){
   if(['wall','pier','mesh'].includes(item.type))boundary(forms,item,walls,signs.panel)
   else if(['olive','orange'].includes(item.type))tree(forms,item)
   else if(['column','parasol','leaves','table'].includes(item.type))patio(forms,item)
   else if(['bench','bin','lamp','palm','bollard','prohibited'].includes(item.type))promenade(forms,item)
   else bodegaProp(forms,item,walls)
 }
 walls.finish()
 signs.flush()
}
