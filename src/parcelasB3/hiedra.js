import {gate} from '../parcelasA/lindes.js'
import {bend,screen,piers} from './perimetros.js'

// The long screen of ivy has a car entrance with white pine-cone
// pillars. The adjoining dark louvres turn onto Las Vegas WITHOUT
// another gap. Both thresholds are on Amèrica, beside one another.
const a=[-234.7,-301.3],b=[-255.4,-302.6],c=[-257.6,-300.6],d=[-260.2,-263]
const e=[-261.5,-244.5],f=[-257.1,-239.1],g=[-239.7,-238.2]
const white='#fbfaf3',black='#353746',grey='#524b43',ivory='#eddec6'
const base={wall:[.376,.224,white]},stone='#d4c6b5'
const ivy={...base,top:[1.295,'tenis','#3b5547',1.604],noRim:true}
const blades={...base,top:[1.854,'nervios',black,1.719],noRim:true}
const walk=(u,w,depth)=>gate(u,w,1.076,grey,'simple',.121,{pad:[depth,stone],sections:w>2?2:1,mid:[.889,.064,grey]})
const leaf=u=>[u,.363,1.327,white,ivory,'piña']
const orchard=[['#879654',[14.613,1.241],[34.141,1.241],[34.141,19.127],[15.023,19.127]]]
export const hiedra=[
 {id:'europa-once',plot:1283,source:'34cn',a,b,reserve:2.529,...ivy,
   piers:piers([6.876,8.503,16.337,20.259],white,1.487,.348,white),
   entries:[walk(7.678,1.215,1.916),walk(18.298,3.464,2.978)],
   ...screen([[0,6.682,1.674],[8.704,16.124,1.321],[20.445,20.727,1.776]],1.714,.469,.048,.29),
   vines:[[2.526,4.658,1.747,'#f1afbe',.341],[9.868,10.865,1.481,'#efe3c1',.337]]},
 {id:'europa-chaflan',plot:1283,source:'34cy',a:b,b:c,...ivy,...screen([[0,2.971]],1.863,.617,.092,.218)},
 {id:'america-diecinueve',plot:1283,source:'34ci',a:c,b:d,reserve:14.885,...ivy,
   piers:[leaf(20.633),leaf(24.796)],numbers:[[24.788,.983,'19',.114,white,black]],
   entries:[walk(22.707,3.716,7.728)],beds:orchard,
   ...screen([[0,8.287,2.161],[8.287,15.224,2.29],[15.224,20.448,1.942],
     [24.992,31.556,1.931],[31.556,37.684,2.141]],2.163,.742,.152,.176),
   trees:[[13.81,5.148,4.631,'copa',1.249],[25.424,4.836,3.087,'copa',.918],[32.678,7.845,3.573,'copa',1.019]],
   vines:[[.724,2.173,2.042,'#8e9b46',.54],[8.359,11.632,2.563,'#95ab5d',.764],[30.772,32.316,2.385,'#839c4d',.697]]},
 {id:'america-antracita',plot:1282,source:'34ck',a:d,b:e,reserve:3.376,...blades,yard:943,keepKerb:true,
   piers:piers([3.447,7.465,8.193,9.854],white,2.591,.463),
   beams:[[5.455,4.56,2.429,.416,.224,.523,white],[8.927,2.454,2.604,.277,1.967,3.961,white]],
   entries:[gate(5.461,3.486,2.245,'#3c3740','lisa',.142,{single:true,pad:[.426,stone],handle:false}),
     gate(9.033,1.122,2.409,black,'liston',.143,{pull:[.878,ivory],pad:[3.415,stone]})]},
 ...bend('america-vuelta-antracita',1282,'34cl',[e,[-261.3,-243.1],[-261,-242],[-260.3,-241],[-259.7,-240.2],[-259,-239.7],[-258.1,-239.3],f],blades),
 {id:'vegas-antracita',plot:1282,source:'34cl',a:f,b:g,reserve:8.339,...blades,
   specimens:[[.447,3.321,5.814,'olivo',2.342]],
   beds:[['#7c934f',[.113,1.006],[13.986,1.006],[13.986,8.369],[.116,8.369]]]}
]
