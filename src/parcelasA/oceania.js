// The opposite end of the tiled garden belongs to the access on
// Joaquín Ibáñez. Turn onto Oceania before reaching the second path.
const bend=[[-540.2,-140],[-539.1,-140.5],[-538.5,-141.3],[-538.2,-142.3]]
const white='#fffffa',stone='#efe2cc',sand='#fff2ca'
const low=[.524,.219,sand,'ceramica','#f6e8d1']
const side=[1.461,'lamasBlancas',white,1.671]
const pillars=[.155,2.638,5.25,7.88,10.478,13.07]
const whiteBall=u=>[u,.414,1.412,stone,white,'bola']
const rail={h:1.524,recess:.149,leaf:'simple',c:white,strut:white,mid:[.842,.176,white],apron:[.359,white]}
export const oceania=[
 ...bend.slice(1).map((b,j)=>({id:'baldosa-curva-'+j,a:bend[j],b,plot:6229,source:'4co',wall:low,top:side})),
 {id:'oceania-22',plot:6229,a:bend[3],b:[-536,-159.8],wall:[.777,.238,sand,'ceramica','#efe7de'],source:'4dg',
   top:[1.502,'lamasBlancas',white,1.729],reserve:6.331,
   entries:[{u:10.868,w:1.024,recess:.21,h:1.922,c:white,back:'#a8a69e',leaf:'perforada',apron:[.926,'#efeee7'],
       pad:[6.811,'#b19b7c',.145,'ceramica']},
     {u:15.524,w:3.229,recess:.19,h:2.271,c:white,leaf:'perforada',sections:3,repeat:3,mid:[.919,.108,white],
       pad:[5.493,'#d7c6ba',.062,'ceramica']}],
   piers:[[3.929,1.335,1.662,'#e0c099'],[10.224,.243,1.943,'#cb7551'],[11.517,.241,1.944,'#cb7551'],
     [13.749,.319,1.882,'#ddc9ac'],[17.358,.39,1.888,'#d9b795']],
   boxes:[[3.932,.259,.672,.857,'#f3eddf',-.034,'caja'],[11.527,1.333,.167,.142,'#51698c',-.029,'galon']],
   panels:[[3.927,1.33,1.663,0,'ceramica','#faead7',-.017],
     [10.225,.241,1.92,.025,'ladrillo','#ecd0a8',-.014],[11.52,.245,1.916,.026,'ladrillo','#dfb28b',-.014],
     [10.855,1.468,.421,1.938,'lamasBlancas',white,.082]],
   trees:[[5.397,3.639,3.268,'scrub',.699]],hedges:[[.389,6.665,1.617,2.817,1.215]],
   beds:[['#7c9c4c',[.161,.121],[9.727,.145],[9.856,5.955],[.443,5.116]]]},
 // Stop at the next stone pillar. Only the leaf that straddles the
 // sector edge is completed on the far side of the joint with lot B.
 {id:'oceania-20',plot:6226,a:[-536,-159.8],b:[-532.9,-184.1],source:'4dn',
   wall:[.666,.24,stone,'tosca','#efe1ce'],top:[.647,'balaustre',white,1.348],reserve:5.278,pierFinish:'tosca',
   piers:[...pillars.map(u=>[u,.264,1.418,stone,white]),whiteBall(13.624),whiteBall(15.086),
     [15.57,.571,1.429,stone,white],[19.474,1.375,1.487,stone],[23.527,.87,1.521,stone]],
   boxes:[[12.511,.314,.54,.162,'#c7c1af',-.033,'rejilla'],[13.612,.972,.19,.153,'#748bbc',-.029,'galon'],
      [15.494,1.011,.292,.298,'#2f594a',-.083,'correo']],
   clipped:[[.168,13.478,.283,2.437,1.011,.428],[23.939,24.527,.254,2.134,.891,.263]],
   entries:[{u:14.352,w:1.024,leaf:'lisa',c:white,h:1.864,recess:.221,pad:[6.181,'#ddc6ae',.148,'ceramica']},
     {...rail,u:17.327,w:2.934,handle:false,single:true,pad:[5.468,'#ead5b6',.211]},
     {...rail,u:21.621,w:2.919,leaf:'barras',back:'#d4d7d4',iron:'volutas',h:1.656,pad:[8.441,'#e9d8bd',.137]}],
   panels:[[21.614,2.869,.591,.176,'floron',white,.122]],
   palms:[[3.993,2.417,6.697,.783],[7.176,2.221,7.557,.881]],
   trees:[[11.614,2.414,4.809,'orchard',.723]],
   beds:[['#74904d',[.144,.184],[13.492,.318],[13.776,5.634],[.471,4.884]],
     ['#d4b28f',[13.717,.224],[23.427,.118],[23.134,10.283],[13.738,8.489]]]}
]
