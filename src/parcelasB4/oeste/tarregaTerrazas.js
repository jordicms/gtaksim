import {blank,pane} from '../../parcelasB3/casas.js'
import {house,door,chalk,iron} from '../casas.js'
import {mouth,storied} from './piezas.js'

// Corner of Tárrega and Peris. A raised first floor stands over the
// garages, then four rows of continuous terraces. The narrow BUs of
// five and seven levels are pieces of the same skin.
const salmon='#d7a37d',rib='#8e4039',pale='#ead8b9',black='#47464a',railing='#77403b'
const step=3.163,at=[-836,211.8]
const rises=n=>[n,n*step]
const terrace=(t,w,d=1.386,from=2,extra={})=>({t,w,d,from,wall:1.003,guard:1.214,kind:'barras',rail:railing,soffit:.114,
 lining:pale,inside:'#efe3cd',relative:true,slots:[[.27,w*.31,.061,2.264,'cerrada','#d6d0c3'],[.742,w*.24,.061,2.264,'media','#d9d6ce']],...extra})
const base={tone:salmon,trim:salmon,plain:true,dado:[black,.247,'laja']}
const win=(t,w=1.187,m='media')=>pane(t,w,m,.957,2.317,chalk)
const line=(t,w=.327)=>[t,w,rib,null,2,6]

const east=storied({...base,ground:[mouth(.808,1.836,'#8d3c36',2.436,'chapaVertical')],recesses:[[0,.166,'#a06a55']],
 loggias:[{t:.206,w:2.069,d:1.264,from:1,to:1,wall:.944,guard:1.183,kind:'barras',rail:railing,lining:pale,inside:'#efe3cd',
    relative:true,slots:[[.5,1.291,.061,2.264,'media','#d9d6ce']]},
   terrace(.499,5.743)],
 rows:[[win(.707,1.287,'persiana')],[],[],[],[]],
 shades:[[.47,4.963,.837,'#d66f42',4,5]],cap:['ático',0,.717,salmon]})
const middle=storied({...base,ground:[mouth(.263,1.692,'#7f6a66',2.384,'chapaVertical')],recesses:[[0,.166,'#a06a55']],
 rows:[[win(.257,1.216,'persiana'),win(.72,1.194,'persiana')],[],[],[]],loggias:[terrace(.5,4.263,.846)],
 strips:[line(.985,.124)]})
const north=storied({...base,ground:[mouth(.424,1.967,'#eeece4',2.273)],recesses:[[0,.166,'#a06a55']],
 rows:[[pane(.303,1.704,'media',.957,2.317,chalk)],[],[],[],[]],loggias:[terrace(.476,3.546)],strips:[line(.036)]})
const slim={...base,upper:[pane(.52,.914,'media',.957,2.317,chalk)]}
const tarrega=storied({...base,
 ground:[mouth(.052,2.063,'#8b8681',2.506),mouth(.187,2.083,'#8b8681',2.506),pane(.319,1.374,'reja',.974,2.443,'#575356'),
   door(.446,2.284,'#363438','cuatro',2.624),mouth(.587,2.062,'#8b8681',2.506),mouth(.713,2.063,'#a39c93',2.506),
   pane(.93,1.177,'media',.974,2.443,chalk,iron)],
 recesses:[[0,.166,'#a06a55'],[1,.166,'#a06a55'],[3,1.093,'#bd8e6f'],[4,.166,'#a06a55'],[5,.166,'#a06a55']],
 rows:[...[0,1,2,3,4].map(()=>[win(.042),win(.119),win(.497,1.234,'persiana'),win(.823,1.153,'persiana'),win(.942)])],
 loggias:[terrace(.243,3.874),
   {t:.372,w:1.427,d:1.226,from:1,to:1,wall:.944,guard:1.183,kind:'barras',rail:railing,lining:pale,inside:'#efe3cd'},
   terrace(.644,3.923)],
 strips:[line(.158),line(.329),line(.56),line(.73)],
 ledges:[[.446,2.663,2.677-0.63,.141,.214,'#c08e6e']]})
const west=storied({...base,ground:[mouth(.243,2.174,'#8b8681',2.506),mouth(.747,2.174,'#a39c93',2.506)],recesses:[[0,.166,'#a06a55'],[1,.166,'#a06a55']],
 rows:[0,1,2,3].map(()=>[win(.117)]),loggias:[terrace(.617,4.463,.847)],strips:[line(.246)]})

export const tarregaTerrazas=[
 [18837,0,'-813.2,205.4/-812.7,211.3/6','45ak',house([13,0,-813.2,205.4,6,-815.8,201],salmon,rises(6),at,east)],
 [18837,2,'-812.6,211.8/-835.7,211.6/6','45aj',tarrega],
 [18837,9,'-813.9,196.2/-813.6,200.3/6','45ak',north],
 [18840,0,'-813.2,205.4/-814.1,205.5/5','45ak',house([5,0,-813.2,205.4,2,-814.6,200.3],salmon,rises(5),at)],
 [18840,4,'-813.5,201/-813.2,205.4/5','45ak',middle],
 [18841,0,'-813.9,196.2/-816.3,196.4/7','45ak',house([5,0,-813.9,196.2,2,-816.4,193.7],salmon,rises(7),at)],
 [18841,3,'-814.1,193.9/-814,195.7/7','45ak',slim],
 [18841,2,'-816.4,193.7/-814.1,193.9/7','45ak',blank(salmon)],
 [18834,0,'-843.2,211.6/-843.8,211.6/5','45aj',house([5,0,-843.2,211.6,2,-843.4,209.3],salmon,rises(5),at)],
 [18834,4,'-835.7,211.6/-843.2,211.6/5','45aj',west]
]
