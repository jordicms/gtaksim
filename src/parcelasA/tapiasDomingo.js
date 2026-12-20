// A narrow landing and two steps inside the oblique CP edge. The
// temporary portable ramp in 7ck extended into the street. Neither
// the street nor the municipal surface are modelled by this assembly.
const white='#fffdf8',red='#cb7967',iron='#f9f8ef'
const wall=[.417,.227,'#d7c6a9','tosca']
const fret=[3,.472,.214,red,1.451,iron]
const shell={plot:1142,wall,fret,reserve:3.942}
const gate={u:5.173,w:2.377,h:2.113,c:white,leaf:'calada',recess:.834,
 steps:[5.173,2.338,.027,.311,2,.149,.963],cheeks:1.142,
 archText:[1.414,.233,.318,[['BAR','#bb413d'],['RESTAURANTE','#9d3e42'],['DOMINGO','#135b47']],.416]}
export const tapiasDomingo=[
 {plot:1142,id:'domingo-caja',source:'7cj',a:[-92.8,-12.7],b:[-90.4,-12.8],wall:[1.163,.262,red],
   boxes:[[.699,.192,.614,.87,white,-.044,'caja'],[1.762,.16,.41,.286,'#aba8a6',-.03,'simple']],
   slats:[[.956,2.399,1.125,1.322,13,iron,.024,.054]],bands:[[.935,2.397,2.398,.036,white]]},
 {...shell,id:'domingo-arco',source:'7ck',a:[-90.4,-12.8],b:[-82.5,-11.6],
    entries:[gate],palms:[[3.247,3.115,11.965,.893]],trees:[[2.971,1.591,2.462,'orchard',.47],[7.661,1.924,2.344,'orchard',.473]],
    beds:[['#c99375',[.113,.113],[7.99,.113],[7.99,3.49],[.113,3.356]]]},
 {...shell,id:'domingo-reja',source:'F1142',a:[-82.5,-11.6],b:[-77.4,-11.4],
   piers:[[4.954,.319,1.073,red,red]],hedges:[[3.763,5.001,.552,2.747,1.09]],
   beds:[['#c99375',[0,.132],[5.081,.132],[5.085,3.438],[0,3.451]]]},
 {plot:1142,id:'domingo-hiedra',source:'7ci',a:[-77.4,-11.4],b:[-73.7,-11.3],
   wall:[.398,.215,red],hedges:[[0,3.694,.434,2.889,1.074]],vines:[[.02,3.694,2.651]],reserve:3.072}
]
