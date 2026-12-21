import {blank,pane} from '../parcelasB3/casas.js'
import {house,shade} from './casas.js'
import {frame,post} from './marquesinas.js'

const white='#fbfaf3',iron='#575456',stone='#92877a',brown='#805841',glass='#b5c5ce'
const pin=[-633.2,156.5],inner={continuation:true}
const above={...blank(white),partyTop:3.591}
const street={trim:iron,ground:[pane(.814,1.083,'nogal',.128,2.351,'#e1bb99')],
 upper:[shade(.544,1.973,'#959493',.676,2.213)],
 ledges:[[.773,2.197,2.583,.183,.621,stone]]}
const rear={ground:[pane(.448,2.435,'carbon',.48,2.324,'#afb4bc')]}
const rearUpper={...blank(white),partyTop:3.124}
const flank={...blank(white),upper:[pane(.619,1.47,'lamas',.676,2.213,'#858381')]}
const high=x=>pane(x,1.116,'lamas',.686,2.166,brown)
const garden={...blank(white),ground:[pane(.807,1.972,'carbon',.047,2.591,glass)],
 patches:[[.505,7.101,3.728,1.818,iron],[.496,2.874,3.83,1.569,white]],
 upper:[high(.149),high(.702),high(.903)]}
const end={...blank(white),ground:[pane(.332,2.227,'vidrio',.134,2.519,glass)],
 patches:[[.44,3.796,3.728,1.818,iron],[.32,2.633,3.83,1.569,white]],
 upper:[high(.732)],ledges:[[.555,3.464,2.653,.108,.976,brown]]}

// 42bh, 42bq. The front corner of the white roof empties onto
// the drive. The setback beside it has a lower stone entrance.
// Only the two steel feet, the stone and the rear bay touch the soil.
const parking=frame({
 feet:[
   post(.118,.136,.092,2.594,iron),post(3.604,.148,.092,2.594,iron),
   [-4.298,-1.89,1.686,5.079,3.477,stone,[1,2,3]],
   [-1.89,.038,2.696,5.448,3.022,white,[3]],
   [-3.067,-1.89,5.079,5.459,3.022,white,[0,1,2,3]]
 ],
 plates:[
   [0,3.739,.004,5.419,2.594,3.238,white],
   [-1.895,.011,2.686,5.412,3.022,3.231,white,[3,5]],
   [-4.302,-1.886,1.684,5.087,3.477,3.591,stone,[5]],
   [-3.067,-1.89,5.079,5.459,3.022,3.242,white,[0,1,2,3,5]]
 ],
 panes:[
   [-3.03,1.674,-2.36,1.674,.071,2.361,'#585556','carbon'],
   ...[1.212,2.365].map(y=>[-4.291,1.679,-1.89,1.679,y,y+.016,'#b1aa9d',null,true]),
   [-4.298,1.686,-4.298,2.728,-1.558,3.477,stone],
   [-3.067,5.079,-4.298,5.079,3.24,3.477,stone],
   [-1.89,1.686,-1.89,2.698,-1.5,3.477,stone]
 ]
})
export const prismaPaseo=[
 [20411,1,'-641.2,166.8/-639.9,162.1/1','42bl',house([4,3,-636.3,163.1],white,[1,3.124],pin,rear)],
 [20411,3,'-636.3,163.1/-637.5,167.8/1','F5696',inner],
 [20412,7,'-633.2,156.5/-628.6,157.7/2','42bs',house([11,10,-631.3,164.9,3,-635.1,158.8],white,[2,6.412],pin,street)],
 [20412,1,'-637.5,167.8/-636.3,163.1/2','42bq',rearUpper],
 [20412,2,'-636.3,163.1/-635.1,158.8/2','42bh',flank],
 [20412,3,'-635.1,158.8/-635,158.4/2','42bq',above],
 [20412,4,'-635,158.4/-633.8,158.7/2','42bq',above],
 [20412,5,'-633.8,158.7/-633.2,156.4/2','42bq',above],
 [20412,6,'-633.2,156.4/-633.2,156.5/2','42bq',inner],
 [20412,8,'-628.6,157.7/-630.6,165/2','42bb',garden],
 [20412,9,'-630.6,165/-631.3,164.9/2','42bb',inner],
 [20412,10,'-631.3,164.9/-632.4,169.2/2','42bb',inner],
 [20413,3,'-630.6,165/-631.8,169.4/2','42bb',house([4,1,-632.4,169.2],white,[2,6.412],pin,end)],
 [20413,1,'-632.4,169.2/-631.3,164.9/2','42bb',inner],
 [20413,2,'-631.3,164.9/-630.6,165/2','42bb',inner],
 [20414,2,'-640.2,151.7/-636.6,152.7/1','42bq',house([12,6,-635.2,154.8,10,-633.8,158.7],white,[1,3.591],pin,parking)]
]
