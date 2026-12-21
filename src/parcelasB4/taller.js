import {blank,pane} from '../parcelasB3/casas.js'
import {joined,house,door,shade,chalk} from './casas.js'

// The workshop below has an illustrated shutter. Its existing shop panel
// owns the entire frontage. Neither the gallery nor the stairs cover it.
const align=[-860.741,72.24],courses=[3,10.36]
const biscuit='#dcbe96',cream='#eaccaa',rim='#c4aa8d',white='#fffcf6'
const frame=(w,c=white)=>({tone:cream,trim:white,upper:[shade(.5,w,c,.459,2.966)],
 ledges:[3.454,6.907].map(y=>[.5,w+.161,y+.426,.061,.116,rim])})
const diz={tone:cream,plain:true,align,storeys:courses,tallShop:.543,commonFloors:true,
 bays:[[0,.077,{}],[.037,.938,{...frame(3.399),
   rows:[[shade(.25,1.682,'#f3dbb9',.395,2.824),shade(.75,1.692,'#eee0c8',.392,2.829)],
     [pane(.25,1.68,'vidrio',.412,2.871),pane(.75,1.691,'media',.407,2.888)]],
   ledges:[3.271,6.544].map(y=>[.5,3.554,y+.379,.107,.079,rim])}],
   [.809,.938,frame(.997,'#ebd3a9'),.067],[.986,.067,{}]]}
const stair='#899699'
const stairs={tone:biscuit,
 ground:[door(.46,1.293,chalk,'vitrinas',2.553)],
 recesses:[[0,.374,'#f1e2d3']],dado:['#e6d3bc',.91,'laja'],
 stairLight:[.491,1.011,3.746,9.803,stair],
 patches:[[.5,2.915,6.887,.204,'#bd946a'],[.5,2.914,9.845,.236,'#c59e74']]}
const screen={tone:cream,trim:rim,
 upper:[pane(.251,1.604,'media',1.246,3.116),pane(.749,1.612,'media',1.246,3.116)],
 patches:[3.451,6.902].flatMap(y=>[[.501,3.448,y+.364,.893,'#e1e2da']]),
 ledges:[3.459,6.917].map(y=>[.501,3.589,y+.343,.099,.149,'#91735e'])}
const right={tone:biscuit,
 ground:[door(.61,3.254,'#9b9d9d','seccional',2.988)],
 recesses:[[0,.346,'#a7937d']],dado:['#e1d6c6',.912,'laja'],
 bays:[[0,.065,{}],[.078,.996,screen],[.84,.996,frame(.767),.034],[.995,.034,{}]]}
// The blank wall above Sequiota is a corrugated party wall. Do not
// continue the stair or the apartment windows around that corner.
const party=(w,h)=>({...blank('#eee0b0'),
 patches:[[.5,w,3.682,h-3.682,'#fff5cf','chapaVertical']]})
const ring19572=[[-861.4,77.9],[-860.9,73.3],[-857,73.6],[-857.3,78.2]]
export const taller=[
 [19573,0,'-860.6,70.4/-860.2,65.9/3','41fl',diz],
 [19572,0,'-861.4,77.9/-861.3,76.7/3','41fl',joined([5,2,-860.9,73.3],cream,courses,align,
   ring19572,{0:right,3:party(4.111,10.36)})],
 [19577,0,'-860.9,73.3/-860.6,70.4/4','41fl',house([4,2,-856.7,70.7],cream,[4,12.284],align,stairs)],
 [19574,0,'-857.3,78.2/-857,73.6/4','41fm',house([13,4,-856.7,70.7,8,-848.2,66.7],cream,[4,12.197],align)],
 [19574,12,'-844.6,79.1/-857.3,78.2/4','41fm',party(12.711,12.197)],
 [19575,0,'-857,73.6/-856.7,70.7/5','F5488',house([4,2,-852.9,71],cream,[5,14.693],align)],
 [19576,0,'-851,71.1/-847.7,71.4/1','F5488',house([4,2,-848,74.3],cream,[1,3.519],align)]
]
