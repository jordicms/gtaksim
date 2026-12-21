import {runs} from '../parcelasA/lindes.js'
import {bed,leaf,post} from './huecos.js'

const white='#fbfaf5',warm='#f6f1e7',steel='#707788',ink='#5b5e66',nut='#b08268'
const pad='#dfd8cc',zinc='#a69f95',ash='#76756f'
const vent=(u,h)=>[[u,.478,.217,h,null,ash,-.018],[u,.476,.213,h+.004,'cuadricula',white,-.023]]
const meter=(u,h)=>[[u,.538,.536,h,null,zinc,-.027],[u,.482,.48,h+.027,null,'#d7d4cb',-.033]]
const bell=u=>[[u,.078,.147,1.421,null,ink,-.026],[u,.169,.034,1.127,null,ash,-.026]]
const screen=(h,c,plinth=.223,pattern='lamasBlancas')=>({
 wall:[plinth,.213,white],top:[h-plinth,pattern,c,2.489],noRim:true
})
const shutter=(u,w,c,d,p,pattern='lamasBlancas',h=1.914)=>leaf(u,w,h,c,pattern,{
 head:true,recess:d,back:c===white?'#ada699':'#36363b',pad:[p,pad],handle:w<2,single:true,repeat:pattern==='nervios'?2:1
})
const east=[-624,153.6],joint=[-632.6,150.7],west=[-639.1,148.2]
const startE=[-592.4,159.4],startF=[-571.1,160.1],startG=[-549.3,159.1]
const common=(plot,source,a,b,h=1.963,paint=warm,name)=>({
 id:'paseo-linde-'+plot+(name||''),plot,source,a,b,wall:[h,.162,paint]
})

export const lamasPaseo=[
 // Perpendicular to the garden path. The smaller door sits nearly
 // half a metre behind the white surround. The fence changes direction
 // before the long leaf under the flat canopy.
 {id:'paseo-nogal',plot:5696,source:'42bs',a:east,b:joint,
   ...screen(1.813,nut,.757),piers:[post(.108,.216,1.84,white)],
   entries:[leaf(6.831,1.116,1.931,'#694631','lisa',{recess:.538,cheeks:2.127,
     canopy:[white,1.531,2.051,.647],pad:[5.114,pad]})],
   beams:[6.165,7.497].map(u=>[u,.222,1.008,2.228,.112,.243,white]),
   reserve:[east,west,[-647.8,179.1],[-631.3,179.8]],
   beds:[bed('#729046',.162,8.898,.302,4.891),bed(pad,5.967,8.57,.412,5.082)],
   fans:[[3.872,2.602,3.168,.524]]},
 {id:'paseo-cochera-nogal',plot:5696,source:'42bq',a:joint,b:west,
   ...screen(1.813,nut,.757),barePiers:true,piers:[post(6.416,1.092,1.833,white)],
   entries:[leaf(4.092,3.556,1.802,nut,'lamasBlancas',{single:true,repeat:1,back:'#654738',recess:.109,
     pad:[8.512,pad],handle:false})],
   panels:[...meter(6.42,.64),[6.456,.417,.352,.173,'alambre','#4a453e',-.029]],
   beds:[bed(pad,1.533,6.759,.219,8.726)],trees:[[4.591,10.346,2.318,'cypress',.588]]},
 common(5696,'42bh',west,[-647.8,179.1],1.61,'#d1c7b5'),
 common(5701,'42bb',[-631.3,179.8],east,1.85,'#d9cdbd'),
 common(5701,'42bb',[-647.8,179.1],[-618.1,180.2],1.641,'#dccdb4','-fondo'),

 // 120 E and 120 F face the same way, but only the latter has a dark
 // lintel spanning both leaves. Leave the low cabinets on the E side.
 ...runs('paseo-e',5702,'42bi',startE,[-609.3,157.3],[
   [9.581,{...screen(1.873,white,.202),
     reserve:[startE,[-609.3,157.3],[-613.7,180.3],[-593.4,181.3]],
     beds:[['#7fa250',[.267,.237],[9.425,.247],[8.195,17.245],[1.458,19.372]],
       bed(pad,3.583,9.331,4.748,11.346)],fans:[[4.296,2.284,3.669,.475],[2.194,3.722,2.731,.403]]}],
   [12.042,{wall:[1.893,.278,warm],panels:[...meter(1.078,.727),...meter(1.078,.167),...bell(2.139)]}],
   [13.135,{wall:[1.915,.267,warm],
     entries:[leaf(.544,1.088,1.872,white,'lamasBlancas',{back:'#aba497',recess:.268,pad:[5.052,pad]})]}],
   [0,{wall:[2.194,.302,white],
     entries:[shutter(1.971,3.348,white,.275,1.379)],
     beds:[[pad,[-1.147,.177],[3.871,.177],[4.836,15.577],[2.087,15.719],[1.579,9.099],
       [1.207,5.048],[-1.147,4.545]]]}]]),
 // Where a garage sits on the party line it already IS the wall.
 common(5702,'42bb',[-609.3,157.3],[-611,166.1],1.683),
 common(5702,'42bb',[-612.3,172.8],[-613.7,180.3],1.78,warm,'-jardin'),
 ...runs('paseo-f',5703,'42br',startF,startE,[
   [1.357,{wall:[1.998,.311,white],panels:[...meter(.442,.581),...vent(.988,.288)]}],
   [15.158,{...screen(1.998,steel,.212),reserve:[startF,startE,[-593.4,181.3],[-571,182]],
     beds:[bed('#679848',-1.159,12.886,.216,19.974),bed(pad,5.236,8.791,4.897,14.831)],
     trees:[[1.668,1.904,2.812,'copa',.921],[4.074,2.09,3.041,'copa',.91],
       [6.199,2.154,2.816,'copa',.988],[10.913,2.14,2.957,'copa',.951]]}],
   [0,{wall:[2.245,.294,ink],entries:[shutter(.71,1.052,ink,.178,6.327),
       shutter(3.548,3.863,ink,.193,10.871)],
     piers:[post(.086,.172,2.239,white)],
     panels:[[1.421,.073,.146,1.373,null,zinc,-.018],[1.389,.127,.046,1.287,null,ash,-.022]],
     beds:[bed(pad,.073,5.954,.247,10.391)]}]]),
 common(5703,'42br',startE,[-592.9,170.1],1.889,white),
 common(5703,'42br',[-593.2,176.7],[-593.4,181.3],1.943,white,'-jardin'),

 // Dated cadastral photos supersede the wire fences in the 2022 panos.
 ...runs('paseo-g',5704,'F5704',startG,startF,[
   [14.748,{...screen(1.916,'#efeee6',.907),
     reserve:[startG,startF,[-571,182],[-549.4,182.6]],
     beds:[bed('#749854',.168,13.933,.197,18.954),bed(pad,5.226,9.382,4.26,14.115)]}],
   [0,{wall:[2.167,.289,white],entries:[shutter(.729,1.064,white,.161,6.014),
       shutter(3.637,3.916,white,.179,9.454)],
     panels:[...vent(5.914,.618),...meter(6.599,1.072),...meter(6.599,.541)],
     beds:[bed(pad,.119,6.971,.193,9.697)]}]]),
 {...common(5704,'42bc',startF,[-571.1,169.3],1.164,white),
   top:[.801,'brezo','#44775b',1.527],noRim:true},
 common(5704,'F5704',[-570.9,175.9],[-571,182],1.825,white,'-jardin'),
 {id:'paseo-antracita',plot:5705,source:'F5705',a:[-532.8,157.7],b:startG,
   ...screen(2.054,steel,.796,'nervios'),
   entries:[leaf(9.934,1.116,2.039,ink,'lisa',{pad:[7.572,pad],recess:.166}),
     leaf(14.029,3.808,2.039,steel,'nervios',{single:true,handle:false,pad:[1.487,pad],recess:.129})],
   reserve:[[-532.8,157.7],startG,[-549.4,182.6],[-533.3,183.4]],
   beds:[bed('#759049',.176,8.716,.217,14.53),bed(pad,8.931,11.673,.342,14.428),
     [pad,[11.841,.243],[16.273,.229],[18.024,20.249],[15.418,20.629],[14.245,7.219],[12.23,1.389]]]},
 common(5705,'F5705',startG,[-549.3,174.3],1.986,white),
 common(5705,'F5705',[-549.2,179.9],[-549.4,182.6],1.966,white,'-jardin')
]
