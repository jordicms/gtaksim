import {gate} from '../parcelasA/lindes.js'
import {bend,screen,postSolid} from './perimetros.js'

// A low salmon plinth with pale concrete cylinders and two visible
// joints. The squares on Amèrica have a dark screen behind the grid,
// then foliage hiding the mesh, all the way round the NEXT corner.
const white='#f0e2c9',salmon='#df9e83',black='#383a3f',wood='#75452c'
const a=[-295.9,-241.7],b=[-272,-240.2],c=[-268,-243.3],d=[-265.8,-275.9]
const e=[-264.2,-300.7],f=[-266.2,-303.1],g=[-291.5,-304.8]
const base={wall:[.54,.236,salmon,null,white],noRim:true}
const hidden={...base,top:[1.386,'tenis',black,1.825]}
const dark={...base,top:[1.392,'cuadricula','#8b8b7b',1.454],mesh:['lamasBlancas',black,.033,1.372,2.088]}
const round=(...us)=>us.map(u=>[u,.319,2.103,white,null,'anillos'])
const corners=(u,z,w,d)=>[-1,1].flatMap(s=>[-1,1].map(t=>postSolid(u+s*w/2,z+t*d/2,.112)))
const bendR=(plot,src,id,knots,spec)=>bend('anillos-'+id,plot,src,knots,spec).map((row,i)=>{
 const l=Math.hypot(row.a[0]-row.b[0],row.a[1]-row.b[1])
 return {...row,piers:i%2?round(l-.178):[]}
})
const x=6.149,z=4.662,w=10.677,depth=7.725
const pergola=[15.764,10.129,8.802,3.376]
export const anillos=[
 {id:'vegas-placas',plot:1174,source:'34bw',a,b,reserve:12.017,...dark,
    piers:round(.174,2.21,6.998,9.786,12.611,15.427,18.236,21.044,23.762),
    entries:[gate(4.611,4.418,1.992,black,'lamasBlancas',.293,{single:true,pad:[8.995,'#d7c6b5'],handle:false})],
    carports:[[x,z-depth/2,w,depth,2.656,.697,'glass','#2e374b']],
    trellises:[[...pergola,3.072,wood,.877]],solids:[...corners(x,z,w,depth),...corners(...pergola)]},
 ...bendR(1174,'34bx','piscina',[b,[-270.3,-240.6],[-269.2,-241.4],[-268.3,-242.6],c],dark),
 {id:'america-balaustres',plot:1174,source:'34cc',a:c,b:d,reserve:4.553,...base,top:dark.top,
    panels:Array.from({length:10},(_,i)=>[.728+i*1.459,1.462,1.341,.64,'lamasBlancas',black,.126]),
    piers:round(2.897,5.749,8.638,11.538,14.458,16.572,19.173,21.876,24.578,27.283,29.984,32.527),
    entries:[gate(15.516,1.709,2.077,black,'cuadricula',.204,{pad:[6.594,'#d1bfa9'],apron:[.623,black]})],
    ...screen([[16.783,19.371,2.877],[19.371,26.233,3.297],[26.233,32.659,3.121]],3.361,.877,.282,.346),
    fronds:[[18.895,2.281,9.922,1.279],[22.974,2.173,10.483,1.372],[27.344,2.226,9.819,1.373]]},
 {id:'america-anillos',plot:1173,source:'34ca',a:d,b:e,reserve:6.42,...hidden,
    piers:round(2.787,5.561,8.31,11.062,13.839,16.604,19.371,22.128,24.655),
    ...screen([[0,15.514,3.127],[15.514,24.847,3.451]],3.273,.952,.218,.36),
    trees:[[21.167,4.135,7.193,'copa',1.678]],fronds:[[2.156,4.638,6.687,.973]]},
 {id:'europa-olivo',plot:1173,source:'34bm',a:e,b:f,...hidden,
    ...screen([[0,3.124]],3.22,.911,.211,.413),specimens:[[1.713,1.977,5.657,'olivo',2.073]]},
 {id:'europa-anillos',plot:1173,source:'34bn',a:f,b:g,reserve:4.379,...hidden,
    piers:round(.181,2.977,5.736,8.475,11.246,14.088,16.882,19.645,22.413,25.137),
    ...screen([[0,13.247,3.287],[13.247,25.355,2.79]],3.091,.867,.214,.39)}
]
