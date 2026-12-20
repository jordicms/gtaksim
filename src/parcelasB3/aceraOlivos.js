import {gate,posts} from '../parcelasA/lindes.js'
import {bend,screen,piers} from './perimetros.js'

// CP 1178. The driveway under the paired shutters is independent of
// the slider at the other end. The passage against CP 1180 has its own
// leaf in setoTorres. The outer line here ends at its western jamb.
const stone='#e6ccb1',white='#fffcf3',grey='#51473f',wood='#a77654',cream='#e7d2af'
const a=[-443.7,-287.2],b=[-442.9,-278.2],d=[-441.5,-255.3]
const e=[-436.9,-250.7],f=[-426.3,-250.012],g=[-416.831,-249.396],h=[-401.8,-248.4]
const slab=(y,colour=stone)=>({wall:[y,.267,colour,'tosca'],top:[1.965-y,'lamasBlancas',white,1.934],pierFinish:'tosca',noRim:true})
const high=slab(1.37)
const foot=(u,w,depth)=>gate(u,w,1.904,white,'lamasBlancas',.213,
 {pull:[.21,grey],pad:[depth,'#d7c6b7',.047,'ceramica'],back:'#c5c6bf'})
const jambs=us=>piers(us,stone,2.067,.427,cream)
export const aceraOlivos=[
 {plot:1178,id:'jaume-corredera',source:'33do',a,b,reserve:10.736,...slab(.934),
   entries:[gate(2.678,3.892,1.919,white,'lamasBlancas',.203,{single:true,pad:[17.238,'#dfcebd'],scribed:true}),
     foot(7.401,1.137,9.592)],
   piers:jambs([.425,4.963,6.531,8.243]),
   trees:[[5.631,1.867,4.126,'cypress',.61],[.819,1.951,5.318,'cypress',.795]],
   fronds:[[6.222,3.716,6.082,1.139]]},
 // Split the shared door run at a vertex outside the garage throat.
 {plot:1178,id:'jaume-mallorquinas',source:'33dn',a:b,b:d,reserve:11.421,...slab(.961),
   entries:[foot(3.683,1.236,9.326),foot(7.069,1.164,10.052),
     gate(9.976,3.509,1.886,white,'lamasBlancas',.225,{basement:[10.086,1.987,-.921,cream],
       mid:[.841,.116,white],shutter:white,handle:false}),foot(12.967,1.146,8.892)],
   piers:[...jambs([.86,2.742,4.613,6.172,7.913,12.049,13.858]),...posts(16.838,22.808,2,.415,2.039,stone,cream)],
   bands:[[14.064,22.936,1.165,.412,stone,-.016,.246,'tosca']],
   fronds:[[2.168,2.119,5.917,1.188],[5.209,2.761,5.589,1.106]],
   trees:[[15.986,2.121,4.271,'copa',1.117],[21.035,4.155,3.3,'copa',.788]],
   boxes:[[.847,.834,.426,.365,'#bdb9ac',-.022,'caja']]},
 ...bend('vegas-giro-piedra',1178,'33dp',[d,[-441.2,-253.8],[-440.2,-252.3],[-438.7,-251.1],e],high),
 {plot:1178,id:'vegas-lamas',source:'33db',a:e,b:f,reserve:6.004,...high,
   piers:posts(.153,8.011,3,.342,1.991,stone,cream),specimens:[[3.498,2.957,4.566,'olivo',1.907]],
   ...screen([[5.231,8.501]],2.431,.736,.359,.593)},
 {plot:1178,id:'vegas-chimenea',source:'33da',a:f,b:g,reserve:6.17,
   wall:[.935,.246,stone,'tosca',cream],top:[.914,'puntas',grey,1.351],noRim:true,pierFinish:'tosca',
   piers:jambs([1.649,3.41,6.802,9.158]),
   entries:[gate(2.527,1.208,1.908,grey,'puntas',.212,{apron:[.953,grey],pad:[5.974,'#c39272']})],
   hearth:[4.931,1.788,2.614,1.926,2.214,.387],solids:[[3.424,6.239,.739,2.829]],
   beams:[[8.269,.107,1.382,2.959,1.025,.156,wood],[8.225,2.536,2.794,.224,.98,.171,wood]]},
 {plot:1178,id:'vegas-olivo',source:'33cz',a:g,b:h,reserve:10.122,
   wall:[.767,.234,stone,'tosca'],top:[1.203,'lamasBlancas',white,2.312],pierFinish:'tosca',
   piers:posts(.156,14.912,4,.369,1.969,stone,cream),
   specimens:[[4.642,4.762,4.876,'olivo',2.409]],
   trees:[[11.251,3.973,3.882,'copa',1.187]],...screen([[9.305,14.963]],2.111,.697,.296,.743)}
]
