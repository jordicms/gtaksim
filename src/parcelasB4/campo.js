import {blank,pane} from '../parcelasB3/casas.js'
import {house,door} from './casas.js'
import {leaf} from './huecos.js'

const sheet='#5980af',ochre='#dfa94d',blue='#254787',rim='#365d94'
const canopy=blank(sheet)
const booth={...blank(ochre),trim:rim}
const access=leaf(9.876,5.047,2.389,blue,'simple',{apron:[1.151,blue],pad:[4.034,'#b3adaa'],sections:2})
export const campoB4=[
 // The corrugated elevation IS the boundary. Its service door is
 // independent of the two-leaf gate between stand and ticket office.
 [21065,1,'-735.2,84.6/-743.3,-10.9/1','41k',house([4,3,-738.4,-11.3],sheet,[1,3.126],[-739,47],{
   trim:rim,stand:true,ground:[door(.201,3.469,blue,'persiana',2.815)]},canopy)],
 [21072,2,'-727.3,103.5/-733.3,104.1/1','41as',house([4,1,-727.9,98.1],ochre,[1,2.809],[-734,98.7],{
   ...booth,pitch:[.941,5.564,.52,'#eeaa84']},booth)],
 [21072,3,'-733.3,104.1/-734,98.7/1','41ar',{...booth,
   ground:[pane(.374,.192,'carbon',1.276,1.762),pane(.619,.174,'carbon',1.276,1.762)],
   patches:[[.131,.383,.583,1.814,'#f1da9d','celosia'],[.219,.078,0,2.79,'#857365']],
   ledges:[[.5,5.615,2.763,.092,.147,rim]]}]
]
export const campoPuerta=[
 // The ball net is on the pitch side of the roof. The lower edge is
 // carried by BU 21065 itself. There is no second collision strip.
 {id:'campo-red',plot:5879,source:'41aq',a:[-738.4,-11.3],b:[-730.7,84.2],
   wall:[0,.016],ballNet:[[-739,47],3.126,3.381,12]},
 {id:'campo-puerta',plot:5879,source:'41as',a:[-735.2,84.6],b:[-734,98.7],wall:[.316,.223,ochre],
   top:[2.228,'nervios',sheet,1.971],noRim:true,entries:[access],
   panels:[[6.071,2.526,2.461,.023,'nervios',rim,-.011],[.649,.917,.523,.228,null,ochre],
     [.652,.727,.331,.337,null,'#4e4b40',-.017],[13.28,1.74,2.597,-.036,null,ochre,-.012],
     [12.968,.877,.918,.408,null,'#433d39',-.018]]}
]
