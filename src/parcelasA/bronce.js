// The corner alone uses bronze louvres. Its one street entrance is on
// Torre Sant Vicent. The iron drive next to it belongs to no. 29. CP draws all four houses inside one common outline.
// Resolve the finer divisions from the paths and party walls in PNOA.
const white='#fffef9',black='#302d31',gold='#98755f',teal='#697481'
const wall=[.747,.265,'#f8e9d8','tosca']
const cap=[.759,.247,'#f8ebd9','tosca','#ede7dc']
const side1=[-541.346,-50.287],side2=[-540.8,-33.9],side3=[-540.187,-18.111]
const bend=[[-537.4,-72.7],[-538.7,-72.8],[-539.7,-72.5],[-541.2,-71.2],[-541.9,-70.2],[-542,-69.9]]
const base={plot:5897,pierFinish:'tosca'}
export const brown={...base,bond:1.133,wall:cap,top:[1.143,'lamasBlancas','#846b5b',2.52],stiles:[2.58,'#93755f',.112]}
export const post=(u,w=.661,h=1.954)=>[u,w,h,'#ebdcc9','#f3eee1']
const silver={leaf:'lamasBlancas',recess:.27,c:white,back:'#b4b1b2',h:1.817,apron:[.593,'#e1e3e1']}
const iron={leaf:'forja',c:black,back:'#32333b',h:1.648,recess:.218,iron:'volutas'}
const lacy={leaf:'aros',h:1.863,c:white,back:'#bab6af',recess:.349,mid:[.913,.093,white]}
const pillar=(u,w)=>[u,w,2.053,'#eadac0']
const pale='#f5ecd9'
const tints=[teal,pale]
const coping=(l,r)=>[l,r,1.767,.361,...tints]
const arch=(l,r)=>[l,r,2.259,.857,...tints]
const rails=[.847,'aros',white,1.056]
export const bronce=[
 ...bend.slice(1).map((b,j)=>({...brown,id:'bronce-curva-'+j,a:bend[j],b,source:'4br',
   piers:j===2?[post(.845)]:[]})),
 {...brown,id:'bronce-olivos',a:bend.at(-1),b:side1,source:'4bs',reserve:8.629,
   hearth:[11.437,1.596,3.376,2.104,2.249,.476],
   solids:[[9.749,13.125,.544,2.648]],
   specimens:[[12.116,3.496,3.946,'poda',1.607]],
   piers:[post(.626),post(6.133),post(11.624),post(16.761),post(19.178)],
   boxes:[[19.166,.177,.419,.253,'#3e4148',-.029,'rejilla']],
   trees:[[1.376,3.98,3.543,'orchard',.899],[2.013,6.229,3.357,'orchard',.883],
     [5.327,2.971,3.551,'orchard',.93],[6.419,5.489,2.893,'orchard',.916],
     [16.36,5.675,2.922,'scrub',.562],[17.893,3.612,3.342,'orchard',.661]],
   hedges:[[.531,7.079,.718,1.687,.827],[7.611,14.234,.819,1.717,.892]],
   beds:[['#6f9946',[.09,.362],[19.293,.431],[18.106,9.808],[.307,10.628]]]},
 {id:'bronce-ladrillo',plot:5897,a:side1,b:[-512.9,-51.5],source:'4bq',
   wall:[1.507,.224,'#e59476','ladrillo','#e5bcb2'],piers:[6.255,8.205,10.28,12.266,14.473].map(u=>[u,.243,1.774,'#bd856e','#e7c2ae'])},
 {...base,id:'mirador-lamas',a:side1,b:side2,source:'4bg',wall,
   top:[1.158,'lamasBlancas',white,1.539],reserve:8.974,
   piers:[[.434,.827,1.452],[4.587,.814,1.479],[6.292,.531,1.52],[11.781,.428,1.441],[16.148,.442,1.562]],
   boxes:[[4.538,1.135,.22,.123,'#3f4157',-.026,'galon'],[4.546,.914,.269,.126,'#b39983',-.026,'cuadro']],
   entries:[{...silver,u:2.516,w:3.333,pad:[13.823,'#d7c9ae']},
     {...silver,u:5.509,w:1.031,pad:[7.342,'#c7af91',.051,'ceramica']}],
   trees:[[12.251,3.762,3.231,'orchard',1.012],[15.18,7.966,2.584,'scrub',.542]],
   beds:[['#80a04e',[.128,.14],[16.083,.112],[16.243,7.813],[.317,7.533]],
     ['#d3c4b5',[.192,.02],[4.288,.067],[4.33,19.316],[.211,21.126]],
     ['#d3ae81',[4.11,4.333],[6.364,4.531],[6.974,8.539],[4.129,8.615]]]},
 // One lateral screen between gardens. Do not retain both copies of
 // the old fence or project its end into the parking entrance.
 {id:'mirador-lateral',plot:5897,a:side2,b:[-511.4,-34.7],source:'4bm',
   wall:[.689,.184,'#ccbaa5','tosca'],top:[1.151,'lamasBlancas',white,1.683]},
 {...base,id:'mirador-seto',a:side2,b:side3,source:'4bn',wall,top:[.511,'balaustre',white,1.19],reserve:10.128,
   entries:[{...iron,u:1.973,w:3.152,pad:[13.313,'#cfbca6',0,'ceramica']},
     {...iron,u:8.017,w:1.031,pad:[9.738,'#c8af97',.105,'ceramica']}],
   piers:[[.197,.394,1.671],[3.795,.49,1.691],[7.23,.543,1.648],[8.797,.531,1.628],[15.398,.692,1.344]],
   clipped:[[3.637,7.605,.123,3.352,1.072,.964],[8.654,15.711,.289,2.792,.819,1.037]],
   vines:[[4.252,6.549,1.597,null,.611],[8.959,10.396,1.626,null,.814]],
   palms:[[12.675,6.824,2.746,.731]],
   trees:[[4.741,4.034,3.69,'orchard',.721],[13.792,4.195,2.513,'scrub',.56]],
   beds:[['#76944f',[.211,.088],[15.307,.09],[15.349,23.41],[.817,20.859]],
     ['#b2a292',[.251,.051],[3.611,.051],[3.933,14.743],[.581,14.773]],
     ['#d5bb94',[7.332,1.002],[8.676,.881],[7.043,9.128],[5.254,9.176]]]},
 {id:'mirador-lindero',plot:5897,a:side3,b:[-507.7,-18.3],source:'4bj',wall:[.583,.156,'#b6a48e'],top:[1.241,'brezo','#49613e']},
 {id:'mirador-azul',plot:5897,a:side3,b:[-539.5,-1.2],source:'4bp',
   wall:[.992,.272,pale,'sillar'],top:rails,pierFinish:'sillar',reserve:10.361,
   piers:[pillar(.45,.854),pillar(4.131,.552),pillar(7.356,.774),pillar(9.158,.514),pillar(16.657,.426)],
   entries:[{...lacy,u:2.366,w:2.978,pad:[20.547,'#bfac92',.062,'ceramica']},
     {...lacy,u:8.322,w:1.158,pad:[7.44,'#c6af8a',.093,'ceramica']}],
   tileCaps:[arch(.113,4.621),arch(6.872,9.61)],clayCaps:[coping(4.386,7.066),coping(9.298,16.896)],
   boxes:[[.373,.381,.443,.337,'#7c7970'],[7.491,1.39,.16,.191,'#92897b'],
     [9.165,1.129,.288,.046,white],[9.21,1.486,.152,.173,'#6984ab',-.031,'galon']],
   panels:[[1.636,1.317,.606,.265,'floron',white,.312],[3.074,1.327,.606,.265,'floron',white,.312],
     [8.348,.986,.681,.172,'floron',white,.319]],
   bands:[[4.367,6.994,1.569,.197,pale],[9.371,16.873,1.569,.197,pale]],
   trees:[[5.357,2.734,3.167,'orchard',.751],[7.136,3.689,3.596,'orchard',.542],[12.723,4.455,3.679,'orchard',.722],
     [13.378,2.734,2.157,'scrub',.653],[13.429,6.673,2.541,'scrub',.643]],
   beds:[['#869e5a',[.164,.331],[16.625,.368],[16.693,9.532],[.316,10.678]],
     ['#bf9982',[.181,.299],[4.758,.272],[4.188,23.969],[.217,24.471]]]}
]
