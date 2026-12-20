import {gate,posts} from '../parcelasA/lindes.js'
import {piers,screen,upright,postSolid} from './perimetros.js'

// CP 1100. Keep the two short surveyed returns in the middle, so the
// gradient of the shared access starts behind its own pair of gates.
const a=[-349.8,-239.2],b=[-371.5,-240.6],c=[-372,-240.4]
const d=[-378.6,-240.8],e=[-379.2,-241.3],f=[-393.9,-241.9],g=[-398.6,-242.3]
const white='#fbfaf3',gold='#d8ac7c',ochre='#d2a07a',stone='#e8ccaa',wood='#704b36'
const slab={wall:[.922,.224,stone,'tosca',white],top:[.816,'lamasBlancas',white,2.273],
 pierFinish:'tosca',noRim:true}
const low={wall:[.254,.202,white],top:[.855,'aparejo',white,.864],stiles:[3.447,white,.14]}
const props=[13.581,20.046]
const hedge=screen([[.16,9.341],[11.578,13.293],[20.733,21.715]],2.086,.864,.296,.542)
const door=(u,depth,c=white,t='lamasBlancas')=>gate(u,1.148,1.771,c,t,.193,
 {back:c,pull:[.836,'#56504b'],pad:[depth,'#d7ad8a',.111,'ceramica']})
export const aceraTerrazas=[
 {plot:1100,id:'vegas-calado',source:'33dk',a,b,reserve:10.702,...low,
   entries:[door(10.592,9.413,wood,'liston')],piers:piers([.264,9.668,11.538,21.512],gold,1.96,.417,ochre),...hedge,
   beams:[...props.map(x=>upright(x,2.856,2.613,white,.158)),[16.842,6.884,2.571,.187,2.856,.164,white],
     [16.842,7.127,2.681,.092,6.44,7.553,'#ebe2d3'],
     ...posts(13.45,20.321,6).map(([x])=>[x,.115,2.637,.137,6.354,7.682,white])],
   solids:[...hedge.solids,...props.map(x=>postSolid(x,2.856,.158))],
   fronds:[[19.763,1.257,2.795,.694]],trees:[[3.961,3.825,5.183,'copa',1.281],[7.132,2.366,3.196,'copa',.714]]},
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
