// Follow the cadastral edge up to the end of the former platform.
// Both faces of the low parapet share ONE outline. The trees of the
// public garden, the parking area, steps and benches remain independent.
const paint='#f9f8ef',gold='#e3a358',slab='#b8ad99'
const wall=[1.431,.337,paint,null,slab],plinth=[.271,gold]
const red={wall:[1.065,.391,'#a94e46',null,slab],inside:paint,plinth:[.185,'#efe0c8',gold]}
const turn=[-844,-93.8],knee=[-833.3,-94.7],end=[-831.1,-66.2]
export const andenTapia=[
 {id:'anden-jamba',plot:5725,source:'3es',a:[-844.5,-113.9],b:[-845.524,-113.81],wall,plinth},
 {id:'anden-puerta',plot:5725,source:'3es',a:[-845.524,-113.81],b:turn,wall,plinth,reserve:6.14,
   entries:[{u:2.164,w:.954,leaf:'liston',back:'#34343c',h:1.961,recess:.328,c:'#4e4c4a',pad:[2.245,'#bd9b88']}],
   bands:[[.094,1.614,-.31,2.356,paint,.572,.166],[2.733,4.728,-.342,2.943,paint,.984,.186],
     [2.632,4.826,2.597,.146,gold,.953,.259],[2.63,2.777,1.421,1.177,gold,.956,.244],
     [4.67,4.816,1.421,1.174,gold,.955,.24]],
   araucarias:[[3.653,6.248,14.064,3.546]],palms:[[10.357,5.206,8.937,1.079]],
   clipped:[[3.193,3.855,2.278,2.825,.919,.048]],
   solids:[[.094,1.614,.572,.738],[2.733,4.741,.984,1.17]]},
 {id:'anden-giro',plot:5725,source:'3et',a:turn,b:knee,...red,
   piers:[[.191,.401,1.448,gold,slab],[10.569,.371,1.083,gold,slab]]},
 {id:'anden-jardin',plot:5725,source:'3ev',a:knee,b:end,...red},
 {id:'anden-remate',plot:5725,source:'3ex',a:end,b:[-827.8,-66.5],
   wall:[1.065,.391,'#a94e46',null,slab],plinth:red.plinth,inside:paint,
   piers:[[3.132,.395,1.078,gold,slab]]}
]
