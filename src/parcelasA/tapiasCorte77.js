import {gate,planks,posts} from './lindes.js'

const white='#fbfaf3',cream='#e7d4be',red='#bc6d4b',paving='#a59c93',green='#315849'
const start=[-178.2,-16.1],corner=[-181.7,10.8],turn=[-184.9,34.9],fence=[-108.3,-8.7]
const hedge=(l,r,h,d=.221,t=.683)=>[l,r,d,h,t,.233,'#a4b586']
const upright=(u,w,h,step,thick,more)=>gate(u,w,h,white,'calada',.131,
 {iron:'tablas',laths:[step,thick,.091],...more})
const ball=u=>[u,.394,1.173,cream,white,'bola']
const rail=(l,r)=>planks(l,r,.404,3,.251,.117,white,.069,.061)
const court=[-116.1,15.1]
const saratoga={plot:1074,id:'saratoga-corte',source:'8u',a:start,b:corner,wall:[.291,.239,cream,'tosca',red],
 bond:1.168,pierFinish:'tosca',
 piers:[ball(.204),ball(18.333),ball(23.958),ball(26.893)],
 entries:[upright(8.842,1.951,1.578,.133,.071,{apron:[1.193,white],sections:2,pad:[8.29,'#cea78e']}),
  upright(21.148,5.222,1.111,.143,.029,{apron:[.351,white],sections:3,pad:[12.21,paving],handle:false})],
 beams:[7.692,9.992].flatMap(x=>[[x,.364,.74,1.898,.197,.392,white],[x,.421,1.717,.079,.198,.486,white]]),
 solids:[[7.512,7.867,0,.423],[9.817,10.167,0,.423]],
 boxes:[[7.693,.868,.242,.556,'#aea89c',-.034,'caja']],
 numbers:[[10.038,.981,75,.119,'#282e33',null,-.018],[24.802,1.513,'SARATOGA',.119,green,white,.035]],
 bands:[...rail(.31,7.672),...rail(9.993,18.181),...rail(24.072,26.864)],
 clipped:[hedge(.26,7.594,2.51),hedge(10.084,18.102,2.54),hedge(24.054,26.961,2.57)],
 beds:[['#869558',[.371,.358],[7.471,.345],[7.462,6.169],[.374,6.171]]],reserve:10.157}
const back={plot:1074,id:'saratoga-pouet',source:'8y',a:fence,b:start,
 wall:[.304,.206,'#d7c3a9','viejo','#d3c4b4'],entries:[
 gate(8.551,5.928,1.369,green,'tenis',.175,{handle:false,sections:6,pad:[12.584,paving]})],
 clipped:[hedge(.034,5.448,1.464),hedge(11.624,70.071,1.54,.257,.753)],
 palms:[13.562,21.017,29.52,37.354,44.865,53.339,61.637].map((x,i)=>[x,1.144,9.633+(i*5%7)*.538,.901]),
 beams:[[5.211,.604,.712,1.808,.273,.518,'#90928c']],
 parking:[[6.471,3.994,1.134,12.541,1]],
 beds:[[paving,[3.172,1.02],[68.479,1.067],[68.453,4.629],[3.173,5.447]],
 [paving,[1.077,1.102],[14.557,1.135],[14.487,20.796],[1.113,20.773]]],reserve:7.372}
const trees=(lo,n,step,d)=>Array.from({length:n},(_,i)=>[lo+i*step,d,3.897+.166*(i%4),'orchard',.526])
const south={plot:1074,id:'saratoga-hotel',source:'8o',a:corner,b:court,
 wall:[.427,.173,'#ac674f','ladrillo'],top:[1.035,'ovalos','#f4e3b9',1.822],noRim:true,
 piers:posts(.696,65.152,16,.22,1.538,'#c27d5c','#d99677'),
 clipped:[hedge(.225,64.745,1.947,.197,.618)],trees:trees(3.399,17,3.778,.716),
 parking:[[4.733,56.71,1.103,4.371,21,-1.013]],
 beds:[[paving,[1.62,1.012],[64.743,1.053],[64.493,8.931],[1.547,8.029]]],reserve:8.77}
const east={plot:1074,id:'saratoga-casas',source:'8z',a:[-109.7,17.4],b:fence,
 wall:[.306,.157,'#c5ad8b'],top:[1.045,'tenis',green,2.616],noRim:true,
 clipped:[hedge(.075,25.844,1.542)],trees:trees(1.532,7,3.554,1.651),reserve:3.413}
const entry=(u,w,side,legend)=>gate(u,w,.895,white,'calada',.183,{boom:[side,legend],pad:[6.964,paving]})
const hotel={plot:1073,id:'hotel-77',source:'8p',a:corner,b:turn,wall:[.725,.217,white],breeze:[2,.326,.162,white],
 entries:[entry(8.682,3.92,-1,'HOTEL'),entry(15.811,4.076,1,'TRAMONTANA')],
 piers:[6.526,10.84,13.575,18.047].map(u=>[u,.392,3.607,white]),
 tileCaps:[[6.017,11.347,3.657,.723,red,white],[13.091,18.53,3.657,.723,red,white]],
 boxes:[[19.654,.221,.313,.337,'#948982',-.028,'correo'],[20.267,.183,.447,.521,'#ded8c4',-.039,'caja']],
 numbers:[[10.84,1.754,77,.128,white,'#34445c',-.045]],
 specimens:[[1.035,1.924,3.337,'yuca',1.148],[11.634,2.526,4.744,'ciruelo',1.108],
 [12.756,2.877,4.821,'ciruelo',1.388]],
 clipped:[hedge(.389,5.84,1.205),hedge(18.522,24.139,2.102)],climbers:[[.095,5.839,1.129],[18.556,24.125,2.079]],
 beds:[[paving,[.387,1.035],[23.519,1.187],[21.379,8.592],[.224,7.167]]],reserve:8.697}
const divider={plot:1073,id:'hotel-aparcamiento',source:'8p',a:turn,b:[-119.2,38.1],
 wall:[.649,.152,'#e1aa98'],top:[.822,'aspas',white,1.822],noRim:true,
 piers:posts(.288,65.555,16,.213,1.573,'#c87c69','#e59c84'),
 canvas:[[.18,13.153,6,'#90958e',1.546,0,'tenis','#949c99']],
 stiles:[3.745,'#90958e',.046],clipped:[hedge(2.435,57.816,.708,.228,.287)],
 parking:[[4.322,52.17,.77,4.123,19,-1.27]],
 beds:[[paving,[.493,.783],[64.852,.785],[64.464,6.746],[.392,6.858]]],reserve:5.211}
const garden={plot:1073,id:'hotel-jardin',source:'8y',a:divider.b,b:[-91.3,37.1],
 wall:[.617,.166,'#cc856f'],top:[1.029,'aspas',white],noRim:true,
 piers:posts(.13,27.817,7,.241,1.723,'#c57b69','#ec9876'),
 clipped:[hedge(.131,27.761,1.315)],trees:[[7.115,8.418,6.317,'orchard',.789],[15.413,4.808,6.254,'orchard',.711],
 [23.427,10.129,8.153,'pine',.78]],palms:[[9.508,6.659,7.249,.86],[15.117,9.347,10.024,.871],[20.856,8.066,8.487,.806],
 [12.181,16.732,7.461,.866],[4.377,16.534,6.224,.815]],
 specimens:[[9.43,9.563,3.816,'yuca',1.588],[3.336,11.418,4.101,'poda',1.616]],
 umbrellas:[[16.026,13.185,2.553,1.527,white]],seats:[[14.954,12.129,1.49],[17.227,14.012,1.358]],
 solids:[[15.986,16.066,13.143,13.228],[14.163,15.745,11.882,12.517],[16.498,17.955,13.756,14.399]],
 beds:[['#719153',[4.773,5.501],[27.16,4.707],[26.958,17.977],[4.972,17.771]],['#b28b76',[13.446,10.982],[17.844,10.788],[18.225,15.394],[13.288,15.428]]],reserve:17.682}
const elbow=[-116.2,17.1]
const link=[court,elbow].map((a,j)=>({id:'saratoga-fondo-'+j,plot:1074,source:'8y',
 a,b:j?east.a:elbow,wall:[.303,.143,cream],top:[1.183,'tenis',green,2.513],
 clipped:[hedge(.007,j?6.495:1.999,1.79)]}))
export const tapiasCorte77=[saratoga,back,south,east,hotel,divider,garden,...link]
