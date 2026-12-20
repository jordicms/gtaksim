import {gate,runs} from './lindes.js'

const white='#fbfbfa',bar='#b6b9b9',paving='#d2c2ad',light='#9f998e',dark='#786f67'
const stone='#ddc49e',metal='#5c654f'
const sill=[.453,.213,stone,'tosca','#957b67']
const pier=u=>[u,.398,1.077,stone,'#937662','farolMarfil']
const garden={plot:1139,wall:sill,pierFinish:'tosca',reserve:4.216}
const upright=(u,w,h,c,step,thick,more)=>gate(u,w,h,c,'calada',.116,
  {iron:'tablas',laths:[step,thick,.151,w>3],...more})
const hedge=(l,r,h=1.331,d=.112,w=.669)=>[l,r,d,h,w,.257,'#a6bd83']
const curve=[[-169.4,-54.4],[-170.5,-54.1],[-171.4,-53.7],[-172.1,-53.2],[-172.7,-52.8],
 [-173.3,-52.2],[-173.7,-51.6],[-174.1,-50.9]]
const artola={...garden,id:'repos-torre',source:'7bz',a:[-147.1,-52.8],b:curve[0],
 wall:[.584,.217,stone,'tosca','#a38b73'],piers:[pier(3.193),pier(5.632)],
 entries:[upright(4.413,2.035,1.343,white,.135,.102,{pad:[11.283,paving]})],
 numbers:[[3.193,.875,5,.099,white,'#315787',-.048]],
 clipped:[hedge(.021,2.963,1.583),hedge(5.872,22.37),hedge(6.359,16.928,.925,5.347,.552)],
 trees:[[15.621,3.717,7.223,'orchard',.661]],
 specimens:[[1.189,6.382,3.516,'candelabro',1.092],[9.727,2.477,1.459,'yuca',.841],
 [13.274,3.108,1.581,'poda',1.236]],
 beds:[['#8aa251',[0,.241],[2.943,.241],[2.899,9.533],[0,9.54]],
 ['#92a867',[5.75,.259],[21.183,.259],[21.173,5.814],[5.75,5.814]]],reserve:14.812}
const pool={...garden,id:'repos-rosal',source:'7ca',a:[-108.8,-50.6],b:artola.a,
 wall:artola.wall,top:[.781,'tenis',metal,1.632],stiles:[2.829,metal,.032],noRim:true,
 palms:[[24.305,8.666,9.441,.845],[26.632,8.985,10.297,.858]],
 trees:[[32.172,6.372,5.546,'orchard',.823]],
 specimens:[[5.964,1.931,3.663,'ramas',1.618],[15.027,1.858,3.813,'ramas',1.553],
  [21.129,1.8,3.751,'ramas',1.763]],
 climbers:[[.188,1.817,1.355],[4.592,5.549,1.522],[12.752,14.116,1.086],
 [17.552,18.963,1.371],[21.128,22.189,1.162],[26.416,27.427,1.177],[34.103,36.131,1.043]],
 hedges:[[1.017,36.492,.58,.823,.335]],
 beds:[['#90ac65',[.402,.241],[37.991,.217],[38.066,20.981],[.402,20.808]]],reserve:22}
const corner=curve.slice(1).map((b,j)=>{
 const a=curve[j],length=Math.hypot(b[0]-a[0],b[1]-a[1])
 return {...garden,id:'repos-curva-'+j,a,b,source:'7by',clipped:[hedge(-.081,length+.08)]}
})
const corte={...garden,id:'repos-corte',source:'7bv',a:curve.at(-1),b:[-177.3,-20.6],
 piers:[pier(24.213),pier(28.432)],clipped:[hedge(.012,23.991,1.41),hedge(28.66,30.429,1.547)],
 entries:[upright(26.321,3.808,1.122,white,.146,.039,
 {recess:1.824,returns:['viejo',white,.241,.888],pad:[6.596,paving]})],
 beams:[[22.432,.064,1.42,1.148,.326,.065,dark],[22.432,1.579,1.907,.65,.34,.087,'#293959']],
 numbers:[[22.432,2.009,'APARTAMENTOS',.125,'#244061',white,.264],
 [22.432,1.701,'BON REPOS',.155,'#244061',white,.264]],
 palms:[[29.043,1.302,3.692,.573]],reserve:7.141}
const pouet={...garden,id:'repos-pouet',source:'7bq',a:corte.b,b:[-110.3,-14.1],
 wall:[.398,.199,'#ccbaa2','tosca','#9e8c74'],top:[.988,'tenis',metal,2.038],noRim:true,
 hedges:[[.235,66.774,.521,1.493,.921]],clipped:[hedge(.025,67.315,1.342,.126,.491)],
 // The canopy follows the inside of the eastern dividing wall.
 canopies:[{points:[[60.991,.879],[66.54,.901],[66.296,10.048],[60.63,10.082]],
 n:2,top:2.552,tilt:.347,metal:'#9d9482',colour:'#c8bbad'}],
 parking:[[34.152,26.421,1.103,4.677,10,.313]],
 beds:[[paving,[.984,1.052],[66.692,.958],[66.335,10.475],[11.371,7.173],[1.381,6.016]]],reserve:7.899}
const hedgeLine=(id,a,b,h,w)=>({id:'repos-seto-'+id,source:'7bz',plot:1139,a,b,
 wall:[0,.09],clipped:[hedge(.031,Math.hypot(b[0]-a[0],b[1]-a[1]),h,.078,w)]})
const fence=(id,a,b,entry)=>({id:'repos-malla-'+id,source:'7ca',plot:1139,a,b,wall:[.093,.079,'#c7c1af'],
 top:[1.087,'tenis','#3f6752',2],stiles:[2.631,'#416852',.04],entries:entry})
const nw=[-123.482,-45.716],ne=[-111.047,-44.876],sw=[-124.173,-28.928],se=[-111.702,-28.046]
const roses=[fence(1,nw,ne),fence(2,ne,se),fence(3,se,sw),
 fence(4,sw,nw,[gate(5.333,1.448,1.031,metal)])]

// The dark plinth runs continuously. Its infill changes twice, first
// from vertical bars to the flowering hedge and then to privacy slats.
const tile=[.903,.187,dark,null,'#918d86'],leafHeight=2.037
const joint=(l,r,h)=>[l,r,h,.017,'#cac1b7',-.017,.022]
const joints=(l,r,full=false)=>(full?[.461,.878,1.314,1.763]:[.461,.878]).map(h=>joint(l,r,h))
const bars=(l,r)=>[[l,r,.927,1.129,Math.round((r-l)/.164),bar,.078,.099]]
const rail=(l,r)=>[l,r,1.992,.052,bar,.032,.106]
const plate=(u,name)=>[u,1.543,name,.128,light,null,-.032]
const mailbox=u=>[u,1.018,.271,.334,bar,-.071,'correo']
const pad=[5.087,paving]
const passage=runs('repos-tres',1140,'7cc',[-76.099,-48.421],[-108.8,-50.6],[
 [2.598,{source:'7cd',wall:[2.071,.223,dark],bands:[...joints(0,.841,true),...joints(1.852,2.598,true)],
   entries:[upright(1.346,1.011,leafHeight,bar,.196,.087,{pad})],numbers:[plate(.396,'3A')],
   boxes:[mailbox(.401),[2.209,1.766,.227,.122,white]]}],
 [7.109,{source:'7cd',wall:tile,slats:bars(0,4.511),bands:[rail(0,4.511),...joints(0,4.511)],
   boxes:[[4.171,.318,.31,.397,bar]],hedges:[[.58,4.292,1.043,1.151,1.078]]}],
 [10.231,{wall:tile,slats:bars(0,3.122),bands:[rail(0,3.122),...joints(0,3.122)],
   clipped:[hedge(.05,3.164,2.127,.18,.907)],climbers:[[.112,3.086,1.972]],
   hedges:[[.181,3.075,.121,2.224,.627]],boxes:[[.548,.338,.29,.422,bar]]}],
 [18.861,{wall:[2.095,.217,dark],
   entries:[upright(1.135,.972,leafHeight,bar,.178,.077,{pad}),
    upright(4.403,3.56,2.069,bar,.17,.073,{pad:[21.564,'#dbd5c9']}),
    upright(7.481,.982,leafHeight,bar,.162,.083,{pad})],
   bands:[...joints(0,.649,true),...joints(1.621,2.623,true),...joints(6.183,6.99,true),...joints(7.972,8.63,true)],
   boxes:[mailbox(1.939),mailbox(6.641)],numbers:[plate(1.937,'3B'),plate(6.553,'3C')]}],
 [24.895,{source:'7cf',wall:tile,bands:[...joints(0,6.034),rail(0,6.034)],slats:bars(0,6.034),
   boxes:[[4.923,.324,.265,.345,bar]],hedges:[[.353,5.112,1.146,1.347,1.23]]}],
 [30.297,{source:'7ce',wall:tile,louvres:[.936,1.104,13,white,'#cfceca',2.147],
   bands:joints(0,5.402),boxes:[[.204,.33,.298,.352,white]]}],
 [0,{source:'7cb',wall:[2.094,.227,dark],bands:[...joints(0,.618,true),...joints(1.584,2.476,true)],
   entries:[gate(1.101,.966,2.069,white,'lisa',.117,{pad,pull:[.33,light,1.034,.215]})],
   boxes:[mailbox(.216),[2.177,.004,.451,1.881,white,-.053,'caja'],[1.771,1.202,.286,.112,light]],
   numbers:[plate(1.787,'3D')]}]
])
export const tapiasRepos=[
 artola,pool,...corner,corte,pouet,...roses,
 hedgeLine(1,[-150.094,-51.826],[-150.854,-41.143],1.496,.581),
 hedgeLine(2,[-153.558,-52.237],[-154.093,-45.181],1.03,.638),
 ...passage.map(row=>({...row,reserve:6.293}))
]
