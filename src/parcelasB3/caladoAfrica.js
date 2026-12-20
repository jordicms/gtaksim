import {gate,posts} from '../parcelasA/lindes.js'
import {piers} from './perimetros.js'

// One continuous return, two different kinds of entry. The white
// canopy by the pool has a wall, not a second implied entrance.
const milk='#fdfaf2',cream='#eee8db',stone='#cbad8b',tile='#d48458',dark='#4c575c'
const a=[-376.5,-316.5],b=[-351.6,-315.2],c=[-349.6,-316.9],d=[-348.2,-338.9],e=[-349.1,-340.1],f=[-374.8,-341.7]
const wall=[1.387,.243,milk],top=[.498,'ondas',milk,.711]
const panel={wall,top,noRim:true}
const post=(l,r,n)=>posts(l,r,n,.304,1.951,milk)
export const caladoAfrica=[
 {id:'europa-porche',plot:1183,source:'33cn',a,b,reserve:6.533,...panel,piers:post(.179,24.767,7),
   canopies:[
     {points:[[.814,1.407],[7.273,1.419],[7.171,9.245],[.73,9.23]],n:2,top:2.842,metal:milk,colour:'#b9b6ae',tilt:.14},
     {points:[[10.472,.581],[23.365,.638],[23.251,7.067],[10.445,6.994]],n:1,top:2.837,metal:milk,colour:milk,rafters:8}],
   beds:[['#cdb99e',[.533,.558],[8.741,.601],[8.656,17.088],[.496,16.549]]]},
 {id:'europa-calado',plot:1183,a:b,b:c,source:'33cm',...panel},
 {id:'africa-teja',plot:1183,a:c,b:d,source:'33cl',...panel,reserve:5.362,yard:564,keepKerb:true,
   piers:[...post(.258,13.691,4),...piers([15.694,17.437],stone,2.284,.431,cream),[21.87,.313,1.914,milk]],
   pierFinish:'tosca',entries:[gate(16.584,1.244,1.829,milk,'lisa',.437,{pull:[.913,dark],pad:[7.442,'#d7c6ae']})],
   tileCaps:[[15.321,17.861,2.312,.647,tile,cream]],fronds:[[12.351,2.323,7.823,1.077],[14.633,3.813,4.027,1.216]],
   vines:[[17.994,21.056,2.538,'#8ba85d',.529]]},
 {id:'africa-palma',plot:1183,source:'33bn',a:d,b:e,...panel},
 {id:'america-porche',plot:1183,source:'33bn',a:e,b:[-361.01,-340.842],...panel,reserve:4.115,
   piers:post(.221,11.754,3),trees:[[5.112,2.83,4.658,'copa',.989],[10.61,1.998,4.431,'copa',1.043]],
   fronds:[[2.517,2.53,4.411,.912]]},
 {id:'america-cochera',plot:1183,source:'33bm',a:[-361.01,-340.842],b:f,reserve:5.844,
   wall:[2.445,.267,milk],piers:piers([8.392,12.795],milk,2.445,.48),
   entries:[gate(10.618,3.911,2.337,milk,'persiana',.23,{single:true,pad:[16.292,'#d8caba'],handle:false})],
   tileCaps:[[.038,13.762,2.531,.812,tile,milk]]}
]
