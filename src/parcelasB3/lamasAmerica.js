import {gate,posts} from '../parcelasA/lindes.js'
import {bend,screen,piers} from './perimetros.js'

// CP 1337–1341 coincide with the edge of the road to within 6 cm.
// Keep the 80 cm strip already built on Amèrica clear along both
// the curve and the ramp, preserving its lower shutter's position.
const a=[-340.8,-349.6],b=[-336.8,-346.3],c=[-315.1,-344.831],d=[-291.1,-343.207]
const e=[-255.4,-340.845],f=[-255.7,-333.3]
const sand='#f2d6ac',iron='#34353c',steel='#62646c',white='#fcfbf2',wood='#895536'
const pair=u=>[[u-.207,.214,1.559,sand,'#f8e6c6'],[u+.207,.214,1.559,sand,'#f8e6c6']]
const screen34={wall:[.532,.218,sand],top:[1.695,'barras',iron,1.344],mesh:['lamasBlancas',steel,.807,1.714,1.593],noRim:true}
const close=[-346.9,-349],panel={wall:[.517,.19,white],top:[1.327,'lamasBlancas','#ad8460',2.228],noRim:true}
const brown={wall:[.128,.137,'#59493c'],top:[1.883,'liston',wood,1.452],noRim:true}
export const lamasAmerica=[
 ...bend('africa-lamas',1304,'34ar',[[-349.5,-347.158],close,[-346.284,-360]],panel),
 {plot:1337,id:'africa-pares',source:'34aq',a:[-340.118,-360],b:a,...screen34,
   piers:posts(.431,10.183,4).flatMap(([u])=>pair(u)),reserve:3.629},
 ...bend('africa-arco',1337,'34k',[a,[-340.1,-348.091],[-338.3,-346.777],b],screen34).map(t=>({...t,piers:pair(.511)})),
 {plot:1337,id:'america-pares',source:'34k',a:b,b:c,...screen34,reserve:6.115,
   piers:[...pair(.464),...pair(2.218),...posts(4.23,21.277,7).flatMap(([u])=>pair(u))],
   entries:[gate(3.229,1.269,2.218,iron,'lamasBlancas',.243,{pull:[.826,sand],pad:[4.875,'#dfba91']})],
   beams:[[2.254,.127,2.017,.828,.281,.127,iron],[4.219,.127,2.017,.828,.281,.127,iron]],
   fronds:[[12.517,4.954,7.939,1.264]],trees:[[1.719,2.768,3.519,'copa',1.148],[9.013,2.111,3.481,'copa',1.221],
     [15.481,3.796,3.862,'copa',1.27],[18.88,7.979,9.472,'copa',2.151]],
   specimens:[[17.555,2.431,3.723,'candelabro',1.08]],vines:[[.232,1.845,2.442,'#ba74a7',.472]]},

 {plot:1339,id:'america-bajada',source:'34q',a:c,b:d,reserve:9.236,yard:1243,keepKerb:true,
   wall:[.827,.237,white],top:[.644,'barras',iron,1.891],noRim:true,
   // In the reverse view 34at the base continues below the cane.
   piers:piers([8.154,13.897,18.766],white,1.817,.412,'#e1d3b6'),
   panels:[[10.972,5.424,.617,.841,'cana','#c4ac87',.148]],
   entries:[gate(16.331,4.384,1.421,'#87949a','lamasBlancas',.148,{single:true,scribed:true,
       basement:[10.079,1.606,-.794,white],shutter:'#778693'})],
   ...screen([[0,7.971,3.253],[18.958,24.016,2.969]],3.218,1.126,.238,.598),
   trees:[[2.285,2.514,4.471,'copa',1.289],[5.625,6.259,5.364,'copa',1.394],[10.938,7.382,4.683,'copa',1.34],
     [18.948,7.324,3.938,'copa',.974],[21.21,4.214,4.234,'copa',1.119]]},

 // The inset pedestrian door lines up with the private recess of
 // 1251. The driveway is on the other end, before the three fins.
 {plot:1341,id:'america-corten',source:'34h',a:d,b:e,...brown,reserve:5.884,yard:1251,keepKerb:true,
   entries:[gate(2.63,4.571,2.012,'#8e5c40','lisa',.069,{single:true,handle:false,pad:[8.455,'#d9d2c4']}),
     gate(21.853,1.21,2.012,'#905938','lisa',.079,{pull:[.231,iron],pad:[6.469,'#e3dac6']})],
   beds:[['#95a65b',[5.178,.157],[20.155,.157],[20.155,4.439],[5.178,4.439]]]},
 {plot:1333,id:'america-caseta',source:'34i',a:e,b:f,wall:[.384,.203,'#9b9285'],reserve:2.732,
   top:[1.855,'trama','#9a8f81',1.194],piers:piers([1.338,3.731,5.463],'#978979',2.323,.211),
   entries:[gate(4.598,1.467,2.131,'#8a949c','persiana',.129,{sections:2,pad:[.924,'#bba991']})],
   beams:[[3.847,5.373,2.226,.202,.121,.273,'#96877a']],vines:[[.078,2.134,2.216,'#c7818f',.594]]}
]
