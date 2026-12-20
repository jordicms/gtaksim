import {gate,posts,runs} from './lindes.js'

// C. La Corte. The first 12 m are the run-out of the white wall and
// fenced court, followed by two gates with dark leaves and stone balls.
const white='#fbf8eb',cap='#b4a58c',cream='#f2e7cb',iron='#363332',turf='#89a35b',park='#a8a39c'
const wire='#637475',plot=1079
const hedge=(l,r,h,d=.239,t=.752)=>[l,r,d,h,t,.172,'#a4b97d']
const stone={wall:[.804,.214,'#796c61','tosca',cap],bond:1.04,top:[.467,'aspaDoble',cream,.469],
 pierFinish:'tosca',noRim:true,reserve:2.259}
const post=(u,capstone=false)=>[u,capstone?.322:.248,capstone?1.586:1.316,'#827567',cap,capstone?'bola':null]
const door=(u,w)=>gate(u,w,1.527,iron,'calada',.125,{
 iron:'rombo',bow:.186,apron:[.511,iron],pad:[5.54,park]})
const near=[-184.9,34.9],joint=[-187.1,52.2],bend=[-193,96.5],lamp=[-194.1,102.7],end=[-202,144.7]
const court=runs('cancha-79',plot,'8n',near,joint,[
 [5.401,{wall:[.661,.181,white],top:[2.475,'tenis',wire,2.669],stiles:[2.674,wire,.051],
  noRim:true,reserve:3.75}],
 [11.871,{wall:[.807,.197,white],top:[.376,'aspas',white,.29],
  entries:[gate(2.239,1.136,1.192,'#242b32','lisa',.133,{pad:[3.146,park]})],
  piers:[[1.545,.24,1.203,white],[2.943,.24,1.203,white]],reserve:3.618}],
 [null,{...stone,source:'8bw',entries:[door(3.393,1.093)],
   piers:[post(.123),post(2.68,true),post(4.102,true)],
   trees:[[1.473,4.244,10.367,'orchard',.433],[4.49,13.379,10.241,'orchard',.411]],
   clipped:[hedge(4.302,5.578,1.408)],beds:[[park,[.196,.779],[5.574,.805],[5.538,26.485],[.088,30.683]]],reserve:5.971}]
])
const garden={...stone,plot,id:'jardin-79',source:'8be',a:joint,b:bend,
 piers:posts(2.941,42.841,10,.259,1.315,'#77685b',cap),clipped:[hedge(.007,44.733,1.511)],
 trees:[[7.931,9.852,8.514,'orchard',.637],[12.156,3.519,7.017,'orchard',.669],
  [17.443,17.355,6.611,'orchard',.682],[24.452,7.716,7.963,'orchard',.621],
  [27.162,13.648,5.223,'orchard',.578],[29.216,3.162,5.683,'orchard',.619],
  [36.518,7.636,7.096,'orchard',.562],[39.812,1.738,4.892,'orchard',.7]],
 specimens:[[31.373,1.94,3.214,'poda',1.856],[34.215,2.234,3.117,'poda',1.636]],
 seats:[[21.184,7.212,1.727],[23.365,7.212,1.727]],slide:[16.047,5.326,1.663],
 solids:[[20.262,24.251,6.969,7.643],[15.619,16.56,4.995,5.762]],
 beds:[[park,[.008,.384],[5.378,.4],[12.717,22.932],[12.268,36.505],[.186,29.223]],
  [turf,[5.378,.4],[44.459,.726],[32.642,29.722],[12.717,22.932]]],reserve:19.883}
const bendWall={...stone,plot,id:'giro-79',source:'8bv',a:bend,b:lamp,
 piers:[post(2.18),post(5.979)],clipped:[hedge(.016,6.272,1.403)],
 trees:[[3.26,1.914,3.759,'orchard',.576]]}
const crossing={...stone,plot,id:'portillo-79',source:'8bu',a:lamp,b:end,
 entries:[door(8.149,1.146)],
 piers:[post(3.554),post(7.409,true),post(8.889,true),...posts(12.729,38.379,6,.267,1.322,'#827568',cap),
  [42.532,.381,1.328,'#807162',cap]],
 clipped:[hedge(.009,7.373,1.416),hedge(9.068,42.691,1.437)],
 specimens:[[2.739,1.91,3.862,'poda',1.655],[33.493,3.864,3.552,'poda',1.893]],
 beds:[[park,[.309,.329],[16.058,.351],[18.919,10.662],[.214,28.486]],
  [turf,[17.142,.629],[42.185,.628],[39.938,7.498],[16.807,6.136]]],reserve:6.93}

// Pink oleanders turn with the rambla. The upper screen is mostly
// hidden by vegetation until the low white stretch towards the plaza.
const turn=[end,[-197,143.1],[-148.7,127],[-136.4,121.9],[-128.8,118.7],
 [-120.1,115.1],[-110.3,111.8],[-102.5,109],[-95.7,106.8],[-86.4,104.5]]
const green=turn.slice(1).map((b,j)=>{
 const a=turn[j],l=Math.hypot(b[0]-a[0],b[1]-a[1])
 return {plot,id:'adelfas-79-'+j,source:j<1?'8by':j<3?'8bj':'8bk',a,b,wall:[.331,.192,cream],
  top:[1.126,'tenis',wire,1.558],clipped:[hedge(.001,l,1.866+.074*(j%3),.119,1.149)],
  vines:j===1?[[3.669,15.976,1.868,'#c95371',.42],[25.312,34.029,1.953,'#d26890',.193],[39.648,46.116,1.885,'#be5671',.281]]:
   j%3===0?[[.087,l,1.892,'#ca677b',.454]]:[],
  trees:j===4?[[1.736,6.367,5.414,'orchard',.638]]:[],
  beds:j===1?[[turf,[.246,.242],[50.509,.303],[43.298,3.533],[8.156,8.914]]]:[],reserve:3.765}
})
const seawards=[turn.at(-1),[-79.2,102.3],[-73.6,100.5],[-67.6,98.6],[-57.2,98],[-51.8,97.7]]
const cheeks=seawards.slice(1).map((b,j)=>{
 const a=seawards[j],l=Math.hypot(b[0]-a[0],b[1]-a[1])
 const hut=j===2||j===3
 return {plot,id:'tapia-79-'+j,source:'8bm',a,b,wall:[.861,.21,white,null,'#cfbca0'],
  clipped:hut?[hedge(.025,l-.149,1.214,.284,.754)]:null,
  beams:hut?[[2.154,3.487,.853,1.395,.356,.413,white],[2.154,3.621,1.593,.093,.341,.51,'#aa5541']]:[],
  solids:hut?[[.41,3.897,.132,.583]]:[],reserve:2.089}
})

// From the beach. The vehicle gate aligns with the driveway south of the
// lawn in the ortho. The pedestrian leaf sits behind the dark stonework.
const brick='#ae5d45',flint='#625a59',frame='#e2d9c8'
const gardenWall={wall:[.377,.215,brick,'ladrillo'],top:[.478,'aspaDoble',white,.455],
 plinth:[.139,white],noRim:true}
const postRed=(l,r,n)=>posts(l,r,n,.329,.924,brick,white)
const gatepost=u=>[u,.296,1.552,'#645955',frame]
const entrances=runs('paseo-79',plot,'8ca',seawards.at(-1),[-40.9,59.9],[
 [7.785,{...gardenWall,piers:postRed(.179,7.596,2),reserve:.831}],
 [17.482,{wall:[1.324,.243,flint,'tosca',frame],bond:1.074,pierFinish:'tosca',
   piers:[gatepost(.998),gatepost(5.443),gatepost(7.451),gatepost(9.542)],
   entries:[gate(3.223,4.099,1.397,'#514745','calada',.257,{
     iron:'tablas',laths:[.258,.112,.088],apron:[.296,'#4e4540'],handle:false,pad:[13.468,park]}),
    gate(8.497,1.767,1.239,'#59493c','calada',1.117,{iron:'varillas',pad:[8.361,park],returns:['tosca',flint,.187,1.246]})],
   boxes:[[6.441,.668,1.009,.522,'#d4c9b9',-.019,'caja'],[5.311,1.032,.172,.284,'#874336',-.021,'caja']],
   parking:[[.211,6.875,4.227,4.428,3,0,'#e1d7c1']],
   beds:[[park,[-6.943,.268],[7.363,.247],[3.457,20.818],[-1.046,20.022]]],reserve:10.571}],
 [22.208,{wall:[.497,.256,'#c7ab8e','tosca',cream],bond:1.051,clipped:[hedge(.044,4.713,1.163,.165,1.224)],
  trees:[[2.284,3.271,6.473,'orchard',.617]],reserve:4.063}],
 [null,{...gardenWall,source:'8bo',piers:postRed(.152,16.963,5),rooted:true,
   clipped:[hedge(.317,15.731,1.094)],vines:[[6.353,9.029,1.084,'#c35066',.379],[12.049,14.315,1.097,'#cf5358',.344]],
   trees:[[1.121,4.005,6.38,'orchard',.551],[4.249,3.875,5.696,'orchard',.525],
    [3.268,21.955,4.087,'orchard',.58],[1.719,9.241,4.035,'orchard',.484]],
   specimens:[[2.571,5.76,3.557,'copa',1.681],[12.439,9.044,2.184,'poda',1.247],
    [7.814,14.479,2.972,'poda',1.453],[9.324,14.133,3.816,'poda',1.273]],
   beds:[[turf,[-6.007,.337],[16.273,.322],[15.548,4.341],[1.636,35.655],[-12.751,30.765]]],reserve:17.088}]
])
// The big canopies are set back at the corner by the pool, not on the
// pavement. The three outer edges of the court can be seen over the hedge.
const lawn={plot,id:'cesped-79',source:'8cb',a:[-83.4,88.6],b:[-48.7,85.3],
 wall:[0,.081],trees:[[7.131,8.489,10.441,'orchard',.83],[10.911,7.362,8.818,'orchard',.728],
 [17.967,15.87,4.967,'orchard',.517],[2.614,18.103,4.488,'orchard',.564]],
 palms:[[2.268,5.637,11.629,.942],[3.589,6.598,7.313,.794]],
 beds:[[turf,[.211,.426],[18.598,1.236],[23.169,3.825],[19.132,18.359],[.497,18.518]]],
 clipped:[hedge(.556,17.114,1.156,.681,.83)],reserve:18.481}
const courtNet=[[-147.7,84.7],[-145,98.6],[-114.7,92.6],[-117.4,78.7]]
const tennis=courtNet.map((a,j)=>({plot,id:'tenis-79-'+j,source:'8bk',
 a,b:courtNet[(j+1)%4],wall:[.217,.107,'#b1aa94'],top:[2.596,'tenis',wire,2.447],
 stiles:[2.483,wire,.055],clipped:j===1||j===3?[hedge(.698,27.338,1.13,-1.019,.931)]:[],
 trees:j===1?[[9.124,-1.711,5.456,'orchard',.764],[21.953,-1.989,6.953,'orchard',.725]]:[]})).filter((_,j)=>j!==2)
export const lindesParque=[lawn,...tennis,...court,garden,bendWall,crossing,...green,...cheeks,...entrances]
