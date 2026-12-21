import {gate,hedge,rods,runs} from '../parcelasA/lindes.js'
import {piers,screen} from './perimetros.js'

// The parking access of Las Vegas is at right angles to the street.
// The first leaf sits beside a through opening, the second is in the
// shared boundary. There is only a wicket through the white wall.
const white='#fbfaf3',wood='#54433d',iron='#353131',wire='#edeeeb'
const a=[-349.8,-239.2],b=[-355.987,-239.599],c=[-350.9,-229.35]
const d=[-309,-236.5],e=[-316.139,-180]
const stile=u=>[u,.086,1.904,iron]
const coping=[1.012,.167,'#f3efe3']
const wall={wall:coping,top:[.632,'calado',white,1.128],stiles:[2.594,white,.163]}
const tile=[.623,'palmetas',white,.349]
const grille={top:[.773,'simple',wire,1.307],stiles:[2.262,wire,.053]}
const inside=[.918,.167,'#f5f1e7']
const wireWall={wall:inside,top:[.689,'aspas',white,.513],mesh:['simple',white,.678,1.388,1.434],
 stiles:[2.172,white,.062],noRim:true}
export const pasoAdosadas=[
 {id:'vegas-patio-abierto',source:'34ev',plot:1100,a,b,wall:[.461,.141,iron],
   top:[1.398,'simple',iron,1.937],piers:[stile(3.964),stile(5.194),stile(6.142)],reserve:16.707,
   entries:[{u:1.955,w:3.91,pad:[13.682,'#bbb2a4']}],
   beams:[[5.846,.689,.357,.974,1.293,2.369,'#f3ece0'],[5.846,.78,.901,.091,1.292,2.405,'#b76f50']],
   solids:[[5.492,6.192,.134,2.476]],
   beds:[['#bab2a6',[.1,.215],[6.128,.19],[6.687,16.314],[.979,17.705]]]},
 {id:'vegas-patio-medianera',source:'34ex',plot:1097,a,b:c,reserve:6.074,
   wall:[1.016,.184,white],top:[.787,'simple','#5b6b59',1.375],
   entries:[rods(3.795,4.212,1.853,iron,{apron:[.561,wood],pad:[5.58,'#bcb2a5'],mid:[1.412,.048,iron]})],
   piers:piers([1.62,5.977],iron,1.934,.104),
   beams:[[1.619,.122,2.024,.118,.089,.129,'#df9f31']],
   ...screen([[6.155,9.886]],2.118,.529,.19,.752)},
 {id:'vegas-patio-fondo',source:'34ev',plot:1100,a:[-358.5,-222.2],b:[-351.8,-221.3],
   wall:[1.018,.194,white],top:[.693,'aparejo',white,.811],stiles:[2.225,'#d7ad76',.136]},
 ...runs('vegas-hilera',1097,'34em',d,a,[
   [31.617,{reserve:10.47,wall:coping,top:tile,noRim:true,
     piers:piers([.219,1.557],white,1.747,.298),
     entries:[gate(.896,.975,1.671,white,'simple',.187,{mid:[1.092,.039,white],pad:[5.141,'#c7bdaf']})],
     ...screen([[1.723,12.34,2.307],[12.34,24.371,2.413],[24.371,31.613,2.453]],2.467,.756,.19,.229),
     vines:[[4.493,5.569,1.813,'#b46584',.32],[8.518,9.074,1.657,'#d3c291',.216]],
     beds:[['#bcb6af',[1.793,.932],[40.73,.956],[40.833,9.252],[1.726,10.052]]]}],
   [36.582,{source:'34eu',wall:[1.513,.193,white],...grille,reserve:8.876,
     panels:[[2.156,.721,.328,.515,'persiana','#69635e']],
     piers:piers([3.447,4.884],white,1.691,.238),
     entries:[gate(4.162,1.108,1.578,white,'simple',.109,{mid:[1.181,.05,white],pad:[9.037,'#b8b2a1']})]}],
   [null,{source:'34es',...wireWall,reserve:8.319}]]),
 // Only the two public ends are photographed. Use the same low wall
 // as A in the middle, following the CP edge back past the court.
 {id:'vegas-pista',plot:1097,source:'34em',a:e,b:d,...wall,reserve:5.826,
   ...screen([[.014,15.416],[28.441,36.191,1.875],[48.281,53.263,1.857]],2.27,.684,.174,.369),
   trees:[[5.967,2.654,4.637,'poda',1.218],[29.901,13.553,4.941,'copa',1.235],[34.582,34.589,6.494,'copa',1.428]],
   fronds:[[15.219,16.346,8.122,.905],[32.528,26.017,6.91,.774]]},
 hedge('vegas-jardin-hilera',1097,'34em',[-317.122,-212.574],[-343.497,-215.292],1.233,.537)
]
