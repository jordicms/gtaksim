import {gate} from './lindes.js'

// On the seaward side of Ferrandis the former fence followed the street
// axis, about half a metre outside the worn, white garden plinth.
const red='#924632',warm='#a04f38',dark='#683323',white='#fbf6ed',plot=6178
const start=[-72.639,175.73],end=[-90.882,205.567]
const board=(u,w,small=false)=>gate(u,w,1.964,red,'lisa',.079,{
 iron:'tableros',boards:[small?5:6,warm,small?.381:.32],strut:dark,
 sections:2,pull:small?[.047,'#cac4b9',.868,.278]:null,handle:false,
 pad:[small?8.952:6.11,'#c8af97']})
const front={plot,id:'tableros-17',source:'8ce',a:start,b:end,wall:[.594,.228,white,'viejo'],
 louvres:[.588,1.394,4,red,dark,2.693],entries:[board(17.129,1.822,true),board(21.59,3.908),board(25.921,3.784)],
 piers:[16.112,18.149,19.498,23.762,27.979].map(u=>[u,.196,1.997,red,dark]),
 boxes:[[18.334,1.239,.148,.312,'#d6ccc0',-.026,'caja'],[32.13,.377,.561,.424,'#d9d4c8',-.041,'caja']],
 numbers:[[18.567,1.538,17,.128,white,null,-.059]],
 trees:[[1.286,1.381,7.612,'cypress',.667],[2.811,2.575,6.854,'cypress',.642],
   [5.477,1.431,6.034,'cypress',.673],[30.977,6.348,6.56,'orchard',.613]],
 vines:[[13.756,16.01,2.498,'#b13269',.541],[18.333,19.179,2.08,'#be3b6a',.443]],
 clipped:[[7.41,12.741,1.177,1.994,1.088,.173,'#60805f']],
 beds:[['#8d9d5a',[.106,.379],[15.78,.547],[15.831,8.88],[.121,8.693]],
  ['#c7c3af',[19.112,.434],[28.115,.439],[28.336,6.032],[19.211,6.112]]],
 reserve:10.458}
// The short, shared return separates the back of the restaurant from
// the garden. Its continuation belongs to the existing pool enclosure.
export const lindes17=[front,
 {plot,id:'tableros-17-giro',a:[-65.8,179.8],b:start,source:'8cg',wall:[1.663,.173,white],
  top:[.402,'barras',white,1.19],noRim:true,reserve:1.034}]
