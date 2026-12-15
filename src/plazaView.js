import {senillarView} from './senillarView.js'
import {plazaSites as sites} from './plaza.js'
import {kit,ivory,sand,white,ink,wood,green,light} from './hotelGardens.js'
import {cover,fixture} from './ribaltaGardens.js'
import {terraceTable} from './beachBusinessView.js'

const brick='#b8603c',clay='#b54530',red='#cb4526',buff='#f2d5a5',sea='#417584'
const blue='#244c8a',slate='#6d7476',pale='#ced3cb',sugar='#f8eed9',dusk='#514a47'
const jade='#74a17e',pine='#175037',plum='#754884',ochre='#b08c4e',straw='#ccad71'
const half=Math.PI*.5

// Handrails are continuous, with differently folded sunshades in each bay.
// Keep the rails outside the glass so the edges survive a low camera angle.
function front(view,p,{x=0,z=0,width=12,bays=4,step=3.14,start=3.32,levels=5,
 slab=white,rail=ink,wall=sugar,cloth=red,depth=1.187,alternate=0}={}){
 const {b}=kit(view,p),pitch=width/bays
 for(let j=0;j<levels;j++){
   const y=start+j*step,room=step-.229
   b(slab,x,z+depth*.45,y,width+.178,.184,depth*1.163)
   b('#857663',x,z+depth*.861,y-.094,width+.064,.076,.179)
   b(rail,x,z+depth,y+1.062,width,.067,.067)
   b(rail,x,z+depth,y+.183,width,.05,.05)
   for(let i=0;i<bays;i++){
     const v=x+pitch*(i+.5-bays*.5),q=(i*17+j*11+alternate)%13
     b(wall,v,z+.052,y+step*.5,pitch+.01,room+.17,.192)
     const frame=i%2?'#64594a':'#695d52'
     const w=pitch*.68
     b(frame,v,z+.166,y+1.231,w,2.351,.072)
     b(q===2||q===9?'#9aa7a7':q%4?'#425256':'#2d4346',v,z+.21,y+1.234,w-.09,2.246,.041)
     b(white,v,z+.253,y+1.236,.051,2.313,.047)
     if(q===3||q===5||q===8){
       const length=q===8?1.352:2.312
       b(pale,v,z+.288,y+2.373-length*.5,w-.047,length,.094)
       for(let s=1;s<9;s++)b('#afb5ab',v,z+.337,y+2.373-s*length/9,w-.079,.019,.016)
     }
     if(i!==0||bays===1)b(wall,v-pitch*.5,z+depth*.33,y+step*.5,.135,room,depth*.69)
     if(q===7||q===12){
       b(sand,v,z+depth*.761,y+.322,.914,.366,.377)
       b(green,v,z+depth*.756,y+.548,.964,.257,.392)
     }
     const drape=q===6||q===4||q===1||q===7||q===11
     if(drape||q===0){
       const len=q===11?1.266:q===4?.878:q===0?.146:.568
       const span=depth+.27
       const a=Math.atan2(len,span),t=span/Math.cos(a),top=step-.226
       b(cloth,v,z+.2+span*.5,y+top-len*.5,pitch-.174,.065,t,0,a)
       if(cloth===jade)for(let k=-6;k<=6;k++)
         b('#f9efdd',v+k*pitch/14,z+.2+span*.5,y+top-len*.5+.013,pitch*.034,.088,t,0,a)
       b(cloth,v,z+.2+span,y+top-len-.099,pitch-.158,.239,.04)
       for(const k of [-1,1])b(white,v+k*(pitch*.5-.129),z+.2+span*.5,y+top-len*.5-.034,.035,.057,t+.079,0,a)
     }else b(cloth,v,z+.34,y+step-.222,pitch-.194,.134,.173)
   }
   for(let i=0,n=Math.ceil(width/.265);i<=n;i++)b(rail,x+width*(i/n-.5),z+depth,y+.592,i%5?.021:.045,.93,.039)
   for(const k of [-.5,.5]){
     b(rail,x+k*width,z+depth*.557,y+1.058,.064,.071,depth*.891)
     for(let i=1;i<=5;i++)b(rail,x+k*width,z+i*depth/6,y+.579,.036,.931,.036)
   }
 }
 const y=start+step*levels
 b(slab,x,z+depth*.455,y,width+.22,.218,depth*1.192)
 b(wall,x,z+.086,y+.33,width,.551,.204)
 b(slab,x,z+.068,y+.631,width+.074,.087,.296)
}
function mirror(view,p,x,z,y,w,h,n){
 const {b}=kit(view,p)
 b('#8c9596',x,z,y,w,h,.155)
 const pitch=w/n
 for(let j=0;j<n;j++){
   const u=x+w*((j+.5)/n-.5)
   b(j%3?'#3b555e':'#647778',u,z+.079,y,pitch-.066,h-.076,.041)
   b(white,u-pitch*.5,z+.105,y,.054,h,.071)
 }
 for(const v of [-.5,.22,.5])b(white,x,z+.124,y+h*v,w,.058,.082)
}
function canopy(view,p,x,z,w,d,y,col=ivory){
 const {b}=kit(view,p)
 b(col,x,z,y,w,.087,d)
 b(col,x,z+d*.5,y-.126,w+.028,.267,.074)
 for(const i of [-.49,.49])b(col,x+w*i,z,y-.125,.106,.27,d)
 for(let j=0,n=Math.ceil(w/1.803);j<=n;j++)
   b(pale,x+w*(j/n-.5),z,y-.094,.053,.107,d-.016)
 for(const k of [-1,1])b(dusk,x,z+k*d*.445,y-.109,w-.142,.032,.069)
}
function screen(view,p,x,z,y,w,col=white){
 const {b}=kit(view,p)
 b(col,x,z,y,w,.085,.058)
 b(col,x,z,y-.783,w,.041,.046)
 for(let i=0,n=Math.ceil(w/.281);i<=n;i++)b(col,x+w*(i/n-.5),z,y-.449,.027,.91,.029)
}
function lamp(view,p,x,z,h){
 const {b,t,o}=kit(view,p)
 b(ink,x,z,h-.231,.026,.478,.026)
 t(straw,x,z,h-.549,.227,.259,.227)
 o('#fff2c0',x,z,h-.667,.141,.129,.141)
 for(let j=0;j<9;j++){
   const angle=j*.698
   b('#8a6237',x+.217*Math.sin(angle),z+.217*Math.cos(angle),h-.564,.024,.232,.021,angle)
 }
}
function dwellings(view){
 front(view,sites.tramontana,{width:14.821,bays:5,levels:6,step:3.164,start:3.512,wall:buff,slab:'#e4c594',cloth:'#e1562f',depth:1.482})
 front(view,sites.farmacia,{width:59.983,x:-26.01,bays:13,levels:4,start:3.283,step:3.143,slab:jade,wall:ivory,cloth:jade,alternate:6,depth:1.176})
 front(view,sites.geminis,{width:11.023,x:-2.418,bays:3,levels:10,wall:ivory,rail:dusk,slab:buff,cloth:sand,depth:.987,alternate:3})
 const india=kit(view,sites.india)
 const side=india.q(-4.699,-20.4,-half)
 const {b,floor}=kit(view,side)
 floor('#c7a185',0,1.31,41.146,3.407,.045)
 canopy(view,side,0,.948,41.776,2.323,3.244)
 for(let i=-5;i<=5;i++){
   const x=i*3.823
   b(white,x-1.784,1.946,1.615,.324,3.274,.314)
   b(blue,x,.132,1.517,2.923,1.896,.14)
   for(let j=0;j<12;j++)b('#334470',x,.207,.623+j*.155,2.941,.025,.021)
   b(white,x,.112,.522,3.208,.091,.314)
 }
 const sa=kit(view,sites.saona)
 const wing=sa.q(-17.751,-28.11,-1.139)
 front(view,wing,{width:41.106,bays:10,levels:9,depth:1.526,rail:ink,cloth:'#c94833',wall:'#f1e5c7',start:3.576,step:3.129})
 const {b:r}=kit(view,sites.tramontana)
 for(const x of [-7.121,7.144])r(white,x,-7.718,22.603,.213,.724,15.292)
 r('#e5dfcd',0,-2.628,22.558,14.611,.27,5.388)
 r(buff,2.785,-5.941,23.38,4.633,1.746,4.862)
 r(white,2.785,-5.941,24.264,4.975,.144,5.015)
 for(const x of [-5.633,-3.417,-1.201]){
   r(pale,x,-4.839,23.136,1.613,1.125,1.764)
   r(ink,x,-3.945,23.176,1.211,.738,.084)
 }
}

function santVicent(view){
 {
   const p=sites.inmobiliaria,{floor,b}=kit(view,p)
   floor('#d8c8a9',3.216,3.376,14.325,7.23,.077,'#e3cfb5')
   floor('#ddc7ae',-.657,9.531,2.911,7.295,.062)
   for(let j=0;j<4;j++)b(sugar,-.647,5.811+.275*j,.122-.026*j,3.438,.118,.316)
   for(let i=0;i<5;i++){
     const y=3.466+3.082*i
     b(white,3.434,.455,y,12.546,.167,1.034)
     screen(view,p,3.434,.956,y+1.076,12.413)
     if(i%3!==1){
       b(i===1?ivory:red,1.369,.894,y+2.457,6.821,.081,1.734,0,.409)
       b(red,1.369,1.672,y+2.037,6.821,.211,.059)
     }
   }
 }
 {
   const p=sites.playa,{b,floor}=kit(view,p)
   floor('#cdac8a',-.914,1.619,12.322,5.13,.061)
   canopy(view,p,-1.62,1.691,11.02,3.848,3.017)
   for(let i=0;i<47;i++)b(i%2?white:blue,-7+i*.233,3.641,2.858,.232,.361,.054)
   kit(view,p).sign('GIULIANI’S',0,3.696,2.807,3.854,.49,blue,white)
 }
 {
   const p=sites.veterinario,{b,floor,sign}=kit(view,p)
   floor('#bb9d86',1.091,6.558,9.116,13.418,.062,'#cfb397')
   for(const x of [-1.843,.738])floor(white,x,6.63,.163,7.94,.075)
   canopy(view,p,4.542,6.007,6.623,10.156,3.248,slate)
   for(const d of [5.06,9.951])b(slate,4.526,d,2.962,6.437,.067,.117)
   for(let j=0;j<12;j++)b(slate,1.6+j*.522,9.964,3.114,.042,.618,.061,0,0,(j%2?1:-1)*.92)
   b(plum,4.546,11.162,3.343,6.608,.753,.178)
   sign('maría pardo',2.828,11.256,3.345,3.121,.721,plum,white)
   sign('Centro Veterinario',6.062,11.259,3.345,3.478,.714,white,plum)
   b('#b44839',-5.644,.634,1.583,2.388,3.274,.222)
   for(let j=0;j<7;j++){
     const y=j*3.1+3.446
     b(buff,.701,.497,y,16.591,.22,1.783)
     b('#d5b591',.701,1.332,y+.509,16.584,.907,.123)
     b(sugar,.701,1.348,y+.961,16.539,.1,.152)
   }
 }
 {
   const p=sites.consum,{b,floor,sign}=kit(view,p)
   floor('#cbbfac',-.635,6.542,7.721,13.842,.053)
   for(const x of [.789,3.511])floor('#788446',x,4.875,1.633,7.745,.042)
   b('#bdc0bd',3.988,8.376,2.047,.195,4.254,17.264)
   for(let j=0;j<7;j++)b('#aaaead',3.866,8.376,j*.497+.63,.083,.045,17.242)
   b('#e9783a',3.916,6.481,3.848,.27,1.101,12.793)
   b('#e9783a',.023,.081,4.022,8.203,.932,.276)
   const left=kit(view,kit(view,p).q(3.783,8.59,-half))
   left.sign('consum',1.538,.049,3.759,5.177,.936,'#e9783a',white)
   for(let j=0;j<4;j++){
     const x=1.255+.421*j
     b(slate,x,1.129,.595,.063,.982,.073)
     b(pale,x,1.344,.748,.416,.173,.664)
     b('#ef782f',x,1.639,.968,.431,.063,.084)
   }
 }
 {
   const p=sites.farmacia,{floor,b,sign}=kit(view,p)
   floor('#cda383',1.514,5.763,4.709,11.656,.048,'#d7ad90')
   floor('#67864c',5.565,3.63,2.963,7.279,.044)
   for(let j=0;j<11;j++)floor('#e5d5ba',1.635,.531+j,4.617,.096,.06)
   const end=kit(view,kit(view,p).q(4.391,-3.347,half))
   end.b(white,0,0,1.451,6.75,3.074,.167)
   end.sign('FARMACIA',-.33,.125,2.479,4.565,.553,pine,white)
   mirror(view,end.p,.93,.103,1.219,2.151,2.15,2)
   b(pine,3.476,.436,2.272,.314,.161,.967)
   sign('8',3.478,.928,2.262,.353,.408,pine,ivory)
 }
 {
   const p=sites.sol,{floor,b,sign}=kit(view,p)
   floor('#c6a988',.014,2.619,23.179,5.503,.065,'#d3b392')
   for(let j=0;j<11;j++)floor(sand,j*2.034-10.286,2.548,.054,5.094,.083)
   for(const x of [-10.889,-3.451,1.889,6.91,11.26]){
     b(brick,x,4.332,.583,.349,1.236,.354)
     b(white,x,4.332,1.21,.418,.089,.415)
   }
   for(let i=0;i<4;i++){
     const y=3.346+i*3.112
     b(buff,-1.727,.714,y,28.021,.239,1.49)
     screen(view,p,-1.727,1.417,y+1.027,27.792,ink)
     for(const x of [-13.84,-8.222,-2.61,3.008,8.62]){
       b(sugar,x,.665,y+1.528,.311,3.212,1.41)
       if(i!==3)b(white,x+2.473,1.387,y+2.943,4.572,.189,.201)
     }
   }
   b(ink,-2.968,.156,1.493,1.591,3.016,.181)
   b(white,-2.977,.241,2.731,1.661,.338,.113)
   sign('4',-2.966,.306,2.735,.378,.281,white,dusk)
   for(let i=0;i<12;i++)b(wood,-3.723+i*.137,.254,1.398,.035,2.249,.063)
   const a=kit(view,sites.angelo)
   a.floor('#c3a486',0,2.635,12.413,5.509,.071,'#ceae93')
   canopy(view,sites.angelo,.371,2.893,9.549,2.828,2.917)
   a.b(clay,.36,4.315,2.788,9.392,.239,.116)
   a.sign('Ángelo',.16,4.387,2.779,2.88,.296,clay,white)
 }
}
function seaGardens(view){
 {
   const p=sites.torreon,{floor,b,sign}=kit(view,p)
   floor('#dbc09b',-1.11,4.512,10.572,7.74,.085,'#dbbd99')
   floor('#e2d6be',6.346,9.383,9.074,3.004,.088)
   canopy(view,p,-1.114,4.587,10.418,6.122,3.124)
   for(const x of [-5.703,-3.444,1.139,3.529]){
     b(wood,x,4.567,2.927,.186,.265,6.13)
     lamp(view,p,x,5.532,2.887)
   }
   b('#c8b188',-1.081,7.732,2.881,10.814,.397,.205)
   sign('RESTAURANTE TORREÓN',-.327,7.842,2.901,5.253,.431,'#c8b188','#382a21')
   for(const x of [-5.818,3.675]){
     for(let k=0;k<8;k++)b(k%3?sugar:ivory,x+k*.08,7.468,1.695,.091,2.186,.071)
     b(wood,x+.26,7.528,1.4,.606,.204,.082)
   }
   for(let j=0;j<16;j++)b('#996737',-1.135+(j-7.5)*.636,4.381,3.227,.113,.11,6.264)
   mirror(view,p,8.532,7.52,1.761,8.781,2.896,8)
 }
 {
   const p=sites.tramontana,{floor,b,t}=kit(view,p)
   floor('#75954c',.06,5.536,17.97,5.066,.046)
   floor('#cbb69a',.087,1.642,16.334,3.331,.066)
   floor('#e2c7a6',-.624,5.704,4.595,11.499,.072)
   floor('#d29f7a',-3.63,7.556,1.788,7.489,.061)
   for(let j=0;j<12;j++)floor('#ca9c76',-.66,j*.912,4.488,.063,.086)
   canopy(view,p,0,1.548,14.925,3.394,3.204,buff)
   for(let i=0;i<3;i++){
     const x=5.238+i*.917,y=6.874-i*.267
     t(slate,x,5.226,y*.503,.048,y,.048)
     b(i===2?'#25659b':clay,x+.52,5.226,y-.529,1.141,.713,.063,-.516)
     if(i===1)b('#f3bc47',x+.533,5.248,y-.528,1.141,.379,.078,-.516)
   }
 }
 {
   const p=sites.india,{floor,b}=kit(view,p)
   floor('#dab995',0,3.223,11.039,6.494,.069,'#cfac87')
   canopy(view,p,0,1.363,9.446,2.723,3.603)
   b(ochre,0,2.758,3.368,6.584,.544,.076)
   kit(view,p).sign('SECRETOS DE INDIA',0,2.807,3.364,6.521,.52,ochre,white)
   for(const x of [-3.61,3.63]){
     b(ink,x,2.635,1.927,1.259,.052,.079)
     for(const k of [-.584,.584])b(slate,x+k,2.63,.97,.026,1.928,.046)
     for(let i=0;i<8;i++){
       const u=x-.492+i*.139
       const c=[sugar,red,ochre,sea,white,clay,blue,plum][i]
       b(wood,u,2.615,1.82,.044,.204,.03)
       b(c,u,2.613,1.18,.13,1.124,.512)
       b(sand,u,2.613,.728,.136,.096,.53)
     }
   }
 }
 {
   const p=sites.saona,{floor,b,sign,o,t}=kit(view,p)
   floor('#d5bea1',.08,1.904,14.581,3.814,.092)
   floor('#d2bda6',0,6.785,13.461,4.842,.078,'#dbc5a7')
   canopy(view,p,-.077,1.817,14.337,3.862,3.412,'#e1d6c6')
   b(white,-.074,3.736,3.185,14.421,.694,.124)
   sign('SAONA',1.26,3.816,3.216,3.174,.696,white,sea)
   for(const x of [-7.023,-3.625,3.28,6.976]){
     b(dusk,x,3.603,1.587,.108,3.141,.122)
     lamp(view,p,x+.62,2.096,3.341)
   }
   for(const x of [-5.542,-2.427,.58,4.625]){
     b(sugar,x,3.787,.279,2.551,.592,.743)
     for(let j=0;j<15;j++){
       const u=x-1.122+j*.163,h=.645+(j%4)*.111
       t(straw,u,3.754,h*.5+.514,.011,h,.012,0,(j%3)*.131,-.225+j%6*.088)
       o(j%2?sand:straw,u,3.754,h+.467,.069,.235,.071,0,.117*(j%3),-.225+j%6*.088)
     }
   }
 }
 {
   const p=sites.habanero,{floor,b,sign}=kit(view,p)
   floor('#a0886d',-.41,2.867,14.553,5.832,.078)
   b('#302b29',-1.21,.748,3.42,14.782,.317,2.12)
   b('#413633',-.996,.344,5.18,13.545,3.309,1.058)
   mirror(view,p,-1.148,.926,4.512,12.899,1.801,12)
   sign('HABANERO',-.993,.963,6.041,5.514,.94,'#413633','#eed5a3')
   for(const x of [-1.827,1.537]){
     b('#302c29',x,4.473,1.254,.223,2.593,.261)
     b(sugar,x,4.481,2.554,.258,.139,.283)
   }
 }
}

function jaumeI(view){
 {
   const {b,sign,floor,o}=kit(view,sites.mas)
   floor('#d9b48c',-3.875,4.994,2.184,10.177,.066)
   b(white,-4.562,8.773,.799,.591,1.623,.442)
   sign('10',-4.562,9.006,1.209,.394,.326,ivory,ink)
   for(let j=0;j<52;j++){
     const x=j<18?-7.664+j*.133:-.386+(j-18)*.144
     o(j%3?'#bc3b7e':'#8c335f',x,8.854,1.719+.213*Math.sin(j)+.187*Math.cos(j*.46),.139,.143,.134)
   }
 }
 {
   const p=sites.geminis,{b,o,t,floor}=kit(view,p)
   floor('#70924d',-.881,9.923,13.83,20.103,.046)
   floor('#d3b797',.595,10.182,2.97,21.256,.07)
   for(const x of [-3.647,8.219]){
     t(ink,x,14.168,1.118,.057,2.226,.06)
     o(white,x,14.168,2.307,.223,.223,.223)
   }
   for(let i=0;i<10;i++){
     const y=i*3.149+3.173
     b(buff,35.114,.366,y,10.415,.321,.897)
     mirror(view,p,35.094,.816,y+1.408,10.31,2.373,6)
   }
 }
 {
   const p=sites.rogesmar,{b,sign,floor}=kit(view,p)
   floor('#c7a380',.214,3.54,8.682,7.239,.061,'#d7b79a')
   for(const x of [-2.808,2.586])b(blue,x,4.975,1.636,.083,3.279,.088)
   b(blue,-.092,4.994,3.085,5.653,.515,.133)
   sign('ROGESMAR',-.85,5.072,3.092,3.913,.484,white,blue)
   sign('Inmobiliaria',1.936,5.072,3.092,1.591,.484,blue,white)
   b(white,5.486,5.558,2.125,4.673,2.673,.129)
   sign('VIVIENDAS UNIFAMILIARES',5.486,5.648,3.024,4.548,.566,white,slate)
   b('#8eb2bc',5.486,5.64,1.898,4.533,1.556,.056)
   b('#5d893e',5.486,5.707,1.303,4.533,.538,.065)
   for(let j=0;j<3;j++){
     const x=4.018+j*1.445
     b(white,x,5.781,1.991,1.386,.893,.115)
     b(dusk,x,5.844,1.918,1.046,.511,.088)
     b(sand,x,5.938,2.407,1.427,.126,.213)
   }
   sign('ROGESMAR',4.456,5.745,1.083,2.41,.349,white,blue)
 }
}
function south(view){
 {
   const p=sites.bayo,{b,t,sign,floor}=kit(view,p)
   floor('#c7ac8e',2.136,.986,11.934,1.97,.086)
   for(const x of [-7.725,5.127,16.321,20.982]){
     b(white,x,.094,1.529,4.212,3.188,.206)
     b('#3f4544',x,.207,1.197,3.536,2.414,.134)
     for(let j=0;j<18;j++)b(slate,x,.295,j*.128+.109,3.486,.091,.063)
     b(pale,x,.442,2.823,1.357,.733,.558)
     t(ink,x-.221,.744,2.826,.304,.081,.304,0,half)
   }
   screen(view,p,10.978,.036,4.545,44.683,'#fff4d8')
   b(buff,11.823,-1.426,4.143,4.599,3.394,3.512)
   b(wood,11.821,.352,4.176,2.149,2.889,.167)
   for(let j=0;j<12;j++)b(white,10.848+j*.176,.457,4.175,.031,2.747,.053)
   for(const k of [-1,1]){
     b(clay,11.814+k*1.261,-1.261,5.966,2.695,.128,3.925,0,0,-k*.357)
     for(let i=0;i<14;i++)
       t(brick,11.814+k*1.26,.634-i*.294,6.042,.096,2.726,.096,0,0,k*1.214)
   }
   for(let j=0;j<12;j++)b('#d2bca0',11.819,1.986-j*.163,.146+j*.219,4.47,.293,.248)
   sign('268',14.316,.171,3.935,.724,.421,ivory,slate)
 }
 {
   const p=sites.mares,{b,floor,sign}=kit(view,p)
   floor('#c69572',-.095,3.55,9.943,7.474,.096,'#cc9f7e')
   floor('#e2c29d',-.21,9.011,12.58,4.603,.073)
   canopy(view,p,-.169,3.496,10.23,7.209,3.16,white)
   for(let j=0;j<8;j++)b(sand,-.17,.302+j*.943,3.237,10.216,.061,.092)
   for(const x of [-3.404,-1.443,1.811,3.792])lamp(view,p,x,3.671,3.121)
   b(white,-.202,7.106,2.961,10.299,.282,.108)
   b(pine,2.441,7.173,2.858,2.478,.845,.104)
   sign('Mares',2.44,7.24,2.859,2.391,.791,pine,sugar)
   b(white,0,.94,3.486,8.263,.187,2.133)
   screen(view,p,0,1.934,4.52,8.123,slate)
   for(const x of [-2.526,.048,2.528]){
     b(white,x,.132,4.539,2.369,2.332,.188)
     for(let j=0;j<15;j++)b('#a69c89',x,.246,3.596+.141*j,1.756,.127,.072)
   }
   b(white,0,-4.836,6.572,8.363,.242,12.878)
   b(white,1.341,-6.216,7.036,3.512,1.114,4.296)
 }
}
export function plazaView(view){
 dwellings(view)
 santVicent(view)
 seaGardens(view)
 jaumeI(view)
 south(view)
 senillarView(view,sites)
 for(const item of view.plan.props)fixture(view,item)
 for(const shade of view.plan.shades)cover(view,shade,sites)
 for(const {origin,x,z,y,palette} of view.plan.dining)terraceTable(view,origin,x,z,y,palette)
}
