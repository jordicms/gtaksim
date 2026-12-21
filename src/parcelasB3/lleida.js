import {gate,hedge} from '../parcelasA/lindes.js'
import {bend,screen} from './perimetros.js'

// Weakly sloping plinth, dark iron and spherical lamps on the rendered
// pillars. The entrances in the two curved corners face different streets.
const ivory='#f8eed3',sand='#f0cca5',rose='#e8a880',cream='#f3dbbb',grey='#8f8e89',iron='#383d40',white='#fbf7f2'
const pink={wall:[.436,.214,rose],top:[1.166,'puntas',iron,1.257],noRim:true}
const ironwork={...pink,wall:[.292,.201,sand],top:[1.268,'puntas',iron,1.265]}
const pier=(u,lit=false,c=sand,h=1.723,w=.412)=>[u,w,h,c,white,lit?'bola':null]
const pair=(u,w,c=sand)=>[pier(u-w*.5-.216,false,c),pier(u+w*.5+.216,true,c)]
const door=(u,depth=5.07,c=iron,w=1.068)=>gate(u,w,1.657,c,'lisa',.133,
 {handle:true,pad:[depth,'#d7c1ad'],pull:[.396,grey]})
const car=(u,w,d,c=grey,leaf='lisa')=>gate(u,w,1.645,c,leaf,.144,
 {sections:2,single:true,back:c,pad:[d,'#c7aea2'],scribed:true})
const ramp=(u,w,d,c,leaf='puntas')=>gate(u,w,1.703,c,leaf,.166,
 {sections:2,single:true,basement:[d,1.911,.091,cream],shutter:white,apron:[.236,c],scribed:true})
const link=(id,p,src,points,rail=ironwork,h=2.012,width=.448)=>bend(id,p,src,points,rail).map(row=>{
 const len=Math.hypot(row.a[0]-row.b[0],row.a[1]-row.b[1])
 return {...row,...screen([[0,len]],h,width,.195)}
})
const post2=(u,w,c=cream)=>[pier(u-w*.5-.227,true,c),pier(u+w*.5+.227,false,c)]
const westTop=[-652.4,-340.7],westFoot=[-649.812,-307.823]
const eastTop=[-646,-339.2],eastFoot=[-644,-308.1]
const bend1=[-653.633,-304.544],bend2=[-639.8,-303.4]
const bend3=[-656.7,-344.5],bend4=[-641.1,-343.7]
const b1=[-620.3,-302.3],b2=[-599.9,-301],b3=[-579.6,-299.8],b4=[-560,-298.6]
const a1=[-623,-342.6],a2=[-602.7,-341.4],a3=[-582.4,-340.1],a4=[-561.9,-338.9]
const n0=[-643.1,-349.5],n1=[-626.1,-348.5],n2=[-604.8,-347.2],n3=[-584.5,-346.1],n4=[-563.5,-344.8]
const counter=(u,c=iron)=>[u,.327,.868,.439,'chapa',c,-.031]
const inner={plainHedge:true,reserve:11.337}
export const lleida=[
 // Alacant, opposite pavement, including the flanks visible at
 // Lleida. The turn is much tighter than in the generalised parcel.
 ...link('lleida-patio',6197,'32ac',[[-658.3,-350.9],[-656.3,-351.4],[-655.1,-352.2],[-654.2,-353.3],[-653.7,-354.8],[-654.035,-360]],pink),
 {...hedge('lleida-historica',6197,'32ac',[-673.3,-351.7],[-658.3,-350.9],1.949,.827),reserve:7.46},
 ...link('lleida-vuelta',6194,'32bo',[[-647.754,-360],[-647.4,-354],[-646.9,-352.2],[-645.7,-350.7],[-644.1,-349.7],n0],pink),
 {id:'alacant-globo',plot:6194,source:'32bo',a:n0,b:n1,...ironwork,...inner,
   piers:[pier(3.842,true),pier(8.145,true),pier(9.784)],
   entries:[car(5.977,3.718,6.815,grey,'simple'),door(8.967,6.81)],
   ...screen([[.041,3.49],[10.824,17.019]],1.791),
   beams:[[5.994,3.986,2.775,.213,4.528,4.275,sand]],trees:[[1.737,4.672,4.671,'copa',1.112]]},
 {id:'alacant-doble',plot:6194,source:'32ai',a:n1,b:n2,...ironwork,...inner,
   piers:[pier(2.709,true),pier(6.578),pier(8.264)],entries:[ramp(4.648,3.296,6.242,iron,'simple'),door(7.418,6.283)],
   ...screen([[.012,2.136],[8.741,21.313]],2.311,.874,.204),vines:[[12.48,15.872,2.404,'#a39867',.353]],
   conifers:[[1.178,2.472,.996,4.556,.561]]},
 {id:'alacant-central',plot:6194,source:'32ai',a:n2,b:n3,...ironwork,...inner,
   piers:pair(5.651,3.117),entries:[car(5.651,3.117,6.919,grey,'simple')],
   ...screen([[0,3.573],[7.753,20.312]],2.136,.733,.219)},
 {id:'alacant-balaustres',plot:6194,source:'32aj',a:n3,b:n4,...ironwork,...inner,
   piers:[pier(4.842),pier(8.575,true),pier(12.499)],entries:[car(6.702,3.222,5.936,grey),car(10.523,3.413,6.252,grey)],
   ...screen([[.034,4.511],[13.068,20.986,2.709]],1.792,.819,.198)},
 {id:'alacant-listones',plot:6194,source:'32ak',a:n4,b:[-542.8,-343.5],...inner,
   wall:[.673,.241,'#e1d4bc'],top:[1.369,'liston','#c99663',1.457],noRim:true,
   piers:pair(4.337,3.119),entries:[car(4.337,3.119,2.016,'#b67c50','liston')],
   ...screen([[12.302,20.722]],1.938),trees:[[16.248,4.033,5.611,'copa',1.144]]},

 // BU 22272 and the turn around its pool stop well behind the old
 // diagonal of CP 6192. That triangle is partly occupied by Borriana.
 {id:'lleida-buganvilla',plot:6192,source:'32bi',a:[-669.923,-304.062],b:bend1,...ironwork,...inner,
   piers:[pier(2.133),...pair(8.116,3.207),pier(11.461,true)],
   entries:[car(8.116,3.207,7.667,iron,'lamasBlancas'),door(10.692,7.819)],
   vines:[[3.477,6.077,2.127,'#c13c79',.676]],...screen([[0,6.086,1.714],[11.718,16.295]],2.142,.423,.177)},
 ...link('lleida-suroeste',6192,'32bj',[bend1,[-652.348,-304.903],[-650.807,-305.893],westFoot]),
 {id:'lleida-oeste',plot:6192,source:'32x',a:westFoot,b:westTop,...ironwork,reserve:6.19,
   entries:[door(3.676,5.451),door(21.148,6.897)],
   piers:[...pair(3.676,1.068),...pair(21.148,1.068)],
   ...screen([[0,2.735],[4.592,20.23,1.917],[22.08,32.96]],2.186,.694,.216),
   trees:[[12.234,3.445,6.17,'copa',1.117],[29.184,2.865,5.531,'copa',.863]]},
 ...link('lleida-noroeste',6192,'32ac',[westTop,[-652.9,-342.1],[-654.1,-343.5],[-655.9,-344.4],bend3],pink),
 {id:'lleida-piscina',plot:6192,source:'32ac',a:bend3,b:[-672.8,-345.4],...pink,...inner,
   entries:[car(9.281,3.163,8.918,iron,'puntas')],piers:pair(9.281,3.163,rose),
   ...screen([[0,7.294],[11.279,16.121]],1.836),trees:[[12.258,4.886,5.647,'copa',.817]]},

 // Clear the swept nose of the Pinar turning from Borriana without
 // cutting through the kidney pool. Only the hedge in the bend thins.
 ...link('lleida-sureste',6196,'32z',[eastFoot,[-643.069,-306.577],[-642.206,-305.217],[-641.021,-304.139],bend2],
   ironwork,2.012,.219),
 {id:'lleida-este',plot:6196,source:'32bk',a:eastTop,b:eastFoot,...ironwork,reserve:5.241,
   entries:[door(11.57,8.338),door(22.773,7.821)],piers:[...pair(11.57,1.068),...pair(22.773,1.068)],
   panels:[counter(23.508),counter(10.811)],...screen([[.068,10.578],[12.495,21.812,1.836],[23.687,31.132]],2.271,.552,.179)},
 ...link('lleida-noreste',6196,'32ac',[bend4,[-643.3,-343.2],[-644.8,-342],[-645.7,-340.5],eastTop],pink),

 // Two almost identical plans have different entrance treatments.
 // The last garden on the right is served from Alacant.
 {id:'borriana-12',plot:6196,source:'32z',a:bend2,b:b1,...ironwork,...inner,
   entries:[{...car(6.224,3.851,6.537,iron,'simple'),arc:[1.123,cream]}],piers:pair(6.224,3.851),
   ...screen([[0,3.797],[8.693,19.514]],2.179,.723,.192),
   trees:[[12.104,3.548,4.223,'copa',.865],[18.346,8.681,6.323,'copa',.881]]},
 {id:'borriana-10',plot:6196,source:'32bl',a:b1,b:b2,...ironwork,...inner,
   entries:[door(2.659,7.761,grey),car(5.516,3.656,7.174)],
   piers:[pier(1.882),pier(3.434),pier(7.594,true),pier(8.88)],panels:[counter(1.494)],
   ...screen([[0,1.124],[8.166,20.359]],2.264,.568,.22),
   vines:[[10.456,14.078,2.37,'#8a813a',.431]],fronds:[[13.922,8.225,6.732,1.032]]},
 {id:'borriana-8',plot:6196,source:'32ab',a:b2,b:b3,...ironwork,...inner,
   entries:[car(6.526,3.475,6.113,iron,'puntas')],piers:pair(6.526,3.475),
   mesh:['esparto','#bfa37a',0,1.18,1.738],...screen([[.234,4.263],[8.696,20.317]],1.614,.476),
   fronds:[[2.945,3.103,4.221,.971],[11.218,4.64,5.665,1.058]]},
 {id:'borriana-velada',plot:6196,source:'32ab',a:b3,b:b4,...ironwork,...inner,
   entries:[car(6.047,3.137,6.839,grey)],piers:pair(6.047,3.137),...screen([[.044,4.091],[8.047,19.558]],1.938)},
 {...hedge('borriana-fondo',6196,'33a',b4,[-540.1,-297.4],2.103,.777),reserve:6.84,
   trees:[[3.193,6.089,5.722,'copa',1.037],[16.071,5.833,6.387,'copa',1.257]]},

 {id:'alacant-11',plot:6196,source:'32ad',a:a1,b:bend4,...pink,...inner,
   entries:[door(5.498,8.64,iron),car(14.364,3.38,4.263,iron,'puntas')],
   piers:[...pair(5.498,1.068,rose),...post2(14.364,3.38,rose)],
   hippedGate:[14.364,4.687,2.549,2.697,.68],
   beams:[12.411,16.314].map(u=>[u,.361,1.727,1.293,.234,.37,rose]),
   ...screen([[.112,4.462,1.967],[6.603,12.106,1.081],[16.577,18.112]],1.812),
   trees:[[1.887,4.043,5.384,'copa',.994]]},
 {id:'alacant-9',plot:6196,source:'32ae',a:a2,b:a1,...ironwork,...inner,
   top:[1.177,'lamasBlancas',white,1.553],piers:[pier(1.314),pier(4.128),pier(6.619),pier(9.172),pier(11.048),pier(12.749,true),pier(16.319),pier(19.646)],
   panels:[counter(9.18),counter(11.047)],entries:[door(12.067,8.716),ramp(14.534,3.103,9.717,grey,'lisa'),car(17.968,2.772,8.513)],
   ...screen([[.042,11.311]],2.344,.936,.233),fronds:[[4.271,4.524,7.849,1.14]],trees:[[1.323,6.414,5.811,'copa',.873]]},
 {id:'alacant-7',plot:6196,source:'32af',a:a3,b:a2,...ironwork,...inner,
   piers:[pier(9.269),pier(12.878,true),pier(16.573)],entries:[ramp(11.083,3.128,10.257,grey),car(14.723,3.22,8.79,grey,'puntas')],
   mesh:['esparto','#b29576',.054,1.053,1.024],...screen([[0,8.706],[17.176,20.318]],1.742,.821),
   fronds:[[3.684,5.114,4.849,.832],[6.457,4.043,3.969,.966],[2.558,4.851,3.218,.817]]},
 {id:'alacant-velada',plot:6196,source:'32ag',a:a4,b:a3,...ironwork,...inner,
   entries:[car(12.986,3.151,8.661)],piers:pair(12.986,3.151),...screen([[.066,10.947],[14.955,20.506]],1.994)},
 {id:'alacant-piedra',plot:6196,source:'32ah',a:[-542.8,-337.7],b:a4,...ironwork,...inner,yard:22229,keepKerb:true,
   wall:[.673,.268,cream,'tosca',ivory],pierFinish:'tosca',
   piers:[pier(4.251,false,cream,2.014,.825),pier(6.076,false,cream,2.016,.711),pier(12.124,false,cream,1.973,.634),pier(15.976,false,cream,1.976,.711)],
   entries:[{...door(5.184,8.829),canopy:[ivory,2.788,2.088,.821]},car(14.039,3.088,5.276,iron)],
   ...screen([[0,3.785],[6.494,11.661],[16.432,19.122]],1.752)}
]
