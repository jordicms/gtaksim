import {gate,hedge,posts} from '../parcelasA/lindes.js'
import {screen,bend,piers} from './perimetros.js'

// Àfrica from Europa to Las Vegas. The two garages meet at B. The
// lower pair are back to back with the screens of the narrow passage.
const white='#fbfaf3',grey='#5a6064',teak='#956047',iron='#343536'
const a=[-343.7,-303.4],b=[-344.1,-294.9],c=[-345,-279],d=[-345.6,-264.7],e=[-346.2,-249.7]
const f=[-342.3,-245.5],g=[-318.8,-243.8],h=[-317.4,-262.9],i=[-316.4,-276.8]
const j=[-339.2,-308.2],k=[-324.1,-307.1],l=[-312.3,-306.3],m=[-291.5,-304.8]
const slats=(c,lo=.628,hi=1.852)=>({wall:[lo,.221,white],top:[hi-lo,'lamasBlancas',c,1.924],noRim:true})
const sliding=(u,w,c,depth,h=1.87)=>gate(u,w,h,c,'lamasBlancas',.162,{pad:[depth,'#d7cdbf'],single:true,handle:false})
const clipped=(name,plot,source,a,b,v=2.432,w=.631)=>hedge('escoin-'+name,plot,source,a,b,v,w)

export const arcoAfrica=[
 {id:'africa-fondo-gris',plot:1170,source:'34au',a,b,reserve:3.882,...slats(grey),
   piers:piers([4.509,8.355],white,1.854,.285),entries:[sliding(6.418,3.407,grey,11.548)]},
 {id:'africa-fondo-blanco',plot:1169,source:'34aw',a:b,b:c,reserve:4.662,...slats(white,.747),
   piers:piers([.141,4.087],white,1.838,.284),entries:[sliding(2.117,3.596,white,8.084)],
   fronds:[[12.238,4.067,7.263,1.324]]},
 {id:'africa-dintel',plot:1168,source:'34ay',a:c,b:d,reserve:4.652,wall:[.903,.254,white],
   top:[.932,'calado',white,1.341],noRim:true,
   piers:piers([1.489,3.087,10.355,14.124],white,1.952,.344),
   entries:[gate(2.294,1.181,1.928,iron,'liston',.232,{pad:[5.968,'#dcd0b6']}),
     gate(12.227,3.326,2.185,iron,'lamasBlancas',.114,{pad:[.767,'#dbd3bc'],single:true,handle:false})],
   beams:[[12.222,4.143,2.323,.279,.379,.832,white]]},
 {id:'africa-miel',plot:1167,source:'34az',a:d,b:e,reserve:5.278,...slats(teak,.621,1.984),
   entries:[sliding(2.462,3.602,teak,7.192,1.98)],specimens:[[13.725,3.583,4.618,'poda',1.489]]},
 ...bend('vegas-miel-giro',1167,'34ba',[e,[-345.8,-248.1],[-344.3,-246.5],[-342.9,-245.6],f],slats(teak,.621,1.984)),
 {id:'vegas-miel',plot:1167,source:'34bb',a:f,b:g,reserve:7.261,...slats(teak,.621,1.984),
   beds:[['#7c984e',[.771,.83],[16.131,.83],[16.131,9.313],[1.271,9.313]]],
   trees:[[1.487,1.45,3.673,'copa',1.091],[7.614,2.018,3.683,'copa',1.184]],
   fronds:[[12.173,7.089,4.247,1.119],[15.268,7.818,6.724,1.207]]},
 // Between the two pools a short white return ends where the
 // existing internal hedge begins. The lane itself stays open.
 {id:'vegas-retorno',plot:1167,source:'34bb',a:[-319.85,-263.06],b:h,...slats(white)},
 {...clipped('piscina',1167,'34be',g,h,2.293,.551),...screen([[0,5.17,2.293],[5.17,14.74,2.071],[14.74,19.146,1.882]],2.16,.551,0,-.17)},
 {...clipped('olivo',1168,'34ce',h,i,2.386,.538),...screen([[0,2.87,1.894],[2.87,10.251,1.759],[10.251,13.926,2.386]],2.21,.538,0,-.128),reserve:5.323,
   specimens:[[10.718,3.871,5.451,'olivo',1.939]],fronds:[[3.613,6.041,5.214,.959]]},
 clipped('vuelta',1171,'34bo',i,[-315.9,-283.3],2.332,.512),
 clipped('fondo',1171,'34bo',[-315.9,-283.3],[-314.3,-283],2.332,.46),
 clipped('fondo-este',1177,'34bp',[-314.3,-283],[-313,-282.8],2.147,.46),
 clipped('entre-jardines',1171,'34bh',[-325.49,-286.58],[-326.1,-277.4],2.083,.421),
 clipped('trasera',1177,'34bp',[-313.4,-293.6],[-314.3,-283],2.079,.41),

 ...bend('europa-gris-giro',1170,'34au',[j,[-341.1,-307.3],[-342.7,-306],[-343.5,-304.6],a],slats(grey)),
 {id:'europa-gris',plot:1170,source:'34bf',a:k,b:j,reserve:4.419,...slats(grey),
   piers:piers([5.204,6.896],white,1.907,.304),
   entries:[gate(6.051,1.297,1.825,grey,'lamasBlancas',.217,{pad:[3.708,'#c7b9a2']})],
   specimens:[[.897,1.692,3.779,'candelabro',1.131]]},
 {id:'europa-faroles',plot:1171,source:'34bh',a:l,b:k,reserve:9.531,wall:[.534,.221,white],
   ...screen([[0,5.016],[6.862,11.82,2.217]],2.428,.706,.118,.275),
   piers:[5.185,6.721].map(u=>[u,.344,1.908,white,white,'farolClaro']),
   entries:[gate(5.953,1.119,1.647,white,'nervios',.208,{arc:[.199,white],filledArc:true,pad:[10.212,'#cc9876',.08,'ceramica']})],
   trees:[[11.191,1.278,9.275,'cypress',.688]],fronds:[[9.312,3.486,4.398,.991]]},
 {id:'europa-ovales',plot:1172,source:'34bk',a:m,b:l,reserve:4.916,
   wall:[1.176,.214,white],top:[.793,'ondas','#f6efdb',.946],noRim:true,
   piers:[...posts(.16,4.961,2,.311,1.963,white),...posts(6.668,20.696,5,.311,1.963,white)],
   entries:[gate(5.807,1.328,1.941,'#f3eddb','liston',.148,{pad:[1.916,'#d8c6b7']})]}
]
