// The last wall belongs to two plots. The leaves fall on the
// northward return. No cars, plane trees or markings on the pavement
// are included in these pieces of the private edge.
const stone='#f6eadb',brick='#ae7655',iron='#343238',dark='#292931'
const old=[2.534,.293,'#f1eeea','pelado','#c8beaa']
const garden=[1.824,.28,'#eccab3','mamposteria','#866854']
export const elies=[
 {id:'tapia-lavamac',plot:5726,source:'3dg',a:[-765.8,-51],b:[-766.8,-62.8],wall:old,
   panels:[[1.643,2.426,1.05,.74,'pintada'],[6.296,1.582,.792,.674,'pintada','#998e85']]},
 {id:'porton-hiedra',plot:5715,source:'3dv',a:[-766.8,-62.8],b:[-767.5,-70.9],wall:old,
   entries:[{u:6.62,w:2.912,leaf:'brezo',h:2.457,strut:'#242127',c:'#45454e',recess:.182,
     apron:[2.44,iron],crest:['barras',dark,.521]}],
   bands:[[5.054,8.122,2.991,.075,iron,.114,.084],[5.074,5.178,2.41,.655,iron,.104,.094],[8.013,8.117,2.41,.655,iron,.104,.094]],
   panels:[[6.188,1.182,.677,1.067,'pintada','#a19e92',.171]],vines:[[6.595,8.119,2.853,null,.426]]},
 {id:'hiedra',plot:5715,source:'3de',a:[-767.5,-70.9],b:[-767.5,-75.3],wall:old,
   vines:[[0,4.27,2.696,null,1.228],[1.183,4.293,2.477,null,.921],[4.307,8.047,3.534,null,1.11]],trees:[[1.9,3.8,3.469,'orchard',.74]]},
 // On Peris i Segarra the lower part turns at right angles and
 // continues without an entrance all the way to the laundry.
 {id:'piedra-retorno',plot:5715,source:'3ea',a:[-799.4,-71.1],b:[-795.5,-71.1],
   wall:[1.943,.357,'#d4ad8e','pelado','#af8d7b'],panels:[[1.534,1.77,.898,.422,'pintada']],vines:[[3.273,3.862,2.083,null,.865]]},
 {id:'piedra-peris',plot:5715,source:'3ea',a:[-795.5,-71.1],b:[-794.7,-60.4],
   wall:garden,vines:[[0,1.817,1.942,null,.734]],trees:[[2.196,2.835,2.666,'orchard',.813],[5.861,3.958,3.405,'orchard',.742]]},
 {id:'piedra-lavanda',plot:5726,source:'3dn',a:[-794.7,-60.4],b:[-793.8,-48.7],
   wall:garden,trees:[[3.714,3.561,2.81,'orchard',.808],[9.389,6.422,3.574,'orchard',.81]]},
 {id:'huerto-reja',plot:5718,source:'3eb',a:[-791.8,-26.9],b:[-791.476,-22.422],
   wall:[.506,.32,stone,'mamposteria','#858377'],top:[1.133,'brezo','#5d564f'],
   piers:[[2.229,.414,1.743,stone,'#c7c0ad'],[4.232,.451,1.744,stone,'#c7c0ad']],
   trees:[[1.257,4.079,6.916,'orchard',.893],[3.541,7.223,5.761,'orchard',.834]]},
 {id:'huerto-piedra',plot:5718,source:'3eb',a:[-791.476,-22.422],b:[-790.7,-11.7],wall:garden,
   piers:[[.231,.455,1.927,brick,'#9b7955'],[2.171,.437,1.931,brick,'#9b7955'],[4.094,.419,1.966,brick,'#9b7955']],
   panels:[[1.188,1.478,.98,.514,'galon','#7f8578'],[3.129,1.491,.98,.514,'galon','#7f8578']],
   bands:[[0,4.255,1.648,.177,brick,0,.411]],vines:[[5.976,9.44,1.899,null,.468]],
   trees:[[1.678,3.444,6.87,'orchard',.833],[4.897,4.017,6.141,'orchard',.883],[6.953,3.413,7.755,'orchard',.758],[9.43,7.873,7.147,'pine',.789]]},
 {id:'paso-peris',plot:5719,source:'3ec',a:[-790.7,-11.7],b:[-789.842,.557],wall:garden,
   piers:[[.237,.446,2.097,brick,stone],[3.843,.474,2.233,brick,stone],[6.749,.436,2.818,brick,'#a37b65']],
   entries:[{u:2.022,w:3.139,leaf:'simple',h:1.75,recess:.139,c:'#5b5452',pad:[8.85,'#d9b393']}],
   bands:[[4.014,6.75,1.73,.42,'#ba8d68',0,.318],[6.9,12.25,1.62,.592,'#b9937a',0,.25]]},
 {id:'retorno-tapia',plot:5715,source:'3do',a:[-803.4,-97.4],b:[-803.9,-74.1],wall:[0,.325],
   vines:[[3.498,9.403,2.873,null,1.616]],trees:[[6.908,6.476,4.986,'orchard',.855],[11.452,6.246,3.427,'orchard',.734]]},
 // Only follow the fence to the next post visible in front of this same
 // apartment block. The following gate and other houses are outside A.
 {id:'arcadas-remate',plot:5719,source:'3dw',a:[-761,7],b:[-761.3,2.7],
   wall:[.548,.26,'#9a6954','ladrillo','#e1d3ae'],top:[.995,'simple','#513f31',1.375]},
 {id:'arcadas-elies',plot:5719,source:'3dl',a:[-761.3,2.7],b:[-762.7,-14.4],reserve:4.29,
   wall:[.548,.26,'#9a6954','ladrillo','#e1d3ae'],top:[.995,'simple','#513f31',1.375],
   piers:[[.167,.328,1.637,brick,stone],[14.923,.388,1.647,brick,stone],[16.918,.407,1.645,brick,stone]],
   entries:[{u:15.917,w:1.591,h:1.587,leaf:'simple',recess:.145,c:'#443633',pad:[5.897,'#ded1b2']}],
   palms:[[6.835,2.137,4.691,.699],[7.382,1.901,5.917,.726],[7.823,2.317,4.368,.758],[8.247,1.763,5.038,.697]],
   trees:[[2.648,1.677,1.547,'scrub',.851],[10.632,1.996,1.743,'scrub',.765],[13.351,2.873,2.868,'orchard',.81]]}
]
