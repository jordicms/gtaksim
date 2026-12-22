import {pane} from '../../parcelasB3/casas.js'
import {house,door,chalk} from '../casas.js'
import {aboveShop,flight,floors,storied} from './piezas.js'

// Between Albéniz and Evian. West: white render and brick-red bands,
// with louvres at the chamfer. East: cream slabs over a red ground
// floor, the cycle hire panel and two glazed oriels.
const white='#f2f0ea',red='#b0583d',dark='#454347',bronze='#55504c'
const step=3.194,at=[-881.4,316.2],four=[4,4*step]
const base={align:at,storeys:four,tone:white,trim:'#dedbd2',plain:true,dado:['#e8e5dd',.311],cap:['ático',0,.734,white],lower:red}
const open=(t,w,slots)=>({t,w,d:1.193,wall:.124,guard:1.087,kind:'barras',rail:dark,lining:white,inside:'#e2dfd7',relative:true,soffit:.211,
 slots:slots??[[.32,w*.39,.063,2.241,'cerrada',bronze],[.771,w*.238,.914,1.391,'media',bronze]]})
const win=(t,w=1.193,m='media')=>pane(t,w,m,.914,2.314,bronze)
const louvre=(t,w)=>[1,2,3].map(n=>[t,w,n*step+.207,step-.413,'#e9e8e4','lamas',.137])
const querol=storied({...base,ground:[pane(.147,1.413,'media',.913,2.354,bronze),door(.497,1.647,'#4d4b4a','portal',2.547),pane(.829,1.713,'media',.913,2.354,bronze)],
 recesses:[[1,.937,'#e3ddcf']],loggias:[open(.257,2.873)],upper:[win(.637),win(.874,.873,'persiana')]})
// Chamfer and Evian keep the catalogue's red plinth and shop windows.
const over={...base,commonFloors:true,lower:undefined,dado:undefined}
const cut=(L,screen)=>({...over,upper:[win(1-screen,.873)],overlays:louvre(screen,L*.53)})
const evian={...over,
 loggias:[.153,.373,.593,.823].map(t=>open(t,3.587)),
 upper:[win(.043),win(.264,1.193,'persiana'),win(.483),win(.708,1.193,'persiana'),win(.945)]}

const stone='#e2d7bf',slab='#f2ead8',shop='#a63d37',at2=[-843.6,323.8],h=3.187
const court={align:at2,storeys:[4,4*h],commonFloors:true,tone:stone,trim:slab,plain:true,cap:['ático',0,.693,stone]}
const plates=w=>[1,2,3].map(n=>[.5,w,n*h-.131,.257,.381,slab])
const w2=(t,w=1.187,m='persiana')=>pane(t,w,m,.907,2.324,chalk)
const peris={...court,loggias:[open(.337,3.413)],upper:[w2(.713),w2(.913,.843,'media')],ledges:plates(9.42)}
const chamfer={...court,upper:[w2(.5,.973)],ledges:plates(1.9)}
const bikes={...court,upper:[w2(.5,1.387,'cerrada')]}
const south={...court,loggias:[open(.327,3.573)],upper:[w2(.093),w2(.567),w2(.767,1.187,'media'),w2(.924,.913)],ledges:plates(11.43)}
const bay={...court,upper:[w2(.5,1.387,'cerrada')]}
const end=storied({...court,lower:shop,ground:[pane(.5,1.247,'luna',.634,2.553,dark)],upper:[w2(.5)]})
const oriel=(w,n)=>({tone:slab,trim:slab,plain:true,...floors(...Array.from({length:n},(_,j)=>pane((j+.5)/n,w/n-.063,(j*2+n)%3?'media':'persiana',.931,2.671,chalk))),
 ledges:[0,1,2].map(k=>[.5,w,k*h-.011,.174,.057,slab])})

export const evianSur=[
 [18223,0,'-879.4,325/-882.2,322.1/4','45aw',{...house([7,0,-879.4,325,3,-876.7,313.4],white,four,at),...storied({...base,ground:[pane(.4,1.413,'media',.913,2.354,bronze)],upper:[win(.67,.873)],overlays:louvre(.33,2.136)})}],
 [18223,1,'-882.2,322.1/-881.4,313.8/4','45aw',querol],
 [18222,0,'-877.6,326.9/-879.4,325/4','45aw',cut(2.62,.6)],
 [18222,3,'-847.6,324.2/-877.6,326.9/4','45aw',aboveShop(evian,1.98,30.12,3.19)],
 [18244,10,'-824.4,307.4/-823.6,316.8/4','45ax',aboveShop(peris,2.66,9.43,3.19)],[18244,12,'-824.1,317.4/-825.3,318.9/4','45ax',chamfer],[18244,13,'-825.3,318.9/-828.3,322.4/4','45ax',bikes],
 [18244,15,'-829.2,322.5/-840.6,323.5/4','45ax',aboveShop(south,2.76,11.44,3.19)],[18244,16,'-840.6,323.5/-845,323.9/4','45ax',bay],[18244,0,'-845,323.9/-847.6,324.2/4','45ax',end],
 [18244,11,'-823.6,316.8/-824.1,317.4/4','45ax',court],[18244,14,'-828.3,322.4/-829.2,322.5/4','45ax',court],
 [18250,0,'-829.2,322.5/-828.3,322.4/3','45ax',flight([4,0,-829.2,322.5,2,-825.3,318.9],slab,3,h,at2,1)],
 [18250,2,'-825.3,318.9/-827.8,323.3/3','45ax',oriel(5.06,5)],[18250,3,'-827.8,323.3/-829.2,322.5/3','45ax',oriel(1.61,2)],
 [18252,0,'-840.6,323.5/-840.5,324.5/3','45ax',{...flight([4,0,-840.6,323.5,2,-844.9,324.9],slab,3,h,at2,3),...oriel(.99,1)}],
 [18252,1,'-840.5,324.5/-844.9,324.9/3','45ax',oriel(4.42,4)],[18252,2,'-844.9,324.9/-845,323.9/3','45ax',oriel(.99,1)]
]
