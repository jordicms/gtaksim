// Joaquín Ibáñez García. From Oceania to the turn and back. The two
// halves of the cul-de-sac are not the same radius. Each chord uses the
// measured plot corners or interpolates on their original segments.
const white='#fffef9',chalk='#f3f1ea',steel='#3a3b3e',black='#262528',pink='#b43564'
const low=[.466,.232,chalk,'viejo',white]
const cap=[1.114,.213,chalk,'viejo',white]
const braces=[.813,'lamasBlancas',white,1.687]
const grey='#999898'
const breaks=[[-540.2,-129.2],[-540.3,-130.5],[-540.8,-131.5],[-541.4,-132.1],[-542.5,-132.8],[-543.1,-132.9]]
const side13=[[-621.4,-136.9],[-622.7,-135.4],[-623.9,-134.6],[-625,-134.1],[-626.3,-133.8]]
const salmon='#eda18b',brick='#c96f4d'
const curve=[[-626.3,-133.8],[-628.98,-133.855],[-631.48,-134.863],[-633.5,-136.6],[-635.1,-141]]
const reed=[curve[4],[-635,-142.6],[-634.1,-145.1],[-632.4,-147.1],[-630.1,-148.5],
  [-627.5,-149],[-624.9,-148.6],[-622.6,-147.3],[-620.7,-145]]
const iron={leaf:'simple',recess:.19,h:1.946,c:white,lattice:true,back:'#b4b1ac'}
const slat={leaf:'lamasBlancas',recess:.234,h:1.997,c:white,back:'#b8b8b8'}
const antracite={leaf:'lisa',c:steel,h:2.012,strut:'#303336',back:'#4a4b4d'}
const side=[.904,.143,'#eee8df',null,'#c4b5a2']
const post=(u,w=.281,h=1.992)=>[u,w,h,chalk,white]
const light=u=>[u,.394,1.694,white,'#dddacf','farol']
const gauge=(u,y=.389)=>[u,y,.569,.569,'#e1dacf',-.026,'caja']
const upper=(h,c=white,n=4)=>[1.176,h,n,c,'#a4a4a2']
const corten='#8a513b',wood='#926953'
const look=[.52,.234,'#ffecdb','ceramica',white]

export const ibanez=[
 {id:'oceania-brezo',plot:6211,source:'4bv',a:[-542,-112],b:breaks[0],wall:low,
   canvas:[[0,2.833,2,'#ede1bf',1.592,.118,'esparto']],
   clipped:[[2.83,6.83,.061,2.279,.859,.444],[6.83,9.25,.04,2.312,.859,.444,'#e6c997'],
     [9.25,17.311,.038,2.481,.779,.386]],reserve:4.108,
   hedges:[[12.967,16.952,1.155,1.78,1.339]],trees:[[11.269,1.78,3.713,'scrub',.686]]},
 ...breaks.slice(1).map((b,j)=>{
    const a=breaks[j],end=Math.hypot(a[0]-b[0],a[1]-b[1])
    return {id:'oceania-curva-'+j,plot:6211,source:'4bw',a,b,wall:low,
      clipped:[[-.023,end+.045,.061,2.483,.839,.416,j===3?'#e1cc91':'#c6d9bf']],
      specimens:j===2?[[.216,1.802,3.359,'yuca']]:[]}
 }),
 {id:'ibanez-5',plot:6211,yard:22346,source:'4by',a:breaks[5],b:[-562.1,-133.8],
   wall:low,piers:[light(1.013),light(2.465),light(14.989),light(18.214)],
   clipped:[[0,.962,.036,2.451,.891,.465],[2.539,5.806,.043,2.263,.968,.431],
     [5.806,8.841,.039,2.383,.946,.413,'#d7c389'],[8.841,14.953,.045,2.292,.978,.448]],
   bands:[[18.08,19.004,.468,1.463,chalk]],
   entries:[{u:1.742,w:1.034,leaf:'simple',h:1.711,c:black,mid:[.98,.084,steel],
       recess:.218,pad:[7.927,'#cdbca7',.023,'ceramica']},
     {u:16.596,w:2.794,leaf:'perforada',c:white,strut:black,h:1.897,recess:.216,repeat:3,sections:1,
       pad:[8.39,'#ebd4c7',.066,'ceramica']}],
   panels:[15.55,16.37,17.21].map(x=>[x,.139,.349,.893,null,black,.19]),
   specimens:[[.428,2.929,2.747,'yuca'],[3.792,2.046,4.629,'yuca'],[6.039,2.473,3.439,'yuca']],
   trees:[[7.021,2.751,5.044,'orchard',.671],[12.752,2.041,2.518,'scrub',.773]],
   beds:[['#7fa057',[.043,.255],[15.33,.217],[14.644,4.393],[.368,6.495]]],reserve:5.2},
 {id:'ibanez-7',plot:6210,yard:22341,source:'4ca',a:[-562.1,-133.8],b:[-583.5,-134.9],reserve:6.077,
   wall:[.935,.224,white,'viejo',white],top:[1.144,'cana','#fffef9',1.627],stiles:[1.911,'#d0cdc1',.047],
   entries:[{...antracite,u:9.13,w:1.224,recess:.357,pull:[.37,'#cbc6b9',.453,1.164],
       canopy:['#656465',2.083,2.271,1.427],pad:[4.357,'#d0cfc8']},
     {...antracite,u:18.867,w:3.774,h:1.906,recess:.311,single:true,carport:[2.641,5.432,'#535859'],
       handle:false,pad:[8.846,'#c5c6c1']}],
   piers:[post(8.344,.33,2.22),post(9.906,.344,2.22),post(16.753,.428),post(21.072,.624)],
   vines:[[.24,2.237,2.139,pink,.493],[2.24,7.886,2.555,'#b62865',1.333]],
   climbers:[[10.167,16.701,1.371]],trees:[[2.347,2.11,4.541,'orchard',1.053],
     [6.935,2.261,3.642,'scrub',.481],[12.675,2.538,4.402,'orchard',.69]],
   beds:[['#87a64e',[.322,.114],[16.924,.137],[16.379,4.091],[.481,6.739]],
      ['#b2afb0',[16.23,.059],[21.039,.056],[20.218,15.796],[15.803,16.18]]]},
 {id:'ibanez-7-9',plot:6209,source:'4cw',a:[-583.5,-134.9],b:[-582.87,-123.88],wall:side,top:braces},
 {id:'ibanez-9',plot:6209,yard:22338,source:'4cv',a:[-583.5,-134.9],b:[-598.4,-135.6],reserve:5.292,
   wall:cap,louvres:upper(.79,white,4),
   piers:[post(.624,.935),post(4.648,.331),post(7.389,.478),post(8.891,.495),post(14.714,.381)],
   entries:[{...slat,u:2.797,w:3.384,recess:.514,cheeks:1.819,pad:[8.711,'#cbc2b6',.042]},
     {...slat,u:8.14,w:1.014,pad:[3.889,'#d3c7b9',.034,'ceramica']}],
   boxes:[gauge(.573),[8.916,1.031,.289,.302,'#bc3130',-.093,'correo'],[8.926,1.454,.143,.171,'#6582ba',-.026,'galon']],
   trees:[[10.697,1.955,2.514,'scrub',.486],[13.636,2.854,3.019,'orchard',.644]],
   beds:[['#858e51',[4.923,.061],[14.686,.093],[14.483,5.51],[5.279,4.814]]]},
 {id:'ibanez-9-11',plot:6208,source:'4cu',a:[-598.4,-135.6],b:[-597,-114.9],wall:side,top:braces},
 {id:'ibanez-11',plot:6208,yard:22334,source:'4ct',a:[-598.4,-135.6],b:[-611.8,-136.3],reserve:5.771,
   wall:cap,louvres:upper(.792),entries:[
     {u:2.93,w:3.709,recess:.317,leaf:'perforada',c:white,back:'#545854',h:1.961,strut:'#e2ded1',
       sections:4,repeat:4,hinge:'#984931',pad:[7.884,'#edd3c1',.076,'ceramica']},
     {...slat,u:10.08,w:1.046,pad:[4.144,'#c7a582',.077,'ceramica']}],
   piers:[post(.547,1.045),post(4.938,.299),post(9.387,.339),post(10.773,.332),post(13.186,.398)],
   boxes:[gauge(.528),[10.773,1.456,.117,.154,'#627985',-.033,'galon']],
   palms:[[12.276,2.068,1.955,.399]],
   beds:[['#e3cebb',[.308,.159],[13.166,.177],[13.088,4.623],[.594,7.529]]]},
 {id:'ibanez-11-13',plot:6207,source:'4cs',a:[-611.8,-136.3],b:[-610.9,-115.6],wall:side,top:[.793,'cana',white,1.866]},
 {id:'ibanez-13',plot:6207,yard:22330,source:'4cs',a:[-611.8,-136.3],b:side13[0],reserve:6.388,
   wall:[1.053,.237,white,'viejo',white],louvres:[1.132,.942,13,white,'#c8c8c5'],
   entries:[{...slat,u:1.327,w:1.115,recess:.197,pad:[8.683,'#c9c4b9']},
     {...slat,u:3.679,w:3.56,recess:.287,single:true,pad:[6.115,'#b5b4b1']}],
   piers:[post(.378,.736,2.08),post(5.628,.312,2.067),post(9.156,.874,2.069)],
   boxes:[[.381,1.241,.22,.266,'#594e4d'],gauge(9.199),[9.197,.157,.381,.137,steel,-.026,'rejilla']],
   trees:[[8.157,2.137,2.23,'scrub',.588]]},
 ...side13.slice(1).map((b,j)=>({id:'ibanez-13-curva-'+j,plot:6207,source:'4cr',a:side13[j],b,
   wall:[1.053,.237,white,'viejo',white],louvres:[1.132,.942,13,white,'#c8c8c5'],
   piers:[post(.074,.131,2.062)]})),
 {id:'ibanez-15-muro',plot:6206,source:'4df',a:curve[0],b:curve[1],wall:[2.268,.252,salmon],
   boxes:[gauge(.58),[1.49,.353,.579,.64,'#dc9178',-.029,'caja'],[2.236,.131,.396,.226,grey,-.028,'rejilla']],
   specimens:[[2.351,6.182,7.154,'yuca'],[1.758,5.219,5.968,'yuca']]},
 ...curve.slice(2,4).map((b,j)=>({id:'ibanez-15-arco-'+j,plot:6206,source:'4cf',a:curve[j+1],b,
   wall:[2.267,.257,salmon],segmental:[.241,.686,1.697,.273,brick],
   trees:j===0?[[1.684,2.583,2.846,'scrub',.561]]:[]})),
 {id:'ibanez-15',plot:6206,source:'4cg',a:curve[3],b:curve[4],wall:[2.249,.243,salmon],reserve:5.9,
   entries:[{...iron,u:.869,w:.965,pad:[7.191,'#ddc6ac',.053,'ceramica']},
     {...iron,u:3.001,w:2.569,pad:[7.377,'#cbb6a7',.034,'ceramica']}],
   piers:[.19,1.532,4.481].map(u=>[u,.371,2.27,salmon]),
   panels:[.19,1.532,4.481].map(u=>[u,.369,.422,1.708,'ladrillo',brick,-.011]),
   boxes:[[1.515,1.153,.103,.188,'#76534e']],
   tileCaps:[[0,4.684,2.321,1.12,'#dcbd8d','#f7eee1']]},
 ...reed.slice(1).map((b,j)=>{
   const a=reed[j],w=Math.hypot(b[0]-a[0],b[1]-a[1])
   const green=j===1||j===2
   return {id:'huerto-vuelta-'+j,plot:6216,source:j<3?'4cg':'4ch',a,b,
     wall:[.494,.178,'#fcfaf3','viejo','#e2dfda'],
     canvas:[[0,w,j===0?1:2,green?'#326045':j>=4?'#364239':'#dfc99d',1.174,green?.413:.111,
       green?'brezo':j>=4?'alambre':'esparto']],
     piers:j===4?[[.54,1.026,1.769,'#cec3b1',white]]:[],
     boxes:j===4?[[.526,.437,.815,1.174,'#ededea',-.026,'caja']]:[],
     trees:j===1||j===3||j===6?[[1.049,3.823,2.19,'orchard',.612]]:[]}
 }),
 {id:'ibanez-10',plot:6216,yard:22354,source:'4de',a:reed[8],b:[-589.4,-143.2],reserve:7.629,
   wall:[.773,.248,'#fffef7','viejo',white],louvres:[.852,1.206,6,wood,'#6d4f42',2.62],
   piers:[post(.212,.414),post(17.894,.473,2.26),post(19.863,.966,2.242),post(24.436,.325,2.137),post(30.446,1.151,2.145)],
   boxes:[[19.884,1.52,.132,.197,black],gauge(30.561),[30.623,1.016,.583,.252,grey,-.038,'rejilla']],
   entries:[{u:18.754,w:1.235,recess:.336,c:corten,strut:'#613e30',leaf:'lisa',h:2.183,pull:[-.393,black,.107,1.994],
       canopy:['#d4d0c9',2.198,2.312,.854],pad:[6.44,'#c2b8a2']},
     {u:27.229,w:5.246,recess:.218,c:corten,strut:'#714033',leaf:'lisa',single:true,h:2.137,handle:false,pad:[8.854,'#c4bdaa']}],
   panels:[[28.174,.374,2.076,.038,null,'#703f2e',.161],[28.347,.081,2.047,.042,null,'#9d5a39',.137]],
   palms:[[4.884,2.041,5.671,.722],[6.393,2.613,5.174,.68],[7.636,2.277,4.613,.655],
     [20.878,2.678,3.608,.548],[21.961,2.684,3.912,.543],[23.43,2.746,3.162,.527]],
   specimens:[[12.184,2.453,3.116,'ramas',1.143],[15.219,2.843,3.575,'ramas',1.362]],
   hedges:[[.43,3.831,1.442,1.841,1.047],[11.197,16.868,1.55,2.186,1.04]],
   beds:[['#90ae5a',[.539,.173],[24.449,.173],[24.406,5.287],[.624,6.321]],
     ['#dcccb5',[9.997,3.327],[18.868,3.047],[19.132,6.016],[10.297,6.208]]]},
 {id:'ibanez-8',plot:6230,yard:22447,source:'4cl',a:[-589.5,-142.2],b:[-563,-140.6],
   wall:[.762,.239,'#f9d79c','tosca','#ede3ce'],top:[1.133,'lamasBlancas',white,1.778],
   piers:[.253,4.349,6.399,7.913,26.31].map(u=>[u,.361,1.997,'#c46e47',white]),
   pierFinish:'ladrillo',reserve:8.321,
   entries:[{...slat,u:2.369,w:3.594,apron:[1.149,'#e9e9e7'],pad:[12.671,'#dbccc3',.054]},
     {...slat,u:7.155,w:1.134,apron:[1.075,'#e5e3dd'],pad:[7.596,'#d4b997',.083,'ceramica']}],
   boxes:[[6.392,1.401,.144,.186,'#7990a1',-.03,'galon'],[7.912,1.143,.224,.183,steel]],
   vines:[[23.869,26.062,2.083,pink,.871]],specimens:[
     [9.674,2.184,3.214,'pala'],[10.71,2.994,3.133,'pala'],[12.498,2.003,2.988,'pala'],
     [15.678,2.437,4.681,'poda',1.847],[19.655,2.662,4.326,'poda',1.622],[22.457,2.333,3.336,'pala']],
   palms:[[9.379,4.703,1.794,.554],[13.419,4.149,1.729,.56],[16.967,4.063,2.139,.621]],
   trees:[[23.793,3.719,4.731,'orchard',1.099],[18.222,4.419,2.819,'scrub',.822]],
   beds:[['#84a353',[4.43,.178],[26.273,.167],[26.126,6.933],[5.023,7.694]]]},
 {id:'ibanez-8-10',plot:6216,source:'4ck',a:[-589.4,-143.2],b:[-589.5,-142.2],wall:[2.011,.209,chalk]},
 {id:'ibanez-8-6',plot:6230,source:'4cm',a:[-563,-140.6],b:[-561.1,-161.2],wall:side,top:braces},
 {id:'ibanez-6',plot:6229,yard:22445,source:'4cn',a:[-563,-140.6],b:[-545,-139.7],reserve:5.377,
   wall:[.627,.255,'#fff1c8','ceramica',white],top:[1.327,'lamasBlancas',white,1.986],
   entries:[{...slat,u:.877,w:1.019,recess:.198,h:1.989,apron:[.886,chalk],pad:[6.917,'#d0b48d',.117,'ceramica']}],
   piers:[post(.18,.339),post(1.552,.316)],
   specimens:[[9.216,2.677,4.516,'copa',2.716],[16.27,2.754,4.68,'copa',2.668]],
   trees:[[3.961,2.783,4.46,'orchard',.72],[6.886,3.554,2.983,'scrub',.687]],
   beds:[['#738f4b',[1.672,.144],[17.674,.071],[17.814,5.781],[1.474,6.84]]]},
 {id:'ibanez-6-vuelta',plot:6229,source:'4co',a:[-545,-139.7],b:[-540.2,-140],
   wall:look,top:[1.467,'lamasBlancas',white,1.686]}
]
