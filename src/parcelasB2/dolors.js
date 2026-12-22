import {blank,pane} from '../parcelasB3/casas.js'
import {house,door,grill,rail,chalk,iron} from '../parcelasB4/casas.js'
import {fourPitch} from '../parcelasB4/oeste/piezas.js'

// Mare de Déu dels Dolors 90, 92 and 94, and the yard at Muntaner's end.
const side=(tone,extra={})=>({...blank(tone),...extra})

// CP 5418 · no. 90, yellow with white arched frames.
const limon='#ecd99c',piedra='#a9947b',nogal='#5b3a28'
const noventa=[
 [19235,2,'-1080.2,-10.2/-1081.4,-4.1/2','71m',house([9,0,-1091.9,-13.4,4,-1085.8,-5.2],limon,[2,6.387],[-1080.2,-10.2],{trim:chalk,frame:chalk,plain:true,dado:[piedra,.913,'laja'],
   ground:[pane(.273,1.713,'arco',.06,2.587,nogal,nogal),pane(.727,1.413,'media',.987,2.313,chalk,iron)],
   upper:[pane(.273,1.413,'medioPunto',.063,2.413,chalk),pane(.727,1.313,'medioPunto',.813,2.413,chalk)],rails:[rail(.273,2.213,.613,iron,'forja')],
   patches:[[.5,6.207,5.987,.313,'#dfc27c','flor']],teja:true,eave:.413},blank('#e6d7a9'))],
 [19233,4,'-1093.9,-14/-1095.1,-7.7/2','71m',house([5,0,-1095.1,-7.7,2,-1101,-9],'#e6d7a9',[2,6.387],[-1080.2,-10.2])]
]
// CP 5419 · no. 92.
const madera='#a8764c',humo='#6f7478'
const noventaDos=[
 [19239,6,'-1081.4,-4.1/-1082.3,0.7/3','71n',house([13,0,-1088.6,-0.7,6,-1081.4,-4.1],chalk,[3,9.587],[-1081.4,-4.1],{trim:'#e4dfd3',plain:true,
   ground:[pane(.353,2.613,'seccional',.06,2.413,humo),door(.827,.987,humo,'liston',2.413)],
   upper:[pane(.313,2.013,'galeria',.063,2.313,humo),pane(.813,.813,'carbon',.813,2.313,humo)],
   patches:[1,2].map(n=>[.613,.713,n*3.196+.063,2.387,madera,'liston']),rails:[rail(.387,3.213,.813,'#b9cdd0','mate')],slab:chalk,cap:['ático',0,.413,chalk]},blank('#ece6d9'))],
 [19237,6,'-1098.4,-8.5/-1093.1,-7.2/4','71n',house([16,0,-1093.6,-1.9,8,-1091.1,-6.7],'#ece6d9',[4,12.713],[-1081.4,-4.1])]
]
// CP 5420 · no. 94. White joints drawn over a brown render.
const pardo='#b5967b',junta='#eee4d3'
const mortero=[...Array.from({length:9},(_,k)=>[.5,4.967,.613+k*.647,.027,junta]),...Array.from({length:27},(_,k)=>[(k%3+.25+k%2*.5)/3,.027,.64+Math.floor(k/3)*.647,.62,junta])]
const noventaCuatro=[
 [19243,3,'-1082.3,0.7/-1083.2,5.6/2','71o',house([7,0,-1093,3.6,3,-1082.3,0.7],pardo,[2,6.387],[-1082.3,.7],{trim:junta,plain:true,
   ground:[door(.273,1.213,nogal,'portal',2.387),pane(.747,.787,'arco',1.013,2.187,nogal,iron)],
   upper:[pane(.5,1.413,'mallorquina',.063,2.313,nogal)],rails:[rail(.5,2.213,.587,iron,'forja')],slab:junta,patches:mortero,teja:true,eave:.313},blank('#d9c3a6'))],
 [19242,5,'-1097.5,-2.9/-1097.7,0.4/2','71o',house([10,0,-1102.4,1.7,5,-1097.5,-2.9],'#d9c3a6',[2,6.387],[-1082.3,.7])]
]
// CP 5262 · works yard. A low house with a tile roof inside the fence.
const beis='#d9c9ab'
const taller=[
 [18439,0,'-1230.2,-89.6/-1224.1,-88.3/1','71p',house([9,0,-1230.2,-89.6,4,-1227.3,-78.2],beis,[1,2.987],[-1230.2,-89.6],{trim:'#7a5a43',ground:[pane(.5,3.013,'chapaVertical',.06,2.387,'#7a5a43')]},blank(beis))],
 [18439,1,'-1224.1,-88.3/-1225.8,-80.8/1','71p',side(beis,{trim:'#7a5a43',ground:[grill(.287,1.213,iron,.987,2.087),door(.713,1.013,'#7a5a43','portal',2.187)]})],
 [18439,5,'-1226.2,-77.9/-1227.6,-71.4/1','71p',side(beis,{trim:'#7a5a43',ground:[grill(.5,1.413,iron,.987,2.087)]})],
 [18439,7,'-1234.1,-72.8/-1230.5,-89.7/1','71p',side(beis,{trim:'#7a5a43',ground:[grill(.213,1.213,iron,.987,2.087),grill(.5,1.213,iron,.987,2.087),grill(.787,1.213,iron,.987,2.087)],hip:fourPitch([6.413,0,0,17.28],1.213,'#b9764e',.387)})]
]
export const dolors=[...noventa,...noventaDos,...noventaCuatro,...taller]
