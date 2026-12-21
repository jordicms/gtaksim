import {pane} from '../parcelasB3/casas.js'
import {joined,house,door,chalk} from './casas.js'

// The roller and the gate share a recessed line behind BU 19825.
// Its three projecting window bands stop at the edge of Garamar.
const datum=[-864.511,13.556],lime='#e4d7b6',rose='#cb795f'
const hidden={ground:[],continuation:true}
const ground={tone:'#e0d1bf',trim:chalk,dado:['#bcaa94',.76,'travertino'],
 ground:[pane(.198,1.327,'carbon',.06,2.612,'#918478',chalk),door(.659,3.37,'#a19387','persiana',2.746)],
 recesses:[[0,.327,'#b49d86'],[1,.201,'#ac9784']]}
const panel=(...shades)=>[.165,.457,.765].map((x,i)=>pane(x,1.864,shades[i]||'persiana',.849,2.46,chalk))
const triples={tone:lime,trim:chalk,ground:panel(),rows:[panel(null,null,'vidrio'),panel('vidrio','vidrio','vidrio')],
 ledges:[0,1,2].map(n=>[.5,7.127,3.378*n,.23,.077,rose]),
 patches:[[.5,7.131,9.941,.193,rose]]}
const ring19827=[[-883.4,15.4],[-883.2,13.7],[-883.1,11.9],[-885.3,11.6],[-885,8.4],[-882.1,8.6],
 [-872.9,9.3],[-871.7,9.3],[-871.1,9.4],[-867,9.7],[-864.1,9.9],[-864.9,17],
 [-870.7,16.5],[-870.4,12.9],[-873,12.7],[-873,12.9],[-874.5,12.8],[-876.5,12.6],
 [-876.7,15.5],[-876.7,16],[-877.1,16],[-880,15.7]]
export const trasGaramar=[
 [19827,0,'-883.4,15.4/-883.2,13.7/4','41gy',joined([23,7,-871.7,9.3,15,-873,12.7],lime,[4,13.512],datum,
   ring19827,{10:ground},true,{keepCourts:true})],
 [19825,0,'-864.1,9.9/-863.6,10/3','41gn',house([5,2,-864.3,17.1],lime,[3,10.134],datum,{cantilever:[3.378,3],bearing:[.082,.139]})],
 [19825,1,'-863.6,10/-864.3,17.1/3','41gn',triples],
 [19825,3,'-864.9,17/-864.5,13.6/3','41gn',hidden],
 [19825,4,'-864.5,13.6/-864.1,9.9/3','41gn',hidden],
 [19828,0,'-873.4,16.3/-873,12.9/5','F5553',house([7,3,-870.4,12.9],lime,[5,15.824],datum)]
]
