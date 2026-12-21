import {gate} from '../parcelasA/lindes.js'
import {screen} from './perimetros.js'

// The front changes twice. A white plinth under cypress, then chain
// link with a narrow wicket, then two leaves beyond the meter boxes.
// The return in 32bs is transverse, not a second row along the street.
const joint=[-695.479,-180],field=[-696.9,-203],boxes=[-699.1,-217.5]
const corner=[-701.3,-232.3],end=[-703.4,-247.2]
const back=[-723.3,-197.9],middle=[-725.6,-213.4],rear=[-729.9,-243.3]
const white='#fffef9',iron='#b9bab7',rust='#775843',stone='#e9e1d3'
const net={wall:[.538,.179,white,'viejo'],top:[1.421,'tenis',rust,1.67],
 stiles:[2.411,rust,.041],noRim:true,reserve:6.14}
const frame=(u,w,sections)=>gate(u,w,1.987,iron,'cuadricula',.097,
 {sections,repeat:sections,brace:.723,handle:sections===1,strut:'#d7d9d4'})
// Beside the utility cabinets keep the mesh but move its first
// upright away from the door of the meter box.
const posts=(l,r,n)=>Array.from({length:n},(_,i)=>[l+(r-l)*i/n,.041,1.241,1.463,.086,.069,rust])
const side={...net,wall:[.746,.164,stone,'viejo'],top:[1.191,'tenis','#6c6455',1.731]}
export const camposTirant=[
 {id:'tirant-cipreses-sur',plot:6228,source:'32bp',a:joint,b:field,
   wall:[.593,.225,white],conifers:[[0,23.023,.615,2.982,.666]],reserve:7.42,
   solids:[[0,23.023,.225,1.312]],trees:[[17.451,5.421,4.234,'orchard',.993]]},
 {id:'tirant-cipreses-fondo',plot:6228,source:'32bs',a:field,b:back,wall:[0,1.084,'#456335'],
   ...screen([[.377,26.878]],2.698,1.084,0,-.116),
   conifers:[[1.739,9.943,.641,3.825,.912],[15.866,23.404,.646,3.414,1.067]]},
 {id:'tirant-portillo',plot:6232,source:'32bs',a:field,b:boxes,...net,
   entries:[frame(5.746,1.076,1)],
   trees:[[11.477,1.543,5.689,'orchard',1.459],[9.071,16.897,3.241,'orchard',.928]],
   panels:[[13.992,.511,.223,.585,'persiana','#615e53',-.029]],
   climbers:[[6.594,9.317,.825]],
   beds:[['#95a65c',[.373,.263],[14.421,.263],[14.377,25.854],[.521,25.991]],
     ['#b2aa87',[5.196,.127],[6.281,.127],[6.77,3.988],[5.991,5.483],[5.042,5.501]]],
   clipped:[[6.57,9.383,.168,1.039,.592,.315]],plainHedge:true},
 {id:'tirant-doble',plot:6248,source:'32bu',a:boxes,b:corner,...net,
   entries:[frame(3.617,2.467,2)],stiles:null,beams:[...posts(1.314,2.408,1),...posts(4.876,14.938,4)],
   panels:[[.637,.511,.223,.585,'persiana','#615e53',-.029]],
   beds:[['#9aa366',[.049,.229],[14.931,.229],[14.902,26.228],[.049,26.248]],
     ['#c8beaa',[2.557,.319],[4.689,.319],[4.621,4.485],[3.16,4.864],[2.124,2.301]]]},
 {id:'tirant-campo',plot:6247,source:'32am',a:corner,b:end,...net},
 // One junction with two flanking vents seen in 32bt. The white
 // wall on the opposite side of the plot is part of divider 2847.
 {id:'tirant-cuadros',plot:6232,source:'32bt',a:boxes,b:middle,...side,
   stiles:null,beams:[...posts(1.143,26.735,11),[.38,.739,.882,1.763,0,.697,white],...[.65,-.65].map(d=>[.232,.451,.613,.514,d,.6,white])],
   solids:[[.012,.745,-.363,.363],[.012,.456,-.951,.951]]},
 {id:'tirant-fondo-uno',plot:6232,source:'32bs',a:middle,b:back,...side},
 {id:'tirant-fondo-dos',plot:6248,source:'32bu',a:rear,b:middle,...side},
 {id:'tirant-fondo-casa',plot:6246,source:'32ao',a:[-732.6,-261.1],b:rear,wall:[1.866,.197,white]}
]
