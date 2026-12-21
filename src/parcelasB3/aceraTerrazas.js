import {gate,posts} from '../parcelasA/lindes.js'
import {piers,screen,upright,postSolid} from './perimetros.js'

// CP 1100. Keep the two short surveyed returns in the middle, so the
// gradient of the shared access starts behind its own pair of gates.
// 34ev. The last 6.20 m continue as the open court in
// pasoAdosadas. Offsets below still locate the portillo in 33dk.
const a=[-355.987,-239.599],b=[-371.5,-240.6],c=[-372,-240.4]
const d=[-378.6,-240.8],e=[-379.2,-241.3],f=[-393.9,-241.9],g=[-398.6,-242.3]
const white='#fbfaf3',gold='#d8ac7c',ochre='#d2a07a',stone='#e8ccaa',wood='#704b36'
const slab={wall:[.922,.224,stone,'tosca',white],top:[.816,'lamasBlancas',white,2.273],
 pierFinish:'tosca',noRim:true}
const low={wall:[.254,.202,white],top:[.855,'aparejo',white,.864],stiles:[3.447,white,.14]}
const props=[7.381,13.846]
const hedge=screen([[.16,3.141],[5.378,7.093],[14.533,15.515]],2.086,.864,.296,.542)
const door=(u,depth,c=white,t='lamasBlancas')=>gate(u,1.148,1.771,c,t,.193,
 {back:c,pull:[.836,'#56504b'],pad:[depth,'#d7ad8a',.111,'ceramica']})
export const aceraTerrazas=[
 {plot:1100,id:'vegas-calado',source:'33dk',a,b,reserve:10.702,...low,
   entries:[{...door(4.392,9.413,wood,'liston'),h:1.548,arc:[.303,wood],filledArc:true}],piers:piers([.264,3.468,5.338,15.312],gold,1.96,.417,ochre),...hedge,
   beams:[...props.map(x=>upright(x,2.856,2.613,white,.158)),[10.642,6.884,2.571,.187,2.856,.164,white],
     [10.642,7.127,2.681,.092,6.44,7.553,'#ebe2d3'],
     ...posts(7.25,14.121,6).map(([x])=>[x,.115,2.637,.137,6.354,7.682,white])],
   solids:[...hedge.solids,...props.map(x=>postSolid(x,2.856,.158))],
   fronds:[[13.563,1.257,2.795,.694]],trees:[[.932,2.366,3.196,'copa',.714]]},
 {plot:1100,id:'vegas-angulo-este',source:'33dj',a:b,b:c,...low},
 {plot:1100,id:'vegas-desnivel',source:'33dl',a:c,b:d,reserve:21.246,...slab,
   piers:piers([.351,2.576,6.328],stone,1.998,.474,white),entries:[door(1.534,10.392),
     gate(4.451,3.16,1.889,white,'lamasBlancas',.176,{scribed:true,single:true,basement:[13.212,1.797,.297,white],
       shutter:white,handle:false})]},
 {plot:1100,id:'vegas-angulo-oeste',source:'33di',a:d,b:e,...slab},
 {plot:1100,id:'vegas-lamas-bajas',source:'33dh',a:e,b:f,reserve:9.438,...slab,
   piers:piers([.258,4.267,8.856,10.652,14.497],stone,1.843,.472,white),entries:[door(9.745,9.644)],
   ...screen([[.233,3.892],[10.78,14.677]],1.971,.694,.318,.622),
   trees:[[5.918,3.843,4.169,'copa',.917],[10.953,3.942,3.296,'copa',.741]]},
 {plot:1100,id:'vegas-patio',source:'33dg',a:f,b:g,reserve:10.471,...slab,
   entries:[gate(2.433,3.648,1.849,white,'lamasBlancas',.129,{single:true,pad:[10.224,'#d2ba9f']})],
   piers:piers([.242,4.516],stone,1.935,.422,white)}
]
