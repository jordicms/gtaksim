import {blank,pane} from '../parcelasB3/casas.js'
import {joined,house,door,shade,rail,grill,iron} from './casas.js'

// The two bays to the left of the old ochre screen are different in
// 41gb/41ge and the undated CP photos. Use the dated shutters and door,
// keeping both BU outlines, heights and side walls at the party line.
const white='#fbfaf8',cream='#f2eade',milk='#f7f4ed',grey='#e2dcd4',silver='#c4c6c2'
const clay='#db8c64',wood='#b66f43',sand='#d6ab85',tan='#ae935e'
const glazed={tone:clay,trim:white,finish:'ladrillo',plain:false,eave:.198,teja:true,
 upper:[shade(.269,2.194,white,.849,2.486),pane(.732,2.117,'media',.847,2.477,'#dddddb')],
 ledges:[[.5,4.877,5.929,.142,.136,white],[.5,4.846,3.407,.156,.162,white]]}
const oriel={tone:grey,
 ground:[pane(.119,.973,'carbon',.06,2.322,'#a09e8c','#9e9d8e'),
   grill(.534,1.368,'#735d50',.694,1.892)],
 dado:['#dad1c0',.625,'pelado'],recesses:[[0,.386,'#b0a89f']],
 bays:[[0,.021,{}],[.046,.075,{tone:clay,finish:'ladrillo',trim:white,
   upper:[pane(.494,.65,'vidrio',.854,2.484)]},.964],
   [.07,.964,glazed],[.904,.013,{}]]}
const backBrick={...blank(grey),patches:[[.821,6.11,4.067,2.774,'#e5a181','ladrillo']]}
const ivoryBay={tone:cream,trim:white,
 cap:['barras',2,.874,'#f8f8f3'],
 upper:[shade(.262,2.316,white,1.105,2.622),shade(.738,2.311,white,1.105,2.622)],
 patches:[[.5,4.709,4.431,.081,'#45403d']],
 ledges:[[.5,5.011,4.479,.056,.127,white],[.5,4.983,6.041,.211,.144,white]]}
const newBay={tone:cream,
 ground:[door(.364,2.947,wood,'seccional',2.373),door(.833,1.038,'#b3774e','seccional',2.353)],
 dado:['#ded1c1',.858],recesses:[[0,.548,'#d7c8b7'],[1,.671,'#dbcec0']],
 bays:[[0,.023,{}],[.109,.035,{tone:cream,upper:[pane(.5,.767,'vidrio',1.092,1.51)]},.922],
   [.141,.922,ivoryBay],[.986,.013,{}]]}

// Lower pair beside the solar. The brick spine changes from a blind
// ground-floor panel between the grilles to a narrow balcony pier.
const two={tone:milk,trim:milk,
 ground:[grill(.161,1.467,iron,.688,2.397),grill(.649,1.112,iron,.673,2.411),door(.882,.935,'#bd9d85','portal')],
 dado:['#dad0ba',.67,'pelado'],recesses:[[2,.319,'#bda38e']],
 patches:[[.427,2.056,.683,1.724,'#f5c29f','ladrillo'],[.772,.476,.676,1.739,'#ebaa83','ladrillo']],
 bays:[[0,.013,{}],[.073,.936,{tone:milk,cap:['barras',0,.951,iron],
   upper:[pane(.25,1.332,'media',.822,2.532),pane(.747,1.345,'media',.822,2.532)],
   overlays:[[.5,2.697,4.131,.289,iron,'barras',.127]]}],
   [.498,1.054,{tone:'#e29462',finish:'ladrillo',cap:['ático',0,1.069,'#b56036']}],
   [.534,.01,{tone:milk,upper:[shade(.191,1.004,tan,.12,2.474),pane(.793,1.007,'media',1.093,2.458)],
    patches:[[.491,.527,3.373,2.324,'#eaa679','ladrillo']],
    folded:[{edge:[[0,.024],[0,.934],[.926,.934],[.926,.024]],bulge:.104,paint:milk,rail:'#696350'}],
    ledges:[[.457,2.45,6.491,.146,.861,milk]],cap:['ático',2,.653,milk]}]],
 ledges:[[.49,5.688,3.237,.157,.975,milk]]}
const classic={tone:sand,trim:milk,frame:milk,surround:milk,
 ground:[grill(.266,1.101,tan,.645,2.572),door(.659,1.345,'#b4a58c','chapaVertical',2.582),
   door(.879,.837,'#b69479','portal',2.586)],
 recesses:[[1,.379,'#e6d5bd'],[2,.431,'#bda17d']],dado:['#e5d7c4',.629,'laja'],
 upper:[pane(.267,1.041,'media',.357,2.617),shade(.681,1.511,'#bfac92',.095,2.609)],
 rails:[rail(.267,1.16,.101,tan,'floron'),rail(.681,2.108,.716,tan,'forja')],
 cap:['calado',3,.853,'#f5e1c4'],ledges:[[.5,6.189,6.81,.184,.146,milk]],
 overlays:[.267,.68].map(t=>[t,.241,6.324,.226,'#be7947','roseton'])}

const ring19604=[[-839.4,28.8],[-839.1,24.5],[-841.3,24.3],[-841.2,22.7],[-827.5,23.7],[-827,29.9],
 [-830.2,29.6],[-833.9,29.3],[-837.1,29]]
export const parejasPeris=[
 [19609,10,'-825.3,50.6/-824.9,56.4/2','41gb',house([11,2,-841.6,54.6,6,-835.7,49.8],grey,[2,6.854],[-824.982,54.1],oriel)],
 [19609,0,'-824.9,56.4/-842.1,55.2/2','41gc',backBrick],
 [19608,3,'-825.8,44.7/-825.3,50.6/2','41ge',house([6,0,-835.7,49.8],cream,[2,6.77],[-825.44,47.945],newBay)],
 [19607,0,'-838,49.6/-837.7,46.7/3','F5500',house([6,3,-841.1,43.4],cream,[3,9.199],[-836.566,45.2])],
 [19605,10,'-827,29.9/-826.4,36.4/2','41gd',house([12,2,-841.7,28.7,6,-834.2,32.7],milk,[2,6.692],[-826.64,32.36],two)],
 [19606,0,'-834.1,31.7/-833.9,29.3/3','F5499',house([4,2,-830.2,29.6],milk,[3,9.792],[-832.234,30.871])],
 [19604,0,'-839.4,28.8/-839.1,24.5/2','41gf',joined([11,3,-841.2,22.7,7,-827,29.9],sand,[2,6.958],[-827.283,26.24],
   ring19604,{4:classic})]
]
