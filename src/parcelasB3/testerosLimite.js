import {blank} from './casas.js'

// Only the rear walls intersect the cell. Keep the existing gardens
// and entrances on the far street. No doors assumed in the backs.
const end={...blank('#fcfaf3'),hoods:[[.5,5.651,5.876,.339,.133,'#a56749',false]]}
export const testerosLimite=[
 [968,1,'-181.7,-267.8/-181.1,-273.7/2','F1289',end],
 [970,1,'-184.3,-268/-183.7,-273.9/1','F1289',{...blank('#fbf9f4'),hoods:[[.5,5.706,2.638,.255,.167,'#a56749',false]]}],
 [972,1,'-182.7,-261.7/-182.2,-267.8/2','F1290',end],
 [973,2,'-180.5,-248.5/-180.1,-253.8/2','F1291',{...end,hoods:[[.5,5.218,5.876,.339,.133,'#a56749',false]]}]
]
