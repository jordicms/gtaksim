// Bon Repòs, CP 1139. Retain the brick-era apertures and separate
// BU outlines. Use the repaint under way in the November 2024 views.
// The slender posts sit under the outside edge, not in the shop doors.
const align=[-156.8,-31.6],white='#f6f7f4',iron='#807f80'
const grey='#d7d9de',stripe='#93979e',cream='#eae6d8'
const base={align,plain:true,tone:grey,roofTone:'#c3ae99',trim:white,ground:[]}
const wall={...base,courses:[stripe,0,.163,0],frame:white,surround:grey}
const shade=(t,w=1.317,name='persiana',paint=white)=>[t,w,name,.817,2.222,paint]
const pane=(t,w=2.753,name='vidrio')=>[t,w,name,.093,2.593,white]
const roll=(t,w)=>[t,w,'persiana',.489,2.546,'#b3b3b6']
const shop=(t,w)=>[t,w,'persiana',.021,2.549,'#9b9b9b']
const landing={...wall,strips:[[.49,1.371,'#dedfdd','roseton']],vent:[.057,2.88]}
const rear={...wall,upper:[shade(.399),shade(.526,1.254,'media'),shade(.706)],strips:[[.908,1.338,'#f1efe8','roseton']]}
const front=(d,g,shades)=>({
 count:3,shape:[[0,d],[1,d]],last:9,lip:.165,height:.977,rail:white,edge:stripe,
 ceiling:cream,cover:g.map(floors=>Object.fromEntries(floors.map(k=>[k,'galeria']))),
 fabric:'rayas',shades
})
const bay={...wall,upper:[pane(.169),pane(.5,2.62,'media'),pane(.833)]}
const south=front(3.017,[[3,5,8,9],[3,7,9],[3,6,7,9]],[[0,2,.29,3.126],[1,2,.29,3.126],[2,2,.29,3.126]])
const north=front(3.013,[[1,4,7,8,9],[4,8,9],[8,9]],[[1,2,.33,3.134],[2,2,.33,3.134]])
const east=front(2.952,[[1,3,7,9],[1,3,7,8,9],[1,6,8,9]])
const frame=(points,n=3)=>({...base,plain:true,whole:[4],
  shelter:{points,stem:.034,n,posts:true,top:31.406,metal:'#8c8b87'}})
const tall={...wall,courses:[stripe,0,.163,0,1,10]}
const twin=(name='persiana',other='media')=>[shade(.259,1.728,name),shade(.741,1.728,other)]
const cap={...wall,continuation:true}
const paves=Array.from({length:10},(_,i)=>[.519,1.316,3.483+3.135*i,1.68])
const gate=[.482,1.974,'vidrio',.195,2.667,white]

// 3A–D. Two twin pairs with one gate to parking in the middle. BU 387
// and 390 are open-beam pergolas over the front terraces, not rooms.
const shell={plain:true,ground:[],tone:'#d5b491',trim:white,finish:'ladrillo',roofTone:'#d8cbb8'}
const sliding=(t,name='cerrada')=>[t,2.637,name,.13,2.262,'#9b9d9e']
const flues=[[.493,1.534,1.157,1.271,white,'rejillas'],[.067,5.584,.921,.798,white,'rejillas'],
 [.062,9.126,.942,.811,white,'rejillas']]
const view={...shell,frame:'#ad9983',ground:[sliding(.268),sliding(.732)],
 upper:[sliding(.268),sliding(.732)],flues,solar:[[.352,6.182,1,1],[.732,6.273,1,1]],
 ledges:[[.5,11.947,6.425,.111,.075,'#857059']]}
const narrow={...shell,ground:[shade(.339,.891,'media'),shade(.652,.891,'media')],
 upper:[shade(.339,.891,'media'),shade(.652,.891,'media')]}
const covered={...base,whole:[4],shelter:{points:[2,3,0,1],n:2,rafters:17,metal:'#e6e5de',colour:white,top:3.076}}

export const repos=[
 [378,0,'-154,-28.6/-157,-28.8/1','7bj',{...landing,whole:[4,2,-156.8,-31.6],rest:base,ground:[[.352,1.107,'lacado',.123,2.463]]}],
 [379,0,'-166.4,-33.7/-167.6,-33.8/10','7br',{...tall,cantilever:[3.136,3],rest:tall,whole:[4,2,-167.4,-37.5]}],
 [379,1,'-167.6,-33.8/-167.4,-37.5/10','7bs',{...tall,ground:twin('media','persiana'),upper:twin(),
    rows:[twin('media','persiana'),twin(),twin('media','media'),twin('persiana','persiana')],pipes:[.487]}],
 [379,3,'-166.2,-37.4/-166.4,-33.7/10','7br',cap],
 [380,0,'-157,-28.8/-166.8,-29.5/11','7bj',{...bay,whole:[8,4,-165.9,-41.5,6,-156.2,-39.1],rest:base,terraces:[south],
   ground:[shop(.181,2.715),shop(.509,2.759),shop(.822,2.327)]}],
 [380,1,'-166.8,-29.5/-166.4,-33.7/11','7br',{...wall,ground:[roll(.498,3.325)]}],
 [380,2,'-166.4,-33.7/-166.2,-37.4/11','7br',{...base,ground:[roll(.489,2.612)]}],
 [380,3,'-166.2,-37.4/-165.9,-41.5/11','7br',{...wall,ground:[roll(.511,3.283)]}],
 [380,4,'-165.9,-41.5/-156.1,-40.7/11','7bu',{...bay,terraces:[north],ground:[shop(.166,2.805),shop(.503,2.798),shop(.829,2.644)]}],
 [380,5,'-156.1,-40.7/-156.2,-39.1/11','7bu',{...base,paves}],
 [381,0,'-157,-28.8/-157.2,-25.8/10','7bt',frame([1,0,3,2])],
 [382,0,'-140.3,-39.6/-137.4,-39.4/10','7ca',frame([1,0,3,2])],
 [383,0,'-149,-33.2/-148.8,-35.3/1','7bj',{...base,whole:[4],rest:base,tone:'#eee9dc'}],
 [384,0,'-156.1,-40.7/-165.9,-41.5/10','7bs',frame([2,1,0,3])],
 [385,0,'-153.8,-31.4/-156.8,-31.6/12','7bj',{...landing,whole:[4,2,-156.2,-39.1],rest:base}],
 [385,2,'-156.2,-39.1/-153.2,-38.8/12','7bz',{...landing,ground:[gate],ledges:[[.47,2.799,2.769,.238,.752,white]]}],
 [386,0,'-141.2,-27.6/-154,-28.6/11','7bq',{...rear,whole:[6,5,-140.3,-39.6],rest:base,
   ground:[shop(.203,1.643),[.501,1.431,'reja',1.117,2.269],[.671,1.418,'reja',1.131,2.269],shop(.879,1.077)]}],
 [386,3,'-153.2,-38.8/-153.1,-40.5/11','7bu',{...landing,ground:[[.541,1.393,'lacado',.225,2.427]]}],
 [386,4,'-153.1,-40.5/-140.3,-39.6/11','7bu',{...wall,upper:[shade(.454,1.069),shade(.635),shade(.748)],
   ground:[shop(.424,2.098),[.773,1.704,'crema',.241,2.391]],strips:[[.919,1.496,cream,'roseton']]}],
 [386,5,'-140.3,-39.6/-141.2,-27.6/11','7ca',{...bay,terraces:[east],ground:[shop(.164,1.873),shop(.501,2.608),[.839,1.681,'reja',1.021,2.314]]}],
 [387,0,'-105.3,-41.7/-105,-44.9/1','7cb',{...covered,align:[-105.3,-41.7]}],
 [388,0,'-76.9,-27.9/-88.7,-28.7/2','7cc',{...shell,whole:[4,2,-87.9,-40.5],rest:shell,align:[-87.9,-40.5]}],
 [388,2,'-87.9,-40.5/-76.1,-39.7/2','7cd',{...view,flues:flues.map(([t,...rest])=>[1-t,...rest])}],
 [389,0,'-106.1,-29.8/-105.3,-41.7/2','7ca',{...narrow,whole:[4,2,-93.5,-40.9],rest:shell,align:[-105.3,-41.7],ground:[]}],
 [389,1,'-105.3,-41.7/-93.5,-40.9/2','7cb',view],
 [389,2,'-93.5,-40.9/-94.3,-29/2','7cf',narrow],
 [390,0,'-87.9,-40.5/-87.7,-43.7/1','7cc',{...covered,align:[-87.9,-40.5]}]
]
