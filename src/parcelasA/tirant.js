// The corner of the white louvre fence is the pedestrian gate. The
// sliding gate on the far side of the house opens onto the orchard.
const milk='#fffef9',brick='#c79a6f',pale='#eee0d5',wood='#895338'
const stone=[.57,.284,milk,'viejo',brick],top=[1.193,'lamasBlancas',milk,1.51]
const pot=u=>[u,.535,1.786,milk,brick,'tiesto']
const louvre={plot:6218,source:'4ab',wall:stone,top}
const gateA=[-699.912,-93.905],gateB=[-699.003,-96.21],turn=[-696.907,-137.478]
const jamba=[-696.6,-143.1],plotEnd=[-695.1,-170]
const north=[-687.247,-180.91]
// Rows of small citrus trees are visible in 4y and in the orthoimage.
// Distances here trace the two rows beside the bare track, with gaps.
const orchard=[[6.7,6.41],[13.2,5.75],[17.31,5.44],[21.411,4.466],[6.79,11.38],[11.215,10.786],
 [16.254,10.427],[20.376,9.664],[8.468,15.891],[13.903,15.315],[17.632,14.995],[22.3,14.53],
 [8.14,20.082],[12.538,20.249],[19.647,19.253],[23.782,18.483]]
const rampWall=[1.794,.27,'#aaa8a1',null,'#b3b0aa']
const iron='#595852'
export const tirant=[
 {...louvre,id:'tirant-vuelta1',a:[-704.2,-91.4],b:[-701.7,-92.1]},
 {...louvre,id:'tirant-vuelta2',a:[-701.7,-92.1],b:gateA},
 {id:'tirant-peaton',plot:6218,source:'4ad',a:gateA,b:gateB,wall:[1.758,.332,milk,'viejo',brick],
   entries:[{u:1.248,w:1.328,leaf:'lamasBlancas',h:1.778,recess:.237,c:milk,back:'#b4b1a7',pad:[5.717,'#d7c7ac']}],
   piers:[pot(.317),pot(2.154)],boxes:[[.342,1.277,.177,.128,'#d4cfc1']],
   bands:[[.046,.58,1.677,.093,brick,-.011,.568],[1.928,2.447,1.67,.092,brick,-.011,.553]]},
 {...louvre,id:'tirant-palmeras',source:'4ac',a:gateB,b:turn,reserve:15.118,
   vines:[[4.572,5.719,1.865,'#bb4489',.411],[8.014,15.21,1.796,'#b94584',.447],
     [16.84,20.571,1.81,'#b95987',.519],[26.931,34.129,1.873,'#ce4792',.677]],
   palms:[[1.132,3.575,3.327,.892],[3.344,4.09,3.64,.867],[10.272,3.194,7.138,.814],
     [14.817,5.658,3.713,.88],[22.495,5.486,4.024,.916],[25.971,5.571,4.62,.948],
     [31.442,4.949,8.176,.728],[37.431,4.642,7.119,.691]],
   araucarias:[[18.04,18.537,10.886,3.092]],
   trees:[[5.462,8.712,4.766,'orchard',.672],[7.319,12.488,6.725,'orchard',.615],[24.591,10.11,4.211,'scrub',.849],
     [32.073,3.172,2.725,'scrub',.646],[39.96,2.322,3.481,'scrub',.662],[40.134,5.891,2.87,'scrub',.533]],
   beds:[['#84a259',[.17,.196],[33.134,.197],[34.921,20.591],[.211,20.106]],
     ['#e2cbab',[1.083,1.721],[1.667,3.633],[31.142,6.515],[30.986,4.857]],
     ['#e0c79c',[29.011,4.937],[38.774,5.644],[39.034,9.815],[29.21,9.495]]]},
 {id:'tirant-corredera',plot:6218,source:'4w',a:turn,b:jamba,reserve:11.271,
   wall:[1.773,.292,milk,'viejo',brick],piers:[pot(.385),pot(5.255)],
   bands:[[.073,.661,1.417,.152,brick,-.013,.573],[4.963,5.564,1.417,.152,brick,-.013,.572]],
   boxes:[[.386,.781,.218,.153,'#b6ad98']],
   entries:[{u:2.812,w:4.218,leaf:'lamasBlancas',h:1.673,sections:4,single:true,c:milk,back:'#a29981',
     strut:'#e2ded1',recess:.27,pad:[10.708,'#c7af78']}],panels:[[2.81,.272,.367,.857,'chapa','#ece7db',.26]]},
 {id:'tirant-huerto',plot:6217,source:'4y',a:jamba,b:plotEnd,reserve:23.6,
   wall:[1.19,.281,'#c5af8d','viejo','#be8562'],top:[1.264,'esparto','#d4c4ae',.837],noRim:true,
   piers:[[.197,.371,1.263,'#d0bc9d','#c38e61'],[26.593,.449,1.309,'#d4c6ad','#c79e78']],
   trees:orchard.map(([u,d],i)=>[u,d,2.982+.421*Math.cos(4*i),'orchard',.86+.093*Math.sin(i)]),
   beds:[['#ac9668',[4.384,.41],[26.246,.427],[24.208,23.091],[2.637,23.023]],
     ['#d3b58a',[.26,.084],[3.376,.138],[.933,19.889],[-1.935,19.727]]]},
 // The next cadastral side crosses Z = -180. Stop the hedge on the cut,
 // since it is not necessary to extend it to an unseen entrance.
 {id:'tirant-cipreses',plot:6228,source:'4ah',a:plotEnd,b:[-695.479,-180],wall:[.593,.225,milk],
   conifers:[[.377,9.993,.615,2.982,.634]],trees:[[3.48,2.093,4.531,'orchard',.774]]},
 // On the opposite side the gate of the brick villa is beyond this
 // sector. Finish at the joint with the existing fence (-180.9).
 {id:'tirant-calado',plot:6225,source:'4ag',a:north,b:[-687.1,-167.6],reserve:18.125,
   wall:[1.552,.277,'#f3e7d0',null,'#bfb69f'],top:[.758,'calado','#f7f2e7',1.081],noRim:true,
   piers:[1.464,6.868,12.948].map(u=>[u,.427,2.56,'#f7f0dc','#ae8561','piña']),
   bands:[[0,13.305,2.328,.084,'#ae836c',-.011,.298]],
   palms:[[3.556,4.868,8.521,.877]],trees:[[6.121,8.739,10.173,'pine',.814],[11.965,2.151,4.317,'orchard',.898]]},
 {id:'tirant-olivo',plot:6251,source:'4x',a:[-687.1,-167.6],b:[-687.6,-157.8],
   wall:[.89,.231,'#eee8df','viejo'],canvas:[[0,9.806,4,'#352f42',1.253,.062]],
   trees:[[1.52,1.872,4.281,'orchard',.807],[5.092,8.471,3.369,'orchard',.838]]},
 {id:'tirant-estribo',plot:6251,source:'4ae',a:[-687.6,-157.8],b:[-687.7,-157.3],wall:[2.472,.284,'#f8f2e6','viejo']},
 {id:'tirant-ocho',plot:6251,source:'4v',a:[-688.2,-147.5],b:[-688.4,-143.6],wall:[1.531,.24,'#ede3d2'],
   entries:[{u:1.968,w:3.708,leaf:'simple',h:1.546,sections:2,strut:'#dedcd2',c:'#f0f2eb',
     recess:.103,pad:[8.121,'#c9af96'],mid:[1.275,.042,'#d6d3c8']}],reserve:7.45},
 {id:'tirant-seis',plot:6215,source:'4t',a:[-688.4,-143.6],b:[-688.312,-141.864],wall:rampWall},
 {id:'tirant-seis-lamas',plot:6215,source:'4t',a:[-688.312,-141.864],b:[-689.425,-128.168],
   wall:[.917,.22,'#adaea9'],top:[.917,'lamasBlancas',milk,1.269],reserve:6.389,
   boxes:[[2.071,.241,.694,.454,iron,-.022,'rejilla']],
   trees:[[2.862,2.957,3.016,'orchard',.656],[11.72,2.414,3.453,'orchard',.614],[13.041,2.293,2.954,'orchard',.64]]},
 {id:'tirant-seis-puertas',plot:6215,source:'4af',a:[-689.425,-128.168],b:[-689.8,-119.7],
   wall:rampWall,reserve:7.887,boxes:[[2.479,1.402,.204,.172,'#c3ab84'],[6.211,1.361,.201,.25,'#ddd7c8']],
   panels:[[7.393,.847,.888,.815,'galon',milk]],
   entries:[{u:1.599,w:1.19,h:1.728,leaf:'lamasBlancas',c:milk,recess:.149,back:'#b9b8ae',pad:[4.357,'#d3b194']},
     {u:4.669,w:2.873,h:1.807,leaf:'lamasBlancas',c:milk,recess:.186,back:'#b9b8ae',single:true,pad:[6.472,'#cbb195']}],
   palms:[[7.186,2.112,2.914,.594]],trees:[[7.768,4.888,2.729,'orchard',.724],[7.179,6.494,3.041,'scrub',.466]]}
]
