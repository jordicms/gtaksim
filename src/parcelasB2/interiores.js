import {plantas} from './plantas.js'
import {catalogo,hueco,persiana,puerta,garaje,balconera,baranda,mirador,antepecho,blanco,negro} from './fincas.js'

// Rear wings and light wells of plots whose street front was already
// closed by a neighbouring batch. Nothing here faces a street, except the
// bays that the previous survey left without a wall of their own.
const f=catalogo(plantas)
const beis='#e3d3b2',pardo='#a5694c'
const vuelo=(w,c)=>({ground:[],upper:[persiana(.5,Math.max(.9,w-1.2))],tone:c})
export const interiores=[
 ...[5406,5407,5530,5531,5532,5533,5534].flatMap(cp=>f(cp,'#e2dac8')),
 ...f(5518,'#d99a80',{19679:{1:{trim:'#efd8c8',upper:[.12,.37,.63,.88].map(t=>balconera(t,1.5)),rails:[baranda(.5,11,.14,negro)],cap:antepecho('#d99a80',.4)}}},{paso:3.05,alto:{19679:5}}),
 ...f(5521,pardo,{19692:{0:{ground:[puerta(.5,1.1)],upper:[persiana(.5,1.1)]}},19695:{0:vuelo(2.4,beis)},19696:{2:vuelo(2.3,beis)},19697:{1:vuelo(2.9,beis)},19698:{0:vuelo(4.2,beis)},19715:{2:vuelo(3.2,beis)}},{paso:3.05,alto:{19695:5,19697:5},tonos:{19695:beis,19696:beis,19697:beis,19698:beis,19715:beis}}),
 ...f(5330,'#e6d3a8',{18913:{1:vuelo(3)},18914:{1:vuelo(4.9)},18917:{1:vuelo(3)},18920:{2:vuelo(3)},18922:{2:vuelo(3)}},{paso:3.1}),
 ...f(5392,'#dcb679',{},{paso:3.2})
]
