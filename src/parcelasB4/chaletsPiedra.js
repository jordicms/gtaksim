import {blank,pane} from '../parcelasB3/casas.js'
import {house,grill,chalk} from './casas.js'

// F5907–09. The drive is on the right, the living area behind the trees.
// Align each stepped roof on ONE ground sample per house. Only the raised
// terraces use the measured level of their outer corner for the stair.
const inner={continuation:true,domestic:true}
const clay='#edc093',nut='#744e38',glass='#b39978',ivory='#fff1d2',melon='#eaa77b'
const ocho=[-561.2,10.2],diez=[-563.3,17.7],doce=[-557.2,34.3]
const porch8={
 cornerPorch:{width:3.11,depth:10.603,post:.397,inside:'#efe6d5',
   stair:['side',9.316,1.504,4,.319,.164,'piedra','#dcbf9e','barras',chalk],
   windows:[[2.483,2.143,.796,2.235,'persiana',chalk,true],[6.282,2.53,.877,2.114,'persiana',chalk,true],
     [9.316,1.196,.681,2.273,'liston',nut,true]]},
 hip:[10.921,1.315,.443,6.821,0,undefined,5.322,clay]
}
const shutter=(t,w=1.419)=>pane(t,w,'mallorquina',.81,2.38,nut)
const pale={
 ground:[pane(.298,1.618,'galeria',.431,2.694,nut),pane(.818,1.167,'portal',.414,2.699,nut)],
 upper:[shutter(.338,1.316),shutter(.912,.879)],
 hip:[8.788,1.168,.527,.989,2.962,undefined,4.22,clay]
}
const porch10={
 colonnade:{rise:0,n:1,width:.404,depth:.438,shade:'#c09161',inside:'#dbc7a1'},
 hip:[3.801,.614,.43,0,8.084,undefined,1.838,clay],rest:inner
}
const low12={
 cornerPorch:{width:6.913,depth:2.273,post:.198,inside:'#d39168',pier:['crema',chalk],
   stair:['front',1.882,1.538,4,.331,.158,'mamposteria','#d3c4a4','barras',chalk],
   windows:[...[.492,1.018,1.544].flatMap(x=>[.698,1.561,2.424].map(y=>[x,.509,y,.847,'vidrio',chalk])),[4.516,1.88,.716,2.376,'nogal',nut]]},
 ground:[grill(.188,1.363,nut,1.394,2.628)],
 hip:[5.975,.852,.446,.223,.181,undefined,2.812,clay]
}
const gable12={
 upper:[pane(.826,2.17,'galeria',.589,2.404,glass)],
 pitch:[1.386,8.983,.564,'#d78d68',.513,1.758]
}
export const chaletsPiedra=[
 [21187,1,'-561.2,10.2/-574.8,10.3/1','42aa',house([4,3,-575.1,-0.6],chalk,[1,3.713],ocho,porch8)],
 [21187,0,'-561.3,-0.6/-561.2,10.2/1','42aa',inner],
 [21187,2,'-574.8,10.3/-575.1,-0.6/1','42aa',inner],
 [21188,0,'-574.8,10.3/-581.6,10.4/1','42aa',house([6,3,-581.6,-1.5],chalk,[1,3.713],ocho)],
 [21188,5,'-575.1,-0.6/-574.8,10.3/1','42aa',inner],
 [21189,7,'-566.9,21.8/-566.8,26.9/2','42ac',house([8,3,-575.6,27.9],ivory,[2,6.263],diez,pale)],
 [21190,0,'-575.2,22/-575.7,22/2','42ac',house([9,3,-571.3,18.7,6,-568.8,20.2],ivory,[2,6.263],diez)],
 [21190,8,'-566.9,21.8/-575.2,22/2','42ac',inner],
 [21191,0,'-563.2,21.7/-563.1,26.9/1','42au',house([4,2,-566.8,26.9],ivory,[1,3.291],diez,porch10)],
 [21192,7,'-575.9,14/-564.1,13.7/1','42au',house([12,11,-563.2,21.7,3,-568.8,19.6],ivory,[1,3.291],diez,{hip:[4.695,.601,.367,0,-2.945,undefined,2.2,clay]})],
 [21192,9,'-563.4,13.7/-563.3,17.7/1','42au',{...blank('#98735a'),ground:[pane(.513,3.643,'mallorquina',.81,3.116,'#92664c')]}],
 [21192,10,'-563.3,17.7/-563.2,21.7/1','42au',{...blank('#98735a'),ground:[pane(.538,2.533,'galeria',.469,2.577,glass)]}],
 [21193,2,'-574.2,38.1/-568.6,37.9/2','42ad',house([7,5,-570.9,38.5],melon,[2,5.854],doce)],
 [21194,2,'-578.9,46.6/-579,36.4/1','42ad',house([12,6,-568.8,34.6,10,-572.1,39.5],melon,[1,3.688],doce,{hip:[7.046,.88,.183,0,0,undefined,3.267,clay]})],
 [21195,7,'-557.2,34.3/-556.9,45.4/1','42ad',house([8,3,-563.1,44.7],melon,[1,3.688],doce,low12)],
 [21195,6,'-568.8,34.6/-557.2,34.3/1','42ad',{...blank(melon),porticoSide:true,aboveCorner:true,ground:[grill(.381,1.212,nut,1.461,2.726),grill(.723,.816,nut,1.371,2.837)]}],
 [21196,1,'-563.3,37.7/-563.1,44.7/2','42ac',house([8,5,-570.8,39.4],melon,[2,5.854],doce,gable12)]
]
