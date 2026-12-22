import {blank,pane} from '../../parcelasB3/casas.js'
import {house,door,rail,chalk} from '../casas.js'
import {aboveShop,edges,flight,mouth,storied} from './piezas.js'

// Evian to Carles Salvador. The cadastre cuts the frontage into ten
// narrow BU. Give one level to each street and keep the oblique balcony
// slabs on the south side: they are suspended, not steps.
const sand='#c6ac89',pale='#f0ede5',ink='#4e5b57',steel='#9ea2a3'
const step=3.146,north=[-859,339.2],south=[-857,371.7],four=[4,4*step],six=[6,6*step]
const skin={tone:sand,trim:pale,finish:'ladrillo',plain:true,lower:pale,cap:['ático',0,.647,sand]}

const win=(t,w=1.187,m='persiana')=>pane(t,w,m,.907,2.317,chalk)
const panel=(t,w)=>[1,2,3].map(n=>[t,w,n*step+.873,1.487,pale])
const french=(t,w=1.393)=>pane(t,w,'cerrada',.067,2.317,chalk)
const roller=(t,w=2.413)=>mouth(t,w,steel,2.487)
const portal=(t,w=1.587)=>door(t,w,ink,'portal',2.553)
const wide=(ground,recesses,upper)=>storied({...skin,ground,recesses,upper})

// Four photographed ground panels here already hang from the pizzeria's
// catalogue entry. Draw only the brick storeys over them.
const over={...skin,lower:undefined}
const w1={...over,upper:[win(.197),win(.759)],patches:panel(.478,1.573)}
const w5={...over,upper:[french(.5)],rails:[rail(.5,2.287,.641,'#e6e4dd')]}
const w6={...over,ground:[],upper:[win(.273),win(.741,1.187,'media')]}

const w7={...over,upper:[win(.227),win(.756,1.187,'media')]}
const tower={...over,ground:[],upper:[win(.5,1.293,'media')]}

const s0=wide([roller(.5,2.587)],[[0,.171,pale]],[win(.273),win(.741,1.187,'media')])
const s1=wide([pane(.5,1.713,'media',.813,2.394,ink)],undefined,[win(.5)])
const stair=(w,g)=>storied({...skin,ground:g?[portal(.5,Math.min(1.413,w-.31))]:[],recesses:g?[[0,.947,pale]]:undefined,upper:[pane(.5,w-.713,'lamas',.337,2.687,pale)]})
const garden=(g,r)=>wide(g,r,[french(.293),win(.763,1.093,'media')])
const s5=garden([roller(.283),pane(.763,1.587,'media',.813,2.394,ink)],[[0,.171,pale]])
const s7=garden([pane(.243,1.587,'media',.813,2.394,ink),roller(.717)],[[1,.171,pale]])
const s206=garden([roller(.5)],[[0,.171,pale]])

// The rail follows the oblique outer face; doors belong to the wall behind.
const wedge=L=>({tone:pale,trim:pale,plain:true,loggias:[{from:0,t:.5,w:L-.173,d:.413,wall:.134,guard:1.073,kind:'barras',rail:'#74797a',
 lining:pale,inside:'#d7c7ae',soffit:.194,relative:true,slots:[[.32,L*.253,.064,2.241,'cerrada','#ded9ce'],[.768,L*.186,.911,1.387,'media','#e6e4de']]}]})
const cheek={...blank(pale)}

// Curved terraces at the far east end, over two existing businesses.
const at99=[-833,337],bone='#ded2bb',s99=3.171
const last={align:at99,storeys:[4,4*s99],commonFloors:true,tone:bone,trim:pale,finish:'ladrillo',plain:true,cap:['ático',0,.681,bone]}
const terrace=(t,w)=>({t,w,d:1.287,wall:.127,guard:1.077,kind:'barras',rail:'#e9e7e1',lining:pale,inside:'#ede4d3',soffit:.194,relative:true,
 slots:[[.32,w*.33,.064,2.241,'cerrada','#ded9ce'],[.768,w*.224,.911,1.387,'media','#e6e4de']]})
const evian={...last,upper:[win(.112),win(.281,1.187,'media')],loggias:[terrace(.667,4.813)]}
const corner={...last,loggias:[terrace(.5,6.613)]}
const curved={...last,loggias:[terrace(.5,7.487)]}
const east=L=>({...last,loggias:[terrace(.5,L-.413)]})
const back={...last,upper:[win(.227),win(.747,1.187,'media')]}
const turn={...last,upper:[win(.5,1.387,'media')]}

export const evianNorte=[
 ...edges([[18204,2,'-865.5,339.8/-860,339.3/4','45az',w1],
   [18210,4,'-856.1,339/-852.8,338.7/4','45az',{...w6,upper:[win(.5,1.187)]}],[18210,5,'-852.8,338.7/-848.3,338.3/4','45az',aboveShop(w5,2.73,4.52,3.15)],[18210,6,'-848.3,338.3/-844.2,337.9/4','45az',w6],
   [18214,4,'-841.4,337.7/-836.3,337.2/4','45az',aboveShop(w7,2.24,5.12,3.15)]],north,four),
 [18205,3,'-859.3,341.1/-856.7,340.8/6','45az',{...tower,align:north,storeys:six}],[18213,3,'-844.1,339.7/-841.6,339.5/6','45az',{...tower,align:north,storeys:six}],
 [18217,0,'-856.2,371.2/-859.8,373.5/4','45bb',{...house([5,0,-856.2,371.2,2,-862.5,375.3],sand,four,south),...s0}],[18217,1,'-859.8,373.5/-862.5,375.3/4','45bb',s1],
 [18197,0,'-853.9,369.9/-856,371.1/6','45bb',{...house([7,0,-853.9,369.9,3,-856.5,366.7],sand,six,south),...stair(2.42,true)}],
 [18203,0,'-839.7,362.4/-841.3,363.1/6','45bb',{...house([7,0,-839.7,362.4,3,-842.2,359.1],sand,six,south),...stair(1.75,true)}],
 [18198,0,'-853.6,369.7/-853.9,369.9/4','45bb',house([8,0,-853.6,369.7,4,-842.9,359.4],sand,four,south)],[18198,5,'-842.6,363.8/-847.6,366.3/4','45bb',s5],[18198,6,'-847.6,366.3/-848.5,366.8/4','45bb',wide([],undefined,[])],[18198,7,'-848.5,366.8/-853.6,369.7/4','45bb',s7],
 [18206,0,'-839.2,362.2/-839.7,362.4/4','45bb',house([6,0,-839.2,362.2,3,-835.1,356],sand,four,south)],[18206,5,'-835.5,360.5/-839.2,362.2/4','45bb',s206],
 [18199,0,'-853.6,369.7/-848.5,366.8/3','45bb',flight([3,0,-853.6,369.7,1,-848.5,366.8],pale,3,step,south,0)],[18199,1,'-848.5,366.8/-848.4,367.7/3','45bb',cheek],[18199,2,'-848.4,367.7/-853.6,369.7/3','45bb',wedge(5.57)],
 [18208,0,'-839.2,362.2/-835.5,360.5/3','45bb',flight([3,0,-839.2,362.2,1,-835.5,360.5],pale,3,step,south,0)],[18208,1,'-835.5,360.5/-835.5,361.4/3','45bb',cheek],[18208,2,'-835.5,361.4/-839.2,362.2/3','45bb',wedge(3.79)],
 [18219,15,'-836.3,337.2/-827,336.4/4','45ay',aboveShop(evian,3.06,9.33,3.17)],[18219,16,'-827,336.4/-821.4,341.1/4','45ay',aboveShop(corner,2.66,7.31,3.17)],
 [18219,18,'-821,345.5/-820.7,349/4','45bc',aboveShop(east(3.51),2.26,3.51,3.17)],
 [18219,19,'-820.7,349/-825.1,356/4','45bc',aboveShop(curved,2.2,8.27,3.17)],[18219,20,'-825.1,356/-828.7,357.6/4','45bc',aboveShop(turn,2.3,3.94,3.17)],[18219,0,'-828.7,357.6/-834.8,360.2/4','45bc',aboveShop(back,2.47,6.63,3.17)]
]
