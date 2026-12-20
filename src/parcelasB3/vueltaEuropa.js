import {gate,posts,planks} from '../parcelasA/lindes.js'
import {bend,piers} from './perimetros.js'
const end=[-400.4,-311.2],start=[-441.1,-313.3],corner=[-445.6,-308.7],back=[-443.7,-287.2]
const stone='#e7d8c0',white='#fffcf6',steel='#656868'
const wall={wall:[1.239,.234,stone,'travertino'],top:[.669,'lamasBlancas',white,2.673],noRim:true}
export const vueltaEuropa=[
 {id:'europa-vidrio',plot:1179,a:end,b:start,source:'33cp',reserve:7.518,...wall,pierFinish:'travertino',
   piers:[[.893,1.598,2.336,stone],[5.551,.523,2.057,stone],[9.942,.52,2.137,stone],[11.784,.512,2.145,stone],
     ...posts(16.427,40.571,5,.31,1.946,stone)],
   entries:[gate(3.492,3.407,1.638,white,'lamasBlancas',.289,{single:true,scribed:true,pad:[13.219,'#d7c6b7']}),
     gate(10.876,1.225,1.798,white,'lamasBlancas',.18,{pull:[.83,steel],pad:[5.215,'#d5c9b9']})],
   boxes:[[.847,.592,.551,.461,'#c7c7bb',-.022,'caja']],bands:planks(20.717,40.549,2.484,2,.741,.069,white,.142,.077),
   beams:[23.163,28.454,33.411,38.012].map(x=>[x,.096,2.49,1.533,.189,.092,white]),
   vines:[[16.691,23.674,2.939,'#94739c',.652]],fronds:[[25.349,5.637,5.943,.98],[35.631,4.122,5.433,1.039]],
   trees:[[31.661,6.828,5.444,'copa',1.204]]},
 ...bend('europa-piscina',1179,'33aq',[start,[-443.4,-312.7],[-444.7,-311.6],[-445.3,-310.4],corner],wall),
 {id:'jaume-piscina',plot:1179,source:'33ap',a:corner,b:back,reserve:3.942,...wall,pierFinish:'travertino',
   piers:posts(.186,21.456,5,.349,2.017,stone),
   fronds:[[6.34,2.493,6.828,1.161]],trees:[[1.128,2.033,4.768,'copa',.864],[17.552,1.846,4.934,'copa',1.086],[19.168,1.72,6.186,'cypress',.757]]}
]
