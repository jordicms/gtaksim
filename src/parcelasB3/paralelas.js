import {gate,hedge} from '../parcelasA/lindes.js'

// On Borriana the drive on the orthophoto is on the west seam in
// each garden. The 2018 panoramas predate both houses. The positions
// of the pedestrian leaves are estimates from the oblique view 31u.
const white='#fbfaf3',cap='#efece3',grey='#706e6c',black='#424146',brown='#665e56'
const ribbon={wall:[.784,.188,white],top:[1.147,'lamasBlancas','#d3d0c8',1.332],noRim:true}
const pier=(x,w=.342,h=2.128)=>[x,w,h,white,cap]
const foot=x=>gate(x,1.119,1.928,brown,'nervios',.647,
 {back:'#342e2a',canopy:[white,1.753,2.095,.862],pull:[.331,black],pad:[5.133,'#c4beb0']})
const drive=x=>gate(x,3.664,1.875,grey,'lamasBlancas',.202,
 {scribed:true,back:black,single:true,drain:.372,pad:[9.435,'#c7c0b3']})
const wire={wall:[.429,.165,'#d7c6ad','viejo'],top:[1.262,'tenis','#425448',1.734],noRim:true,stiles:[2.217,'#374f37']}
const lath='#797574'
export const paralelas=[
 // The first beige box from the pair to the north. Stop short of the
 // shared drive outside this cell. The wall here has horizontal slats.
 {id:'clot-horizontal',plot:6252,source:'31ad',a:[-816.255,-360],b:[-814.7,-349.5],reserve:3.965,
   wall:[.529,.177,white],top:[1.339,'lamasBlancas','#4b515d',2.313],noRim:true,
   entries:[gate(6.831,1.283,1.927,'#393c45','lamasBlancas',.389,{back:black,cheeks:1.923,pad:[4.357,'#cbbcac']})]},
 {id:'clot-vertical',plot:6242,source:'31o',a:[-814.7,-349.5],b:[-811.9,-331.6],reserve:5.182,
   wall:[.449,.23,'#e4d7c8'],top:[1.452,'brezo','#777476',1.797],noRim:true,plainHedge:true,
   piers:[pier(.213,.426,1.947),[17.418,1.391,1.923,'#e4d7c8']],
   entries:[gate(2.627,4.389,1.957,'#635e5b','nervios',.126,{back:'#38373a',single:true,pad:[7.536,'#c3baac']})],
   beams:Array.from({length:16},(_,i)=>[4.966+i*.759,.181,1.218,1.551,.071,.123,lath]),
   clipped:[[4.859,16.743,.285,1.972,.663,.119,'#a4bf9e']],
   panels:[[17.47,.69,.411,.351,'chapa','#ded4c0']]},
 {id:'clot-tela',plot:6242,source:'31ac',a:[-811.9,-331.6],b:[-792.5,-333],...wire,
   mesh:['brezo','#707974',.03,1.198],reserve:2.341},
 // Vacant corner. Follow the chamfer around the pavement. Neither
 // the paving nor the sign on two legs closes the sidewalk.
 {id:'clot-solar',plot:6241,source:'31n',a:[-811.9,-331.6],b:[-809,-312.9],...wire},
 {id:'clot-chaflan',plot:6241,source:'31ac',a:[-809,-312.9],b:[-803.3,-307.7],...wire,
   board:3.901,beams:[[3.901,7.303,3.649,2.978,1.481,.192,'#b3aea2'],[3.901,7.087,3.649,2.812,1.365,.082,'#433934'],
     [1.667,.131,1.075,2.498,1.471,.159,grey],[6.201,.131,1.075,2.498,1.471,.159,grey]],
   solids:[[1.592,1.743,1.38,1.566],[6.117,6.293,1.38,1.566]]},
 {id:'borriana-solar',plot:6241,source:'31ac',a:[-803.3,-307.7],b:[-790.6,-306.9],...wire},
 {id:'borriana-gris',plot:6240,source:'31ac',a:[-790.6,-306.9],b:[-792.5,-333],wall:[1.838,.17,'#b5aea2','sillar']},
 {id:'borriana-doble',plot:6240,source:'31u',a:[-790.6,-306.9],b:[-777.8,-306.1],...ribbon,reserve:11.677,
   piers:[pier(.2,.397),pier(4.244),pier(6.174),pier(7.633),pier(12.58)],
   entries:[drive(2.312),foot(6.901)],panels:[[5.486,.698,.561,.652,'chapa','#e0ddca']],
   beds:[['#759b58',[5.169,1.279],[10.378,1.229],[10.056,10.717],[5.062,11.169]]],
   palms:[[4.718,6.141,4.557,.773]],plainHedge:true,clipped:[[7.823,10.356,.291,1.17,.54,-.068]]},
 // Preserve the short garage/service volume (BU22481) on the east.
 {id:'borriana-caja',frontage:[22477,0],plot:6239,source:'31u',a:[-774.5,-305.9],b:[-759.3,-305],...ribbon,reserve:9.864,
   piers:[pier(.232,.442),pier(4.266),pier(5.114),pier(6.568),pier(14.989)],
   entries:[drive(2.346),foot(5.841)],panels:[[7.412,.656,.523,.577,'chapa','#d3d1c9']],
   trees:[[7.906,3.673,3.234,'orchard',.922]],beds:[['#698d51',[5.821,.538],[10.467,.524],[10.364,9.084],[5.612,9.168]]]},
 {id:'borriana-patio',plot:6239,source:'31u',a:[-774.5,-305.9],b:[-775.297,-316.93],wall:[1.648,.162,white]},
 {id:'borriana-patio-fondo',plot:6239,source:'31u',a:[-775.54,-320.26],b:[-776.08,-327.74],wall:[1.648,.162,white]},
 // Follow the 40 cm jog in CP6239. The thickness belongs inside
 // the garden, including the last 4.62 m beside the open drive.
 {id:'borriana-este',plot:6239,source:'31u',a:[-759.3,-305],b:[-761.1,-330],wall:[1.815,.154,white]},
 {id:'borriana-escalon',plot:6239,source:'31u',a:[-761.1,-330],b:[-761.5,-330],wall:[1.815,.154,white]},
 {id:'borriana-retorno',plot:6239,source:'31u',a:[-761.5,-330],b:[-761.9,-334.6],wall:[1.815,.154,white]},
 {id:'borriana-testero',plot:6240,source:'31ac',a:[-790.2,-332.5],b:[-792.5,-333],wall:[1.838,.17,'#b5aea2','sillar']},
 // Do not continue the wire across the paved approach between the
 // pool and the second lot. It runs all the way to the older ensemble.
 {id:'borriana-alambre',plot:6238,source:'31r',a:[-753.89,-304.671],b:[-723.3,-302.7],...wire,
  panels:[[.816,.811,.657,.257,'chapa','#d6d3c8']],trees:[[28.191,5.172,6.749,'orchard',1.213],[26.564,21.384,5.632,'orchard',.877]]},
 {id:'borriana-carril',plot:6238,source:'31q',a:[-755.63,-330.106],b:[-753.89,-304.671],...wire},
 {id:'borriana-palmeral',plot:6231,source:'31r',a:[-755.63,-330.106],b:[-725.5,-332.3],wall:[1.562,.199,'#ded4bd'],reserve:2.199,
   // The old grey gate on the side of the compound does not span the road.
   entries:[gate(2.481,3.86,1.708,'#aeacad','nervios',.181,{sections:2,back:grey})],
   palms:[[6.926,9.071,6.936,.995],[4.261,16.54,8.361,.926],[3.282,20.812,8.546,.889]],
   trees:[[26.427,2.307,4.151,'orchard',.92],[21.411,2.001,3.884,'orchard',.917]]},
 hedge('borriana-palmas',6231,'31q',[-790.2,-332.5],[-761.9,-334.6],1.813,.713)
]
