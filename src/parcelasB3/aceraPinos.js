import {gate,posts} from '../parcelasA/lindes.js'
import {bend,piers,screen,postSolid} from './perimetros.js'

// Left to right from Las Vegas, southeast corner, then uphill along
// Jaume I. The last point is also the first of lazos-norte, CP 1096.
const a=[-398.6,-242.3],b=[-421.2,-243.7],c=[-436.8,-244.7],d=[-441.2,-240.8]
const e=[-442.4,-215.1],f=[-443.322,-196.674],g=[-444.1,-180.7]
const sand='#eed3ad',rock='#dfc4a0',russet='#d3a789',white='#fffcf2',teak='#765136',iron='#575757'
const base={wall:[.942,.238,rock,'mamposteria',white],pierFinish:'tosca',
 top:[.883,'lamasBlancas',white,1.756],noRim:true}
const door=(u,depth,c=white,t='lamasBlancas',w=1.061)=>gate(u,w,1.849,c,t,.183,
 {pull:[.215,iron],back:c,pad:[depth,'#d7ad8a',.087,'ceramica']})
const jamb=us=>piers(us,sand,1.966,.408,white)
const hedge=screen([[4.602,9.023],[10.939,15.639]],2.477,.71,.285,.217)
const wood=[3.796,11.541]
const pier=(x,y)=>([x,.386,1.417,3.027,y,.376,rock])
export const aceraPinos=[
 {plot:1096,id:'vegas-pareja',a,b,source:'33df',reserve:5.779,...base,
   wall:[1.003,.24,russet,'mamposteria',white],top:[.574,'lamasBlancas',white,1.855],
   piers:[...posts(.169,11.638,4,.283,1.747,sand,white),...jamb([13.465,17.549,18.614,22.404])],
   entries:[gate(12.574,1.233,1.818,white,'lamasBlancas',.137,{apron:[1.256,white],repeat:1,
     pad:[4.942,'#d7ac86'],pull:[.877,iron]}),
     gate(20.503,3.202,1.823,white,'lamasBlancas',.157,{scribed:true,single:true,pad:[18.826,'#c7ae93']})],
   trees:[[2.24,2.411,3.191,'copa',.714],[16.372,2.042,3.841,'copa',.824]],
   ...screen([[4.468,9.248]],1.971,.598,.394,.69)},
 {plot:1096,id:'vegas-arco',a:b,b:c,source:'33dd',reserve:7.517,yard:118,keepKerb:true,...base,
   entries:[door(9.984,7.166,white,'lamasBlancas',1.239)],
   piers:jamb([.323,4.217,9.081,10.879,14.934]),...hedge,
   clipped:[...hedge.clipped,[9.023,10.939,.285,2.477,.71,2.19],
     [9.023,9.473,.285,2.19,.71,2.071],[10.489,10.939,.285,2.19,.71,2.071]],
   beams:[...wood.map(x=>pier(x,4.431)),[7.668,8.278,2.711,.319,4.43,.327,teak],
     ...posts(3.783,11.752,7).map(([x])=>[x,.152,2.921,.171,5.75,3.521,teak])],
   solids:[...hedge.solids,...wood.map(x=>postSolid(x,4.431,.386))],
   trees:[[1.569,2.717,4.754,'copa',1.217],[13.213,3.961,5.088,'copa',1.171]]},
 ...bend('vegas-giro-pinos',1096,'33al',[c,[-438.6,-244.2],[-440.2,-243],[-440.8,-242.1],d],base),
 {plot:1096,id:'jaume-pinos',a:d,b:e,source:'33du',reserve:9.073,...base,
   piers:[...posts(.126,18.965,5,.358,1.994,sand,white),...jamb([19.794,24.536])],
   entries:[gate(22.179,4.116,1.964,white,'nervios',.204,{scribed:true,pad:[18.889,'#c7b5a4']})],
   beams:[[22.153,4.861,2.094,.139,.174,.259,white]],
   trees:[[3.421,7.461,4.246,'copa',.828],[17.398,3.818,6.677,'copa',1.698],[19.433,1.904,5.82,'copa',1.36]],
   ...screen([[.235,4.73],[12.72,18.184]],2.231,.62,.284,.929)},
 {plot:1096,id:'jaume-cipres',a:e,b:f,source:'33dq',reserve:7.799,yard:120,keepKerb:true,...base,
   wall:[1.162,.24,sand,'travertino'],pierFinish:'travertino',
   piers:[...jamb([.282,2.325,4.138]),...posts(7.637,17.811,3,.323,2.087,sand)],
   entries:[door(3.247,6.924,white,'lisa',1.145)],
   trees:[[.728,2.64,6.81,'copa',1.635],[5.977,3.112,6.892,'cypress',.968],
     [12.322,3.456,4.163,'copa',.978],[15.892,2.413,4.771,'copa',1.065]],
   boxes:[[2.368,.545,.577,.396,'#dbdcd1',-.021,'caja']]},
 {plot:1096,id:'jaume-balaustres',a:f,b:g,source:'33dr',reserve:9.356,wall:[.928,.223,sand,'tosca',white],
   top:[.619,'balaustre',white,1.037],pierFinish:'tosca',
   piers:[...jamb([1.885,3.775,7.964,9.715]),...posts(12.617,15.748,1,.339,1.829,sand,white)],
   entries:[door(2.84,8.547,teak,'liston',1.193),door(8.845,8.263,teak,'liston',1.128)],
   ...screen([[.016,1.717],[3.86,7.925],[9.884,15.994]],2.494,.73,.291,.716),
   trees:[[1.331,4.307,4.991,'copa',1.076],[6.425,3.986,4.189,'copa',1.145],[13.688,1.712,3.492,'copa',.82]]}
]
