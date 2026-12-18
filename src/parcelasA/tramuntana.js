// The last corner on Torre Sant Vicent before Tramuntana. Both sides
// of the curved white kerb of the hedge belong to the same house.
// The two separate gates face Torre, with no opening from Tramuntana.
const chalk='#fffdf8',red='#8f554b',brown='#70433b',plate='#7b6a58'
const leaf={leaf:'liston',h:1.415,c:red,back:brown,strut:'#63332e',iron:'lira',single:true}
const low=[.441,.267,chalk,'viejo']
const bend=[[-549.7,-68.8],[-550.1,-70.5],[-550.5,-71.3],[-551.1,-72],[-552.1,-72.9],[-553.2,-73.4],[-553.8,-73.6]]
const clipped=(l,r,h=2.172)=>[l,r,.129,h,1.08,.354]
const pillar=(u,w,h=1.712)=>[u,w,h,chalk,plate]
const fence=[.778,.247,'#fff0d9','tosca']
const masonry={wall:fence,top:[.558,'balaustre',chalk,1.007],pierFinish:'tosca'}
const post=(u,w,h)=>[u,w,h,'#fff2dc']
const green={leaf:'simple',c:'#84ac76',back:'#60835e',strut:'#9bb475',h:1.878,recess:.476,iron:'lazos',
 crest:['tijera','#3c5a37',.429],single:true}
const arched={leaf:'liston',c:'#999590',back:'#6b6764',strut:'#4d4946',iron:'abanico',h:1.594,bow:.381,recess:.27}
const planks={leaf:'liston',c:'#494a50',back:'#393b40',strut:'#65666b',iron:'escalones',recess:.398,bow:.211,h:1.746}
export const tramuntana=[
 {id:'torre-araucaria',plot:5880,a:bend.at(-1),b:[-594,-75.7],source:'4ar',wall:low,reserve:28.2,
   entries:[{...leaf,u:19.596,w:3.036,recess:.599,pad:[8.714,'#b49579',0,'ceramica'],drain:.34},
     {...leaf,u:22.225,w:1.034,recess:.578,pad:[7.845,'#d7b490',.071,'ceramica']}],
   piers:[pillar(17.825,.506),pillar(21.411,.594),pillar(22.981,.478)],
   panels:[[21.411,.437,.193,1.374,'galon',chalk,-.039],[22.981,.179,.137,1.392,'chapa','#6da3a0',-.021]],
   boxes:[[14.502,.373,.379,.319,'#5d523e',-.029,'rejilla']],
   clipped:[clipped(.006,14.823,2.24),clipped(23.198,40.198,2.088),[23.39,24.26,1.113,2.423,5.51],
     [16.738,17.713,1.191,1.978,6.677]],
   canvas:[[14.818,17.606,2,'#275048',1.168,.017,'brezo','#504d49']],
   araucarias:[[10.685,4.173,14.82,3.951]],palms:[[8.413,4.862,5.087,.817],[6.106,7.372,8.514,.414]],
   trees:[[2.517,2.346,4.284,'orchard',.679],[9.101,20.894,4.619,'orchard',.762],
     [11.241,19.386,3.71,'scrub',.598],[12.697,22.621,4.617,'orchard',.516],
     [17.343,8.86,3.71,'orchard',.878],[24.29,5.991,3.894,'orchard',.64],
     [36.59,6.29,3.435,'orchard',.678],[38.067,3.982,4.469,'scrub',.684]],
   // White screen with a pink top, set back next to the drive.
   bands:[[14.154,14.864,.401,.419,chalk],[11.853,16.56,-.291,2.146,chalk,2.537,.22],
     [11.853,16.56,1.855,.128,'#d79889',2.532,.24]],
   solids:[[11.853,16.56,2.537,2.757],[21.035,22.276,4.581,10.431]],
   beds:[['#7c9f55',[.028,.138],[39.96,.14],[38.029,23.507],[9.7,28.873],[9.015,21.387],[-3.201,20.67],[-3.228,5.624]],
     ['#e7d8b8',[-3.346,6.811],[3.281,6.717],[6.485,28.41],[-3.091,28.823]],
     ['#a49878',[18.011,1.72],[22.744,1.72],[22.261,10.168],[17.375,10.191]]]},
 ...bend.slice(1).map((b,j)=>{
   const a=bend[j],l=Math.hypot(b[0]-a[0],b[1]-a[1])
   return {id:'tramuntana-giro-'+j,a,b,plot:5880,source:'4at',wall:low,clipped:[clipped(0,l)]}
 }),
 {id:'tramuntana-seto',a:[-549,-44.9],b:bend[0],plot:5880,source:'4au',wall:low,reserve:4.226,
   clipped:[clipped(0,8.747,2.293),clipped(8.745,18.918,2.191),[18.903,19.291,.12,2.166,1.06,.362,'#ce885a'],clipped(19.28,23.932)],
   bands:[[2.967,3.644,.38,.236,chalk]],boxes:[1.991,4.146,19.779].map(u=>[u,.148,.066,.073,'#473c30']),
   trees:[[1.643,1.816,4.153,'scrub',.812],[21.035,3.029,4.017,'orchard',.827]]},
 // No. 2 has green glazing and stone jambs under a continuous short
 // roof. The opening to the left is lower, but the ironwork goes up
 // to the same head on both sides.
 {...masonry,id:'tramuntana-teja',plot:5905,source:'4aw',a:[-548.3,-22.4],b:[-549,-44.9],reserve:18.348,
   piers:[post(.228,.454,1.462),post(6.875,.394,1.396),post(13.762,.484,1.411),
     post(15.181,.612,2.259),post(17.105,.89,2.259),post(20.818,.513,2.259),post(22.256,.414,1.517)],
   tileCaps:[[14.761,21.331,2.396,1.003,'#939556']],
   entries:[{...green,u:16.0735,w:1.173,pad:[5.473,'#d5bb94',.081,'ceramica']},
     {...green,u:19.05575,w:3.0115,pad:[14.583,'#d6c4ac',0,'ceramica']}],
   boxes:[[17.106,1.33,.219,.055,'#615043'],[17.294,1.689,.122,.151,'#a5a18e']],
   hedges:[[1.294,7.943,1.362,2.393,1.262],[8.156,14.837,1.531,2.594,1.177],[21.231,22.242,1.273,2.717,.878]],
   vines:[[.289,5.163,2.22,'#bb448f',1.503],[5.01,10.862,2.071,'#608143',.967],
     [10.584,14.741,2.411,'#689345',1.291],[21.157,22.33,2.567,'#7f9445',1.13]],
   trees:[[1.393,1.07,3.382,'scrub',.759],[4.326,.907,3.901,'scrub',.768],
     [7.174,.932,3.373,'scrub',.758],[10.577,1.237,3.311,'scrub',.834],
     [13.464,1.262,3.447,'scrub',.619],[21.886,2.056,4.462,'scrub',.483],
     [12.783,9.662,3.1,'orchard',.653],[4.632,15.224,2.902,'orchard',.673]],
   palms:[[19.834,7.881,9.167,.594],[20.118,12.936,4.539,.994],[20.522,14.596,5.981,.74]],
   beds:[['#d5ba95',[.16,.41],[22.219,.239],[21.886,18.432],[.178,18.632]],
     ['#779055',[.12,.298],[15.354,.28],[14.508,2.479],[.523,2.431]],
     ['#e9d8bd',[1.041,2.94],[9.401,3.031],[9.287,15.472],[1.157,15.829]]]},
 {...masonry,id:'tramuntana-radios',plot:5906,a:[-547.7,-4.9],b:[-548.3,-22.4],source:'4ax',reserve:16.857,
   piers:[post(6.286,.403,1.418),post(12.558,.452,1.624),post(14.274,.761,1.613),post(17.246,.427,1.671)],
   entries:[{...arched,u:13.33875,w:1.1095,pad:[4.801,'#cca580',.123,'ceramica']},
     {...arched,u:15.842,w:2.375,pad:[19.063,'#ac8d74',.012,'ceramica'],handle:false}],
   boxes:[[17.233,.557,.33,.235,'#9b9686'],[17.206,1.024,.226,.275,'#9a9488',-.032,'galon'],[15.689,1.027,.289,.344,'#66625d',.149]],
   clipped:[[.014,12.612,.185,2.219,.927,1.196],[14.211,14.532,.736,1.226,12.414,-.13]],
   vines:[[.092,4.185,2.217,'#aa4e3d',1.087],[3.511,8.219,2.056,'#708e4e',.962],[7.013,9.51,2.212,'#eef4dc',.389],
     [9.47,12.322,2.222,'#5e863c',1.103]],
   trees:[[2.75,10.491,3.375,'orchard',.736],[10.412,3.112,4.387,'orchard',.582],
     [12.538,4.784,6.451,'cypress',.955],[12.825,5.927,6.764,'cypress',.827],
     [11.486,6.986,4.516,'scrub',.797],[6.721,10.137,3.672,'orchard',.915]],
   beds:[['#a78170',[.094,.36],[17.473,.36],[17.218,39.789],[14.633,37.993],[14.138,14.423],[.084,14.632]],
     ['#709154',[.131,.22],[12.922,.25],[9.688,7.835],[.189,7.612]],
     ['#e0cda6',[.179,.851],[10.271,1.031],[10.18,7.727],[.271,7.732]]]},
 // Return to the next existing CP vertex (Z=4.6) to finish the
 // balustrade at the pier rather than at the edge of the gate.
 {...masonry,id:'tramuntana-empalme',plot:5907,source:'4az',a:[-547.54044,4.6],b:[-547.64372,.82],
   clipped:[[.014,3.773,.159,2.703,.785,1.273]],
   piers:[post(.198,.393,1.397)]},
 {...masonry,id:'tramuntana-lamas',plot:5907,source:'4az',a:[-547.64372,.82],b:[-547.7,-4.9],reserve:11.916,
   piers:[post(.213,.426,1.952),post(1.944,.887,1.947),post(5.464,.508,1.962)],
   entries:[{...planks,u:.963,w:1.074,pad:[4.246,'#bb9374',.16]},
     {...planks,u:3.79875,w:2.8225,pad:[12.82,'#a89887']}],
   boxes:[[2.041,1.174,.34,.047,'#7d6a54']],palms:[[1.842,1.971,8.836,.599],[1.698,7.123,4.182,.918]],
   trees:[[.185,4.782,3.827,'orchard',.641]]}
]
