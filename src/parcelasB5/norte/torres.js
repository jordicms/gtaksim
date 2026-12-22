import {blank,pane} from '../../parcelasB3/casas.js'
import {house} from '../../parcelasB4/casas.js'
import {hidden} from '../../parcelasB4/oeste/piezas.js'

// Residential towers between La Corte and Bernat Artola. The cadastre
// surveys their terraces as separate rings around the main body. Every
// ring keeps its own signature; the shared party faces stay closed.
const milk='#f5f1e7'
const small=(t,j=0,c=milk)=>pane(t,.913,j%2?'media':'persiana',.913,2.313,c)
const wide=(t,j=0,c=milk)=>pane(t,1.487,j%2?'media':'persiana',.913,2.313,c)
const span=(from,to)=>Array.from({length:to-from+1},(_,j)=>from+j)
const bands=(L,step,n,c,h=.213,y=-.113)=>span(1,n-1).map(k=>[.5,L-.013,k*step+y,h,.034,c])

// Open terraces are recessed; the glazed storeys, listed from the
// photographs, stand flush with the wall as one flat glazed panel over a
// parapet. Consecutive open storeys share one opening record.
function terrace({L,step,n,tone,rail,glazed=[],d=1.187,t=.5,w=L-.413,kind='barras',inside='#b7a88f',base=[]}){
 const runs=[]
 for(const k of span(1,n-1))if(!glazed.includes(k)){
   if(runs.at(-1)?.[1]===k-1)runs.at(-1)[1]=k
   else runs.push([k,k])
 }
 return {tone,trim:milk,plain:false,ground:base,upper:[],
   loggias:runs.map(([from,to])=>({t,w,d,wall:.187,guard:1.043,kind,rail,inside,lining:tone,soffit:.213,relative:true,from,to,
     slots:[[.5,Math.min(3.413,w*.687),.213,2.413,'galeria',milk]]})),
   patches:glazed.flatMap(k=>[[t,w,k*step+.987,step-1.187,'#dfe6e6','galeria'],[t,w,k*step+.213,.774,rail]]),ledges:bands(L,step,n,milk,.313,-.187)}
}
// A slim side return behind the corner of a terrace.
const lid=(L,tone,c,step,n)=>({tone,trim:milk,plain:false,ground:[],upper:L>1.2?[pane(.5,L-.387,'vidrio',1.087,2.687,c)]:[],ledges:bands(L,step,n,milk)})

// CP 1272 · Ordesa. Cream tower with corner terraces, many of them glazed
// in dark aluminium. Ground storey set on pillars with a low lobby.
const sand='#e9dcbd',brown='#5c4a3c'
const O={step:34.5/11,n:11,tone:sand,rail:brown}
const eleven=[11,34.5],p0=[-66.3,-218.5]
const lobby=n=>Array.from({length:n},(_,j)=>pane((j+.5)/n,1.913,'galeria',.087,2.587,'#7d6a55'))
const flat=(L,...slots)=>({tone:sand,trim:milk,plain:false,ground:lobby(Math.max(1,Math.round(L/3.7))),upper:slots,ledges:bands(L,O.step,11,milk)})
const oT=(L,rest)=>terrace({L,...O,base:lobby(Math.max(1,Math.round(L/3.7))),...rest})
export const ordesa=[
 [889,10,'-78.5,-217.8/-66.3,-218.5/11','F1272',{...house([23,0,-99.2,-203,11,-66.3,-218.5],sand,eleven,p0,{},hidden),...flat(12.22,small(.13),wide(.37,1),small(.62),wide(.87,1))}],
 [889,8,'-85.9,-216.8/-78.5,-217.3/11','F1272',flat(7.42,small(.21,1),wide(.67))],[889,5,'-100.1,-217.5/-93.3,-217.9/11','F1272',flat(6.81,small(.23),small(.73,1))],
 [889,16,'-65.6,-207.1/-77.8,-206.3/11','F1272',flat(12.23,wide(.13),small(.37,1),wide(.63),small(.87,1))],[889,22,'-92.3,-203.4/-99.2,-203/11','F1272',flat(6.91,small(.27),small(.77,1))],
 [889,18,'-83.1,-206/-85.1,-205.9/11','F1272',flat(2,small(.5,1))],[889,13,'-60.9,-214/-60.8,-212.3/11','F1272',flat(1.7,small(.5,1))],[889,2,'-104.7,-209.2/-104.8,-211.2/11','F1272',flat(2,small(.5,1))],
 [879,1,'-66.4,-220/-58.8,-220.5/11','F1272',{...house([6,0,-66.3,-218.5,3,-58.4,-214.2],sand,eleven,p0,{},hidden),...oT(7.62,{glazed:[2,3,5,6,8,10],t:.587,w:6.013})}],
 [879,2,'-58.8,-220.5/-58.4,-214.2/11','F1272',oT(6.31,{glazed:[1,2,4,5,7,8,9],t:.387,w:4.487})],[879,0,'-66.3,-218.5/-66.4,-220/11','F1272',lid(1.5,sand,brown,O.step,11)],[879,3,'-58.4,-214.2/-60.9,-214/11','F1272',lid(2.51,sand,brown,O.step,11)],
 [880,1,'-58.3,-212.4/-57.9,-206/11','F1272',{...house([6,0,-60.8,-212.3,3,-65.5,-205.6],sand,eleven,p0,{},hidden),...oT(6.41,{glazed:[1,3,4,6,7,9,10],t:.613,w:4.487})}],
 [880,2,'-57.9,-206/-65.5,-205.6/11','7ck',oT(7.61,{glazed:[2,4,5,8,9],t:.413,w:6.013})],[880,0,'-60.8,-212.3/-58.3,-212.4/11','F1272',lid(2.5,sand,brown,O.step,11)],[880,3,'-65.5,-205.6/-65.6,-207.1/11','F1272',lid(1.5,sand,brown,O.step,11)],
 [883,2,'-93.3,-217.9/-86,-218.3/11','F1272',{...house([4,0,-85.9,-216.8,2,-93.3,-217.9],sand,eleven,p0,{},hidden),...oT(7.31,{glazed:[1,4,5,7,10]})}],
 [883,1,'-93.2,-216.4/-93.3,-217.9/11','F1272',lid(1.5,sand,brown,O.step,11)],[883,3,'-86,-218.3/-85.9,-216.8/11','F1272',lid(1.5,sand,brown,O.step,11)],
 [884,1,'-77.8,-204.8/-83,-204.5/11','7ck',{...house([4,0,-77.8,-206.3,2,-83,-204.5],sand,eleven,p0,{},hidden),...oT(5.21,{glazed:[3,6,7]})}],
 [884,0,'-77.8,-206.3/-77.8,-204.8/11','7ck',lid(1.5,sand,brown,O.step,11)],[884,2,'-83,-204.5/-83.1,-206/11','7ck',lid(1.5,sand,brown,O.step,11)],
 [885,1,'-85,-204.4/-92.3,-203.9/11','7ck',{...house([4,0,-85.1,-205.9,2,-92.3,-203.9],sand,eleven,p0,{},hidden),...oT(7.32,{glazed:[2,3,6,9]})}],[885,0,'-85.1,-205.9/-85,-204.4/11','7ck',lid(1.5,sand,brown,O.step,11)],
 [887,1,'-107.2,-211/-107.6,-218.5/11','51aa',{...house([7,0,-106.1,-211.1,3,-100.1,-219],sand,eleven,p0,{},hidden),...oT(7.51,{glazed:[1,2,4,6,7,9],t:.587,w:5.713})}],
 [887,2,'-107.6,-218.5/-100.1,-219/11','51aa',oT(7.52,{glazed:[3,5,8],t:.387,w:5.713})],[887,3,'-100.1,-219/-100.1,-217.5/11','F1272',lid(1.5,sand,brown,O.step,11)],[887,0,'-106.1,-211.1/-107.2,-211/11','51aa',lid(1.1,sand,brown,O.step,11)],
 [890,2,'-106.6,-201.4/-107.1,-209/11','51aa',{...house([7,0,-99.2,-203,3,-107.1,-209],sand,eleven,p0,{},hidden),...oT(7.62,{glazed:[1,3,4,5,7,8,10],t:.413,w:5.813})}],
 [890,1,'-99.1,-201.8/-106.6,-201.4/11','7ck',oT(7.51,{glazed:[2,5,6,9],t:.413,w:5.813})],[890,0,'-99.2,-203/-99.1,-201.8/11','7ck',lid(1.2,sand,brown,O.step,11)],[890,3,'-107.1,-209/-106,-209.1/11','51aa',lid(1.1,sand,brown,O.step,11)],
 // Lift rooms above the roof, and the low passage between both stacks.
 [886,0,'-98.2,-206.6/-98.6,-212.7/12','F1272',house([4,0,-98.2,-206.6,2,-91.1,-213.1],sand,[12,37.6],p0)],[881,0,'-78.4,-215.3/-74.9,-215.5/12','F1272',house([6,0,-78.4,-215.3,3,-71.7,-213.6],sand,[12,37.6],p0)],
 [882,1,'-106,-209.1/-106.1,-211.1/1','51aa',house([4,0,-104.7,-209.2,2,-106.1,-211.1],sand,[1,3.136],p0,{ground:[pane(.5,1.187,'portal',.06,2.413,milk)]},hidden)],
 // Metal canopy over one row of parked cars, open on every side.
 [888,0,'-155.2,-200.8/-119,-203/1','51aa',{whole:[4,2,-118.7,-198.4,3,-154.9,-196.2],domestic:true,ground:[],plain:true,shelter:{points:[3,0,1,2],n:7,stem:.787,top:2.387,tilt:.413,metal:'#6e4238',colour:'#a5604a'}}]
]

// CP 1331 · La Corte 55. White tower, two stacks of terraces towards the
// street with an open-work strip between them, and a closed white base.
const pearl='#ece9e2',steel='#8b8c89',rose='#d9cbc0'
const C={step:25.2/8,n:8,tone:pearl,rail:steel},eight=[8,25.2],p1=[-139,-237.7]
const seams=(L,n=8,s=C.step)=>span(1,n-1).flatMap(k=>[[.5,L-.013,k*s-.147,.287,.031,'#fbf9f4'],[.5,L-.013,k*s+.813,.071,.027,rose]])
const wall=(L,...slots)=>({tone:pearl,trim:milk,plain:false,ground:[],upper:slots,ledges:seams(L)})
const cT=(L,rest)=>terrace({L,...C,...rest})
const lattice=L=>({tone:pearl,trim:milk,plain:false,ground:[],upper:[],strips:[[.5,1.787,'#f3eee6','celosia',1,8]],patches:span(1,7).map(k=>[.5,L-.187,k*C.step-.113,.213,rose]),
 overlays:span(1,7).flatMap(k=>[-1,1].map(s=>[.5+s*.313,.713,k*C.step+1.087,1.187,milk,'media']))})
export const corte55=[
 [1211,2,'-139,-237.7/-139.3,-242.7/8','51ab',{...house([12,0,-133.6,-239.6,6,-139.7,-248],pearl,eight,p1,{},hidden),...cT(5.01,{glazed:[1,4],t:.413,w:3.713}),ground:[pane(.37,1.013,'media',.913,2.087,milk)]}],
 [1211,4,'-138.8,-242.7/-139.2,-248/8','51ab',lattice(5.32)],[1211,6,'-139.7,-248/-140.1,-253/8','51ab',{...cT(5.02,{glazed:[2,3,4,5,6,7],t:.587,w:3.713}),ground:[pane(.63,1.013,'media',.913,2.087,milk)]}],
 [1211,1,'-133.5,-238.1/-139,-237.7/8','51ab',cT(5.51,{glazed:[2,5],t:.413,w:4.087})],[1211,7,'-140.1,-253/-134.6,-253.4/8','51ac',cT(5.51,{glazed:[1,3,4,6,7],t:.587,w:4.087})],
 [1211,0,'-133.6,-239.6/-133.5,-238.1/8','51ab',lid(1.5,pearl,steel,C.step,8)],[1211,8,'-134.6,-253.4/-134.5,-251.9/8','51ac',lid(1.5,pearl,steel,C.step,8)],
 [1212,3,'-134.5,-251.9/-120.8,-252.9/8','51ac',{...house([16,0,-133.6,-239.6,8,-115,-249.8],pearl,eight,p1,{},hidden),...wall(13.74,small(.13),small(.33,1),small(.61),wide(.85,1)),ground:[pane(.21,1.413,'media',.813,2.313,milk),pane(.71,1.413,'media',.813,2.313,milk)]}],
 [1212,15,'-119.9,-240.6/-133.6,-239.6/8','51ab',{...wall(13.74,wide(.15,1),small(.39),small(.67,1),small(.87)),ground:[pane(.29,1.413,'media',.813,2.313,milk),pane(.79,1.413,'media',.813,2.313,milk)]}],
 [1212,7,'-115.4,-254.8/-115,-249.8/8','F1331',cT(5.02,{glazed:[1,2,5,6]})],[1212,9,'-115.6,-249.8/-115.2,-244.5/8','F1331',lattice(5.32)],[1212,11,'-114.7,-244.5/-114.3,-239.6/8','F1331',cT(4.92,{glazed:[3,4,7]})],
 [1212,6,'-117.9,-254.6/-115.4,-254.8/8','F1331',lid(2.51,pearl,steel,C.step,8)],[1212,12,'-114.3,-239.6/-116.8,-239.4/8','F1331',lid(2.51,pearl,steel,C.step,8)],
 [1209,3,'-120.9,-254.4/-117.9,-254.6/8','51ac',{...house([4,0,-117.9,-254.6,2,-120.8,-252.9],pearl,eight,p1,{},hidden),...cT(3.01,{glazed:[2,5]})}],[1209,2,'-120.8,-252.9/-120.9,-254.4/8','51ac',lid(1.5,pearl,steel,C.step,8)],
 [1210,0,'-116.8,-239.4/-119.8,-239.1/8','51ab',{...house([4,0,-116.8,-239.4,2,-119.9,-240.6],pearl,eight,p1,{},hidden),...cT(3.01,{glazed:[3,6]})}],[1210,1,'-119.8,-239.1/-119.9,-240.6/8','51ab',lid(1.5,pearl,steel,C.step,8)],
 [1213,0,'-132.2,-247.2/-123.8,-247.9/9','F1331',house([4,0,-132.2,-247.2,2,-123.5,-245.1],pearl,[9,28.3],p1)]
]

// CP 1330 · Venecia. White stepped tower, terraces with white parapets
// and thin rails, and a raised white porch at the entrance level.
const snow='#f1f0ec',rust='#6f7678'
const V={step:34.5/11,n:11,tone:snow,rail:rust},p2=[-87.8,-243]
const face=(L,...slots)=>({tone:snow,trim:'#fdfcf8',plain:false,ground:[pane(.5,Math.min(2.413,L*.413),'media',.813,2.313,milk)],upper:slots,ledges:bands(L,V.step,11,'#fdfcf8',.287,-.147)})
const vT=(L,rest)=>terrace({L,...V,...rest})
export const venecia=[
 [1206,7,'-67.8,-244.4/-87.8,-243/11','51ba',{...house([9,0,-92.4,-242.6,4,-61.1,-247.5],snow,eleven,p2,{},hidden),...face(20.05,small(.07),wide(.21,1),small(.37),wide(.53,1),small(.69),wide(.83,1),small(.95)),ground:[.13,.37,.63,.87].map((t,j)=>wide(t,j))}],
 [1206,4,'-61.1,-247.5/-60.8,-243.7/11','51ba',vT(3.81,{glazed:[1,2,3,6,7],w:3.213})],[1206,5,'-60.8,-243.7/-67.8,-243.2/11','51ba',vT(7.02,{glazed:[2,4,7,9],t:.387,w:5.313})],
 [1206,6,'-67.8,-243.2/-67.8,-244.4/11','51ba',lid(1.2,snow,rust,V.step,11)],[1206,2,'-64.1,-247.2/-61.6,-247.4/11','51ba',lid(2.51,snow,rust,V.step,11)],
 [1205,1,'-87.7,-241.7/-92.3,-241.4/11','51ab',{...house([4,0,-87.8,-243,2,-92.3,-241.4],snow,eleven,p2,{},hidden),...vT(4.61,{glazed:[1,4,8]}),ownTerraces:true}],[1205,0,'-87.8,-243/-87.7,-241.7/11','51ba',lid(1.3,snow,rust,V.step,11)],
 [1204,14,'-61.9,-258.6/-61.5,-253.9/11','51ba',{...house([21,0,-92.3,-241.4,10,-85.3,-255.5],snow,eleven,p2,{},hidden),...vT(4.72,{glazed:[1,2,4,5,8,10],w:4.087})}],[1204,17,'-64.5,-253.7/-64.1,-247.2/11','51ba',face(6.51,small(.27),wide(.71,1))],
 [1204,13,'-68.9,-258.1/-61.9,-258.6/11','F1330',vT(7.02,{glazed:[3,6,7,9],t:.613,w:5.313})],[1204,12,'-68.8,-256.7/-68.9,-258.1/11','F1330',lid(1.4,snow,rust,V.step,11)],
 [1204,11,'-77.8,-256/-68.8,-256.7/11','F1330',face(9.03,small(.17),wide(.5,1),small(.83))],[1204,10,'-85.3,-255.5/-77.8,-256/11','F1330',face(7.52,small(.23,1),wide(.71))],[1204,9,'-88.8,-255.2/-85.3,-255.5/11','F1330',face(3.51,small(.5,1))],
 [1204,5,'-95.9,-249.9/-96.4,-255.9/11','51ab',vT(6.02,{glazed:[1,2,5,7,9],w:5.413})],[1204,1,'-95.3,-241.2/-95.7,-246.6/11','51ab',vT(5.41,{glazed:[2,3,6,8,10],w:4.813})],[1204,3,'-92.7,-246.9/-93,-250.2/11','51ab',face(3.31,small(.5))],
 [1204,0,'-92.3,-241.4/-95.3,-241.2/11','51ab',lid(3.01,snow,rust,V.step,11)],[1204,6,'-96.4,-255.9/-93.4,-256.2/11','F1330',lid(3.01,snow,rust,V.step,11)],[1204,2,'-95.7,-246.6/-92.7,-246.9/11','F1330',{tone:snow,ground:[],upper:[]}],[1204,4,'-93,-250.2/-95.9,-249.9/11','F1330',{tone:snow,ground:[],upper:[]}],
 [1207,2,'-93.4,-256.2/-88.9,-256.5/11','F1330',{...house([4,0,-88.8,-255.2,2,-93.4,-256.2],snow,eleven,p2,{},hidden),...vT(4.51,{glazed:[2,5,9]})}],[1207,3,'-88.9,-256.5/-88.8,-255.2/11','F1330',lid(1.3,snow,rust,V.step,11)],
 [1208,0,'-81.8,-251/-73.6,-251.7/12','F1330',house([4,0,-81.8,-251,2,-73.3,-248.8],snow,[12,37.6],p2)]
]

// CP 1329 · Artola 27. Six storeys of reddish brick with a tiled eave,
// full-width terraces at both ends and a smooth ground storey.
const brick='#a5644a',mud='#8a5343'
const B={step:19/6,n:6,tone:'#9d5f47',rail:'#e4ded2'},six=[6,19],p3=[-134.2,-273.3]
const crown={teja:true,eave:.587}
const base=L=>[[.5,L-.013,.02,B.step-.18,mud]]
const long=(L,ground,order)=>({...blank(brick),trim:'#c9a48b',plain:false,...crown,finish:'ladrillo',ground,patches:base(L),
 upper:[.045,.125,.22,.31,.4,.5,.6,.69,.78,.87,.955].map((t,j)=>(j+order)%3?small(t,j,'#efe6d3'):wide(t,j,'#efe6d3')),ledges:bands(L,B.step,6,'#8d5642',.127,-.063)})
const deck=(L,at,glazed=[])=>{
 const f=terrace({L,...B,glazed,t:at,w:L-.313,kind:'barras',inside:'#a88a72',d:1.713})
 return {...f,...crown,patches:[...base(L),...f.patches]}
}
const stub={tone:brick,ground:[],upper:[],plain:false,...crown,finish:'ladrillo'}
export const artola27=[
 [1203,3,'-134.3,-285.3/-108.3,-285.6/6','51ad',{...house([6,0,-108.2,-273.6,3,-134.3,-285.3],brick,six,p3,{},{...stub,...hidden}),...long(26,[pane(.31,1.187,'portal',.06,2.387,milk),small(.57),small(.79,1)],0)}],
 [1203,0,'-108.2,-273.6/-134.2,-273.3/6','51ac',long(26,[small(.17),pane(.43,1.187,'portal',.06,2.387,milk),small(.73,1)],1)],
 [1198,1,'-136.5,-273.3/-136.5,-279.3/6','51ad',{...house([4,0,-134.2,-273.3,2,-136.5,-279.3],brick,six,p3,{},hidden),...deck(6,.513,[3])}],[1198,0,'-134.2,-273.3/-136.5,-273.3/6','51ac',stub],
 [1202,1,'-136.5,-279.3/-136.6,-285.3/6','51ad',{...house([4,0,-134.2,-279.3,2,-136.6,-285.3],brick,six,p3,{},hidden),...deck(6,.487)}],[1202,2,'-136.6,-285.3/-134.3,-285.3/6','51ad',stub],
 [1199,3,'-106,-285.6/-105.9,-279.7/6','51bb',{...house([4,0,-105.9,-279.7,2,-108.3,-285.6],brick,six,p3,{},hidden),...deck(5.9,.513,[2])}],[1199,2,'-108.3,-285.6/-106,-285.6/6','51bb',stub],
 [1200,0,'-105.9,-279.7/-105.9,-273.7/6','51bb',{...house([4,0,-105.9,-279.7,2,-108.2,-273.6],brick,six,p3,{},hidden),...deck(6,.487,[4])}],[1200,1,'-105.9,-273.7/-108.2,-273.6/6','51bb',stub],
 [1201,2,'-125.2,-280.6/-118.3,-280.7/7','F1329',house([8,0,-126.6,-280.2,4,-118.2,-278.1],'#c9b9a4',[7,22.1],p3)]
]
