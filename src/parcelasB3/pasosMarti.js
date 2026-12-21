import {gate,posts} from '../parcelasA/lindes.js'
import {bend,piers,postSolid,upright} from './perimetros.js'

const ivory='#f7f2e7',sand='#f3e7d0',brick='#ae836c',pale='#fffdfa',white='#f6f5ea'
const stone='#e3c9a8',rose='#eab18f',jade='#9eb77b',grey='#b1aea1',foot='#d0b694'
const calado={wall:[1.552,.277,sand,null,'#bfb69f'],top:[.758,'calado',ivory,1.081],noRim:true}
const finial=(u,w=.427)=>[u,w,2.56,'#f7f0dc','#ae8561','piña']
const cover=(l,r)=>[l,r,2.328,.084,brick,.003,.298]
const joint=[-625.6,-203.8],point=[-683.2,-206.8],turn=[-688.4,-201.3]
const first=[-602.6,-202.7],second=[-599.03,-202.52],third=[-579.4,-201.5]
const fourth=[-574.1,-201.2],fifth=[-556.36,-200.31],end=[-536.2,-199.3]
const rock={wall:[1.216,.247,stone,'tosca',ivory],top:[.693,'balaustre',pale,1.12],pierFinish:'tosca',bond:1.55}
const pink={wall:[.313,.183,rose],top:[.67,'simple',white,1.377],noRim:true,plainHedge:true}
const slate={wall:[.613,.232,grey,'laja',white],top:[1.278,'lamasBlancas',pale,1.622],pierFinish:'laja',noRim:true}
const pinkPosts=(end,n)=>posts(.154,end,n,.274,1.095,rose,ivory)
const pergola=[2.268,4.943,7.176].flatMap(d=>[7.208,9.785].map(u=>[u,d]))
const ground=(w,d)=>['#8d9f5d',[.37,.291],[w,.291],[w,d],[.37,d]]
const utility=(u,w,h)=>[[u,w,h/2,h,.374,.694,ivory],[u,w+.132,h+.056,.128,.379,.812,brick]]
const vent=(u,w,h)=>[u,w-.108,h-.155,.086,'chapa','#cfcdba',.019]
const lane=(l,r,d)=>['#c8c0b9',[l,.167],[r,.167],[r,d],[l,d]]
const pillar=u=>[u,.415,1.958,grey,white]
const leaf=u=>gate(u,1.094,1.827,pale,'lamasBlancas',.178,{pull:[.48,grey],pad:[5.394,'#d7c6ab']})
export const pasosMarti=[
 // Meet tirant-calado at its exact northern seam, in the same profile.
 {id:'marti-tirant',plot:6225,source:'32be',a:turn,b:[-687.3,-185.3],...calado,
   bands:[cover(0,16.037)],piers:[.238,5.693,11.202].map(u=>finial(u)),reserve:18.775,
   trees:[[5.113,8.589,8.858,'orchard',1.174],[8.013,11.956,7.685,'pine',1.114]]},
 {id:'marti-empalme',plot:6225,source:'32be',a:[-687.3,-185.3],b:[-687.247,-180.91],...calado,
   bands:[cover(0,4.395)],piers:[finial(.327)]},
 ...bend('marti-curva',6225,'32be',[point,[-685.2,-206.4],[-686.7,-205.4],[-687.8,-204.1],[-688.3,-202.5],turn],calado)
   .map(row=>({...row,bands:[cover(0,Math.hypot(row.a[0]-row.b[0],row.a[1]-row.b[1]))]})),
 {id:'marti-17',plot:6225,source:'32bd',a:joint,b:point,...calado,reserve:14.749,
   piers:[finial(.264),finial(7.107,.561),finial(11.401,.567),...[16.493,22.17,27.827,33.463,39.088].map(u=>finial(u)),
     [43.02,.715,2.573,sand,ivory],[44.87,.715,2.573,sand,ivory],finial(51.041),finial(57.417)],
   bands:[cover(0,6.99),cover(11.473,42.721),cover(45.172,57.675)],
   entries:[gate(9.252,3.719,2.149,white,'lamasBlancas',.293,{scribed:true,sections:3,single:true,back:'#b4b1a4',pad:[20.743,'#d0c7b9']}),
     gate(43.945,1.131,2.135,'#71563d','liston',1.323,{cheeks:2.41,pad:[8.317,'#deceb1'],pull:[.644,'#e3ce9f']})],
   hippedGate:[43.945,2.994,2.68,1.567,.579],numbers:[[43.061,1.814,17,.122,'#f9eee2','#344467',-.026]],
   vines:[[40.103,42.866,2.393,'#8c994a',.429],[45.262,47.139,2.579,'#b7655f',.474]],
   beds:[ground(6.76,17.425),['#a39868',[13.16,.437],[57.354,.437],[57.354,5.165],[13.162,5.157]]],
   trees:[[17.417,2.678,6.758,'copa',1.133],[48.668,3.568,6.081,'copa',.981],[54.62,8.397,8.46,'copa',1.411]]},

 // The two passages are open all the way to the garages. There is
 // no transverse piece across either pavement, hedge or collision ring.
 {id:'marti-balaustres',plot:6226,source:'32ar',a:first,b:joint,...rock,reserve:14.061,
   piers:posts(.194,22.815,6,.366,1.952,stone,ivory),beds:[lane(-3.554,0,20.584),ground(22.876,8.166)],
   beams:utility(2.048,1.697,1.169),panels:[vent(2.048,1.697,1.169)],
   trees:[[6.188,4.029,4.787,'copa',1.121],[21.265,3.92,4.417,'copa',.868]]},
 {id:'marti-paso1-piedra',plot:6226,source:'32az',a:[-603.511,-185.143],b:first,...rock,
   piers:piers([.196,4.114,7.111,8.739,12.681,17.431],stone,1.952,.344,ivory),
   entries:[leaf(7.913)]},
 {id:'marti-paso1-seto',plot:6226,source:'32az',a:second,b:[-599.947,-184.666],...pink,
   piers:pinkPosts(17.634,6),clipped:[[.176,17.761,.218,1.913,.511,.256,jade]]},
 {id:'marti-salmon',plot:6226,source:'32aq',a:third,b:second,...pink,reserve:13.761,
   piers:pinkPosts(19.49,7),clipped:[[.115,17.262,.236,2.419,1.025,.163],[17.263,19.582,.226,1.228,.68,.193,jade]],
   vines:[[16.792,19.409,1.447,'#f7d150',.344]],beds:[ground(19.207,7.873)],
   trees:[[4.139,4.381,6.827,'copa',1.237],[7.614,3.838,5.144,'copa',.933]]},
 {id:'marti-paso2-seto',plot:6226,source:'32ba',a:[-580.314,-183.678],b:third,...pink,yard:22427,keepKerb:true,
   piers:piers([.149,3.315,6.561,9.328,10.854,14.093,17.721],rose,1.414,.277,ivory),
   entries:[leaf(10.075)],clipped:[[.024,9.36,.196,1.741,.621],[10.732,17.829,.213,2.357,.857]]},
 {id:'marti-paso2-lamas',plot:6226,source:'32ba',a:fourth,b:[-574.988,-183.653],
   wall:[.541,.186,grey,'laja',white],top:[.571,'barras',white,1.218],piers:piers([.312,4.911,8.729,12.357,16.922],grey,1.217,.27,ivory)},
 {id:'marti-parra',plot:6226,source:'32w',a:fifth,b:fourth,...slate,reserve:13.811,yard:22434,keepKerb:true,
   piers:[.258,3.678,7.573,9.133,12.164,15.177,17.53].map(pillar),
   hippedGate:[8.354,2.314,2.268,1.141,.374],entries:[leaf(8.354)],beds:[lane(17.771,23.041,20.641),ground(17.495,7.588)],
   beams:[...pergola.map(([u,d])=>upright(u,d,2.775,'#65634e',.083)),
     ...[7.208,9.785].map(u=>[u,.118,2.719,.129,4.48,6.097,'#766c59']),
     ...[1.579,2.435,3.349,4.364,5.197,6.223,7.385].map(d=>[8.494,3.05,2.806,.167,d,.226,'#566538'])],
   solids:pergola.map(([u,d])=>postSolid(u,d,.083)),vines:[[6.435,7.381,2.411,'#8f5a37',.392],[9.278,11.429,2.384,'#817239',.612]],
   trees:[[4.748,4.667,5.56,'copa',1.145]]},
 {id:'marti-ocre',plot:6226,source:'32bb',a:end,b:fifth,...rock,reserve:12.216,yard:22440,keepKerb:true,
   wall:[.579,.227,foot,'tosca',ivory],top:[.617,'balaustre',pale,1.136],
   piers:[...posts(.163,16.787,5,.311,1.327,stone,ivory),...[17.411,19.064].map(u=>[u,.454,1.686,stone,pale,'farol'])],
   entries:[gate(18.236,1.178,1.677,white,'simple',.184,{iron:'volutas',strut:white,mid:[.728,.113,white],pad:[6.572,'#dbbc9b']})],
   plainHedge:true,clipped:[[.021,17.279,.284,2.784,1.057,.353]],beds:[ground(19.493,6.223)],
   beams:utility(19.713,.984,1.26),panels:[vent(19.44,.378,1.278),vent(19.72,.372,1.278),vent(20.017,.378,1.278)],
   fronds:[[2.156,3.477,3.244,1.072],[15.117,3.618,3.671,.872]]}
]
