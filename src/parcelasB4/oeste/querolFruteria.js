import {blank,pane} from '../../parcelasB3/casas.js'
import {house,door,shade,rail,chalk,iron} from '../casas.js'
import {mouth} from './piezas.js'

// Querol 52, the greengrocer and both fronts of the dark-windowed
// corner. The shop at 52 keeps its catalogue panel on the ground.
const pearl='#dcdbd6',lead='#8f9296',white='#f3efe5',cream='#eadcbc',maroon='#7d4a40',green='#304a3e'
const s52=3.194,at52=[-878.7,244.2]
const guard={wall:.957,guard:1.157,kind:'barras',rail:lead}
const no52={align:at52,storeys:[4,4*s52],commonFloors:true,tone:pearl,trim:'#f1efe9',plain:true,
 upper:[shade(.439,1.293),shade(.594,1.297)],
 loggias:[{t:.171,w:3.918,d:1.317,...guard,lining:pearl,inside:'#efece5',relative:true,
   slots:[[.29,1.387,.062,2.247,'cerrada','#d7d3ca'],[.746,1.173,.914,1.394,'media','#d9dcdc']]}],
 bays:[[0,0,{}],[.731,.693,{tone:pearl,trim:'#f1efe9',loggias:[{from:0,t:.5,w:3.262,d:1.064,...guard,lining:pearl,inside:'#efece5',relative:true,
   slots:[[.35,1.341,.062,2.247,'cerrada','#d7d3ca'],[.775,.791,.914,1.394,'media','#d9dcdc']]}]}]],
 cap:['ático',0,.644,pearl]}
no52.bays[0][2]={tone:pearl,trim:'#f1efe9',plain:true,upper:no52.upper.map(([t,...q])=>[t/.731,...q]),
 loggias:no52.loggias.map(q=>({...q,t:q.t/.731}))}
delete no52.upper
delete no52.loggias

const grocer={tone:white,trim:'#ded8ca',plain:false,teja:true,eave:.231,
 ground:[mouth(.563,2.717,'#a5a7a7',2.574),pane(.137,.713,'media',1.287,2.143,chalk,iron)],
 recesses:[[0,.153,'#c6c0b3']],dado:['#c9c3b7',.418],patches:[[.563,3.123,2.637,.351,'#e2dccd']]}

const s50=3.187,corner=[-876.9,226.4]
const belts=w=>[1,2,3].map(n=>[.5,w,n*s50-.128,.264,.071,maroon])
const base={tone:cream,trim:maroon,surround:'#f3ead5',plain:true,dado:['#a49b8e',.632]}
const garage=t=>[mouth(t,2.513,green,2.571,'chapaVertical')]
const dark=(t,w=1.156)=>shade(t,w,'#5c4d44',.931,2.377)
const south={...base,ground:garage(.483),recesses:[[0,.174,'#b09f7e']],upper:[dark(.487)],ledges:belts(3.51)}
const centre={...base,ground:garage(.5),recesses:[[0,.174,'#b09f7e']],
 rows:[[pane(.48,1.473,'media',.074,2.391,'#5c4d44')],[],[pane(.48,1.473,'cerrada',.074,2.391,'#5c4d44')]],
 rails:[rail(.5,2.976,.873,iron,'barras',1,1),rail(.5,2.976,.873,iron,'barras',3,3)],
 boxes:[[.5,2.976,.873,cream,2,2,'galeria',2.587,maroon]],ledges:belts(3.5)}
const north={...base,ground:garage(.437),recesses:[[0,.174,'#b09f7e']],upper:[dark(.531)],ledges:belts(3.91)}
const tarrega={...base,ground:[door(.123,1.171,green,'chapaVertical',2.486),pane(.263,.594,'media',1.471,2.301,iron,'barras'),
   pane(.603,1.034,'persiana',.941,2.301,'#8b8176'),pane(.768,1.643,'media',.941,2.301,'#5c4d44')],
 recesses:[[0,.309,'#c9b995']],upper:[dark(.137),dark(.367,.843),dark(.459,1.396),dark(.901,.873)],ledges:belts(9.69)}

// Number 24: pale brick, a metal double-height oriel and French doors.
const brick='#cfcac2',taupe='#857a70',steel='#aeb4b5'
const s24=3.209,at24=[-861.9,221.2]
const no24={tone:brick,trim:'#f4f2ec',finish:'ladrillo',plain:true,dado:[taupe,s24-.083],
 ground:[door(.112,1.413,'#565b5e','luna',2.553),pane(.436,2.594,'lamas',.914,2.411,'#6f706f'),mouth(.803,2.687,'#c4c4bf',2.553)],
 recesses:[[0,.647,taupe],[2,.171,taupe]],
 upper:[pane(.62,1.237,'persiana',.083,2.421,chalk),pane(.852,1.237,'media',.083,2.421,chalk)],
 rails:[rail(.62,1.594,.476,'#8ea79b','mate'),rail(.852,1.594,.476,'#8ea79b','mate')],
 boxes:[[.253,3.426,.817,steel,1,2,'galeria',3.047,'#8b9294']],cap:['barras',4,.914,lead]}

export const querolFruteria=[
 [18850,0,'-879.4,251.1/-878,237.3/4','F5325',no52],
 [18851,0,'-859.9,237.4/-878,237.3/1','45an',house([10,0,-859.9,237.4,5,-867.7,232.3],white,[1,3.341],[-877.8,234.7])],
 [18851,1,'-878,237.3/-877.5,232.1/1','45an',grocer],
 [18852,0,'-870.9,232.2/-877.5,232.1/4','45ag',house([15,0,-870.9,232.2,7,-867.1,225.5],cream,[4,4*s50],corner)],
 [18852,1,'-877.5,232.1/-877.1,228.6/4','45ag',south],
 [18852,2,'-877.1,228.6/-876.8,225.1/4','45ag',centre],
 [18852,3,'-876.8,225.1/-876.4,221.2/4','45ag',north],
 [18852,4,'-876.4,221.2/-866.7,221.2/4','45ah',tarrega],
 [18856,0,'-867.1,225.2/-866.7,221.2/3','45ah',house([6,0,-867.1,225.2,3,-857.3,221.8],brick,[3,3*s24],at24)],
 [18856,1,'-866.7,221.2/-857.1,221.2/3','45ah',no24],
 [18856,2,'-857.1,221.2/-857.3,221.8/3','45ah',blank(brick)]
]
