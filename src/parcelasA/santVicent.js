// The outer BU ring 929 records the balcony tips. Walls of the lower
// level lie behind them. The 921 rooms are enclosed, the 922 staircase
// continues one level above the coping. Keep its extra storey.
const white='#fbfaf5',ivory='#f7f3e8',warm='#ecdec6'
const stone='#aaaeb0',slate='#565059',cream='#d0bfa5'
const align=[-153.1,-71.7]
const wall={tone:white,trim:white,ground:[],plain:true,roofTone:'#c9b8a4'}
const home={...wall,dado:[stone,3.126],frame:ivory}
const door=(t,w,name='media')=>[t,w,name,.072,2.483]
const shutter=(t,w=1.647,name='persiana',paint=ivory)=>[t,w,name,.811,2.28,paint]
const vent=t=>[t,.597,'media',1.168,2.055,ivory,'#a5a4a1']
const grille=(t,w=1.793)=>[t,w,'carbon',1.653,2.532,white,slate]
const gallery=(l,r,d,cover)=>({span:[l,r],shape:[[0,d],[1,d]],lip:.198,edge:white,rail:white,cover:[cover],height:.957})
const frontLeft=gallery(0,.307,1.881,{1:'persiana',2:'galeria',7:'media'})
const corner=(size,depth,closed)=>({size,depth,colour:white,rail:white,
  covers:Object.fromEntries(closed.map(i=>[i,['galeria','galeria']]))})
const envelope={
 ring:[[-160.578,-74.111],[-159.748,-88.978],[-135.163,-87.517],[-136.018,-72.678]],
 faces:{
   0:{...home,upper:[vent(.218),shutter(.441,1.223),shutter(.542,1.242),vent(.753)],
     ground:[grille(.183,1.153),grille(.392,1.426),grille(.585,.952),grille(.818,2.882)],
     ledges:[[.5,14.907,3.042,.174,.133],[.5,14.927,25.157,.458,.047]]},
   1:{...home,terraces:[gallery(.664,1,1.762,{1:'galeria',2:'galeria',4:'media'})],
     upper:[door(.103,2.997),door(.809,2.372),shutter(.931,1.878)]},
   2:{...home,ground:[grille(.391)],cornerSlab:corner([4.277,7.416],[1.813,2.927],[1,2,5]),
     upper:[door(.123,2.913),shutter(.36,1.89),door(.681,3.017),door(.89,2.145)]},
   // 7ag records the two light wells, 7ae and 7ao the subsequent
   // exterior insulation. Soft horizontal bands retain the older rhythm.
   3:{...home,tone:'#f5f2e9',ground:[grille(.153,1.988),grille(.258,2.121),[.386,2.754,'portal',.552,2.806],
      door(.513,.952,'carbon'),door(.637,.944,'nogal'),door(.715,1.081,'carbon')],
     upper:[door(.138,3.862),shutter(.255,1.625),shutter(.551,1.694),shutter(.692,1.67),
       door(.801,1.865),door(.931,2.41)],
     courses:['#e9e3da',.473,.554,.165],pierced:[[.392,3.913,.376,1.875,8,4,white]],
     pipes:[.488],terraces:[frontLeft],cornerSlab:corner([7.413,5.977],[2.929,2.061],[2,3,6]),ledges:[[.385,4.59,2.821,.142,.91]]}
 }
}

const hidden={ground:[],continuation:true,enclosed:true}
const stair={...wall,align}
const canopy={points:[2,1,9,8],wall:-1,n:22,tilt:.271,fall:-1.062,top:2.483,colour:'#b37a72',metal:'#763a37'}
// Torre 4. A solid bay in the centre and two returned stacks. The
// frontage of the shops remains mapped to its original BU endpoints.
const iron='#5f4942',latte='#efc997'
const sand={...wall,tone:warm,trim:cream,align:[-88.4,-60.1],dado:['#e2e1da',3.066]}
const centre={...sand,dado:undefined}
const corner4={size:[6.978,6.392],depth:[1.414,2.184],colour:latte,rail:iron,post:iron,lip:.265,
 covers:{1:['galeria',[0,.682,'galeria']],3:[null,[.583,1,'galeria']]},
 awning:[[2,1,.161,.812,.383,'rayas'],[3,2,.032,.654,.293,'rayas'],[4,2,.318,.924,.812,'rayas']]}
const striped={span:[.018,2.238],shape:[[0,2.042],[1,2.042]],lip:.267,height:.916,edge:latte,rail:iron,
 cover:[{1:[0,.621,'galeria','#888785'],2:[0,.419,'media'],4:[.427,1,'galeria']}],
 fabric:'rayas',shades:[[0,1,.867,2.341,.021,.294],[0,1,.859,2.332,.303,.611],[0,3,.431,2.29,.033,.617]]}
const darkBlind=(t,w=1.179)=>shutter(t,w,'persiana','#7d7063')

// Facing the sea, distinguish the two projecting outer stacks and the
// recessed perforated stair from the five serrations facing the terrace.
const tone='#e4d7c6',frame='#ede3d4'
const high={...wall,tone,align:[-46,-87],frame}
const brick={...high,tone:'#c79b80',finish:'ladrillo'}
const window=(t,name='media')=>[t,1.421,name,.911,2.486,white]
const end=(w,glass)=>({t:.5,w,d:2.331,soffit:.222,guard:1.04,rail:white,inside:'#bba999',
 wall:.094,lining:ivory,glass,bay:2,blind:'galeria',fabric:[4,6,9]})
const bay=(w,glass)=>({...high,tone:ivory,loggias:[{...end(w,glass),d:1.83,beams:[.018,.974],fabric:[2,6]}]})
const garage={...wall,align:high.align,tone:'#ddd3bc',storeys:[1,3.126]}
const endShop={...high,ground:undefined,tone:white}
const shades='#b47060'

export const santVicent=[
 [932,0,'-99.4,-60.8/-103.2,-61.1/5','7as',{...sand,whole:[8,2,-102.7,-68.2,6,-90.4,-60.2],rest:sand,ground:[door(.494,2.991,'persiana')]}],
 [932,1,'-103.2,-61.1/-102.7,-68.2/5','7ai',{...sand,ground:[grille(.48,2.963)],upper:[darkBlind(.291),darkBlind(.74)]}],
 [932,6,'-90.4,-60.2/-94.4,-60.5/5','7t',{...centre,ground:undefined,upper:[darkBlind(.526)]}],
 [932,7,'-94.4,-60.5/-99.4,-60.8/5','7ar',{...sand,ground:[door(.347,1.028,'persiana')],upper:[door(.489,3.744,'media')],terraces:[striped]}],
 [933,0,'-72.3,-63.1/-72.6,-59/5','7ak',{...sand,whole:[5,2,-75.4,-59.2,4,-72.1,-66.1],rest:sand,upper:[door(.422,2.433)]}],
 [933,1,'-72.6,-59/-75.4,-59.2/5','7ak',{...sand,cornerSlab:corner4,upper:[door(.49,2.028,'galeria')]}],
 [933,4,'-72.1,-66.1/-72.3,-63.1/5','7ak',{...sand,upper:[darkBlind(.518)]}],
 [934,0,'-78.9,-59.5/-88.4,-60.1/5','7aj',{...centre,whole:[6,5,-75.4,-59.2],rest:sand,ground:undefined,
    frame:cream,upper:[darkBlind(.251),darkBlind(.719),door(.922,1.36)]}],
 [934,5,'-75.4,-59.2/-78.9,-59.5/5','7u',{...sand,upper:[door(.467,2.937,'galeria')]}],
 [935,0,'-88.4,-60.1/-90.4,-60.2/6','7ar',{...centre,whole:[4,2,-89.9,-67.3],rest:sand}],
 [939,0,'-36,-67.1/-36.4,-61.1/1','F1281',{...wall,whole:[4,2,-43.4,-61.5],rest:wall,tone:'#ddbf96'}],
 [939,1,'-36.4,-61.1/-43.4,-61.5/1','7al',{...wall,ground:undefined}],[939,2,'-43.4,-61.5/-43,-67.5/1','7am',{...wall,tone:'#b98c65',finish:'ladrillo'}],
 [920,0,'-95.1,-82.4/-100,-92.5/11','7ai',{...brick,whole:[39,16,-62.7,-86.1,21,-42.2,-91.7,30,-67.3,-80.7,37,-89.7,-85.5],rest:high,
  strips:[[.157,2.749,warm],[.454,2.571,warm],[.824,2.516,warm]],upper:[window(.297,'persiana'),[.633,.551,'media',1.221,1.941]]}],
 [920,1,'-100,-92.5/-94.2,-95.4/11','7ai',brick],[920,3,'-94,-94.9/-92.8,-92.2/11','7ai',brick],[920,8,'-85.7,-94.4/-84.7,-92.3/11','7ai',brick],[920,10,'-80.5,-94.4/-78.8,-91/11','7ai',brick],
 [920,20,'-56.4,-92.7/-42.2,-91.7/11','7au',{...high,tone:white,upper:[window(.241),window(.438,'persiana')]}],
 [920,21,'-42.2,-91.7/-42.6,-86.8/11','7au',{...endShop,loggias:[end(4.768,[1,3,4,5,6,7,9,10])],
   shades:[[.475,3.398,1.461,'#da734f',1,1],[.534,3.576,1.176,shades,2,2,8],[.541,3.646,1.033,shades,5,5,9]]}],
 [920,22,'-42.6,-86.8/-46,-87/11','7an',{...high,tone:white}],
 [920,23,'-46,-87/-46.2,-84.2/11','7an',{...high,tone:white,pierced:[[.512,2.216,.282,2.324,5,5,ivory]],courses:[frame,.16,.382,.103]}],
 [920,24,'-46.2,-84.2/-42.8,-84/11','7an',{...high,tone:white}],
 [920,25,'-42.8,-84/-43.1,-79.3/11','7au',{...endShop,loggias:[end(4.502,[2,3,4,5,6,7,8,10])],
   shades:[[.504,3.741,1.1,shades,6,6,8]]}],
 [920,26,'-43.1,-79.3/-46.5,-79.5/11','7al',{...high,loggias:[{...end(3.059,[2,3,5,7,8,9,10]),d:.462}]}],
 [920,27,'-46.5,-79.5/-60.1,-80.3/11','7al',{...brick,ground:[grille(.237),grille(.439),grille(.677)],courses:['#be876d',.487,.451,.202],
  strips:[[.349,.445,ivory],[.602,.24,ivory],[.982,.336,warm]],
  upper:[window(.173,'persiana'),window(.394,'persiana'),window(.527,'persiana'),window(.777,'media'),window(.91,'persiana')]}],
 [920,28,'-60.1,-80.3/-61.7,-83.5/11','7al',high],[920,29,'-61.7,-83.5/-67.3,-80.7/11','7al',bay(6.036,[1,4,5,8,9])],[920,30,'-67.3,-80.7/-68.6,-84/11','7al',brick],
 [920,31,'-68.6,-84/-74.2,-81.1/11','7al',bay(6.037,[2,6])],[920,32,'-74.2,-81.1/-75.6,-84.7/11','7al',brick],[920,33,'-75.6,-84.7/-81.9,-81.6/11','7at',bay(6.723,[1,2,5,7])],
 [920,34,'-81.9,-81.6/-82.9,-84.9/11','7at',brick],[920,35,'-82.9,-84.9/-88.9,-82/11','7at',bay(6.268,[1,6,8])],[920,36,'-88.9,-82/-89.7,-85.5/11','7ai',brick],[920,37,'-89.7,-85.5/-94.8,-83.1/11','7ai',bay(5.259,[1,5,7])],
 [930,0,'-62.7,-86.1/-64.7,-89.9/13','7au',{...high,whole:[9,7,-60.3,-84.2],rest:high}],[930,4,'-66.4,-93.4/-56.4,-92.7/13','7au',{...high,tone:'#d6c7b9'}],
 [931,0,'-86.8,-93.9/-84.8,-89.2/12','7ai',{...brick,whole:[5,4,-87.3,-94.9],rest:high}],
 [916,0,'-60.3,-84.2/-61.8,-84.4/1','7at',{...garage,whole:[4,2,-62.7,-86.1],rest:garage}],
 [917,0,'-67.3,-80.7/-74.2,-81.1/1','7at',{...garage,whole:[3,2,-68.6,-84],rest:garage}],
 [918,0,'-74.2,-81.1/-81.9,-81.6/1','7at',{...garage,whole:[3,2,-75.6,-84.7],rest:garage}],
 [919,0,'-81.9,-81.6/-88.9,-82/1','7at',{...garage,whole:[3,2,-82.9,-84.9],rest:garage}],
 [923,0,'-66.4,-93.4/-71.7,-90.6/1','7at',{...garage,whole:[3,2,-73.2,-93.9],rest:garage}],
 [924,0,'-67.3,-80.7/-61.7,-83.5/1','7at',{...garage,whole:[3,2,-60.1,-80.3],rest:garage}],
 [925,0,'-80.5,-94.4/-84.7,-92.3/1','7ai',{...garage,whole:[5,2,-85.7,-94.4],rest:garage}],
 [926,0,'-87.3,-94.9/-92.8,-92.2/1','7ai',{...garage,whole:[4,2,-94,-94.9],rest:garage}],
 [927,0,'-88.9,-82/-95.1,-82.4/1','7ai',{...garage,whole:[4,2,-94.8,-83.1],rest:garage}],
 [929,0,'-160.6,-72.9/-159.8,-87.8/8','7ae',{...wall,align,whole:[12,3,-159.6,-91,8,-133.3,-70.4,11,-160.7,-72.2],envelope}],
 [921,0,'-148.7,-87.6/-135.4,-86.8/8','7h',{...hidden,align,whole:[14,8,-146.1,-82.9,11,-154.8,-88.7]}],
 [922,0,'-154.6,-80.4/-155.3,-80.4/9','7ae',{...stair,whole:[6,5,-146.3,-79.9]}],
 [922,1,'-155.3,-80.4/-155.1,-83.4/9','7ae',stair],[922,2,'-155.1,-83.4/-152.2,-83.3/9','7ae',stair],[922,3,'-152.2,-83.3/-146.1,-82.9/9','7ae',stair],[922,4,'-146.1,-82.9/-146.3,-79.9/9','7ae',stair],[922,5,'-146.3,-79.9/-154.6,-80.4/9','7ae',stair],
 [928,0,'-134.9,-104.6/-166,-107.3/1','7ao',{...wall,whole:[10,2,-165.6,-111.4,8,-34.9,-100.9,9,-35.5,-96],shelter:canopy}]
]
