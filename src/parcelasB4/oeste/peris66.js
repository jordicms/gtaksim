import {blank,pane} from '../../parcelasB3/casas.js'
import {house,door} from '../casas.js'
import {aboveShop,flight,storied} from './piezas.js'

// Corner of Peris and Albéniz. Its rounded projecting storeys are one
// BU, over the restaurant and bicycle shop. Both retain their panels.
const tan='#c4a07a',cream='#efe4cb',plaster='#d7b9a4',grey='#83868a',dark='#4a4440'
const step=3.187,at=[-827,277],four=[4,4*step]
const win=(t,w=1.193,m='persiana')=>pane(t,w,m,.914,2.334,'#e6dccb')
const course=w=>[1,2,3].map(n=>[.5,w,n*step-.144,.267,.057,cream])
const skin={tone:tan,trim:cream,finish:'vertical',plain:true}
const row={...skin,align:at,storeys:four,commonFloors:true,cap:['ático',0,.543,cream]}
const terrace=(t,w)=>({t,w,d:1.317,wall:.134,guard:1.083,kind:'barras',rail:dark,lining:cream,inside:'#e9d9bf',soffit:.186,relative:true,
 slots:[[.31,w*.37,.064,2.247,'cerrada','#d8cfbe'],[.764,w*.24,.914,1.401,'media','#e6dccb']]})
const pier=t=>[t,.387,cream,null,1,4]
const bikes={...row,loggias:[terrace(.177,4.013),terrace(.51,3.947),terrace(.838,3.873)],strips:[.012,.344,.673,.988].map(pier),
 ledges:course(13.1),shades:[[.51,3.873,.913,'#b97a50',2,2,5]]}
const restaurant={...row,upper:[win(.157)],ledges:course(10.5)}
const north=storied({...row,lower:plaster,ground:[door(.083,.973,grey,null,2.337),pane(.211,.743,'media',1.396,2.171,grey),door(.384,.973,grey,null,2.337),
   pane(.507,.743,'media',1.396,2.171,grey),pane(.632,.743,'media',1.396,2.171,grey),door(.774,.973,grey,null,2.337),pane(.914,.743,'media',1.396,2.171,grey)],
 loggias:[terrace(.253,4.413),terrace(.747,4.387)],strips:[.017,.5,.983].map(pier),ledges:course(10.4)})
const join={...row,groundOnly:false,ground:[pane(.5,1.273,'media',.834,2.347,dark)],upper:[win(.5)],ledges:course(2.9)}
// Arched openings of the restaurant continue around the clipped corner.
const under=(...ts)=>({...row,groundOnly:true,ground:ts.map(t=>pane(t,1.413,'medioPunto',.794,2.654,dark)),cap:null})

const curve={...blank(tan),finish:'vertical'}
const pale={...blank(cream)}
const east={...skin,teja:true,plain:false,eave:.346,ground:[win(.253),win(.739,1.387,'media')],upper:[win(.253,1.193,'media'),win(.739,1.387)],
 shades:[[.739,1.613,.571,'#c88758',0,0,5],[.253,1.394,.571,'#c88758',2,2,5]],ledges:[0,1,2].map(n=>[.5,5.309,n*step-.013,.187,.057,cream])}
const south={...skin,teja:true,plain:false,eave:.346,ground:[win(.187),win(.513,1.387,'media'),win(.836)],upper:[win(.187,1.193,'media'),win(.513,1.387),win(.836,1.193,'media')],
 shades:[[.513,1.613,.571,'#c88758',1,1,5]],ledges:[0,1,2].map(n=>[.5,7.499,n*step-.013,.187,.057,cream])}

// Low rear volume on the private passage.
const yard={tone:tan,trim:cream,finish:'vertical',plain:true}
const side={...yard,ground:[pane(.5,1.193,'media',1.127,2.313,dark)],upper:[win(.5,1.193,'media')],ledges:[1,2].map(n=>[.5,3.2,n*step-.144,.267,.057,cream]),cap:['barras',2,.877,dark]}
const passage={...yard,ground:[.18,.5,.82].map(t=>pane(t,1.143,'media',1.127,2.313,dark)),upper:[.137,.38,.62,.863].map((t,j)=>win(t,1.193,j%2?'media':'persiana')),
 ledges:[1,2].map(n=>[.5,14,n*step-.144,.267,.057,cream]),cap:['barras',8,.877,dark]}

export const peris66=[
 [18880,0,'-820,277.3/-833.1,276.7/4','F5325',aboveShop(bikes,3.11,13.11,3.19)],
 [18880,25,'-809.5,277.7/-820,277.3/4','F5325',aboveShop(restaurant,2.52,10.51,3.19)],
 [18880,21,'-809.2,257.5/-808.5,267.9/4','45ar',north],
 [18880,22,'-808.5,267.9/-808.3,270.8/4','45ar',join],
 [18880,23,'-808.3,270.8/-807.9,275.8/4','45ar',under(.27,.73)],
 [18880,24,'-807.9,275.8/-809.5,277.7/4','45ar',aboveShop({...row,groundOnly:true,cap:null},2.26,2.48,3.19)],
 [18881,0,'-808.3,270.8/-807.2,270.7/3','45ar',{...flight([23,0,-808.3,270.8,11,-808.4,277.5],tan,3,step,at,20),...curve}],
 [18881,1,'-807.2,270.7/-806.7,276/3','45ar',east],
 ...[[18881,2,'-806.7,276/-806.7,276.2/3'],[18881,3,'-806.7,276.2/-806.9,276.6/3'],[18881,4,'-806.9,276.6/-807.1,276.8/3'],[18881,5,'-807.1,276.8/-807.2,276.9/3'],[18881,6,'-807.2,276.9/-807.4,277/3']].map(k=>[...k,'45ar',curve]),
 ...[[18881,7,'-807.4,277/-808,277/3'],[18881,8,'-808,277/-808.2,277.2/3'],[18881,9,'-808.2,277.2/-808.3,277.3/3']].map(k=>[...k,'45ar',pale]),
 ...[[18881,10,'-808.3,277.3/-808.4,277.5/3'],[18881,11,'-808.4,277.5/-808.5,278/3'],[18881,12,'-808.5,278/-808.5,278.2/3'],[18881,13,'-808.5,278.2/-808.6,278.4/3'],[18881,14,'-808.6,278.4/-808.8,278.6/3'],[18881,15,'-808.8,278.6/-808.9,278.7/3'],[18881,16,'-808.9,278.7/-809.1,278.8/3'],[18881,17,'-809.1,278.8/-809.4,278.9/3']].map(k=>[...k,'45ar',curve]),
 [18881,18,'-809.4,278.9/-816.9,278.5/3','45ar',south],
 [18881,19,'-816.9,278.5/-816.9,277.4/3','45ar',curve],
 [18885,0,'-809.2,257.5/-823.2,256.8/3','45al',house([5,0,-809.2,257.5,2,-823.4,253.3],tan,[3,3*step],[-811,256])],
 [18885,3,'-809.4,254/-809.2,257.2/3','45al',side],
 [18885,2,'-823.4,253.3/-809.4,254/3','45al',passage]
]
