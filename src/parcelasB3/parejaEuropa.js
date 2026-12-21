import {blank,outline,pane,ivory,canopy} from './casas.js'

// The kitchen and side galleries have shorter eaves than the shared
// roofline. Party walls between the two houses have no openings.
const white='#fbfaf3',wood='#946442',tile='#d29973',stone='#d1b797'
const wall=blank(white),shade=blank('#f2e7d0')
const a=[-434.7,-329.1],b=[-402.6,-330.9],d=[-364.1,-336.1]
const old=w=>outline(w,shade.tone,a,[1,3.567])
const right=w=>outline(w,white,b,[2,6.065])
const side=(w,y=3.12)=>outline(w,white,b,[1,y])
const low=w=>outline(w,white,d,[1,3.116])
const shutter=(t,w=1.472)=>pane(t,w,'mallorquina',.906,2.218,wood)
const lattice=(t,w=1.34)=>pane(t,w,'media',.847,2.223,white,'#c8cbc5')
const entry=t=>pane(t,1.067,'liston',.062,2.239,'#a96c39')
const pair=(t,w=1.872)=>pane(t,w,'mallorquina',1.198,2.571,'#b8885b')
const panel=(t,w=1.418)=>[t,w,.021,5.996,stone,'mamposteria']
export const parejaEuropa=[
 // The entrance of CP 1181 faces Jaume. Only the ridge and trees
 // are visible over the stone wall on the Europa side.
 [554,0,'-430.8,-324.1/-437.2,-324.5/1','33ar',{...old([5,2,-437,-329.2,4,-430.5,-328.9]),ground:[shutter(.46)]}],
 [554,1,'-437.2,-324.5/-437,-329.2/1','33ar',{...shade,ground:[shutter(.566,1.717)],hip:[10.04,1.462,.298,9.829,.023,undefined,4.728,tile]}],
 [555,0,'-426.1,-338.7/-426,-340.1/1','33be',old([6,3,-420.4,-323.7,5,-421.5,-338.5])],
 [555,2,'-419.6,-339.6/-420.4,-323.7/1','33be',{...shade,hip:[4.727,.813,.296,0,0,undefined,2.117,tile]}],
 [556,0,'-422.1,-323.7/-426.9,-323.9/1','33co',{...old([5,2,-426.2,-336.4,4,-421.5,-338.5]),ground:[shutter(.62)]}],
 [557,0,'-426.9,-323.9/-430.8,-324.1/2','33ar',{...outline([10,5,-436.3,-333.9,9,-426.2,-336.4],shade.tone,a,[2,4.589]),upper:[]}],
 [557,2,'-430.5,-328.9/-434.7,-329.1/2','33ar',{...shade,ground:[entry(.51)],ledges:[canopy(.5,4.275,.95,2.662,tile)]}],
 [557,4,'-434.4,-333.8/-436.3,-333.9/2','33ar',{...shade,ground:[shutter(.433,1.114)]}],
 [557,5,'-436.3,-333.9/-436.1,-339.1/2','33ar',{...shade,ground:[shutter(.603)],hip:[10.283,1.482,.403,0,9.852,undefined,4.778,tile]}],

 // The windows of these two gables face opposite streets. The lintel
 // over the court on Europa is open beneath, including the collision.
 [559,0,'-394.5,-337.7/-394.3,-340/1','33bf',side([6,3,-389.7,-333.5,5,-392,-337.6])],
 [559,1,'-394.3,-340/-389.3,-339.7/1','33bf',{...wall,hip:[6.065,.752,.29,0,0,undefined,2.382,tile]}],
 [559,2,'-389.3,-339.7/-389.7,-333.5/1','33bf',{...wall,loggias:[{from:0,to:0,walkIn:true,t:.51,w:4.749,d:1.689,wall:0,guard:0,soffit:.244,
    lining:white,inside:'#bfa992',slots:[[.465,1.894,.084,2.193,'mallorquina',wood]]}]}],
 [562,0,'-402.7,-333.4/-405.3,-333.6/2','33bf',right([5,2,-404.9,-338.4,4,-401.8,-333.3])],
 [562,1,'-405.3,-333.6/-404.9,-338.4/2','33bf',{...wall,upper:[pair(.475,1.377)]}],
 [562,2,'-404.9,-338.4/-401.5,-338.2/2','33bf',{...wall,ground:[shutter(.627,1.845)],upper:[]}],
 [563,0,'-394,-330.3/-394.2,-330.3/2','33bf',right([10,5,-401.8,-333.3,9,-393.7,-333.8])],
 [563,6,'-401.5,-338.2/-394.5,-337.7/2','33bf',{...wall,ground:[entry(.181),shutter(.748,1.934)],upper:[pair(.282)],
   pitch:[1.216,7.725,.262,tile,.112,3.319],patches:[panel(.916,1.182)],
   ledges:[canopy(.189,2.378,.781,2.599,tile),canopy(.265,1.991,.146,5.669,wood)]}],
 [563,7,'-394.5,-337.7/-394.7,-333.8/2','33bf',{...wall,upper:[pair(.435)],ground:[shutter(.481)]}],
 [567,0,'-406.2,-318/-408.8,-318.1/1','33bz',{whole:[5,2,-411.4,-318.2,4,-405.6,-323.7],align:b,domestic:true,plain:true,ground:[],shelter:{points:[2,0,4,3],n:1,top:2.512,front:.322,rafters:1,metal:white,colour:white}}],
 [571,0,'-392.9,-326.2/-390.4,-326.1/1','33cf',side([6,3,-395.8,-320.1,5,-393.1,-323.1])],
 [571,1,'-390.4,-326.1/-390.8,-319.9/1','33cf',{...wall,hip:[5.05,.871,.217,0,0,undefined,2.25,tile],ground:[shutter(.414,2.153)]}],
 [572,0,'-395.6,-323.2/-401.8,-323.5/2','33ca',{...right([8,4,-402.6,-330.9,7,-395.3,-326.3]),ground:[entry(.286),shutter(.638,1.514)],upper:[pair(.253)],
   pitch:[1.158,7.25,.229,tile,3.886,.059],patches:[panel(.903,1.104)],
   ledges:[canopy(.294,2.714,.824,2.555,tile),canopy(.257,2.034,.126,5.678,wood)]}],
 [572,7,'-395.3,-326.3/-395.6,-323.2/2','33ca',{...wall,upper:[pair(.554,1.414)]}],
 [573,0,'-401.8,-323.5/-405.6,-323.7/2','33bz',{...right([5,2,-405.3,-328.7,4,-401.4,-328.5]),ground:[shutter(.719,1.439)]}],
 [573,1,'-405.6,-323.7/-405.3,-328.7/2','33bz',{...wall,upper:[pair(.425,1.417)]}],

 // The peach colour in F1183 predates the white recorded on all
 // three faces in November 2024. The red roofs are still present.
 [564,0,'-364.2,-326/-370.6,-326.5/2','33cg',{...outline([12,6,-364.2,-334.7,11,-364.1,-327],white,d,[2,6.319]),pitch:[1.083,9.804,.948,tile,0,5.533],
   ground:[lattice(.43,1.662)],upper:[pane(.785,2.686,'persiana',.854,2.242,white)],flues:[[.33,1.893,1.676,.504,'#d4c6b5','huecos']]}],
 [564,1,'-370.6,-326.5/-370.2,-330.7/2','33cg',{...wall,ground:[lattice(.538)]}],
 [564,4,'-368.2,-336.4/-364.1,-336.1/2','33bm',{...wall,upper:[lattice(.326,.721)]}],
 [564,7,'-360.1,-334.3/-360.5,-330.4/2','33ck',{...wall,upper:[pane(.466,1.725,'persiana',.905,2.249,white)]}],
 [564,9,'-358.6,-330.3/-358.9,-326.5/2','33ck',{...wall,upper:[pane(.437,1.519,'media',.922,2.443,white)]}],
 [565,0,'-360.1,-334.3/-364.2,-334.7/1','33bm',low([6,3,-368.2,-336.4,5,-359.7,-339.5])],
 [565,4,'-367.9,-340.2/-359.7,-339.5/1','33bm',{...wall,ridge:[5.433,.643,2.531,.381,tile]}],
 [566,0,'-360.1,-334.3/-357.4,-334.1/1','33ck',low([9,4,-364.2,-326,8,-360.5,-330.4])],
 [566,1,'-357.4,-334.1/-358.3,-323.9/1','33ck',{...wall,hip:[4.617,.764,.239,0,0,undefined,2.105,tile],
   loggias:[{from:0,to:0,t:.511,w:4.731,d:1.324,guard:0,wall:0,soffit:.442,walkIn:true,
     lining:ivory,inside:'#d0b998',slots:[[.467,1.618,.099,2.263,'persiana',white]]}]}],
 [566,2,'-358.3,-323.9/-364.3,-324.4/1','33ch',{...wall,ground:[pane(.487,3.641,'persiana',.334,2.518,'#f1e7d6')]}]
]
