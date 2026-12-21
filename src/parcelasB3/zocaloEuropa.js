import {gate,runs} from '../parcelasA/lindes.js'
import {bend,screen,piers} from './perimetros.js'

const a=[-302.8,-337.237],b=[-337.6,-339.5],c=[-341.9,-335.9],d=[-343.2,-318]
const e=[-339.5,-313.8],f=[-304,-311.5],g=[-267.9,-309.26]
// Even the narrow side of the bend has a 0.60 m strip. Keep the
// walking line along the hedge and both radii outside the garden.
const h=[-263.967,-313],i=[-262.927,-330.8],j=[-265.8,-334.733]
const white='#fbfaf3',grey='#716d64',iron='#575757',ochre='#f3d09a',cream='#eee4d0'
const cement={wall:[1.142,.246,cream]},rock={wall:[1.274,.237,'#f1ece2']}
const base={wall:[.649,.193,white],top:[1.134,'barras',iron,1.365]}
const villa=(l,r,h=2.215)=>({...base,...screen([[l,r]],h,.675,.26,.417)})
const drive=(u,w,depth)=>gate(u,w,1.457,iron,'liston',.156,{pad:[depth,'#d7cbb4'],handle:false,sections:2})
const canopy=(l,r)=>[l,r,2.526,.839,'#cf9866',ochre]
function curved(id,knots,source){
 return bend(id,1297,source,knots,{}).map(t=>({...t,...villa(0,Math.hypot(t.b[0]-t.a[0],t.b[1]-t.a[1]))}))
}
export const zocaloEuropa=[
 // The swimming pool nearly touches the boundary. Keep planters and
 // decorative trees out of this long strip, including on the corner.
 {id:'america-obra',plot:1298,source:'34j',a,b,...cement,reserve:6.093},
 ...bend('america-obra-giro',1298,'34j',[b,[-339.8,-338.965],[-341.25,-337.723],c],cement),
 ...runs('africa-hormigon',1298,'34l',c,d,[[7.764,cement],[14.056,{wall:[1.801,.157,'#d1c5ae']}],[null,rock]]),
 ...bend('europa-arena',1298,'34m',[d,[-342.7,-316.379],[-341.694,-315.04],[-340.459,-314.143],e],rock),
 {id:'europa-piedra',plot:1298,source:'34p',a:e,b:f,...rock,reserve:5.537,
   piers:piers([6.029,7.931,11.541,16.553],white,2.517,.521),
   beds:[['#84934f',[.315,.331],[5.688,.331],[5.688,5.156],[.315,5.156]],['#899651',[16.924,.33],[35.21,.33],[35.21,4.369],[16.924,4.369]]],
   beams:[[6.989,2.685,2.53,.237,.338,.631,grey],[14.026,5.742,2.558,.31,.338,.631,grey]],
   entries:[gate(6.99,1.29,2.294,grey,'liston',.377,{pull:[.826,iron],pad:[5.683,'#dddaca']}),
     gate(14.029,4.35,2.366,grey,'liston',.397,{single:true,pad:[7.618,'#d4cbb7']})]},

 {id:'europa-tres-pilares',plot:1297,source:'34y',a:f,b:g,...base,reserve:5.452,yard:991,keepKerb:true,
   piers:[...piers([.426,4.471,7.075,8.94],ochre,2.441,.531,ochre),
     ...[4.968,5.436,5.899,6.383,6.785].map(u=>[u,.228,1.815,white])],
   entries:[drive(2.454,3.456,11.167),gate(8.013,1.179,1.58,iron,'liston',.291,
     {pad:[6.139,'#d3b897'],pull:[.8,iron]})],
   tileCaps:[canopy(.076,4.872),canopy(6.572,9.413)],
   ...screen([[10.055,24.472,1.987],[24.472,36.153,2.037]],2.212,.592,.272,.352,'#cfde8e'),
   trees:[[15.273,2.223,3.238,'copa',.739],[27.169,6.798,10.124,'copa',2.207],[33.321,5.647,8.328,'copa',1.693]]},
 ...curved('europa-malla',[g,[-266.143,-309.779],[-264.926,-310.89],[-264.192,-311.957],h],'34w'),
 {id:'america-verde',plot:1297,source:'34v',a:h,b:i,...villa(0,17.821,1.993),reserve:3.819,
   mesh:[null,'#346354',.083,.912,1.946],
   fronds:[[6.067,2.042,5.919,1.196],[14.249,1.422,6.986,1.243]]},
 ...curved('america-punta',[i,[-263.154,-332.181],[-264.144,-333.914],j],'34u'),
 {id:'america-teja',plot:1297,source:'34s',a:j,b:a,...base,yard:992,keepKerb:true,reserve:3.122,
   piers:piers([28.992,33.164],white,1.766,.391),entries:[drive(31.082,3.726,3.628)],
   ...screen([[0,28.827,2.128],[33.358,37.019,1.818]],2.133,.613,.237,.58,'#c4de9b'),
   trees:[[14.358,5.683,5.626,'copa',1.418],[21.815,2.617,5.371,'copa',1.249]]}
]
