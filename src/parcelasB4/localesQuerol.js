import {pane,blank} from '../parcelasB3/casas.js'
import {house,rail,iron,chalk} from './casas.js'

// The short BU over the agency is the FIRST floor. A similar flight
// continues across three doors as far as the right-hand party wall
// at No. 30. Only the shop sheet plus its existing relief sit below.
// The slender return lies inside the wall of the supporting BU.
const hidden={continuation:true,ground:[],upper:[]}
const ivory='#f9f2ea',wine='#ac5147',cream='#efdfc6',melon='#c78869'
const agency=[-866.91,36.443],corner=[-870.262,68.583]
const heights=[4,13.404],step=3.351
const recessA={...hidden,rest:hidden,whole:[4,2,-866,38.5,3,-867.2,38.4],align:agency,
 storeys:[2,7.011],enclosed:true,
 retailBase:{edge:1,id:'asesoria-garcia-julve',ring:[
   [-866.738,34.495],[-866.7,34.5],[-867.2,38.4],[-867.238,38.395]]}}
const jamb={...blank(ivory),patches:[3.335,6.821].map(y=>[.5,.602,y,.183,wine])}
const advisor={tone:ivory,trim:wine,commonFloors:true,plain:true,
 bays:[[0,1.083,{tone:ivory,trim:wine,
   upper:[.356,.644].map(t=>pane(t,1.108,'vidrio',.854,2.788,'#c8d0d5')),
   overlays:[.356,.644].map(t=>[t,1.109,6.051,.34,chalk,'persiana']),
   patches:[[.5,2.274,4.102,.241,'#747881']],
   ledges:[[.5,2.328,4.087,.054,.106,'#a2a3a0'],[.5,3.951,6.81,.199,.043,wine],
     [.5,3.951,3.281,.231,.059,wine,-1.099]]},1.176]]}

const recessB={...hidden,rest:hidden,whole:[4,1,-869.4,59.1,2,-868.4,59.2,3,-869.4,68.7],
 align:corner,storeys:heights,enclosed:true,
 retailBase:{edge:2,id:'fuit-lounge',ring:[
   [-870.441,68.596],[-869.241,56.996],[-869.2,57],[-870.4,68.6]]}}
const triple=(a,b,c)=>[pane(.16,1.446,a,.942,2.32),pane(.454,.897,b,.942,2.32),pane(.785,1.734,c,.942,2.32)]
const floors=(w,d=.041)=>[1,2,3,4].map(n=>[.5,w,step*n-.121,.173,d,melon])
const end={upper:[pane(.5,1.347,'vidrio',.101,2.459)],rails:[rail(.5,2.067,1.017,iron)],
  slab:melon,ledges:[[.5,2.172,13.256,.176,1.044,melon]]}
const bar={tone:cream,trim:melon,commonFloors:true,plain:true,
 // Return the 56 mm edge of the commercial sheet to the blind plaster.
 ledges:[[.001,.153,-.193,step+.193,.063,'#ebdfce']],
 bays:[[0,.99,{rows:[triple('media','cerrada','vidrio'),triple('media','persiana','media'),
    triple('persiana','media','cerrada')],ledges:floors(9.559)}],
   [.82,0,end]]}
export const localesQuerol=[
 [19842,7,'-866.7,34.5/-867.2,38.4/2','41hl',house([8,3,-870.5,35.9],ivory,[2,7.011],agency,hidden)],
 [19842,6,'-866.7,33.9/-866.7,34.5/2','41hl',jamb],
 [19842,0,'-867.2,38.4/-867.2,39/2','41hl',jamb],
 [19843,0,'-866.7,34.5/-865.6,34.6/1','41hl',recessA],
 [19843,1,'-865.6,34.6/-866,38.5/1','41hn',advisor],
 [19856,0,'-870.4,68.6/-869.4,59.1/3','41hm',recessB],
 [19856,2,'-868.4,59.2/-869.4,68.7/3','41hk',bar],
 [19850,13,'-869.2,57/-869.2,57.6/4','41hk',{...hidden,storeys:heights,align:corner}],
 [19850,14,'-869.2,57.6/-869.4,59.1/4','41hk',hidden],
 [19850,15,'-869.4,59.1/-870.4,68.6/4','41hk',hidden]
]
