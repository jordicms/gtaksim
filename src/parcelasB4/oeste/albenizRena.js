import {blank,pane} from '../../parcelasB3/casas.js'
import {house,door,shade,rail,chalk,iron} from '../casas.js'
import {edges,flight,mouth,storied} from './piezas.js'

// Pale block from Querol to the brick corner on Peris. Four portals
// open under four narrow BU: they stand flush with the street and hold
// the stair, so each pair of dwellings turns a balcony towards them.
const shell='#dfdcd5',white='#f5f3ed',red='#a33f38',pink='#cfa99c',slate='#6f7378'
const step=3.146,at=[-881.6,271],uphill=[-880,257],all=[5,5*step]
const base={tone:shell,trim:white,plain:true,dado:['#a8a39a',.233]}
const fins=(t,w,L)=>{const n=Math.round(w/.47);return Array.from({length:n},(_,j)=>t+(j/(n-1)-.5)*w/L)}
const balcony=(t,w,awning=true)=>({t,w,d:1.273,wall:.946,guard:1.114,kind:'barras',rail:red,lining:white,inside:'#e8e4db',soffit:.177,
 relative:true,slots:[[.31,w*.36,.063,2.237,'cerrada','#dcd8cf'],[.765,w*.263,.914,1.391,'media','#e1e1dd']],
 ...(awning?{}:{blind:'persiana'})})
const ribs=(t,w,L)=>fins(t,w,L).flatMap(u=>[1,2,3,4].map(n=>[u,.057,n*step+.031,.887,.041,white]))
const awn=(t,w,...ns)=>ns.map(n=>[t,w,.914,'#dd8447',n,n,7])
const win=(t,w=1.183,m='persiana')=>pane(t,w,m,.914,2.297,chalk)
// Shutters above a slatted plinth panel, divided by dark red mullions.
const store=(t,w)=>[pane(t,w,'persiana',.897,2.561,'#bcb8ae'),pane(t,w,'lamas',.117,.861,slate)]
const mullions=(...ts)=>ts.map(t=>[t,.114,red,null,0,1])
const front=(L,extra={})=>storied({...base,ground:[...store(.268,2.643),...store(.732,2.643)],recesses:[],
 loggias:[balcony(.262,3.171),balcony(.738,3.171)],ledges:[...ribs(.262,2.97,L),...ribs(.738,2.97,L)],
 strips:mullions(.5),cap:['barras',4,.873,red],...extra})
const portal=(w,drop=0)=>({...base,tone:pink,trim:white,ground:[door(.5,Math.min(1.941,w-.46),'#5a4c47','portal',2.584)],
 recesses:[[0,1.063,'#d9d1c5']],upper:[pane(.5,w-.763,'celosia',.317,2.747,white)],
 ledges:[[.5,w-.21,2.713+drop,.137,.386,white]],cap:['ático',0,.761,pink]})
const west={...base,ground:[...store(.271,2.241),pane(.735,1.443,'media',.944,2.414,chalk,iron)],
 patches:[[.5,6.602,step+.063,step*4-.171,white]],upper:[win(.156),win(.427,.913)],strips:mullions(.507),cap:['barras',3,.873,red]}
const short=storied({...base,ground:store(.5,2.744),recesses:[],loggias:[balcony(.5,3.374)],ledges:ribs(.5,3.17,4.2),cap:['barras',2,.873,red]})

// Querol. The perforated stair panel is the only projecting part. The
// south end is blank, as photographed; no windows are guessed there.
const blind={...base,ground:[],patches:[[.5,3.42,step+.031,step*4-.107,white]],cap:['barras',2,.873,red]}
const stair={...base,groundOnly:true,ground:[door(.29,1.373,'#5a4c47','portal',2.561),mouth(.74,2.073,'#b4b1a9',2.473)],
 recesses:[[0,.963,'#d9d1c5'],[1,.169,'#b9b3a7']],upper:[win(.5,1.213,'media')]}
const pierced={tone:white,trim:white,plain:true,from:0,overlays:[0,1,2].map(n=>[.5,4.563,n*step+.164,step-.327,'#f7f5ef','celosia',.047]),
 patches:[0,1,2].map(n=>[.5,4.56,n*step+.164,step-.327,'#8f8b86']),strips:[[.018,.164,pink],[.982,.164,pink]]}
const inner={...base,ground:[mouth(.293,2.291,'#b4b1a9',2.473),pane(.773,1.271,'media',.944,2.414,chalk,iron)],recesses:[[0,.169,'#b9b3a7']],
 upper:[win(.263),win(.737,1.183,'media')],strips:mullions(.543).map(s=>[...s.slice(0,2),pink,null,1,5]),cap:['barras',3,.873,red]}
const wing=(L,garage)=>storied({...base,ground:garage?[mouth(.5,2.393,'#b4b1a9',2.473)]:[door(.5,1.413,'#5a4c47','portal',2.561)],
 recesses:[[0,garage?.169:.963,'#d9d1c5']],loggias:[balcony(.5,L-.413)],ledges:ribs(.5,L-.62,L),shades:awn(.5,L-.55,2,4),cap:['barras',2,.873,red]})
const middle={...base,ground:[pane(.5,1.213,'media',.944,2.414,chalk,iron)],upper:[win(.5,1.127)],cap:['barras',1,.873,red]}

export const albenizRena=[
 ...edges([[18901,0,'-881.8,273.7/-881.4,270.3/5','F5326',blind],
 [18901,1,'-881.4,270.3/-880.9,265.2/5','F5326',stair],
 [18901,2,'-880.9,265.2/-880.3,259.7/5','F5326',inner],
 [18901,23,'-875.2,274.1/-881.8,273.7/5','F5326',west],
 [18901,19,'-865.2,274.8/-873.2,274.3/5','F5326',front(8.02,{shades:awn(.262,3.03,3)})],
 [18901,15,'-853.2,275.5/-861.2,275/5','F5326',front(8.02,{shades:[...awn(.738,3.03,2),...awn(.262,3.03,4)]})],
 [18901,11,'-841.3,276.2/-849.2,275.7/5','F5326',front(7.92,{shades:awn(.262,3.03,1)})],
 [18901,7,'-833.1,276.7/-837.3,276.5/5','F5326',short]],at,all),
 [18899,0,'-880.3,259.7/-880,256.3/5','F5326',{...house([4,0,-880.3,259.7,2,-878,256.4],shell,all,uphill),...wing(3.41,false)}],
 [18902,0,'-879.7,254/-879.7,253.9/5','F5326',house([5,0,-879.7,254,2,-879.4,251.1],shell,all,uphill)],
 [18902,1,'-879.7,253.9/-879.4,251.1/5','F5326',wing(2.82,true)],
 [18904,0,'-880,256.3/-880,256.1/5','F5326',house([18,0,-880,256.3,9,-866.7,257.3],shell,all,uphill)],
 [18904,1,'-880,256.1/-879.7,254/5','F5326',middle],
 [18900,0,'-882.2,270.2/-881.7,265.1/3','F5326',{...flight([4,0,-882.2,270.2,2,-880.9,265.2],white,3,step,at,2),...pierced}],
 [18900,1,'-881.7,265.1/-880.9,265.2/3','F5326',blank(white)],[18900,3,'-881.4,270.3/-882.2,270.2/3','F5326',blank(white)],
 [18895,0,'-875.2,274.1/-875.1,272.9/5','F5326',house([4,0,-875.2,274.1,2,-873.1,273.1],pink,all,at)],[18895,3,'-873.2,274.3/-875.2,274.1/5','F5326',portal(2.01)],
 [18896,0,'-865.2,274.8/-865.2,273.6/5','F5326',house([4,0,-865.2,274.8,2,-861.2,273.8],pink,all,at)],[18896,3,'-861.2,275/-865.2,274.8/5','F5326',portal(4,-1.175)],
 [18897,0,'-853.2,275.5/-853.1,274.3/5','F5326',house([4,0,-853.2,275.5,2,-849.1,274.6],pink,all,at)],[18897,3,'-849.2,275.7/-853.2,275.5/5','F5326',portal(4,-1.852)],
 // The surveyed front bends by two degrees halfway across this portal.
 [18898,0,'-841.3,276.2/-841.2,275/5','F5326',house([5,0,-841.3,276.2,2,-837.2,275.3],pink,all,at)],
 [18898,4,'-839,276.4/-841.3,276.2/5','F5326',{...portal(2.31,-2.55),ground:[door(.5,1.654,'#5a4c47','portal',2.584)]}],
 [18898,3,'-837.3,276.5/-839,276.4/5','F5326',{...portal(1.7,-2.55),ground:[],recesses:[],upper:[pane(.5,1.144,'celosia',.317,2.747,white)]}]
]
