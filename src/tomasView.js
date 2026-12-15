import {kit,ink,white,ivory,wood,sand,green,light} from './hotelGardens.js'
import {tomasSites as sites,tomasRoofs} from './santTomas.js'
import {pinarProp} from './pinarProps.js'
import {cover} from './ribaltaGardens.js'
import {terraceTable} from './beachBusinessView.js'

const lime='#bbd944',ochre='#ba6d37',cream='#eee0cd',rose='#cb6b79',blue='#163967'
const brass='#e3b457',red='#a52925',steel='#aeb5b6',iron='#363b40',smoke='#625a55'
const plum='#ae73b7',rust='#984125',poppy='#db3630',half=Math.PI*.5

function blinds(view,[name,x,a,z,w,h,style]){
 const {b,t,o,sign}=kit(view,sites[name])
 const c=style==='red'||style==='taj'?red:style==='garden'?cream:ivory
 const frame=style==='dark'?iron:style==='garden'?cream:white
 const valance=style==='taj'?.471:.322
 const y=h-valance/2,d=z-a,axis=a+d/2,peak=style==='garden'?.157:.223
 b(c,x,axis,h+peak*.5,w,.067,Math.hypot(d,peak),0,Math.atan2(peak,d))
 b(c,x,z,y,w,valance,.067)
 b(frame,x,z-.107,h-.088,w,.114,.105)
 for(const s of [-1,1]){
   const edge=x+s*(w-.094)*.5
   b(frame,edge,axis,h+peak*.5-.084,.063,.104,d,0,Math.atan2(peak,d))
   b(c,edge,axis,h-.085,.066,.213,d)
 }
 const ribs=Math.ceil(w/1.26)
 for(let j=1;j<ribs;j++)
   b(frame,x+w*(j/ribs-.5),axis,h+peak*.5-.081,.057,.086,d,0,Math.atan2(peak,d))
 if(style==='red')sign('José María',x,z+.047,y,w*.573,.326,c,white)
 if(style==='dark')sign('Los Jijonencos',x,z+.047,y,w*.593,.298,c,iron)
 if(style==='beer')sign('Cervecería',x+.415,z+.047,y,w*.427,.298,c,red)
 if(style==='garden'){
   sign('M O G A N O',x,z+.048,y,3.396,.31,c,ink)
   b(ink,0,.967,4.2,4.27,1.376,.168)
   for(const u of [-1.64,1.64])b(iron,u,.477,4.611,.069,.081,.873)
   b('#856543',0,1.058,3.595,4.27,.086,.057)
   sign('MOGANO',0,1.061,4.339,3.83,.648,ink,cream)
   sign('C A F É',0,1.061,3.877,1.414,.287,ink,brass)
 }
 if(style==='cafe'){
   sign('Cafetería Pons',x,z+.047,y-.012,2.59,.316,c,blue)
   for(const s of [-1,1])t(blue,x+s*1.715,z+.045,y,.124,.038,.124,0,half)
 }
 if(style==='tasca'){
   for(let j=-1;j<2;j++){
     const u=x+w*j/3
     sign(j===0?'EL CHARQUITO':'T A S C A',u,z+.046,y,2.66,.301,c,rust)
     for(const side of [-1,1])o(ochre,u+side*1.478,z+.046,y,.094,.087,.013)
   }
 }
 if(style==='market'){
   for(let i=0;i<16;i++)o(white,x+w*((i+.5)/16-.5),z,h-.328,w/31,.082,.038)
 }
 if(style==='taj'){
   // White plates, brass rims and the seven dishes along the red frieze.
   for(let j=0;j<7;j++){
     const u=x+w*((j+.5)/7-.5),food=[ochre,'#d7ad40','#6f301f',green,poppy,rust,brass][j]
     for(const [color,r,dz] of [[brass,.222,.039],[white,.198,.064],[food,.154,.086]])
       t(color,u,z+dz,y,r,.021,r*.785,0,half)
     for(let i=0;i<5;i++){
       const angle=2.39*i
       o([green,cream,brass,red,ivory][i],u+Math.sin(angle)*.095,z+.098,y+Math.cos(angle)*.058,.039,.037,.009)
     }
   }
 }
}

function ornaments(view){
 {
   const {b,sign}=kit(view,sites.movil)
   b(iron,2.193,.695,2.991,.069,.064,1.321)
   b(blue,2.193,.942,2.638,.114,.72,.865)
   b(brass,2.193,.942,2.309,.119,.083,.891)
   for(const s of [-1,1])sign('Marhhe',2.193+.064*s,.942,2.669,.798,.301,blue,white,s*half)
 }
 {
   const {t,b,o}=kit(view,sites.amsale)
   b(ink,-1.774,.443,2.25,.121,.149,.584)
   for(let i=0;i<13;i++)t([red,white,blue,white][i%4],-1.774,.66,1.86+i*.063,.104,.073,.104,0,0,.232)
   for(const y of [1.777,2.714]){
     t(iron,-1.774,.66,y,.139,.142,.139)
     o(white,-1.774,.66,y>2?y+.06:y-.06,.127,.106,.127)
   }
 }
 {
   const {b,t,o}=kit(view,sites.asia)
   for(const x of [-.563,2.642]){
     b(ink,x,.458,2.637,.044,.065,.818)
     t(iron,x,.858,2.546,.019,.212,.019)
     o(poppy,x,.858,2.237,.226,.274,.226)
     for(const y of [2.021,2.449])t(brass,x,.858,y,.152,.05,.152)
     for(let i=0;i<5;i++)b(red,x+(i-2)*.028,.858,1.893,.018,.193,.038)
   }
 }
}

function sculpture({t,b,o}){
 const dark='#652e23',ironOxide='#ac5130',stone='#cec2ad'
 t(stone,0,0,.231,.648,.44,.618)
 t('#9d9587',0,0,.479,.568,.091,.55)
 t(dark,0,0,.562,.459,.093,.438)
 // Three cut steel loops turn around a common axis above the plinth.
 for(let i=0;i<3;i++){
   const yaw=i*1.047+.235,n=13,w=.438+i*.039,h=1.242-i*.123
   for(let j=0;j<n;j++){
     const a=j*2*Math.PI/n,u=w*Math.sin(a),dy=h*Math.cos(a)
     const len=Math.hypot(w*Math.cos(a),h*Math.sin(a))*2*Math.sin(Math.PI/n)
     b(j%3===0?ironOxide:rust,Math.cos(yaw)*u,-Math.sin(yaw)*u,
       1.839+dy,len+.044,.098,.086,yaw,0,Math.atan2(-h*Math.sin(a),w*Math.cos(a)))
   }
 }
 b(dark,0,0,1.761,.118,2.384,.119)
 o(ironOxide,.018,.023,3.032,.166,.196,.163)
}

function merchandise({b,t,o},item){
 const {w,d,kind,h,x}=item
 const colors=['#d98d49',blue,'#699dac',rose,brass,lime,ivory,red]
 const hats=kind==='hats',shoes=kind==='sandals'
 const n=hats?3:4,m=shoes||hats?2:4
 for(const s of [-1,1]){
   b(iron,s*w*.446,0,h*.5,.038,h,.037)
   b(iron,s*w*.446,0,.11,.053,.054,d)
 }
 for(let i=0;i<n;i++){
   const y=.246+i*(h-.375)/n
   b(hats?wood:steel,0,0,y,w,.052,d*.77)
   for(let j=0;j<m;j++){
     const u=((j+.5)/m-.5)*w
     const c=colors[(i*3+j+Math.round(Math.abs(x)*2))%colors.length]
     if(hats){
       const straw=[sand,white,'#c89b63',smoke][(i+j+Math.round(Math.abs(x)))%4]
       t(straw,u,0,y+.063,.247,.043,.239)
       t(straw,u,0,y+.173,.154,.209,.154)
       t(c,u,0,y+.146,.157,.068,.157)
     }else if(shoes){
       o(smoke,u,.04,y+.067,.106,.042,.216)
       o(c,u,.084,y+.115,.111,.084,.162)
       b(white,u,.072,y+.186,.193,.032,.046)
     }else{
       b(c,u,0,y+.163,w/m*.82,.255,.34)
       b(white,u,.176,y+.21,w/m*.56,.064,.016)
     }
   }
 }
}

function accessory(view,item){
 const {kind,name,p,w,d,h}=item
 const k=kit(view,p),{b,o,t,sign}=k
 if(kind==='tomasPost'){
   b(name==='crema'?iron:ivory,0,0,h*.51,w,h,d)
   b(steel,0,0,.194,w+.027,.363,d+.034)
 }else if(kind==='statue')sculpture(k)
 else if(kind==='zebra'){
   for(let i=0;i<5;i++){
     const c=i%2?'#393635':white,x=(i-2)*w/5
     b(c,x,0,.427,w/5-.019,.172,d)
     b(c,x,-.247,.671,w/5-.019,.434,.132,0,.088)
     b(c,x,0,.23,.173,.376,.544)
   }
 }else if(kind==='violet'||kind==='flowers'){
   const tall=kind==='violet',r=w*.483,c=tall?plum:'#a85838'
   t(c,0,0,.32,r,.487,r);t(c,0,0,.553,r+.033,.098,r+.033)
   t(wood,0,0,.914,.042,.822,.042)
   o(green,0,0,h*.787,r*1.147,tall?.386:.313,r*1.196)
   if(tall)o(light,0,0,h*.94,r*.599,.235,r*.61)
   else for(let j=0;j<9;j++)
     o([rose,ivory,plum][j%3],.333*Math.sin(j*2.39),.311*Math.cos(j*2.39),.934+j%4*.048,.098,.113,.104)
 }else if(kind==='merch'||kind==='hats'||kind==='sandals')merchandise(k,item)
 else if(kind==='yellow'){
   t('#efc034',0,0,h*.5,.087,h,.087)
   for(const y of [.184,.643])t(iron,0,0,y,.094,.086,.094)
   o('#ffd249',0,0,h,.092,.063,.092)
 }else if(kind==='slate'){
   for(const s of [-1,1]){
     for(const x of [-w*.455,w*.455])b(wood,x,s*.125,h*.5,.045,h,.072,0,-s*.237)
     b(ink,0,s*.128,h*.571,w-.035,.86,.038,0,-s*.237)
   }
   b(wood,0,0,h,w,.067,.095)
   sign(name==='amsale'?'BARBER':name==='mini'?'CAFÉ':'MENÚ',0,.169,h*.839,w-.09,.154,ink,white)
   for(let j=0;j<5;j++)b(cream,0,.125+j*.018,h*.694-j*.077,w*(j%2?.434:.638),.015,.026)
 }else pinarProp(view,item)
}

export function tomasView(view){
 for(const item of view.plan.props)accessory(view,item)
 for(const roof of tomasRoofs)blinds(view,roof)
 ornaments(view)
 for(const shade of view.plan.shades)cover(view,shade,sites)
 for(const {origin,x,z,y,palette} of view.plan.dining)terraceTable(view,origin,x,z,y,palette)
}
