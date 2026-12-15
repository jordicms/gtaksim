import {kit,ivory,sand,white,ink,wood,green,light,clay} from './hotelGardens.js'
import {pinarSites as sites} from './pinarlandia.js'

const iron='#3c4846',cream='#f2dbb7',corn='#daa344',teal='#2a6755',copper='#b47355'
const terracotta='#b6684a',washed='#ede6d7',blue='#315e71',pale='#cad8d3'

function finca(view){
 const {b,t,o,sign,floor}=kit(view,sites.pinos)
 floor('#87a854',0,8.314,27.56,23.87,.059,'#8eae56')
 floor('#d0b38b',0,10.71,3.717,21.464,.071,'#d7bb93')
 floor('#cfaa85',.022,1.276,13.915,3.687,.073)
 floor('#dbc4ab',12.357,10.117,2.14,18.006,.068)
 for(let j=0;j<20;j++)floor('#aa8a6e',0,.227+j*1.029,3.665,.027,.077)
 for(const x of [-4.711,0,4.711]){
   const z=x?-3.51:.228
   if(x){
     b(ivory,x,z,1.799,4.614,3.571,.422)
     for(const dx of [-.965,.965]){
       const u=x+dx
       b('#587477',u,z+.26,1.596,1.36,1.641,.144)
       o('#587477',u,z+.26,2.392,.681,.583,.08)
       for(let j=-3;j<=3;j++)b(iron,u+j*.175,z+.359,1.83,.031,2.121-Math.abs(j)*.061,.042)
       for(let j=0;j<8;j++)b(iron,u,z+.366,.931+j*.237,1.363,.022,.042)
       b(cream,u,z+.311,.72,1.652,.158,.394)
     }
   }
   for(const s of [-1,1]){
     const u=x+2.146*s
     b(cream,u,z+.143,1.784,.382,3.512,.391)
     for(const y of [.271,3.11])b(white,u,z+.193,y,.546,.218,.526)
   }
   b(white,x,z+.126,3.438,4.974,.243,.592)
   b('#debe84',x,z+.147,3.592,4.97,.086,.626)
   for(let j=-9;j<=9;j++){
     const u=x+j*.241
     t(ivory,u,z+.152,3.928,.055,.636,.055)
     o(ivory,u,z+.152,3.928,.102,.164,.097)
   }
   b(white,x,z+.141,4.286,4.691,.126,.239)
   for(const s of [-1,1]){
     b(white,x+2.244*s,z+.136,3.943,.297,.66,.309)
     o(white,x+2.244*s,z+.136,4.492,.168,.184,.168)
   }
 }
 // The lookout above the two lower wings has three slit windows.
 b(ivory,0,-7.123,5.25,4.726,3.053,.452)
 for(const s of [-1,1]){
   b(cream,1.211*s,-6.864,7.143,2.812,.252,.714,0,0,-s*.374)
   b(white,1.158*s,-6.941,6.889,2.371,.778,.422,0,0,-s*.372)
 }
 for(let j=-1;j<=1;j++){
   b('#b68f65',j*1.081,-6.87,5.736,.635,1.028,.116)
   b(iron,j*1.081,-6.802,5.736,.493,.907,.113)
 }
 sign('LOS PINOS',0,.704,3.289,2.32,.314,ivory,'#a28048')
}

function vista(view){
 const {b,t,floor,sign}=kit(view,sites.vista)
 floor('#84a052',-2.013,5.451,15.882,10.81,.062,'#94ab5f')
 floor('#d4b597',-2.651,6.119,4.429,12.232,.076,'#dec6ac')
 floor('#dec5a1',-3.056,10.983,16.584,2.226,.074)
 for(const [x,z] of [[-5.824,.189],[0,.089]]){
   for(let i=1;i<=3;i++){
     const y=i*3.176
     b(copper,x,z,y-.125,4.652,.192,.527)
     b(white,x,z+.046,y,4.714,.123,.588)
     for(const j of [0,1])b(iron,x,z+.328,y+.205+.788*j,4.62,.056,.073)
     for(let j=-13;j<=13;j++)b(iron,x+j*.174,z+.326,y+.539,.029,.942,.052)
     b('#d19a73',x,z+.288,y+.792,4.614,.126,.066)
   }
   for(const s of [-1,1])b(cream,x+s*2.166,z,6.503,.184,12.557,.294)
   b(ivory,x,z,12.759,4.756,.351,.581)
 }
 b(teal,-2.889,-2.027,1.692,1.351,2.744,.152)
 b('#97c0c2',-2.889,-1.935,1.783,1.131,2.319,.058)
 for(const u of [-.531,0,.531])b(iron,-2.889+u,-1.868,1.756,.056,2.568,.061)
 b(terracotta,-2.883,-.083,.174,3.61,.474,3.912)
 for(let i=0;i<3;i++){
   const h=.137*(3-i)
   b(terracotta,-2.883,1.692+.376*i,h*.5-.041,3.602,h+.082,.376)
   b('#f0d7b8',-2.883,1.853+.376*i,h-.017,3.625,.039,.096)
 }
 for(const x of [-4.685,-1.081]){
   for(let i=0;i<12;i++){
     const z=.128+i*.211
     b(white,x,z,.836-Math.max(0,z-1.742)*.352,.042,.989,.056)
   }
   b(white,x,.913,1.343,.084,.085,1.807)
   b(white,x,2.216,1.185,.084,.084,.91,0,.373)
 }
 b(copper,-2.219,2.026,3.271,6.057,.207,4.249)
 b(ivory,-2.219,2.128,3.411,6.253,.138,4.447)
 b(white,-2.219,4.242,3.159,6.192,.535,.266)
 sign('VISTA ALEGRE',-2.226,4.387,3.176,4.811,.486,white,teal)
 for(const x of [-4.412,-1.128])t(ivory,x,3.247,3.136,.193,.07,.186)
 for(const [x,w] of [[-8.728,6.514],[3.268,5.582]]){
   for(const y of [.275,.793,1.106])b(white,x,10.342,y,w,.073,.072)
   for(let j=0;j<=4;j++)b(white,x+(j/4-.5)*w,10.342,.589,.086,1.181,.088)
 }
}

function selma(view,awning){
 const k=kit(view,sites.selma),{b,sign,floor}=k
 floor('#94a855',-1.352,4.421,23.771,9.786,.058,'#839c4c')
 floor('#c7a582',0,2.339,14.465,4.662,.074,'#d0b494')
 floor('#d5b698',-1.469,7.9,3.564,6.52,.083)
 floor('#d6baa1',-8.966,-.423,2.725,15.263,.084)
 awning(k,0,.272,3.234,2.737,13.715,.518,white,'SELMA JUNIOR',iron)
 for(let j=0;j<12;j++)b(white,(j-5.5)*1.198,.194,1.36,.097,2.513,.164)
 for(let j=0;j<=7;j++){
   const y=3.102*(j+1)
   b(cream,-.468,-8.712,y,22.608,.291,.927)
   b(copper,-.468,-8.175,y-.026,22.677,.145,.143)
 }
 sign('SELMA',-5.648,9.677,.372,2.272,.352,sand,iron)
}

function vilamar(view,awning,tiled){
 const k=kit(view,sites.paella),{b,sign,floor,q}=k
 floor('#a87354',10.48,22.641,18.652,9.547,.062,'#bb835a')
 floor('#427e7d',14.661,22.621,5.661,5.147,.067)
 floor('#427e7d',4.982,20.673,5.895,4.227,.068)
 floor('#e3d3bd',19.164,16.01,2.224,23.331,.072)
 kit(view,q(28.77,25.93,1.032)).floor('#e5d2b6',.276,.634,8.751,4.282,.084)

 floor('#d7ba9b',2.797,2.971,63.013,5.926,.078,'#cdb19b')
 floor('#dfcab2',3.015,7.863,64.311,2.561,.078,'#e3cfb5')
 floor('#e4ceaf',10.273,13.341,2.221,11.072,.081)
 floor('#e0c49f',13.37,16.036,34.979,1.581,.082)
 for(const [x,w] of [[-16.559,21.622],[.574,12.476],[13.381,13.222],[27.171,14.446]]){
   const deck=kit(view,q(x,0))
   tiled(deck,0,-1.626,6.987,w+.086,4.197,.253)
   tiled(deck,0,-4.88,6.986,w+.086,4.181,-.253)
   deck.b(ivory,0,.369,6.372,w+.055,.235,.284)
   deck.b(white,0,1.237,3.294,w,.219,2.565)
   deck.b(copper,0,2.498,3.324,w,.17,.134)
 }
 b('#f4d28d',12.814,.117,1.538,12.176,3.113,.249)
 for(const x of [8.641,12.667,16.741]){
   b(white,x,.251,1.512,3.751,2.922,.183)
   b('#437276',x,.349,1.555,3.432,2.618,.048)
   for(let j=-2;j<=2;j++)b(ivory,x+j*.839,.387,1.528,.063,2.706,.062)
 }
 b(white,5.884,3.587,3.142,22.877,.156,3.907)
 awning(k,12.047,2.421,5.563,2.897,12.048,.249,corn)
 sign('BAR   RICAS   PAELLAS',.436,5.618,3.019,7.117,.455,white,'#8b3826')
 for(let j=0;j<6;j++)floor('#b69572',5.876,.27+j*.921,22.581,.025,.085)
 const side=kit(view,q(27.769,0))
 side.b(white,0,.152,1.556,13.287,3.118,.49)
 for(const x of [-4.633,-1.397,1.837,5.093]){
   side.b(pale,x,.411,1.493,2.892,2.617,.097)
   for(let j=-5;j<=5;j++)side.b(white,x+.267*j,.486,1.526,.039,2.774,.053)
 }
 side.sign('FARMACIA VILAMAR',.39,2.586,3.235,8.254,.431,white,teal)
 const f=kit(view,sites.farmacia)
 f.floor('#d7c8ac',.07,5.866,10.625,11.752,.071)
 for(const x of [-4.983,2.763])f.floor('#87aa4c',x,4.116,3.671,2.846,.084)
 f.b(white,0,.243,3.194,6.655,.417,.91)
 f.sign('FARMACIA',0,.715,3.193,6.264,.43,white,'#19834b')
 const home=kit(view,sites.sardana)
 home.floor('#c8aa8a',0,5.408,5.397,10.858,.071)
 tiled(home,0,.396,3.341,6.139,1.713)
 for(let j=0;j<17;j++){
   const x=(j-8)*.349
   home.o(j%2?light:green,x,1.136,3.297+.083*(j%3),.279,.152,.227)
 }
}
export function vilamarView(view,awning,tiled){
 finca(view)
 vista(view)
 selma(view,awning)
 vilamar(view,awning,tiled)
}
