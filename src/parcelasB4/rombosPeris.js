import {pane} from '../parcelasB3/casas.js'
import {house,door,rail,shade,grill,chalk,iron} from './casas.js'

// Peris 30, 28, 26. The two closely spaced doors of 28 are indoors
// of one recess. The clear width of each leaf is smaller than the bay.
// The parts at the rear retain their storeys but have no street doors.
const pink='#f5c2ae',tile='#d88e66',sand='#e5cbaa',white='#fcfbf7',clay='#b87254'
const joinery='#9a6b55',old='#d8bea0',brown='#59463b',graphite='#3c3734'
const three={tone:pink,trim:pink,
 ground:[door(.166,1.034,brown,'carbon',2.346),door(.486,1.484,old,'portal',2.752),
   grill(.8,1.155,brown,.484,2.369)],
 dado:['#e4d7c0',.841,'laja'],recesses:[[0,.516,'#c59785'],[1,.411,'#b37657']],
 upper:[.166,.484,.805].map((t,j)=>pane(t,j===1?1.179:1.101,j===1?'vidrio':'nogal',.091,2.487,joinery)),
 rails:[.166,.484,.805].map(t=>rail(t,1.364,.177,'#79624b','floron')),
 ledges:[[.5,7.408,3.349,.122,.161,'#cda08b'],[.496,6.451,6.217,.684,.377,pink]],
 cap:['barras',3,.899,graphite]}
const diamonds={tone:tile,trim:white,frame:chalk,surround:chalk,
 ground:[grill(.727,1.303,iron,.511,2.166)],
 // The interior and threshold share the same surveyed spot height.
 loggias:[{from:0,to:0,walkIn:true,t:.218,w:2.368,d:.832,guard:0,soffit:.223,
   inside:'#b87551',lining:tile,slots:[[.254,.816,-.018,2.164,'carbon','#805945',iron],
     [.695,1.027,-.018,2.164,'chapaVertical','#b5a990']]}],
 upper:[shade(.253,1.101,'#d7d4ca',.097,2.414),shade(.726,1.313,'#dedace',.849,2.344)],
 rails:[rail(.246,3.048,.631,iron)],guard:1.072,
 cap:['calado',0,.852,'#cd855f'],
 diamante:[.052,.5,.947].map(t=>[t,.439,7.109,.642,white,.131]),
 ledges:[[.5,6.317,3.262,.12,.143,white]],
 patches:[[.707,3.674,-.416,1.094,'#f2eee5','laja'],[.5,6.299,6.548,.122,white],
   [.019,.094,3.38,3.239,white],[.98,.094,3.38,3.239,white],
   [.253,.878,5.75,.113,white],[.724,.991,5.68,.112,white]]}
const low={tone:white,surround:clay,
 ground:[door(.138,.948,'#4e453f','nogal',2.389),grill(.648,1.51,iron,.762,2.184)],
 dado:['#e7d7c0',.576,'laja'],recesses:[[0,.272,'#b98164']],
 patches:[[.138,1.374,2.38,.215,clay],[.046,.208,.441,1.96,clay],[.23,.207,.441,1.96,clay],
   [.291,2.438,3.463,.245,clay,'ladrillo'],[.776,2.396,3.463,.245,clay,'ladrillo']],
 ledges:[[.5,6.207,3.201,.097,.187,'#efede4']]}

export const rombosPeris=[
 [19623,0,'-838.4,85.6/-838.1,81.4/3','F5506',house([11,3,-834,79.9,7,-830.3,84.3],sand,[3,9.568],[-835,82.066])],
 [19622,2,'-822.9,80.7/-822.3,88.1/2','41fv',house([4,0,-826.9,87.8],pink,[2,6.852],[-822.633,84.112],three)],
 [19618,11,'-823.4,74.4/-822.9,80.7/2','41fx',house([15,1,-834.6,78.8,6,-836.3,73.6],tile,[2,6.682],[-823.32,79.136],diamonds)],
 [19616,8,'-823.9,68.2/-823.4,74.4/1','41fz',house([14,12,-836.3,73.6,3,-839.7,67.2],white,[1,3.911],[-823.65,71.34],low)],
 [19617,0,'-841.9,79.3/-841.5,73.2/2','F5505',house([4,2,-840.4,73.3],sand,[2,6.726],[-840.55,77.4])],
 [19619,0,'-840.7,79.4/-840.4,73.3/3','F5505',house([9,3,-837.1,73.5,6,-836.2,78.7],sand,[3,9.377],[-837.09,75.2])],
 [19620,0,'-842.9,85.3/-842.3,79.9/1','F5506',house([10,3,-840.7,79.4,6,-834.1,81.7],sand,[1,3.374],[-841.94,82.13])],
 [19621,0,'-830.4,87.6/-833.8,87.4/2','F5506',house([5,2,-833.7,85.9],pink,[2,6.852],[-822.633,84.112])]
]
