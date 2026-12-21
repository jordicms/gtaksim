import {blank,pane} from '../parcelasB3/casas.js'
import {house,door,shade,chalk} from './casas.js'

// Six cream two-storey oriels, not six houses with ground-floor doors.
// The first floor has the same spring line on Colón and on Querol.
// The two entrances under projecting BU remain fully recessed.
const pin=[-888.6,163.7],step=3.517
const ivory='#efdfca',sand='#e0c29e',brickTint='#d6a37d',cement='#afa69b',bead='#b4876c'
const thin='#c89c81',glass='#eeeae5',silver='#a7a5a0',graphite='#5b5956'
const skin={...blank(ivory),trim:thin,commonFloors:true,dado:[cement,.662]}
const lines=w=>[[.5,w,2.214,.043,thin]]
const solid=w=>({...skin,groundOnly:true,patches:lines(w)})
const windowAt=(x,w,c='media')=>pane(x,w,c,.779,2.714,glass)
const brick=(w,slots=[windowAt(.495,1.171,'persiana')])=>({...skin,upper:slots,
 strips:[[.5,w,brickTint,'ladrillo']],patches:[...lines(w),[.5,w,step-.222,.281,bead]],
 overlays:[[.5,w,step-.144,.028,ivory,null,.078]]})
const corner=w=>({...skin,upper:[windowAt(.5,.714)],patches:[...lines(w),[.5,w,step-.219,.27,bead]]})
const main=[windowAt(.087,1.374),pane(.238,1.294,'carbon',.88,2.477,'#574436'),
 windowAt(.419,2.177),windowAt(.74,1.886),windowAt(.934,1.233)]
const strip={...brick(13.013,main),align:pin,storeys:[3,3*step],tiledCorner:[14,21,27,3.519,1.237,1.433],
 ground:[door(.419,2.54,'#564841','persiana',2.181)],recesses:[[0,.201,cement]],
 patches:[[.154,4.004,2.214,.043,thin],[.759,6.259,2.214,.043,thin],[.5,13.009,step-.222,.281,bead]]}
const store={...skin,groundOnly:true,ground:[door(.492,2.174,silver,'persiana',2.712)],
 recesses:[[0,.208,cement]],patches:[[.08,.525,2.214,.043,thin],[.913,.582,2.214,.043,thin]]}
const entry={...brick(2.816),ground:[door(.494,1.298,'#49362d','carbon',2.309),
  pane(.14,.223,'lamas',2.873,3.081,graphite),pane(.841,.219,'lamas',2.477,2.935,graphite)],
 recesses:[[0,1.357,'#bc896d']],patches:[[.501,2.814,step-.222,.281,bead],
   [.494,2.09,2.302,.342,brickTint,'ladrillo'],[.197,.383,-.208,2.518,brickTint,'ladrillo'],
   [.793,.383,-.208,2.518,brickTint,'ladrillo'],[.059,.32,2.214,.043,thin],[.931,.369,2.214,.043,thin]]}
const garage={...skin,groundOnly:true,ground:[door(.499,2.379,'#9b938a','persiana',2.833)],
 recesses:[[0,.234,cement]],patches:[[.066,.406,2.214,.043,thin],[.934,.407,2.214,.043,thin]]}

const buried={ground:[],upper:[],continuation:true}
const fascia=w=>({patches:[[.5,w,-.049,.163,bead]],
 overlays:[[.5,w,.036,.034,'#f3d9ba',null,.08],[.5,w,-.089,.046,bead,null,.052]]})
const flank={...blank(ivory),...fascia(1.007),trim:ivory,ground:[windowAt(.461,.506)],
 upper:[windowAt(.46,.521,'persiana')]}
function pair(total,w,split=false){
 const low=split?[.261,.739].map(x=>windowAt(x,w)):[windowAt(.5,w)]
 return {...blank(ivory),trim:ivory,...fascia(total),ground:low,upper:low.map(([x,width])=>shade(x,width,chalk,.796,2.714))}
}

export const marfil=[
 [18911,14,'-908.6,162.8/-895.6,163.4/3','41iv',strip],
 [18911,15,'-895.6,163.4/-893,163.6/3','41iz',solid(2.608)],
 [18911,16,'-893,163.6/-890.9,163.7/3','41jd',brick(2.102)],
 [18911,17,'-890.9,163.7/-887.3,163.8/3','41in',solid(3.601)],
 [18911,18,'-887.3,163.8/-885.3,163.9/3','41jd',{...brick(2.003),upper:[pane(.497,1.114,'lamas',.809,2.724,chalk)]}],
 [18911,19,'-885.3,163.9/-881.6,164.1/3','41in',solid(3.705)],
 [18911,20,'-881.6,164.1/-880.4,164.2/3','41iq',corner(1.204)],
 [18911,21,'-880.4,164.2/-880.5,165.4/3','41iq',corner(1.205)],
 [18911,22,'-880.5,165.4/-880.9,168.8/3','41iy',store],
 [18911,23,'-880.9,168.8/-881.1,170.7/3','41jc',brick(1.911)],
 [18911,24,'-881.1,170.7/-881.6,175.7/3','41io',solid(5.025)],
 [18911,25,'-881.6,175.7/-881.9,178.5/3','41iw',entry],
 [18911,26,'-881.9,178.5/-882.3,181.7/3','41iw',garage],
 [18925,0,'-893,163.6/-895.6,163.4/3','41iz',house([4,2,-895.5,162.4],ivory,[2,step*2],pin,{...buried,cantilever:[step,0]})],
 [18925,2,'-895.5,162.4/-892.9,162.6/3','41iz',pair(2.605,1.801)],
 [18925,1,'-895.6,163.4/-895.5,162.4/3','41iz',flank],
 [18925,3,'-892.9,162.6/-893,163.6/3','41iz',flank],
 [18926,0,'-887.3,163.8/-890.9,163.7/3','41in',house([4,2,-890.8,162.7],ivory,[2,step*2],pin,{...buried,cantilever:[step,0]})],
 [18926,2,'-890.8,162.7/-887.2,162.8/3','41jd',pair(3.601,2.088)],
 [18926,1,'-890.9,163.7/-890.8,162.7/3','41in',flank],
 [18926,3,'-887.2,162.8/-887.3,163.8/3','41in',flank],
 [18928,0,'-881.6,164.1/-885.3,163.9/3','41iq',house([4,2,-885.2,162.9],ivory,[2,step*2],pin,{...buried,cantilever:[step,0]})],
 [18928,2,'-885.2,162.9/-881.5,163.1/3','41iq',pair(3.705,2.243)],
 [18928,1,'-885.3,163.9/-885.2,162.9/3','41iq',flank],
 [18928,3,'-881.5,163.1/-881.6,164.1/3','41iq',flank],
 [18927,0,'-880.5,165.4/-879.5,165.5/3','41ip',house([4,2,-879.9,168.9],ivory,[2,step*2],pin,{...flank,cantilever:[step,3],bearing:[.011,.086]})],
 [18927,1,'-879.5,165.5/-879.9,168.9/3','41ip',pair(3.42,2.151)],
 [18927,2,'-879.9,168.9/-880.9,168.8/3','41ip',flank],
 [18927,3,'-880.9,168.8/-880.5,165.4/3','41ip',buried],
 [18924,0,'-881.1,170.7/-880.1,170.9/3','41io',house([4,2,-880.6,175.8],ivory,[2,step*2],pin,{...flank,cantilever:[step,3],bearing:[.011,.086]})],
 [18924,1,'-880.1,170.9/-880.6,175.8/3','41jc',pair(4.925,1.423,true)],
 [18924,2,'-880.6,175.8/-881.6,175.7/3','41io',flank],
 [18924,3,'-881.6,175.7/-881.1,170.7/3','41io',buried],
 [18923,0,'-881.9,178.5/-880.9,178.6/3','41iw',house([4,2,-881.3,181.8],ivory,[2,step*2],pin,{...flank,cantilever:[step,3],bearing:[.011,.086]})],
 [18923,1,'-880.9,178.6/-881.3,181.8/3','41iw',pair(3.225,1.994)],
 [18923,2,'-881.3,181.8/-882.3,181.7/3','41iw',flank],
 [18923,3,'-882.3,181.7/-881.9,178.5/3','41iw',buried],
 [18921,0,'-886.9,179/-892.8,178.5/5','41iq',house([5,2,-892.4,174.8],sand,[5,15.318],pin)],
 [18915,0,'-903.4,185/-903.6,185/1','F5330',house([16,5,-906.5,175.9,10,-892.8,178.5],sand,[1,step],pin)]
]
