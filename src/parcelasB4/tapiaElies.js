import {runs} from '../parcelasA/lindes.js'
import {bed,jambs,leaf,post} from './huecos.js'

const ivory='#fbf6ec',brick='#ac624f',ash='#a3a29b',umber='#694c3f',steel='#3e454d'
const chalk=[2.318,.245,'#eee6d9',null,'#b8775c']
const lattice=[1.046,'perforada','#9d513c',1.72]
const arc=leaf(2.55,3.126,1.66,'#48372f','simple',{pad:[7.12,'#c79773']})
const blue='#6998ba',pedestrian=leaf(14.708,1.024,1.886,blue,'simple',{pad:[3.92,'#c9b9aa']})
const car=leaf(22.017,2.411,1.923,blue,'simple',{apron:[.868,'#91a7af'],pad:[6.47,'#d7c2ac']})
const concert=leaf(5.529,3.949,2.051,'#252629','lisa',{crest:['simple','#332f2e',.627],pad:[7.71,'#a9a39d']})

// From the last posts in A up to the blank flank of the five-storey
// block. U increases towards Peris' lower numbers on the Elíes side.
export const tapiaElies=[
 {id:'arcadas-porton',plot:5719,source:'41l',a:[-760.3,15.6],b:[-761,7],
   wall:[.548,.26,'#9a6954','ladrillo','#e1d3ae'],top:[.995,'simple','#513f31',1.375],
   piers:jambs(arc,.342,1.711,'#ae7655','#f6eadb'),entries:[arc],reserve:3.66},
 {id:'hiedra-arcadas',plot:5719,source:'41d',a:[-789.842,.557],b:[-788.6,18.3],
   wall:[1.358,.296,'#c59f7a','mamposteria'],shoots:[[4.41,12.76,1.383,.61],[13.46,17.796,1.34,.66]],
   fans:[[15.463,4.234,6.161,.87]]},
 {id:'elies-festival',plot:5720,source:'41m',a:[-758.6,36.5],b:[-759.2,28.6],
   wall:[2.472,.274,'#e1c2a8'],entries:[concert],
   // A few painted bands identify the black gate without adding a sign
   // texture, a commercial marker or a second entrance.
   panels:[[5.529,3.71,.978,.743,null,'#eee0ae',.062],[5.529,3.716,.121,1.628,null,'#b55b40',.059],
     [5.529,3.72,.123,.761,null,'#557343',.058],[5.529,2.885,.536,.993,null,'#594340',.057],
     [5.529,.68,.926,.819,null,'#282721',.053],[2.954,.992,1.307,.845,null,steel],[2.74,.349,.291,.421,null,ivory]]},
 {id:'elies-chapa',plot:5720,source:'41l',a:[-760,19.6],b:[-760.3,15.6],wall:[2.38,.246,'#d5bb94'],
   entries:[leaf(1.913,3.291,1.968,umber,'lisa',{crest:['simple',umber,.521],pad:[4.43,'#c0aa8c']})]},
 // Two distinct leaves on the garden face. The adjacent pale cupboard
 // at the far end of the screen does not open onto a driveway.
 {id:'elies-azul',plot:5721,source:'41b',a:[-756.2,66.2],b:[-758.6,36.5],
   wall:[.701,.234,ivory],top:lattice,noRim:true,entries:[pedestrian,car],
   piers:[post(.158,.316,2.098,ivory,ash),post(6.018,.364,1.832,ivory,ash),
     ...jambs(pedestrian,.409,2.053,ivory,'#7c9097'),...jambs(car,.4,2.058,ivory,'#7c9097')],
   beams:[[29.254,1.065,.97,2.16,.155,.347,'#ede7d7']],
   panels:[[15.425,.311,.257,1.237,null,'#384756',-.04],[29.24,.969,1.696,.189,'crema',ivory,-.023]],
   shoots:[[.32,6.21,1.711,1.389,'#a64462'],[6.22,13.787,1.732,1.172,'#934358'],[16.14,20.4,1.736,.921],[23.52,28.976,1.722,1.256]],
   trees:[[1.381,2.791,9.614,'cypress',.672],[4.881,4.055,7.452,'cypress',.739],[8.501,3.479,4.637,'copa',1.179],
     [12.452,3.115,3.976,'copa',1.143],[24.75,4.92,4.578,'copa',1.045]],
   beds:[bed('#85844c',.17,29.4,.31,9.46),bed('#c8af90',14.143,15.253,.23,10.03),bed('#b4a08b',20.69,23.38,.23,9.121)]},
 ...runs('peris-colorado',5721,'41a',[-787.8,39.1],[-789.7,69.2],[
   [2.414,{wall:[2.113,.26,'#d7c6ab',null,'#995445']}],
   [14.417,{wall:[.48,.276,'#b99477'],top:[1.182,'perforada','#b8583c',1.7],noRim:true,
     bands:[[0,12.003,1.661,.548,'#a45142',.024,.215]],piers:[post(2.451,.158,1.666,brick),post(7.473,.151,1.674,brick)],
     trees:[[4.145,4.673,7.898,'cypress',1.373]],parasols:[[10.298,2.319,12.475,6.839]]}],
   [0,{source:'41c',wall:chalk,trees:[[12.955,2.699,8.994,'cypress',.701],[14.471,4.604,9.763,'cypress',.703]],
       panels:[[6.318,3.369,1.035,.316,'pintada','#d9d4c7']]}]]),
 {id:'elies-fondo-solar',plot:5721,source:'41c',a:[-789.7,69.2],b:[-756.2,66.2],
   wall:[1.771,.188,'#dad3bb','pelado'],trees:[[16.481,2.616,3.659,'copa',1.336],[22.238,1.995,4.684,'copa',1.257]]},
 {id:'elies-obra',plot:5722,source:'41e',a:[-753.9,94.1],b:[-756.2,66.2],
   wall:[1.872,.237,'#ede9df','pelado'],top:[.767,'brezo','#78695e',2.461],noRim:true,
   entries:[leaf(25.574,3.865,1.993,'#717a80','lisa',{crest:['alambre',steel,.58],apron:[.859,'#808381'],pad:[4.846,'#adaca1']})],
   panels:[[14.308,3.485,.937,.421,'pintada','#b6a798'],[22.531,.444,.211,1.102,null,'#6f6356']]},
 {id:'peris-obra',plot:5722,source:'41c',a:[-789.7,69.2],b:[-790.9,92.1],
   wall:[.643,.251,'#cfc4aa','viejo'],top:[1.822,'alambre','#827d79',2.474],noRim:true,stiles:[2.858,'#79756e',.046],
   panels:[[3.406,6.731,1.566,.69,'brezo','#4c4542',.109],[9.329,4.885,1.025,.69,'brezo','#4a4442',.109],
     [20.807,3.74,1.035,.688,'brezo','#554c49',.109]],beds:[bed('#b6a994',.29,22.17,.23,31.5)]}
]
