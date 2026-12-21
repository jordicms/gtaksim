import {blank,pane} from '../parcelasB3/casas.js'
import {house,door,shade,chalk} from './casas.js'

// The approach looks towards the short end wall. The two high arches
// have a dark soffit, with shutters underneath the stepped eave.
const datum=[-686.5,177.1],wood='#765141'
const brown=(t,w)=>shade(t,w,wood,.849,2.216)
const arcade={
 whiteArcade:{width:2.998,depth:3.968,post:.224},
 ground:[brown(.128,1.396),brown(.413,1.437)],
 upper:[brown(.078,.974),pane(.338,.495,'arco',.816,1.916,wood)],
 ledges:[[.758,3.184,6.271,.112,.131,'#cd774f'],[.249,3.188,6.278,.113,.163,'#bd704e']]
}
const other={...blank(chalk),ground:[brown(.382,1.166)],
 upper:[brown(.526,1.762)],ledges:[[.5,3.908,6.164,.165,.158,'#c27d58']]}
export const galeriaRomerets=[
 [20396,6,'-680,169.7/-680.3,176.1/2','F5692',house([9,0,-686.5,177.1,3,-687.7,168.4],chalk,[2,6.317],datum,arcade)],
 [20396,5,'-684.1,169.7/-680,169.7/2','F5692',{continuation:true}],
 [20396,3,'-687.7,168.4/-683.9,168.4/2','F5692',other],
 [20396,2,'-693.4,168.2/-687.7,168.4/2','F5692',{...blank(chalk),partyTop:3.021}],
 [20396,0,'-686.5,177.1/-694,176.8/2','F5692',{...blank(chalk),solar:[[.583,1.14,7,3,1.15,1.921,.104,.049]]}],
 [20397,1,'-693.1,163.2/-687.5,167.2/1','F5692',house([4,3,-687.7,168.4],chalk,[1,3.051],datum,{ground:[door(.41,2.973,'#8e7361','media',2.274)],roofTone:'#c17855'})],
 [20397,3,'-687.7,168.4/-693.4,168.2/1','F5692',{continuation:true}]
]
