// The southern wall itself belongs to BU 393. Keep its rendering and
// collision, adding only leaves and a light coping at its surveyed face.
// The terrace, furniture, oleanders and tables to the east are in plaza.
const stone='#c59f75',cap='#b77451',base='#544e42'
const shade={plot:1141,wall:[.377,.192,stone,'tosca',cap],reserve:4.976}
export const tapiasTorreon=[
 {...shade,id:'torreon-seto',source:'7ci',a:[-73.7,-11.3],b:[-51.7,-11.6],
   top:[1.695,'tenis',base,2.7],noRim:true,
   hedges:[[.045,22.004,.661,2.464,1.488]],vines:[[.08,21.988,2.027,'#717348',1.372]],
   palms:[[4.045,3.546,8.005,.838],[17.654,4.728,9.475,.86]],
   trees:[[1.6,1.965,5.344,'orchard',.609],[6.852,1.273,4.573,'orchard',.771],
     [9.106,1.762,3.968,'orchard',.78],[12.109,1.925,4.34,'orchard',.7],[19.722,3.36,5.102,'orchard',.69]]},
 {...shade,id:'torreon-seto-bajo',source:'7bf',a:[-51.7,-11.6],b:[-44.5,-11.8],
   wall:[1.897,.187,'#c5986c','tosca',cap],clipped:[[0,7.148,-.037,1.86,.383,.339]],
   vines:[[0,7.113,1.72,'#95a766',1.089]],hedges:[[.09,5.388,.794,2.253,1.623]],
   trees:[[1.766,2.838,5.845,'orchard',.799]]},
 {plot:1141,id:'torreon-hiedra',source:'7cn',a:[-44.5,-11.8],b:[-26.7,-13.6],wall:[0,.036],
   clipped:[[.066,11.896,-.088,1.967,.117,.354,'#b3c58f']],
   vines:[[.239,12.329,1.833,'#8ba071',1.294]]},
 {plot:1141,id:'torreon-terraza',source:'7cp',a:[-31.6,-45.4],b:[-41.211,-46.017],
   wall:[.452,.239,stone,'tosca','#b7865a'],piers:[[.13,.261,.642,stone]],
   clipped:[[.144,9.547,.084,.962,.354,.403]],hedges:[[.382,9.159,.733,1.154,1.013]],
   boxes:[[.76,.309,.823,.95,'#d7d2c2',-.041,'caja'],[1.53,.309,.682,.698,'#cfcabe',-.042,'caja'],
     [2.192,.309,.573,.698,'#d1cfc3',-.045,'caja']],
   trees:[[5.722,2.86,5.371,'orchard',.678]],reserve:4.829},
 // No wall across the public entrance to Ángelo.
 {plot:1141,id:'torreon-paso',source:'7cl',a:[-41.211,-46.017],b:[-47.218,-46.477],
   wall:[.574,.178,stone,'tosca',cap],clipped:[[0,5.992,.23,1.254,.728,.259]],
   reserve:4.163}
]
