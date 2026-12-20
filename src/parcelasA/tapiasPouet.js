import {gate,posts,rods} from './lindes.js'

const ivory='#faf6eb',cedar='#405339',green='#456253',iron='#363b3e'
const red='#bd714e',turf='#7f974c',paving='#b3a091'
const hedge=(l,r,h,d=.221,t=.683)=>[l,r,d,h,t,.277,'#a5ae7e']
const wire={wall:[.094,.083,ivory],top:[1.235,'tenis','#858f87',2.43],stiles:[2.466,'#858d86',.055],noRim:true}
const solar={plot:1075,id:'pouet-solar',source:'8ay',a:[-92.4,-7.3],b:[-108.3,-8.7],...wire,
 beds:[['#ad9371',[.109,.192],[15.829,.19],[15.995,5.888],[.354,4.545]]],reserve:5.968}
const endSolar={plot:1075,id:'pouet-retorno',source:'8ae',a:[-92.6,-2.7],b:solar.a,...wire}
const porch={plot:1076,id:'pouet-patio',source:'8ay',a:[-87.9,-2.7],b:endSolar.a,
 wall:[.307,.178,'#ab6544','ladrillo'],top:[1.041,'tenis',green],noRim:true,
 palms:[[2.608,3.728,8.305,.811]],specimens:[[3.856,1.429,2.088,'poda',.643]],
 beds:[['#b28a70',[.127,.106],[4.707,.178],[4.839,4.734],[.077,4.686]]],reserve:5.18}
const number1={plot:1081,id:'pouet-jardin-uno',source:'F1081',a:[-90.6,18.2],b:porch.a,
 wall:[.466,.16,ivory],top:[.722,'suma',ivory,.452],rooted:true,
 clipped:[hedge(.127,13.943,1.913,.133,.691),hedge(15.227,20.796,2.151,.155,.658)],
 entries:[rods(14.58,1.219,1.225,cedar,{sections:2,pad:[3.787,'#b38870']})],
 trees:[[1.518,2.118,4.738,'orchard',.758],[10.911,3.339,4.632,'orchard',.627]],
 specimens:[[9.612,3.198,1.663,'yuca',.655],[2.811,2.56,1.824,'yuca',.833]],
 beds:[['#ba8d76',[.524,.789],[20.669,.91],[20.822,4.531],[.115,3.276]],
 ['#d6c2a8',[4.752,3.386],[15.908,4.148],[15.915,6.014],[4.909,5.228]]],reserve:5.063}
const garden={plot:1081,id:'pouet-fondo-uno',source:'F1081',a:[-109.7,17.4],b:number1.a,
 wall:[.476,.151,ivory],top:[1.114,'tenis',green],noRim:true,
 clipped:[hedge(.166,19.027,1.974,.214,.52)],reserve:2.149}

// The iron gate meets the wall of the flats. A short right-angle
// section of perforated terracotta ends before the first parking bay.
const gate1={plot:1077,id:'pouet-travesia',source:'8ba',a:[-79.286,-.459],b:[-88.12,-.637],
 wall:[.428,.184,ivory],top:[.636,'cuatrifolio',red,.381],
 entries:[gate(4.449,7.771,1.12,iron,'calada',.125,{iron:'tablas',laths:[.131,.031,.067],sections:2,
  pad:[8.651,'#aea69f'],handle:false})],
 piers:[[.413,.246,1.243,ivory,ivory],[8.49,.348,1.362,ivory,ivory]],
 beds:[[paving,[.588,.651],[8.266,.652],[8.845,15.248],[.254,14.334]]],reserve:9.035}
const shortWall={plot:1077,id:'pouet-celosia-roja',source:'8ba',a:[-79.218,-6.59],b:gate1.a,
 wall:[.517,.215,ivory],top:[.599,'cuatrifolio','#c2663f',.351],
 bands:[[0,6.11,1.114,.105,ivory,.006,.231]],
 piers:posts(.183,5.897,1,.362,1.247,ivory,ivory),reserve:1.814}
const yellow='#e5c148'
const spaces={plot:1077,id:'pouet-plazas',source:'8az',a:[-38.551,-9.202],b:[-79.022,-8.196],
 wall:[0,.081],parking:[[.404,39.614,.747,4.503,16,0,yellow,[.758,[0,3,6,9,12,14],iron]]],
 beds:[['#9b9693',[.04,.165],[40.235,.176],[40.101,6.964],[.086,7.059]]],reserve:7.132,
 // Slender, brown steel uprights of the canopy over the parking.
 beams:[12.389,18.354,24.351,30.246,36.102].flatMap(u=>[
    [u,.089,1.074,3.609,4.888,.093,'#987454'],[u,5.88,2.766,.124,4.886,.122,'#815b40']]),
 solids:[12.389,18.354,24.351,30.246,36.102].map(u=>[u-.047,u+.047,4.838,4.936])}
const low={plot:1077,wall:[.527,.228,red,'ladrillo'],top:[.531,'entrelazo',ivory,.481],noRim:true,plinth:[.387,ivory]}
const post=u=>[u,.318,1.199,red,'#b47155']
const tiles=(l,r)=>[l,r,1.045,.122,red,0,.251]
const corner={...low,id:'pouet-araucaria',source:'F1077',a:[-27.2,-9.5],b:spaces.a,
 piers:[post(.164),post(5.689),post(11.161)],bands:[tiles(.01,11.347)],
 beds:[[turf,[.188,.264],[11.253,.268],[11.372,5.747],[1.039,6.934]]],
 clipped:[hedge(6.736,11.071,1.067,.252,.551)],
 araucarias:[[6.656,3.352,10.481,2.106]],
 specimens:[[2.347,2.586,3.763,'poda',1.112],[9.857,3.385,2.136,'yuca',.717]],
 reserve:6.113}
const seafront={...low,id:'pouet-terraza',source:'8as',a:[-31.5,18.4],b:corner.a,
 entries:[rods(3.441,4.812,1.127,iron,{recess:.508,sections:2,pad:[7.927,paving]}),
  gate(14.27,2.044,0,ivory,null,0,{pad:[6.24,'#c7a581']}),
  rods(22.248,1.178,1.206,ivory,{pad:[3.438,'#bc8f6c']})],
 piers:[.215,.878,6.014,9.37,13.09,15.45,18.819,21.492,23.014,27.979].map(post),
 bands:[tiles(.05,.968),tiles(5.878,13.206),tiles(15.337,21.637),tiles(22.872,28.194)],
 clipped:[hedge(19.552,21.423,1.074),hedge(23.255,27.769,1.014)],
 beds:[[turf,[19.431,.208],[28.03,.22],[27.637,5.368],[19.627,6.519]],
 ['#c5a58b',[5.947,.255],[19.429,.236],[18.972,7.538],[7.088,4.449]]],
 umbrellas:[[8.963,.882,2.72,1.138,ivory],[11.711,1.087,2.749,1.269,ivory],
   [16.34,1.247,2.741,1.265,ivory],[19.126,1.497,2.739,1.303,ivory]],
 solids:[ [8.927,8.999,.846,.918],[11.675,11.747,1.051,1.123],
   [16.304,16.376,1.211,1.283],[19.09,19.162,1.461,1.533] ],reserve:6.649}
const parking={...low,id:'pouet-verja-india',source:'8aq',a:[-90.6,20.9],b:seafront.a,
 piers:posts(.179,58.991,11,.321,1.201,red,red),bands:[tiles(.027,59.123)],
 parking:[[2.131,47.172,.384,4.134,18]],reserve:7.219,
 beds:[['#b1a59a',[.26,.421],[58.618,.26],[58.596,5.336],[.283,8.837]]]}

const passage={plot:1078,id:'pasaje-tramontana',source:'8av',a:[-91.3,37.1],b:[-34.6,34.6],
 wall:[.694,.192,'#db957c'],top:[.697,'aspas',ivory,.471],piers:posts(.159,56.609,14,.264,1.472,'#c77d65',ivory),
 climbers:[[.614,3.297,1.508],[10.338,13.373,1.423],[17.263,21.871,1.465],[32.741,36.427,1.519],[51.14,54.734,1.367]],
 beds:[['#b8a797',[8.918,3.596],[51.102,3.512],[51.09,5.691],[9.004,5.801]],
 ['#b2a399',[.042,.565],[56.397,.584],[56.27,3.128],[.03,3.411]]],reserve:3.565}
export const tapiasPouet=[solar,endSolar,porch,number1,garden,gate1,shortWall,spaces,corner,seafront,parking,passage]
