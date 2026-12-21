import {blank,pane} from '../parcelasB3/casas.js'
import {house,door,grill,rail,chalk,iron} from './casas.js'

// The four V-shaped BU run ABOVE the shop shutters. In the closed
// corner the brick returns a second time around a full-height white
// screen. Leave the dwellings and the retail drawing on separate skins.
const cream='#f1d9be',sand='#e9cfb3',brick='#bf8266',timber='#533c33',white='#f6f1e7'
const align=[-876.1,122.7],step=3.27
const plain=blank(cream),stub={...plain,commonFloors:true}
const hidden={continuation:true,ground:[],upper:[]}
const fold={...plain,tone:brick,finish:'ladrillo',belt:cream}
const h1=(t,w,m='media')=>pane(t,w,m,1.027,2.38,chalk)
const flanks=(t,w)=>[1,2,3,4].map(n=>[t,w,n*step+.085,step-.171,brick,'ladrillo'])
const wide=(right,w,corner=false)=>{
 const x=right?.549:.451,width=corner?1.893:1.591
 return {...plain,tone:sand,trim:cream,ground:[h1(x,width,corner?'media':'cerrada')],
   rows:[[h1(x,width,'media')],[h1(x,width,'persiana')],[h1(x,width,'media')]],
   strips:[[right?.079:.921,.158*w,brick,'ladrillo',0,4]],belt:cream,
   ledges:[[.5,w,-.046,.164,.058,cream]]}
}
const bal=(w,flip=false)=>({...plain,upper:[h1(flip?.762:.236,.791),
   pane(flip?.204:.792,1.283,'media',.079,2.371)],
 rails:[rail(flip?.235:.765,w,1.027,timber)],trim:cream,slab:chalk,
 patches:flanks(.5,1.914)})
const two={...plain,upper:[h1(.146,1.266),h1(.865,1.072),pane(.382,1.26,'media',.083,2.428),
  pane(.635,1.022,'cerrada',.075,2.41)],
 rails:[rail(.363,2.11,1.02,timber),rail(.654,2.26,1.016,timber)],
 patches:[...flanks(.064,.978),...flanks(.94,.993)]}
// Keep the names, entrances and entire original run of retail tiles.
// Split the upper wall only at the return of each projecting BU.
const seg={tone:cream,trim:cream,commonFloors:true,plain:true,align,storeys:[5,step*5],
 bays:[[0,0,hidden],[.0975,0,bal(2.339,true)],[.2732,0,hidden],[.383,0,two],
  [.6268,0,hidden],[.7293,0,bal(2.211)],[.9219,0,hidden]]}
const terrace={...plain,trim:cream,rows:[[],[],[],[],
 [.073,.217,.34,.446,.575,.689,.806,.926].map(t=>h1(t,1.16,'media'))],
 rails:[rail(.5,30.924,.269,timber,'barras',5,5)]}

// Querol. A panel boundary in the BU need not be a jamb. The two
// long shutters pass across vertices, on the same line of masonry.
const roller=(t,w,c='#c3b9a7',h=2.835)=>door(t,w,c,'persiana',h)
const corner={...stub,tone:white,groundOnly:true,
 ground:[grill(.506,1.448,'#9b8c76',.938,2.34),pane(.184,.251,'lamas',2.94,3.126,iron)]}
const pierced={tone:cream,trim:white,
 patches:[1,2,3,4].map(n=>[.5,1.637,n*step+.158,step-.321,'#918681']),
 overlays:[1,2,3,4].flatMap(n=>[0,1].map(j=>
   [.5,1.657,n*step+.144+j*1.489,1.489,'#f2f2ef','celosia',.059]))}
const screen={...stub,tone:white,trim:cream,bays:[[0,.988,pierced]]}
const bay1={...stub,tone:white,groundOnly:true,
 ground:[roller(.309,.905,'#a69b90',2.191),grill(.741,1.453,'#a69886',.959,2.385),
   pane(.404,.26,'lamas',2.937,3.112,iron)]}
const blind={...stub,solidEdge:[44,30],tone:white,groundOnly:true,
 ground:[roller(.544,2.876,'#d7cdb5',2.94)],recesses:[[0,.172,'#b09f8f']]}
const gallery=(side)=>({...stub,tone:white,upper:[pane(.511,1.261,'media',.089,2.342)],
 rails:[rail(.5,1.799,.99,timber)],slab:white,trim:cream,
 shades:side?[[.5,1.786,.369,'#9c5033',3,3,8]]:[[.5,1.794,.496,'#98582e',2,2,8]],
 ledges:[[.5,1.798,16.217,.129,1.028,white]]})
const galleryRight=gallery(true)
const central={...stub,continuous:true,tone:white,
 ground:[roller(.499,1.494,'#a3a29f',2.691),roller(.89,2.862,'#9d9c99',2.931)],
 upper:[h1(.147,1.209),h1(.784,.954,'persiana')],patches:flanks(.469,2.847),
 ledges:[[.71,5.219,2.875,.1,.196,'#ae7757'],[.548,2.926,3.139,.061,.092,'#908779']]}
const green={...gallery(false),continuous:true,
 ground:[roller(.959,2.741,'#737869',2.836)]}
// Represent the shuttered music venue with the two characteristic signs
// and their coloured bands. No new business, destination or lettering.
const pub={...stub,tone:white,groundOnly:true,
 patches:[[.642,1.058,2.836,.599,white,'celosia']],
 overlays:[[.659,1.116,1.156,1.429,'#403044'],[.659,1.04,1.247,.476,'#d17d58','lazada',.097],
   [.659,.921,2.347,.086,'#edc389',null,.097],[.659,.856,2.034,.23,'#c64347',null,.098]],
 ledges:[[.969,.069,2.359,1.237,.811,'#513344'],[.969,.081,2.861,.135,.822,'#d87157'],
    [.844,.438,3.16,.381,.349,'#cecbc0']]}
const gate={...stub,solidEdge:[44,35],tone:sand,groundOnly:true,trim:'#a98365',
 ground:[pane(.186,.738,'carbon',.06,2.301,'#ccbaa4',white),pane(.659,1.747,'carbon',.06,2.695,'#b79d83','#efdfcf')],
 recesses:[[0,.797,'#bc9c84'],[1,.828,'#8e745c']],
 ledges:[[.659,2.016,2.737,.17,.066,'#9e7e66']]}
const grille={...stub,continuous:true,upper:[pane(.558,1.031,'media',.116,2.428)],
 rails:[rail(.5,1.819,.989,timber)],slab:white,trim:cream,
 shades:[[.504,1.739,.89,'#38725c',2,2,8]],
 overlays:[[.497,1.814,2.586,.73,'#564e46'],[.497,1.81,2.585,.741,'#bdc1bb','reja',.129]]}
const last={...stub,continuous:true,ground:[roller(.913,2.694,'#b6b3ae',2.564)],upper:[h1(.505,.864)],
 overlays:[[.508,2.972,2.585,.733,'#564e46'],[.508,2.972,2.588,.73,'#bdc1bb','reja',.129]]}
export const plieguesSegarra=[
 [19706,15,'-913.5,86.6/-872.5,88.4/5','41ic',seg],
 [19706,16,'-872.5,88.4/-872.8,91.6/5','41hu',corner],
 [19706,17,'-872.8,91.6/-873,93.7/5','41hw',screen],
 [19706,18,'-873,93.7/-873.4,96.9/5','41hu',bay1],
 [19706,19,'-873.4,96.9/-873.8,100.7/5','41hv',blind],
 [19706,20,'-873.8,100.7/-873.9,102.5/5','41ia',galleryRight],
 [19706,21,'-873.9,102.5/-874.7,109.4/5','41hv',central],
 [19706,22,'-874.7,109.4/-874.9,111.2/5','41hx',green],
 [19706,23,'-874.9,111.2/-875.2,114.6/5','41hx',pub],
 [19706,24,'-875.2,114.6/-875.6,117.9/5','41hx',gate],
 [19706,25,'-875.6,117.9/-875.8,119.7/5','41hy',grille],
 [19706,26,'-875.8,119.7/-876.1,122.7/5','41hz',last],
 [19706,27,'-876.1,122.7/-877.5,122.6/5','41hy',plain],
 [19706,28,'-877.5,122.6/-878.4,122.5/5','41hy',plain],
 [19706,29,'-878.4,122.5/-875,90.7/5','F5521',hidden],
 [19706,30,'-875,90.7/-910.7,89.1/5','F5521',hidden],
 [19699,0,'-875.6,117.9/-875.2,114.6/4','41ib',house([4,2,-874.3,115.7],cream,[4,4*step],align,{cantilever:[step,0],bearing:[.952,.992]})],
 [19699,2,'-874.3,115.7/-874.6,118/4','41ib',wide(0,2.301)],
 [19699,1,'-875.2,114.6/-874.3,115.7/4','41ib',fold],
 [19700,0,'-875.2,114.6/-874.9,111.2/4','41ib',house([4,2,-873.9,111.3],cream,[4,4*step],align,{cantilever:[step,0],bearing:[.06,.159]})],
 [19700,2,'-873.9,111.3/-874.1,113.7/4','41ib',wide(1,2.301)],
 [19700,3,'-874.1,113.7/-875.2,114.6/4','41ib',fold],
 [19702,0,'-873.8,100.7/-873.4,96.9/4','41ia',house([4,2,-872.5,97.9],cream,[4,4*step],align,{cantilever:[step,0],bearing:[.025,.082]})],
 [19702,2,'-872.5,97.9/-872.8,100.8/4','41ia',wide(0,2.91)],
 [19702,1,'-873.4,96.9/-872.5,97.9/4','41ia',fold],
 [19704,0,'-873.4,96.9/-873,93.7/4','41ia',house([4,2,-872,93.8],cream,[4,4*step],align,{cantilever:[step,0],bearing:[.08,.159]})],
 [19704,2,'-872,93.8/-872.3,96/4','41ia',wide(1,2.214)],
 [19704,3,'-872.3,96/-873.4,96.9/4','41ia',fold],
 [19705,2,'-871.5,88.5/-871.8,91.7/4','41hw',house([4,0,-872.8,91.6],cream,[4,14.253],align,wide(1,3.187,true))],
 [19705,1,'-872.5,88.4/-871.5,88.5/4','41hw',fold],
 [19705,0,'-872.8,91.6/-872.5,88.4/4','41hw',hidden],
 [19707,1,'-876.4,87.3/-872.4,87.4/4','41hw',house([4,3,-872.5,88.4],cream,[4,14.246],align,wide(0,3.997,true))],
 [19707,2,'-872.4,87.4/-872.5,88.4/4','41hw',fold],
 [19707,3,'-872.5,88.4/-876.5,88.3/4','41hw',hidden],
 [19703,1,'-888.2,86.7/-884.6,86.9/4','41id',house([4,3,-883.7,87.9],cream,[4,13.973],align,wide(0,3.576))],
 [19703,2,'-884.6,86.9/-883.7,87.9/4','41id',fold],
 [19703,3,'-883.7,87.9/-888.2,87.7/4','41id',hidden],
 [19701,2,'-901.4,86.1/-898.1,86.3/4','41ic',house([4,0,-898.2,87.3],cream,[4,13.666],align,wide(1,3.289))],
 [19701,1,'-902.4,87.1/-901.4,86.1/4','41ic',fold],
 [19701,0,'-898.2,87.3/-902.4,87.1/4','41ic',hidden],
 [19693,1,'-910.7,89.1/-875,90.7/6','41hw',{...terrace,align,storeys:[6,19.268]}],
 [19693,2,'-875,90.7/-878.4,122.5/6','41ia',terrace],
 [19693,3,'-878.4,122.5/-886.2,121.9/6','41hz',plain],
 [19711,0,'-886.4,112.3/-880.2,112.9/7','F5521',house([6,3,-881.9,114.7],cream,[7,21.773],align)],
 [19716,0,'-886.2,97.6/-886.1,95.1/7','F5521',house([6,3,-879.3,96.9],cream,[7,21.773],align)]
]
