// The canopy over the pet clinic, access walkway, railings, stone wall
// and their collision volumes belong to plaza.js. Join at the outside
// of its two posts. Leave the space between car roofs and gate open.
const white='#fbfaf3',grey='#e1ddcf',slate='#6d7575'
const stone=[.743,.194,'#d7c096','mamposteria','#eee4ce']
const louvres=[.77,1.321,13,white,'#e1e1dc',2.722]
const south={plot:1100,wall:stone,louvres,pierFinish:'mamposteria'}
const pillar=(x,w=.312)=>[x,w,2.139,'#d4b895','#ece3d5']
const bar=(u,w,depth)=>({u,w,leaf:'simple',c:white,strut:white,h:1.961,recess:.228,
 sections:1,mid:[1.332,.074,white],scribed:true,handle:false,pad:[depth,'#aba8a0',.016]})
const steel='#484847'
const courtyard=[-367.4,-101.7],mesh=[-366.92,-105.48],pines=[-364.12,-127.43]
export const cocheras=[
 {...south,id:'pardo-buganvilla',source:'5dn',a:[-407.8,-76],b:[-396.4,-75.4],reserve:25.613,
   piers:[pillar(.164),pillar(5.018),pillar(9.276),pillar(11.25,.25)],
   entries:[bar(7.141,3.913,24.151)],
   boxes:[[9.283,1.125,.235,.284,'#ccc6b5',-.041,'alarma']],
   beds:[['#aba69d',[.107,.194],[11.177,.301],[11.112,23.671],[.125,24.737]]]},
 {plot:1100,id:'pardo-marron',source:'5da',a:[-396.4,-75.4],b:[-393.7,-75.3],reserve:8.13,
   wall:[1.129,.119,'#ab825f'],entries:[{u:1.35,w:2.545,leaf:'nervios',h:1.147,c:'#8e6451',back:'#806055',recess:.111,
     pad:[7.935,'#bbad9e',.024]}]},
 {...south,id:'pardo-mar',source:'5db',a:[-381.937,-74.899],b:[-370.9,-74.1],reserve:24.48,
   piers:[pillar(1.429,.236),pillar(5.434),pillar(10.876)],entries:[bar(3.399,3.674,24.645)],
   top:null,boxes:[[5.434,1.092,.244,.299,'#dedddc',-.037,'alarma']],
   panels:[[.74,1.198,1.085,2.025,'alambre',white,.041]],
   bands:[[.08,1.397,3.051,.071,white,.05,.082],...[.123,1.334].map(u=>[u-.038,u+.038,2.048,1.057,white,.055,.086])],
   beds:[['#aca7a0',[.207,.229],[10.938,.128],[10.646,23.859],[.251,24.202]]]},
 {plot:1100,id:'pardo-chapa',source:'5dd',a:[-370.9,-74.1],b:courtyard,reserve:6.37,
   wall:[1.024,.208,'#efe5cf','ladrillo'],louvres:[1.021,1.047,10,white,grey,3.48],
   piers:[3.587,7.004,10.431,13.858,17.316,20.752,24.207,27.608].map(x=>[x,.364,2.093,'#f3e7d2',white]),
   pierFinish:'ladrillo'},
 {plot:1100,id:'pardo-rejilla',source:'5de',a:courtyard,b:mesh,reserve:5.843,
    wall:[2.105,.206,'#f7f3e5','viejo','#ebe8db'],top:[1.211,'alambre',white,1.437],stiles:[1.731,white]},
 {plot:1100,id:'pardo-piscina',source:'5di',a:mesh,b:pines,reserve:7.349,
   wall:[.974,.188,white,'viejo'],top:[.822,'calado',white,1.184],
   clipped:[[.159,21.994,.147,2.861,.791,.858,'#ddda9e']],
   conifers:[[1.474,21.647,.231,2.692,.448]],
   vines:[[1.481,3.689,2.811,'#b3c9f8',.843],[19.534,21.92,2.939,'#f7fbff',1.023]],
   trees:[[1.245,14.479,6.607,'orchard',1.314],[2.667,18.336,7.523,'orchard',1.468],
          [6.083,16.757,7.782,'orchard',1.404],[16.971,18.461,8.743,'pine',1.295],
          [18.358,4.561,11.855,'pine',1.421]],
   beds:[['#869e5e',[.132,.229],[21.971,.235],[22.183,24.095],[.194,24.041]],
     ['#d3bf99',[.405,1.704],[20.638,1.787],[20.686,15.151],[.523,15.271]]]},
 {plot:1100,id:'pardo-enredadera',source:'5dg',a:pines,b:[-362.3,-141.8],wall:[.917,.18,'#fffdf3','viejo'],
   top:[.793,'calado',white,1.179],reserve:5.682,stiles:[2.391,white],
   panels:Array.from({length:8},(_,j)=>[(j+.5)*1.809,1.812,1.105,1.723,'forja',steel,.087]),
   bands:[[.034,14.332,2.701,.043,steel,.086,.041],[.023,14.223,2.794,.037,steel,.089,.036]],
   vines:[[.145,4.897,2.913,'#faf6e9',1.292],[8.627,13.908,2.953,null,1.204]],
   palms:[[3.273,6.895,6.956,.369]],specimens:[[8.447,2.637,3.877,'yuca']],
   trees:[[1.439,2.639,11.238,'pine',1.475],[4.219,1.941,5.786,'orchard',1.064],
    [11.373,1.798,6.128,'orchard',.888]],
   hedges:[[1.316,3.737,.361,2.374,.833],[8.737,13.177,.519,2.187,.855]]},
 // The gate itself spans the A5/A6 boundary. The road ends just before it.
 {plot:1097,id:'las-vegas',source:'5dj',a:[-362.3,-141.8],b:[-356.8,-141.4],
   wall:[1.386,.154,slate],barePiers:true,reserve:38.181,
   beds:[['#858683',[.115,.186],[5.486,.148],[6.701,4.502],[8.614,25.065],[9.294,37.46],[2.133,37.924]]],
   entries:[{...bar(2.129,3.866,15.472),recess:.095,h:1.618,c:'#7d8893',strut:'#737d89',apron:[.249,'#727f8d'],mid:null},
    {u:4.765,w:1.097,h:1.621,c:'#84919d',leaf:'simple',strut:slate,recess:.096,
     mid:[.724,.697,'#71818f'],pad:[2.377,'#aaa59a',.017]}],
   piers:[[.083,.163,1.63,slate],[4.136,.159,1.64,slate],[5.41,.173,1.689,'#cac1ac']],
   boxes:[[2.044,1.106,.269,.304,'#e6d79e',.071],[1.296,1.264,.219,.246,'#949797',.066,'alarma']]},
 {plot:1100,id:'las-vegas-vuelta',source:'5dj',a:[-362.3,-141.8],b:[-360.65,-154.29],
   wall:[.861,.169,white],top:[.779,'calado',white,1.171],
   vines:[[.182,2.187,1.89,'#cf3443',1.425]],clipped:[[3.352,12.612,.135,2.677,.942]]}
]
