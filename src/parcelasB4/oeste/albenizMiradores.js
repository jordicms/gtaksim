import {pane} from '../../parcelasB3/casas.js'
import {door,rail,chalk,iron} from '../casas.js'
import {aboveShop,flight,floors,storied} from './piezas.js'

// Three commercial corners share one main BU. Their photographed ground
// panels already belong to the shop catalogue; only q1-q5 lack one. The white glazed oriels
// are ten separate metre-deep BU, floors one to three.
const brick='#9a7156',white='#f5f2ea',maroon='#7a3b38',base='#c9b093',plinth='#8b5d48'
const step=3.197,at=[-862,288.7],four=[4,4*step]
const face={align:at,storeys:four,commonFloors:true,plain:true,tone:brick,trim:white,finish:'ladrillo',cap:['ático',0,.713,brick]}
const win=(t,w=1.187,m='persiana')=>pane(t,w,m,.907,2.351,chalk)
const french=(t,w=1.413,m='cerrada')=>pane(t,w,m,.071,2.351,chalk)
const slab=(t,w)=>[1,2,3].map(n=>[t,w,n*step-.127,.151,.843,maroon])
const bal=(t,w)=>rail(t,w,.837,white)
const awn=(t,w,...ns)=>ns.map(n=>[t,w,.931,'#8b4744',n,n])
const front=(lower,ground,{recesses,...above})=>storied({...face,lower,dado:[plinth,.137,'ladrillo'],ground,recesses:recesses??[[0,.131,lower]],...above})
const window=(t,w=1.393)=>pane(t,w,'media',.823,2.407,iron)

const q1=front(base,[window(.5,1.213)],{upper:[win(.5)]})
const q2=front(base,[door(.31,1.327,iron,'portal',2.543),window(.756,1.213)],{recesses:[[0,.753,'#e5d6bb']],upper:[french(.5)]})
const q3=front(base,[window(.5,1.013)],{upper:[win(.5,.913,'media')]})
const q4=front(base,[window(.5,2.213)],{upper:[french(.5)]})
const q5=front(base,[window(.283,1.413),window(.727,1.813)],{upper:[french(.436),win(.843,.843,'media')],
 rails:[bal(.436,2.976)],ledges:slab(.436,2.976),shades:awn(.436,2.931,2)})
const rebeca={...face,upper:[win(.5,.913,'media')]}
const a7={...face,upper:[win(.187),french(.619),win(.913,.713,'media')],rails:[bal(.619,2.643)],ledges:slab(.619,2.643),shades:awn(.619,2.591,1,3)}
const a8={...face,upper:[french(.5)]}
const aqua={...face,upper:[french(.052),french(.251),win(.369),french(.473),win(.571,1.187,'media'),french(.683),french(.869)],
 rails:[bal(.473,3.013),bal(.683,3.013)],ledges:[...slab(.473,3.013),...slab(.683,3.013)],shades:[...awn(.473,2.961,1,2),...awn(.683,2.961,3)]}
const a10={...face,upper:[win(.187),win(.841,1.187,'media'),french(.514)],rails:[bal(.514,2.313)],ledges:slab(.514,2.313)}
const agency={...face,upper:[french(.5)]}
const e12={...face,upper:[win(.133),win(.897,1.187,'media'),french(.557)]}

// Vertical ribs stand slightly in front of the white parapet.
const oriel=(w,n)=>({tone:white,trim:white,plain:true,
 ...floors(...Array.from({length:n},(_,j)=>pane((j+.5)/n,w/n-.059,(j+n)%3?'media':'persiana',.947,2.677,chalk))),
 patches:[0,1,2].map(k=>[.5,w-.013,k*step+.067,.814,'#ebe7dd','vertical']),
 ledges:[0,1,2].map(k=>[.5,w,k*step+.879,.074,.047,white])})
const mira=(whole,j)=>({...flight(whole,white,3,step,at,j),...oriel(.98,1)})

export const albenizMiradores=[
 [18227,1,'-881,309.8/-880.8,307.1/4','F5201',q1],[18227,2,'-880.8,307.1/-880.4,303.1/4','F5201',q2],[18227,3,'-880.4,303.1/-880.2,301.3/4','F5201',q3],[18227,4,'-880.2,301.3/-879.8,297.9/4','F5201',q4],[18227,5,'-879.8,297.9/-879.4,293/4','F5201',q5],
 [18227,6,'-879.4,293/-873.7,288.1/4','F5201',rebeca],[18227,7,'-873.7,288.1/-867.2,288.5/4','45au',a7],[18227,8,'-867.2,288.5/-864.8,288.6/4','45au',a8],[18227,9,'-864.8,288.6/-838.2,290.1/4','45au',aboveShop(aqua,2.67,26.64,3.2)],[18227,10,'-838.2,290.1/-831.1,290.5/4','45au',aboveShop(a10,1.85,7.11,3.2)],
 [18227,11,'-831.1,290.5/-825.4,296/4','45av',aboveShop(agency,1.36,7.92,3.13)],[18227,12,'-825.4,296/-824.4,307.4/4','45av',aboveShop(e12,0.77,11.44,2.98)],
 [18228,0,'-880.8,307.1/-881.8,307.1/3','F5201',mira([4,0,-880.8,307.1,2,-881.4,303.1],3)],[18228,1,'-881.8,307.1/-881.4,303.1/3','F5201',oriel(4.02,4)],[18228,2,'-881.4,303.1/-880.4,303.1/3','F5201',oriel(.98,1)],
 [18230,0,'-880.2,301.3/-881.2,301.3/3','F5201',mira([4,0,-880.2,301.3,2,-880.8,297.9],3)],[18230,1,'-881.2,301.3/-880.8,297.9/3','F5201',oriel(3.42,3)],[18230,2,'-880.8,297.9/-879.8,297.9/3','F5201',oriel(.98,1)],
 [18232,1,'-879,292.7/-879.6,291.9/3','F5201',mira([4,0,-876.9,290.8,2,-879.6,291.9],0)],[18232,2,'-879.6,291.9/-877.5,290.1/3','F5201',oriel(2.77,3)],[18232,3,'-877.5,290.1/-876.9,290.8/3','F5201',oriel(.91,1)],
 [18235,1,'-876.2,290.2/-876.8,289.5/3','F5201',mira([4,0,-874,288.4,2,-876.8,289.5],0)],[18235,2,'-876.8,289.5/-874.7,287.7/3','F5201',oriel(2.77,3)],[18235,3,'-874.7,287.7/-874,288.4/3','F5201',oriel(.98,1)],
 [18236,1,'-867.2,288.5/-867.2,287.6/3','45au',mira([4,0,-864.8,288.6,2,-867.2,287.6],0)],[18236,2,'-867.2,287.6/-864.8,287.7/3','45au',oriel(2.4,2)],[18236,3,'-864.8,287.7/-864.8,288.6/3','45au',oriel(.89,1)],
 [18237,1,'-863.8,288.7/-863.8,287.8/3','45au',mira([4,0,-858.9,288.9,2,-863.8,287.8],0)],[18237,2,'-863.8,287.8/-858.9,288/3','45au',oriel(4.9,5)],[18237,3,'-858.9,288/-858.9,288.9/3','45au',oriel(.89,1)],
 [18240,1,'-846.5,289.6/-846.5,288.7/3','45au',mira([4,0,-843.4,289.8,2,-846.5,288.7],0)],[18240,2,'-846.5,288.7/-843.3,288.9/3','45au',oriel(3.21,3)],[18240,3,'-843.3,288.9/-843.4,289.8/3','45au',oriel(.8,1)],
 [18242,1,'-841.2,289.9/-841.1,289.1/3','45au',mira([4,0,-838.2,290.1,2,-841.1,289.1],0)],[18242,2,'-841.1,289.1/-838.1,289.2/3','45au',oriel(3,3)],[18242,3,'-838.1,289.2/-838.2,290.1/3','45au',oriel(.8,1)],
 [18243,0,'-831.1,290.5/-830.5,290/3','45av',mira([4,0,-831.1,290.5,2,-824.9,295.4],3)],[18243,1,'-830.5,290/-824.9,295.4/3','45av',oriel(7.78,7)],[18243,2,'-824.9,295.4/-825.4,296/3','45av',oriel(.78,1)],
 [18241,0,'-825.2,298.3/-824.7,298.3/3','45av',mira([4,0,-825.2,298.3,2,-824.2,303.7],3)],[18241,1,'-824.7,298.3/-824.2,303.7/3','45av',oriel(5.42,5)],[18241,2,'-824.2,303.7/-824.7,303.7/3','45av',oriel(.6,1)]
]
