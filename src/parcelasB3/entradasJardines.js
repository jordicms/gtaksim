import {gate,hedge} from '../parcelasA/lindes.js'
import {piers,screen} from './perimetros.js'

const white='#fbfaf3',stone='#dec4a6',earth='#be8466',green='#4a563f',steel='#4d5053'
const a=[-516.2,-252.3],b=[-519.1,-229],c=[-521.9,-206.6],d=[-525,-182.109]
const e=[-459.2,-177.1],f=[-457.9,-203.2],g=[-456.7,-225.9],h=[-456,-248.3]
const alley=(u,w,depth=21.14,dx=0)=>['#d59d81',[u-w*.5,.299],[u+w*.5,.299],[u+w*.5+dx,depth],[u-w*.5+dx,depth]]
const grass=(l,r,width)=>['#879f54',[l,.278],[r,.278],[r,width],[l,width]]
const wires={wall:[.498,.167,white],top:[1.143,'alambre',green,1.827],noRim:true,stiles:[2.542,green,.042]}
const pin=(u,c=white)=>[u,.388,1.674,c,stone,'farol']
const ash=(u,w,t='lisa')=>gate(u,w,1.903,steel,t,.149,{single:true,scribed:true,pad:[8.261,'#dcd3c4']})
export const entradasJardines=[
 // Pool end. The 2013 view precedes the horizontal louvres at the
 // corner of Asín. Keep the vehicle gate in line with the side drive.
 {id:'oceania-buganvilla',plot:6224,a,b,source:'33j',reserve:14.19,
   wall:[1.156,.22,'#ac8c75','ladrillo'],top:[.826,'lamasBlancas',white,1.613],pierFinish:'ladrillo',
   piers:piers([.426,5.136,11.575,16.417,19.245,20.941,23.243],stone,1.982,.396,white),
   entries:[gate(2.799,4.234,1.941,'#d7ded9','lamasBlancas',.169,{pad:[16.664,'#d6c9b9']}),
     gate(20.097,1.241,1.947,white,'lamasBlancas',.219,{pull:[.878,steel]})],
   vines:[[5.272,10.887,2.788,'#c7537c',.41],[13.114,17.78,2.119,'#6b8e4a',.273]],
   trees:[[6.832,1.796,4.697,'copa',1.188],[14.952,3.126,4.319,'copa',1.257],[22.268,1.713,6.061,'cypress',.744]]},
 {id:'oceania-caduco',plot:6223,a:b,b:c,source:'33r',reserve:12.761,...wires,
   piers:piers([11.901,13.728,18.232],white,1.684,.456),
   entries:[gate(12.841,1.241,1.509,steel,'simple',.192,{mid:[.183,.056,steel]}),
     gate(15.996,3.949,1.543,steel,'simple',.188,{scribed:true,handle:false,mid:[.182,.044,steel],pad:[17.176,'#d9bfb1']})],
   fronds:[[20.438,2.768,5.581,.929]],
   trees:[[5.412,6.267,5.623,'copa',1.144],[10.082,3.759,4.729,'copa',.859],[20.33,9.163,4.666,'copa',1.013]],
   beds:[grass(.245,13.408,10.935),['#c78c71',[12.2,.356],[13.497,.355],[8.156,8.305],[6.654,8.155]],
     ['#d3a68a',[6.654,8.155],[8.146,8.127],[8.397,18.717],[6.916,18.706]]]},
 {id:'oceania-cana',plot:6203,a:c,b:d,source:'33o',reserve:6.873,
   wall:[.39,.246,stone,'tosca'],top:[1.456,'puntas',steel,1.328],noRim:true,
   mesh:['cana','#d7ad84',.02,.424,1.297],stiles:[2.236,'#906749',.062],
   piers:[[.253,.498,1.962,stone],[3.349,.467,2.076,stone],[5.113,.454,2.076,stone],[24.424,.347,1.79,white]],
   entries:[gate(4.227,1.163,1.981,'#959998','lisa',.192,{pad:[8.24,'#dfcaba']})],
   ...screen([[.43,3.09],[5.34,24.49]],2.61,.473,.226,.261),
   fronds:[[2.226,2.237,6.984,1.103],[7.144,5.971,5.037,.787]]},
 hedge('oceania-pool-divisor',6203,'33o',c,[-516.21,-206.3],1.785,.416),

 // Same lots seen from Gran Avinguda. The 4.4 m driveway of the grey
 // house does not open into the red-tile garden path next door.
 {id:'jaume-marco',plot:6203,a:e,b:f,source:'33af',reserve:7.965,
   wall:[.225,.199,white],top:[1.675,'nervios',steel,1.376],noRim:true,
   piers:[[.233,.458,2.001,white],[17.887,.595,2.023,white],[20.147,1.316,2.021,white],[25.73,.591,2.024,white]],
   entries:[ash(18.813,1.214),ash(23.111,4.376,'lamasBlancas')],
   fronds:[[9.577,1.655,4.128,.956],[14.54,4.124,4.731,.884],[16.29,4.833,6.147,.621]],
   beds:[grass(.362,17.551,6.27),['#d0cbc1',[20.64,.286],[25.621,.24],[25.426,40.021],[20.624,40.044]]]},
 {id:'jaume-frutales',plot:6223,a:f,b:g,source:'33ae',reserve:22.587,
   wall:[.637,.211,stone,'tosca',stone],top:[.939,'alambre',green,1.959],stiles:[2.587,green,.049],noRim:true,
   piers:[pin(11.98,stone),pin(13.956,stone)],entries:[gate(12.994,1.469,1.598,steel,'alambre',.128,{strut:steel})],
   beds:[grass(.353,22.129,20.592),alley(12.961,1.358,23.976,-1.159)],
   fronds:[[6.578,3.914,8.816,.812],[8.734,3.477,8.124,.776],[15.688,4.713,9.615,.793]],
   trees:[[3.193,1.847,3.176,'copa',1.17],[5.996,10.652,4.286,'copa',1.26],
     [17.684,15.711,3.511,'copa',1.379],[19.662,4.424,4.897,'copa',1.143]],
   araucarias:[[17.298,8.122,8.923,.927]]},
 {id:'jaume-jardin',plot:6224,a:g,b:h,source:'33ad',reserve:21.772,
   wall:[.32,.194,white],piers:[pin(11.377,earth),pin(13.159,earth)],
   entries:[gate(12.27,1.318,1.921,white,'lisa',.148,{pull:[.678,steel]})],
   ...screen([[0,11.225],[13.264,22.405]],1.948,.793,.092,.154),
   beds:[grass(.225,22.222,21.725),alley(12.27,1.311,23.618,-1.018)],
   trees:[[2.623,10.61,4.002,'copa',1.268],[5.181,3.652,4.883,'copa',1.441],
     [8.263,15.92,4.516,'copa',1.057],[13.931,9.264,4.457,'copa',.871],[17.688,4.726,3.964,'copa',1.155]],
   fronds:[[13.778,14.917,5.153,1.163]]}
]
