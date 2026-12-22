import {kit,ivory,sand,white,ink,wood,green,light,clay} from './hotelGardens.js'
import {nordSites as sites} from './nord.js'
import {offset} from './ratlla.js'
import {cover,fixture} from './ribaltaGardens.js'
import {terraceTable} from './beachBusinessView.js'
import {villaSofia} from './sofiaView.js'
import {campGround,viaduct,spa} from './nordHotel.js'

const vino='#87423d',miel='#ae7b46',hierro='#344743',verde='#728d70',toldo='#f2e7cb'
const arena='#dfcbb1',coral='#bd5a51',teal='#346762',azul='#305284'
const half=Math.PI/2

function pergola(k,x,z,w,d,c,h){
 const {b}=k
 const eaves=2.974
 for(const s of [-1,1]){
   b(c,x+s*w/2,z,eaves,.147,.231,d+.202)
   b(c,x,z+s*d/2,eaves,w+.242,.244,.141)
 }
 const n=Math.ceil(w/1.82),m=Math.ceil(d/.847)
 for(let j=1;j<n;j++)b(c,x+w*(j/n-.5),z,eaves,.084,.162,d)
 for(let j=0;j<m;j++){
   const u=z+d*((j+.5)/m-.5)
   for(const s of [-1,1])b(j%3?h:'#e8d7b4',x,u+s*d/m*.25,eaves+.026,w,.042,d/m*.526,0,-s*.289)
 }
}
function lamps({b,o,t},x,z,w,c){
 for(let i=0;i<10;i++){
   const a=(i+.5)/10-.5,y=2.51+1.489*a*a
   b(c,x+w*a,z,y,w*.109,.029,.031,0,0,Math.atan(2.98*a/w))
   if(i%2===0){
     t(c,x+w*a,z,y-.073,.03,.146,.03)
     o('#ffeda2',x+w*a,z,y-.186,.082,.107,.082)
   }
 }
}
function fence(k,w){
 const {b}=k
 b('#c4a386',0,0,.184,w,.392,.244)
 b(white,0,0,.421,w,.081,.271)
 const n=Math.floor(w/.183)
 for(let j=0;j<n;j++)
   b(j%2?vino:'#9b4743',w*((j+.5)/n-.5),0,1.008,.105,1.168,.069)
 for(const h of [.576,1.412])b(vino,0,.048,h,w,.068,.069)
}
function davalos(view){
 const k=kit(view,sites.davalos)
 const {b,t,o,sign,seto,floor}=k
 floor('#839753',.117,5.495,19.795,10.741,.021,'#8a9e5d')
 floor('#daae85',-.073,5.954,3.55,9.614,.046,'#e1ba91')
 floor('#ddbf99',8.996,5.562,13.264,10.013,.051,'#d7b795')
 for(let j=0;j<11;j++)b('#ae8562',.009,1.588+j*.811,.017,3.621,.033,.036)
 pergola(k,6.118,6.318,7.611,8.666,verde,toldo)
 pergola(k,12.44,7.638,5.883,5.951,verde,toldo)
 lamps(k,5.955,10.668,6.745,hierro)
 for(const x of [2.523,7.355,11.154,15.039]){
   b(verde,x,10.594,1.498,.159,3.019,.15)
   for(const s of [-1,1])b(verde,x+.259*s,10.619,2.594,.823,.096,.116,0,0,s*.784)
   t(clay,x,10.589,.274,.251,.55,.311)
   for(let j=0;j<9;j++){
     const y=.641+j*.251
     o(j%2?'#68934c':green,x+.081*Math.sin(j),10.723,y,.176,.209,.198)
     if(j%2)o('#e49fa6',x-.15,10.889,y+.067,.093,.091,.087)
   }
 }
 sign('JIMENA',12.834,10.747,2.96,4.063,.463,'#547866',ivory)
 // Alero de teja con tirantes sobre la entrada de la finca.
 for(const s of [-1,1]){
   b(white,1.925*s,10.528,1.372,.387,2.85,.414)
   b('#bc6341',0,10.53+.532*s,3.091,4.857,.192,1.238,0,.442*s)
   b(wood,1.721*s,10.828,2.56,1.067,.106,.166,0,0,-s*.86)
   b(white,1.915*s,10.517,2.673,.517,.181,.643)
   b(white,1.915*s,10.517,.512,.532,1.017,.568)
 }
 t(clay,0,10.529,3.374,.169,4.89,.169,0,0,half)
 b(wood,0,10.94,2.892,4.661,.206,.139)
 sign('VILLA DÁVALOS',0,11.054,2.685,2.493,.35,vino,ivory)
 for(const s of [-1,1]){
   const {b:g}=kit(view,offset(sites.davalos,1.674*s,9.713))
   for(let j=0;j<9;j++)g(vino,0,j*.184-.739,1.089,.077,2.18,.091)
   for(const y of [.188,1.932])g(vino,0,0,y,.094,.1,1.694)
 }
 for(let j=0;j<=8;j++)seto(j%2?green:light,-9.562+j*1.117,10.156,.264,1.128,.743,.649)
}
function almadrava(view){
 const k=kit(view,sites.bar)
 const {b,sign}=k
 b('#bd8d60',0,-.287,.017,18.558,.149,6.577)
 for(let j=0;j<=26;j++)b(j%3?'#d4ab7f':'#cfa075',0,-3.393+j*.238,.096,18.53,.036,.228)
 for(const s of [-1,1]){
   pergola(k,s*6.047,-.278,5.877,6.054,white,ivory)
   lamps(k,s*6.061,2.671,5.761,hierro)
   for(let j=1;j<=6;j++)b(sand,9*s,-3.484+j*.912,.894,.133,.132,1.056)
   for(let j=0;j<19;j++)b(j%3?wood:miel,s*3.017,-.12-j*.181,1.623,.1,3.316,.165)
 }
 b(ivory,0,-1.708,3.461,6.245,.194,3.781)
 sign('L’ALMADRAVA',0,1.257,2.79,4.991,.455,wood,white)
}
function counter(view){
 const k=kit(view,sites.prensa)
 const {floor,b,t,sign}=k
 floor('#ddcbb1',3.964,.668,14.18,7.896,.054,'#d9bfa5')
 for(const [x,d,w,c] of [[0,2.398,4.102,azul],[5.265,2.48,4.066,coral]]){
   for(const s of [-1,1]){
     for(let j=0;j<10;j++)b(j%2?white:azul,x+s*(w/2+.033),-d*(j+.5)/10,1.611,.074,3.198,d/10)
     b(c,x+s*.533*w/2,-d*.445,3.566,.544*w,.132,d+.73,0,0,-s*.126)
     b(white,x+w*.52*s,-d*.452,3.338,.162,.241,d+.79)
     t(white,x+w*.479*s,.154,1.59,.061,3.224,.061)
   }
   for(let j=0;j<16;j++)b(j%2?white:azul,x+w*((j+.5)/16-.5),-d-.091,1.611,w/16,3.233,.082)
   b(white,x,-d-.1,3.202,w+.208,.178,.234)
   b(white,x,.372,1.13,w+.156,.09,.636)
 }
 sign('PRENSA  PIZARRO',0,1.146,2.788,3.838,.466,azul,white)
 sign('GELATS',5.263,1.133,2.771,3.629,.447,coral,ivory)
 sign('PRENSA',0,-2.614,2.861,3.258,.51,azul,white,Math.PI)
 sign('HELADOS',5.264,-2.641,2.861,3.333,.51,coral,white,Math.PI)
}
function goods(k,kind){
 const {b,t,o,sign}=k
 const papers=[coral,teal,'#e3b82a',azul,green,'#d97841']
 if(kind==='balls'){
   for(const s of [-1,1]){
     b(white,s*.31,0,.524,.033,1.021,1.29)
     b(white,0,s*.643,.523,.629,1.027,.049)
   }
   for(let i=0;i<3;i++)for(let j=0;j<2;j++){
     o(papers[2*i+j],j*.298-.153,-.419+i*.409,1.121,.19,.207,.19)
     o(ivory,j*.304-.158,-.42+i*.409,1.127,.192,.058,.191)
   }
   for(let j=-1;j<2;j++)t(papers[j+2],.109,j*.373,1.28,.049,.891,.097,.2,.17,j*.21)
 }else if(kind==='freezer'){
   b(white,0,0,.542,1.077,.87,.693)
   b('#89b2ba',0,0,.974,1.134,.063,.732)
   sign('HELADOS',0,.358,.638,.964,.38,coral,ivory)
   for(const x of [-.421,.421])for(const z of [-.256,.259])t(ink,x,z,.1,.086,.07,.085,0,Math.PI/2)
 }else if(kind==='seat'){
   t(azul,0,0,.731,.233,.083,.231)
   for(const x of [-.149,.149])for(const z of [-.147,.147])b(white,x,z,.381,.037,.739,.038)
 }else if(kind==='papers'){
   for(const z of [-.68,.68])t(ink,0,z,.813,.035,1.626,.035)
   for(let j=0;j<4;j++){
     b(ink,0,0,.21+j*.356,.473,.046,1.461)
     for(let i=0;i<5;i++){
       const z=i*.274-.55,y=.389+.356*j
       for(const s of [-1,1]){
         b(white,s*.1,z,y,.067,.331,.257,0,0,s*.112)
         b(papers[(i+j)%6],s*.154,z,y+.101,.02,.088,.241)
         b(azul,s*.142,z,y-.027,.039,.123,.216)
       }
     }
   }
 }
}
function library(k,kind){
 const {b}=k
 const books=[coral,teal,arena,'#f1d765','#416e8b',vino]
 if(kind==='books'){
   b(white,0,0,1.565,1.215,2.218,.401)
   for(let j=0;j<4;j++){
     const y=.829+j*.465
     b(wood,0,.224,y,1.094,.413,.041)
     for(let i=0;i<11;i++){
       const h=.241+.047*((i*2+j)%4)
       b(books[(i*5+j)%6],(i-5)*.097,.275,y-.206+h/2,.081,h,.134)
     }
   }
 }else{
   b(wood,0,0,.902,2.081,.109,.829)
   for(const s of [-1,1]){
     for(const z of [-.332,.332])b(ink,s*.745,z,.487,.096,.89,.096)
     b(wood,0,s*.723,.551,1.91,.083,.324)
     for(const x of [-.755,.755])b(ink,x,s*.728,.287,.11,.532,.123)
     b(white,s*.628,.064,.984,.463,.059,.269,s*.248)
     b(teal,s*.628,.064,1.018,.477,.026,.289,s*.248)
   }
 }
}
function readingRoom(view){
 const {b,sign,floor}=kit(view,sites.ana)
 floor('#d2b292',0,13.574,11.629,9.493,.048,'#d9b698')
 b(ivory,0,9.249,4.031,12.58,.627,.226)
 sign('BIBLIOTECA DE LA MAR',0,9.386,4.017,6.311,.52,ivory,'#375f68')
}
function balcony(k,x,z,y,w,a=0){
 const {b,t}=k
 for(const h of [.082,.924])b(white,x,z,y+h,w+.108,.141,.182,a)
 const n=Math.ceil(w/.33)
 for(let j=0;j<=n;j++){
   const u=w*(j/n-.5),p=x+Math.cos(a)*u,q=z-Math.sin(a)*u
   if(j===0||j===n)b(white,p,q,y+.498,.272,.998,.273,a)
   else{
     t(ivory,p,q,y+.292,.066,.358,.103)
     t(white,p,q,y+.647,.128,.449,.044)
     t(white,p,q,y+.798,.082,.169,.107)
   }
 }
}
function voramar(view){
 const k=kit(view,sites.voramar),pardo='#6d4937',tinta='#2f4f7d'
 const {b,t,o,sign,seto,floor}=k
 floor('#e7cdb5',1.693,22.633,34.232,5.539,.038,'#e3bea1')
 floor('#efd7b8',15.11,11.417,5.834,17.713,.039,'#e6c6a9')
 floor('#c58d6a',-11.831,14.988,11.252,13.411,.033,'#c18260')
 const {stairs,run,edge,front,deck,n}=view.plan.porch
 const section=(x0,x1,z0,z1)=>{
   const x=(x0+x1)/2,z=(z0+z1)/2
   b(ivory,x,z,deck/2-.117,x1-x0,deck-.147,z1-z0)
   b('#ce8356',x,z,deck-.114,x1-x0,.228,z1-z0)
 }
 section(-16.073,-5.911,11.803,edge)
 section(-8.826,-5.911,edge,17.733)
 b('#f4e7c6',-13.905,11.84,2.127,4.478,4.327,.272)
 for(const x of [-15.327,-13.968,-12.631]){
   b(pardo,x,12.044,2.817,1.274,2.956,.178)
   b(white,x,12.161,2.835,.082,3.021,.069)
 }
 for(const {x,w,rise} of stairs){
   for(let j=1;j<=n;j++){
     const top=rise(j),z=front-(j-.5)*run/n
     b('#d69b6b',x,z,top/2-.05,w,top+.1,run/n)
     b(ivory,x,z+run/n*.427,top-.029,w+.03,.058,.094)
   }
   for(const dx of [-w*.448,w*.448]){
     const angle=Math.atan((deck-rise(0))/run)
     b(white,x+dx,front-run/2,(rise(0)+deck)/2+.928,.202,.169,Math.hypot(run,deck-rise(0))+.173,0,angle)
     for(let j=1;j<=n;j++){
       const z=front-(j-.5)*run/n,y=rise(j)
       t(white,x+dx,z,y+.291,.081,.639,.153)
       t(white,x+dx,z,y+.684,.157,.421,.073)
     }
   }
 }
 balcony(k,-16.011,13.933,deck,3.617,half)
 b('#bf754d',-8.465,12.533,4.773,6.974,.214,5.255,0,.131)
 b(wood,-8.486,15.079,4.414,6.963,.183,.137)
 for(let i=0;i<3;i++){
   const x=-10.729+2.251*i
   b('#558389',x,12.001,2.948,2.239,3.281,.105)
   for(const s of [-1,1])b('#794d38',x+s*1.118,12.077,2.951,.086,3.327,.132)
   b(white,x,12.078,3.718,2.173,.083,.105)
   t(white,x,14.995,2.864,.097,3.221,.096)
 }
 b(white,-8.478,15.07,4.218,4.986,.522,.172)
 sign('VORAMAR',-8.478,15.181,4.218,4.874,.47,ivory,tinta)
 // Dos brazos alrededor de la palmera. Los remates se disponen a lo
 // largo de las tangentes para no facetectar las curvas de los pasamanos.
 for(let i=0;i<12;i++){
   const a=(i+.5)*Math.PI/12
   const x=-12.795+Math.cos(a)*1.297,z=14.64+Math.sin(a)*1.296
   b(ivory,x,z,.621,.513,1.266,.326,-a+half)
   t(white,x,z,1.533,.09,.715,.142)
   b(white,x,z,1.975,.518,.153,.352,-a+half)
 }
 balcony(k,-7.172,17.766,1.357,2.55)
 balcony(k,-8.833,16.726,deck,1.97,half)
 for(const x of [-8.895,-11.374,-15.959]){
   b(white,x,18.994,.639,.372,1.256,.349)
   o(white,x,18.994,1.403,.205,.211,.216)
 }
 for(let i=0;i<4;i++){
   const x=13.173+i*1.182
   b(i%2?toldo:white,x,11.39,3.09,1.186,.071,16.369,0,0,-.116)
 }
 for(const s of [-1,1])b(pardo,15.169,11.376+s*8.109,2.881,4.865,.243,.122)
 b(pardo,17.55,11.396,2.799,.148,.269,16.342)
 for(const z of [-20.98,-14.873,-8.173,-1.827,4.794]){
   for(const y of [3.63,6.848,10.031]){
     const x=z<-12&&y<8?-11.91:-10.533
     b(sand,x,z,y,.393,.384,2.568)
     for(let j=-2;j<=2;j++){
       seto(green,x-.104,z+j*.486,y+.089,.511,.451,.613)
       o(j%2?coral:'#cb4e6a',x-.291,z+j*.442,y+.287,.152,.181,.178)
     }
   }
 }
 sign('HOTEL VORAMAR',-11.897,-6.356,3.073,6.472,.661,'#f4e7c6',tinta,-half)
 // Rótulo del costado norte, el que se lee desde la playa y desde la Pedrera.
 sign('HOTEL',3.75,-24.62,8.35,2.5,.78,'#f4e7c6',white,half*2)
 sign('voramar',3.75,-24.62,7.55,3.7,.72,'#f4e7c6',tinta,half*2)
 for(const x of [-7.644,-4.467]){
   b('#cf784e',x,10.928,7.143,1.899,.312,.519)
   for(let j=-2;j<=2;j++){
     seto('#5b763f',x+j*.37,11.056,7.409,.502,.297,.562)
     o('#d84947',x+j*.331,11.361,7.48,.142,.159,.119)
   }
 }
}
export function nordView(view){
 villaSofia(view)
 davalos(view)
 almadrava(view)
 counter(view)
 readingRoom(view)
 voramar(view)
 campGround(view)
 viaduct(view)
 spa(view)
 for(const item of view.plan.props){
   const {kind,p,w}=item
   if(item.name==='sofia'&&(kind==='plume'||kind==='pole'))continue
   if(kind==='wine')fence(kit(view,p),w)
   else if(['balls','papers','freezer','seat'].includes(kind))goods(kit(view,p),kind)
   else if(kind==='reading'||kind==='books')library(kit(view,p),kind)
   else if(!['steps','bikes','flag','hotelName','abutment','buttress'].includes(kind))fixture(view,item)
 }
 for(const shade of view.plan.shades)cover(view,shade,sites)
 for(const {origin,x,z,y,palette} of view.plan.dining)terraceTable(view,origin,x,z,y,palette)
}
