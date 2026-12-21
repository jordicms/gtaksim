import {blank} from '../parcelasB3/casas.js'
import {house,door} from './casas.js'

// V14 (August, post-refurbishment). The old blue fascia and flaking
// render belong to the January picture. The white rim turns the corner
// over a blind end wall. The perforated strips face the playing fields.
const brick='#efce9e',fascia='#fcfbf8',jamb='#ede7d7',vent='#71848b'
const base={...blank(brick),finish:'ladrillo',trim:jamb,dado:['#c3c0b9',.339]}
const crown=w=>[.5,w,3.126,.809,.539,fascia]
const end=w=>({...base,ledges:[crown(w)]})
const moduleCount=9
const slots=Array.from({length:moduleCount},(_,i)=>[
 (i+.5)/moduleCount,3.445,2.553,.577,vent,'vidrio'
])
function ribbon(width,positions,plant=[]){
 // Shallow, dark transoms in the same cladding atlas as the rest of B4.
 // Keep a single strip on each return rather than individual mullions.
 return {...base,patches:slots,ground:positions.map(t=>door(t,1.103,'#858d90','cerrada',2.24)),
   ledges:[crown(width),...Array.from({length:moduleCount-1},(_,i)=>[
     (i+1)/moduleCount,.619,2.546,.58,.463,jamb
   ]),...plant]}
}
const shed=ribbon(37.545,[.216,.401,.596,.788],[
 [.102,4.129,3.935,.768,-4.717,'#9b9fa1',-6.873]
])
export const vestuarios=[
 [21071,0,'-653.8,70.9/-661.7,71.6/1','V14',house([8,2,-665,34.2,5,-657.6,31],brick,
   [1,3.935],[-659,51],{...end(9.006),roofTone:'#93979b'},base)],
 [21071,1,'-661.7,71.6/-665,34.2/1','V14',{...shed,flues:[[.765,4.893,.687,.84,'#727474','metal']]}],
 [21071,4,'-664.5,31.5/-657.6,31/1','V14',end(7.997)],
 [21071,3,'-664.3,34.2/-664.5,31.5/1','V14',end(3.233)],
 [21071,5,'-657.6,31/-657.4,33.7/1','V14',end(3.255)],
 [21071,2,'-665,34.2/-664.3,34.2/1','V14',end(1.206)],
 [21071,6,'-657.4,33.7/-656.8,33.7/1','V14',end(1.121)],
 [21071,7,'-656.8,33.7/-653.8,70.9/1','V14',ribbon(37.321,[.282,.719])]
]
