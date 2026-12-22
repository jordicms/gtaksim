import {blank,pane} from '../../parcelasB3/casas.js'
import {house} from '../casas.js'
import {fourPitch} from './piezas.js'

// CP 5693, over the path. Pinkish beige, small tiled hoods and a terrace
// raised above the brown wall.
const rose='#e6c6ab',chalk='#faf6ec',tile='#c47a57',one=[1,3.063],two=[2,6.113]
const soft={...blank(rose),trim:chalk}
const shade=(t,w=1.187,b=.913,h=2.241)=>pane(t,w,'persiana',b,h,chalk)
const hood=(t,w,y)=>[t,w,y,.131,.387,'#b8694a']
export const camino5=[
 [20398,2,'-695.2,189/-694.4,179.2/1','46ae',house([11,0,-687.2,185.8,5,-683.2,179.8],rose,one,[-695.2,189],{...soft,ground:[shade(.21),shade(.5),shade(.79)],ledges:[.21,.5,.79].map(t=>hood(t,1.613,2.487)),
   cap:['balaustre',3,.813,chalk]},{...soft,cap:['balaustre',3,.813,chalk]})],
 [20398,1,'-687.6,189.4/-695.2,189/1','46ae',{...soft,cap:['balaustre',3,.813,chalk],ground:[pane(.33,2.213,'galeria',.273,2.387,chalk),shade(.77)],ledges:[hood(.77,1.613,2.487)]}],
 [20398,3,'-694.4,179.2/-686.7,179.6/1','46cb',{...soft,cap:['balaustre',3,.813,chalk],ground:[shade(.29),shade(.71)]}],
 [20399,2,'-681,194.8/-680.8,189.5/2','46ae',house([7,0,-672.2,194.1,3,-680.8,189.5],rose,two,[-684.2,189.4],{...soft,ground:[shade(.5)],upper:[shade(.31),shade(.71)],ledges:[.31,.71].map(t=>hood(t,1.587,5.613))},soft)],
 [20399,4,'-684.2,189.4/-684.1,186.2/2','46ae',{...soft,upper:[shade(.5)],ledges:[hood(.5,1.613,5.613)]}],[20399,3,'-680.8,189.5/-684.2,189.4/2','46ae',{...soft,upper:[shade(.5)]}],
 [20399,5,'-684.1,186.2/-672.1,186.7/2','46cb',{...soft,ground:[shade(.13),shade(.37),pane(.63,2.413,'galeria',.273,2.387,chalk),shade(.88)],upper:[shade(.13),shade(.37),shade(.63),shade(.88)],
   ledges:[.13,.37,.63,.88].map(t=>hood(t,1.587,5.613)),hip:fourPitch([8.601,0.208,0,12.01],1.513,tile)}],
 [20400,3,'-668.7,186.8/-669.1,194.2/1','46cb',house([4,0,-669.1,194.2,2,-672.1,186.7],rose,one,[-672.2,194.1],{...soft,ground:[pane(.3,2.413,'galeria',.273,2.387,chalk),shade(.77)],roofTone:'#c4835a'},soft)],[20400,2,'-672.1,186.7/-668.7,186.8/1','46cb',{...soft,ground:[shade(.5)]}]
]
// CP 5694. A tower with brick quoins on the path, the garage beside it and
// the white house behind, whose top room opens in arches under a hip.
const pearl='#ebe7dc',white='#f8f5ec',quoin='#ab6448'
const quoins=(L,n)=>[.21/L,1-.21/L].map(t=>[t,.387,quoin,'ladrillo',0,n])
const slate=(t,w=.987,b=.913,h=2.241)=>pane(t,w,'mallorquina',b,h,'#5d5f5c')
const villa={...blank(white),trim:'#e8dcc6'}
const arch=(t,w=1.187)=>pane(t,w,'arco',.313,2.487,'#6b5b4c')
export const farja21=[
 [20401,1,'-695.7,201/-695.3,194/3','46ae',house([7,0,-688.9,201.4,3,-690.4,194.3],pearl,[3,9.113],[-695.7,201],{strips:quoins(7.01,3),rows:[[slate(.5)],[slate(.29),slate(.71)]],cap:['ático',0,.413,pearl]},{...blank(pearl),cap:['ático',0,.413,pearl]})],
 [20401,0,'-688.9,201.4/-695.7,201/3','46ad',{...blank(pearl),strips:quoins(6.81,3),rows:[[slate(.31),slate(.73)],[slate(.31),slate(.73)]],cap:['ático',0,.413,pearl]}],
 [20401,2,'-695.3,194/-690.4,194.3/3','46ae',{...blank(pearl),strips:quoins(4.91,3),rows:[[slate(.5)],[slate(.5)]],cap:['ático',0,.413,pearl]}],
 [20402,1,'-689.1,205.9/-688.9,201.4/1','46ad',house([9,0,-678.2,206.5,4,-684.3,197.8],'#b9b6ad',[1,2.913],[-689.1,205.9],{ground:[pane(.5,3.413,'chapaVertical',.06,2.387,'#8d8f8c')]},blank('#b9b6ad'))],
 [20402,0,'-678.2,206.5/-689.1,205.9/1','46cc',{...blank('#d9d4c8'),ground:[slate(.23),slate(.5),slate(.77)]}],
 [20404,0,'-684.3,197.8/-690.6,197.5/2','46cc',house([5,0,-684.3,197.8,2,-690.4,194.3],white,two,[-690.6,197.5],{...villa,upper:[slate(.29),slate(.71)]},villa)],[20404,3,'-690.3,194.3/-684.1,194.6/2','46cc',{...villa,upper:[slate(.5)]}],
 [20405,11,'-667.5,196.5/-667.9,203.7/2','46cc',house([16,0,-675.7,206.6,8,-669.1,194.2],white,two,[-681.9,202.8],{...villa,ground:[pane(.31,2.213,'galeria',.273,2.387,'#6b5b4c'),slate(.77)],upper:[slate(.27),slate(.73)]},villa)],
 [20405,5,'-681,194.8/-672.3,195.3/2','46cc',{...villa,upper:[slate(.27),slate(.73)],hip:fourPitch([11.52,5.46,0.499,8.714],1.587,tile)}],[20405,0,'-675.7,206.6/-678.2,206.5/2','46cc',{...villa,upper:[slate(.5)]}],
 [20406,1,'-670.3,207.7/-675,207.4/3','46af',house([7,0,-670.1,203.6,3,-675,206.6],white,[3,9.187],[-675.7,206.6],{...villa,rows:[[slate(.5,1.187)],[arch(.27),arch(.73)]],hip:fourPitch([5.308,0.837,0,4.71],1.213,tile)},villa)],
 [20406,0,'-670.1,203.6/-670.3,207.7/3','46af',{...villa,rows:[[slate(.5)],[arch(.27),arch(.73)]]}],[20406,4,'-675.7,206.6/-675.5,202.1/3','46cc',{...villa,rows:[[],[arch(.27),arch(.73)]]}],
 [20403,0,'-667.4,211.6/-675.2,211.1/1','46af',house([9,0,-667.4,211.6,4,-670.1,203.6],white,one,[-675.2,211.1],{...villa,plain:false,teja:true,ground:[arch(.21,1.787),arch(.5,1.787),arch(.79,1.787)]},{...villa,plain:false,teja:true})],
 [20403,6,'-666.4,203.8/-666.7,210.4/1','46af',{...villa,plain:false,teja:true,ground:[arch(.29,1.787),arch(.71,1.787)]}],[20403,1,'-675.2,211.1/-675,207.4/1','46cc',{...villa,plain:false,teja:true,ground:[slate(.5)]}],
 [20407,0,'-650.2,218.1/-657.7,217.7/1','46af',house([5,0,-650.2,218.1,2,-657.3,210.9],white,[1,2.787],[-657.7,217.7],{...villa,plain:false,teja:true,ground:[slate(.27),slate(.73)]},{...villa,plain:false,teja:true})],
 [20407,3,'-650.4,211.2/-650.3,216.9/1','46af',{...villa,plain:false,teja:true}],[20407,1,'-657.7,217.7/-657.3,210.9/1','46cc',{...villa,plain:false,teja:true,ground:[pane(.5,3.813,'chapaVertical',.06,2.313,'#8d8f8c')]}]
]
// CP 5698, Farja 22. One white storey under a flat roof and a deep edge.
const lime='#f8f6f0',edge={...blank(lime),cap:['ático',0,.287,lime]}
const slim=(t,w,b=.913,h=2.313)=>pane(t,w,'vidrio',b,h,'#5a6063')
const open=(t,w)=>pane(t,w,'galeria',.087,2.387,'#5a6063')
export const farja22=[
 [20415,2,'-603.5,220.8/-614.7,220.9/1','46ah',house([16,0,-605.6,210.3,8,-615.2,199.9],lime,[1,3.013],[-614.7,220.9],{...edge,ground:[slim(.2,1.413),slim(.5,2.213,1.313,2.213),pane(.81,1.187,'liston',.06,2.387,'#8c8e8d')]},edge)],
 [20415,1,'-603.7,210.3/-603.5,220.8/1','46ah',{...edge,ground:[open(.27,3.613),open(.73,3.613)],ledges:[[.5,10.413,2.587,.187,1.387,lime]]}],
 [20415,3,'-614.7,220.9/-614.9,212.3/1','46cd',{...edge,ground:[slim(.29,1.413),slim(.71,1.413)]}],[20415,7,'-615.1,204.9/-615.2,199.9/1','46cd',{...edge,ground:[slim(.5,1.813)]}],[20415,10,'-613.9,198/-608.1,198/1','46cd',{...edge,ground:[open(.5,3.813)]}],
 [20416,3,'-614.9,212.3/-615.1,204.9/1','46cd',house([4,0,-615.1,204.9,2,-613.6,212.3],lime,[1,2.813],[-614.9,212.3],{...edge,ground:[slim(.5,2.413)]},edge)],
 [20417,8,'-603.6,192.1/-603.4,202.4/1','46cd',house([11,0,-605.6,210.3,5,-608.1,198],lime,[1,2.813],[-606.6,210.3],{...edge,ground:[open(.27,3.613),open(.73,3.613)]},edge)],[20417,10,'-605.7,202.4/-605.6,210.3/1','46cd',{...edge,ground:[open(.5,4.613)]}],[20417,5,'-608.1,198/-608.2,192.2/1','46cd',{...edge,ground:[slim(.5,1.413)]}],
 [20418,0,'-608.2,192.2/-614,192.3/1','46cd',house([5,0,-608.2,192.2,2,-614,190.1],lime,[1,2.613],[-614,192.3],{...edge},edge)]
]
export const farjaCamino=[...camino5,...farja21,...farja22]
