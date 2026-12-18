// Plaza de l’Estació / Torre Sant Vicent. Left and right are those of
// the pedestrian. Keep the existing party walls BEHIND the new front.
const raw='#f5ecd8',milk='#fffef4',cream='#ecd2aa',brick='#ac6649',iron='#403d41'
const stone='#f9daa8',grey='#bebbb3',reed='#cbc7c0'
const cone=u=>[u,.434,2.218,raw,milk,'piña']
const verge=[.416,.328,stone,'tosca','#b18a72']
const portico=[2.09,.301,cream,null,brick]
export const curva=[
 {id:'pinas',plot:6190,yard:22175,source:'3ce',a:[-793.8,-183.6],b:[-784.4,-153.7],reserve:10.15,
   wall:[.673,.251,raw,'viejo','#a78769'],top:[1.214,'aros',iron],mesh:['brezo','#b8b2ac',.123,1.091],
   piers:[[.271,.54,2.47,raw,milk],[4.267,.522,2.47,raw,milk],cone(8.296),cone(11.185),cone(14.069),
     [16.87,.719,2.356,raw,milk],[19.67,.719,2.356,raw,milk],[22.552,.431,2.203,raw,milk],
     cone(25.46),[28.358,.427,2.21,raw,milk],cone(31.126)],
   entries:[{u:2.273,w:3.47,leaf:'alambre',c:iron,mid:[.727,.748,iron],sections:4,h:2.33,recess:.357,pad:[8.15,'#baa995']},
     {u:18.27,w:2.08,leaf:'brezo',back:'#494448',strut:'#454247',c:'#a7a5a8',sections:2,h:2.071,
       arc:[.238,'#62433d'],recess:.246,pad:[10.624,'#b6b1a3']}],
   bands:[[4.493,5.386,.648,1.31,raw,0,.285]],
   panels:[[4.954,.591,.904,.811,'chapa',grey,-.027],[4.298,.287,.303,1.576,'alarma',milk,-.02],[10.124,.365,.216,.283,'rejilla']],
   clipped:[[5.473,16.384,.451,2.459,.719,.057],[20.118,30.791,.476,2.517,.78,.045]],
   trees:[[14.468,3.322,2.978,'orchard',.795],[22.186,4.637,6.661,'orchard',.658],[26.763,5.225,6.934,'orchard',.736],
     [9.18,1.94,3.713,'cypress',.723],[12.309,1.731,3.526,'cypress',.658]],
   araucarias:[[10.552,9.069,13.119,3.923]]},
 {id:'canizo',plot:6189,yard:22174,source:'3cg',a:[-784.4,-153.7],b:[-770.7,-114.9],reserve:9.33,
   wall:[.762,.215,'#eee0c7','viejo','#9e6449'],top:[.974,'esparto',reed],stiles:[2.184,'#575451'],
   bands:[[.128,41.134,.69,.072,'#cc8863',.001,.233]],
   trees:[[3.455,5.87,5.86,'orchard',.798],[6.814,5.781,5.872,'orchard',.752],[22.679,7.77,4.452,'orchard',.735],
     [31.968,7.261,5.786,'orchard',.675],[36.128,4.269,6.562,'pine',.811],[39.043,8.514,3.912,'orchard',.793]],
   palms:[[7.331,22.218,10.725,.91]]},
 {id:'giro-ocre',plot:6189,source:'3ch',a:[-770.7,-114.9],b:[-766.7,-105.8],wall:portico,reserve:6.14,
   trees:[[4.714,5.279,7.748,'pine',.85],[8.93,6.27,3.86,'orchard',.64]]},
 {id:'registro',plot:6189,source:'3cy',a:[-766.7,-105.8],b:[-758.4255,-99.1016],wall:portico,reserve:4.942,
   entries:[{u:9.958,w:.996,leaf:'portal',h:1.885,c:'#705953',back:'#4b3935',head:true,recess:.37}],
   bands:[[6.33,6.942,.816,.61,grey,0,.091],[6.965,7.533,.816,.61,grey,0,.09],[6.472,7.319,.246,.513,'#cbc7bd',0,.091]],
   panels:[[6.655,.38,.297,.991,'chapa',grey],[7.225,.394,.309,.989,'chapa',grey]],
   trees:[[3.663,6.33,3.88,'orchard',.655],[1.35,8.056,4.056,'orchard',.667]]},
 {id:'seto-giro',plot:6189,source:'3ci',a:[-758.4255,-99.1016],b:[-752,-93.9],reserve:5.11,
   wall:verge,clipped:[[0,8.258,.037,2.577,.723]],araucarias:[[2.958,10.85,13.105,3.887],[6.486,10.92,12.933,3.811]]},
 // Only this long, two-leaf return is recessed. No line on the street
 // closes the drive. The folded outer leaves stay along the returns.
 {id:'doble-hoja',plot:6189,source:'3ct',a:[-752,-93.9],b:[-732,-92.9],reserve:12.613,
   wall:verge,clipped:[[0,7.86,.043,2.598,.74],[11.643,20.023,.041,2.661,.793]],
   entries:[{u:9.75,w:3.492,h:1.613,leaf:'brezo',c:'#454f43',strut:'#272829',apron:[.422,'#2d2b2c'],recess:6.473,
     returns:['brezo','#53704f',.119,1.62],fold:1.73,drain:.416,pad:[6.474,'#f9f1eb',0,'ceramica']}],
   trees:[[13.633,3.386,6.669,'orchard',.691],[18.225,6.958,4.204,'orchard',.64],[12.946,8.629,3.561,'orchard',.58]],
   araucarias:[[6.206,4.318,10.097,3.497]],palms:[[15.924,7.19,8.672,.897]]},
 // Keep the entire length of the louvre fence in one span across the
 // internal A3/A4 seam. The bend has its own wall segments.
 {id:'lamas-torre',frontage:[22358,1],plot:6218,source:'3cm',a:[-732,-92.9],b:[-704.2,-91.4],reserve:8.912,
   wall:[.494,.224,'#fffefa','viejo','#986446'],top:[1.185,'lamasBlancas',milk,1.515],
   vines:[[.197,4.746,1.862,'#ba4595',.454],[13.894,15.77,1.836,'#e76538',.539]],
   trees:[[7.525,5.956,5.033,'orchard',.582],[11.942,5.699,4.612,'orchard',.631],[18.324,5.77,6.628,'orchard',.757],
      [24.673,9.512,8.133,'cypress',.636],[26.83,10.334,8.544,'cypress',.659]],
   panels:[[24.71,.545,.246,.11,'rejilla',iron],[25.865,.858,.369,.076,'chapa',grey]],
   palms:[[20.745,5.674,4.447,1.097],[23.954,4.633,3.773,.976]],
   araucarias:[[8.627,8.056,9.432,2.962]]}
]
