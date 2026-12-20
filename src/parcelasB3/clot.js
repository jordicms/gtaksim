// The opposite side of the market. The metal screens appear as a
// single dark reveal at distance. No labels or new material slots.
const white='#fbfaf5',chalk='#f3eee1',dark='#343738',grey='#786e65',sepia='#624d41'
const granite='#c7b9a2',glass='#b5c3c6',brick='#af785b'
const blank=tone=>({tone,plain:true,ground:[],upper:[],roofTone:tone})
const all=(whole,tone=white)=>({...blank(tone),whole,rest:blank(tone)})
const greyWall={...blank('#ada18d'),trim:'#cdc5ac',teja:true,plain:false,eave:.447,
 patches:[[.5,2.573,6.461,.396,'#585a59','roseton']],ledges:[[.5,3.124,5.977,.083,.061,'#a29786']]}
const screen='#464349'
const roof=7.108
const shell=(tone=white)=>({...blank(tone),storeys:[2,roof],align:[-807.4,-339.3]})
const bay={...blank(white),storeys:[2,6.794],dado:['#cdc7bb',3.24,'travertino']}
const window=(t,w,name='luna',c=glass)=>[t,w,name,.123,2.892,c]
const ochre='#e1d7c6'
const end={...blank(ochre),upper:[[.537,1.936,'carbon',.632,2.31]],ground:[window(.544,2.997)],
 ledges:[[.5,5.848,6.557,.178,.113,ochre]]}

// Four of the houses are visible over the hoarding at the far end of
// the private access. The inner gardens beyond this first row are out
// of scope here. Only the faces seen from Borriana are modelled.
const frame={...blank('#d4caba'),trim:chalk,storeys:[2,6.726],
 upper:[[.511,3.749,'galeria',.182,2.884,'#909b9e']],ground:[window(.489,3.746,'galeria')],
 ledges:[[.5,5.264,5.881,.881,.661,'#777e82']]}
const garden={...blank(chalk),dado:[granite,2.965],ground:[window(.5,6.831,'galeria')],
 ledges:[[.5,9.592,2.837,.497,.355,white]]}
const darkGlass={...blank('#73777b'),upper:[window(.5,3.806,'galeria','#a1b1b3')],ground:[window(.5,3.862,'galeria')]}
const fascia={...blank('#ece5d5'),upper:[window(.5,2.154)],ground:[window(.5,2.19)]}

export const clot=[
 // The small square tower is not a one-storey house. Only a narrow
 // strip of ventilation blocks and the service door face the garden.
 [22475,0,'-798.3,-229.1/-798.6,-232.3/1','31l',{...greyWall,whole:[4,2,-795.6,-232.5],rest:greyWall,storeys:[1,7.434],dado:['#948d80',.91,'sillar'],
   ground:[[.531,1.171,'liston',.447,2.757,'#887e70']],ledges:[...greyWall.ledges,[.53,1.318,.223,.19,.351,'#aa9f90']]}],
 // Flat roof, stone, a little line of ceramic vents. The garden
 // wall hides the garage at walking height but not over the vines.
 [22476,0,'-784,-216.3/-782.8,-216.6/1','31k',{...all([24,9,-766.5,-205.9,21,-788.9,-211.3],brick),
   rest:{...blank(brick),finish:'sillar',trim:white,belt:white,plain:false,roofTone:'#ddd3bc'},storeys:[1,3.312]}],
 [22476,21,'-788.9,-211.3/-789.3,-213.2/1','31y',{tone:white,continuous:true,ground:[[.018,3.126,'persiana',.037,2.489]],trim:white,patches:[[.5,1.838,2.778,.21,brick,'roseton']]}],
 [22476,22,'-789.3,-213.2/-789.7,-215.1/1','31k',{tone:white,ground:[],trim:white,patches:[[.5,1.844,2.778,.21,brick,'roseton']]}],
 [22476,19,'-784,-203.7/-785.7,-211.9/1','31y',{tone:brick,finish:'sillar',trim:white,ground:[window(.213,1.289,'liston','#845331'),window(.779,1.457,'liston','#845331')],
   ledges:[[.5,8.231,2.896,.422,.257,white]]}],
 [22476,17,'-779.3,-197.5/-780.7,-204.4/1','31k',{tone:'#ad8060',finish:'sillar',ground:[],trim:white}],
 // Clot 12. Five asymmetric white fins and four glazed slots on
 // adjoining rings. The long wall facing the empty corner is blind.
 [22486,1,'-807.1,-335.4/-807.4,-339.3/2','31o',{...all([14,5,-807.6,-341.3,9,-797.5,-345.8]),...shell(),dado:['#aa8062',3.09,'sillar'],
   sunScreens:[[.131,.842,2.993,3.976,screen,.587,.113],[.681,1.349,2.993,3.976,screen,.587,.118]],
   ledges:[[.341,.71,2.894,4.234,.698],[.898,.792,2.894,4.234,.698]],trim:white,
   solar:[[.5,1.831,3,2,1.03,1.523,.084,.173]]}],
 [22486,0,'-798.2,-336/-807.1,-335.4/2','31n',{...shell(),dado:['#b08565',2.93,'sillar'],ledges:[[.5,8.902,2.838,4.29,.733,white]]}],
 [22486,5,'-807.6,-341.3/-807.9,-345.3/2','31o',{...shell(),sunScreens:[[.83,1.11,2.994,3.902,screen,.342]]}],
 [22487,3,'-807.4,-339.3/-807.6,-341.1/1','31o',{...all([5,2,-801.6,-339.7]),...shell(),sunScreens:[[.363,1.22,.177,6.797,screen,.629]],
   ledges:[[.827,.691,2.91,4.217,.711,white]],dado:['#b09070',2.909]}],
 [22488,1,'-808.3,-341.1/-808.5,-343.7/2','31o',{...all([9,4,-808.1,-345.1]),...shell(),sunScreens:[[.232,1.067,.073,6.882,screen,.288,.106]],
   ledges:[[.731,1.442,-.366,7.495,.417,white]]}],
 [22488,3,'-808,-343.8/-808.1,-345.1/2','31o',{...shell(),sunScreens:[[.684,.772,.103,6.811,screen,.793]],ledges:[[.129,.324,-.271,7.711,.868,white]]}],
 [22488,5,'-808.6,-345/-808.6,-345.3/2','31o',{...shell(),ledges:[[.5,.322,-.197,7.62,.21,white]]}],
 [22489,0,'-797.3,-346.1/-807.9,-345.3/1','31o',{...all([5,3,-798.1,-347.3]),tone:chalk}],
 // Only the first house at the sector edge and its square stair light.
 [22515,1,'-809.3,-352.5/-809.7,-358.4/2','31o',{...all([15,6,-808.4,-364.1,13,-801.4,-357.8],ochre),...end,storeys:[2,6.789]}],
 [22515,0,'-802.9,-353/-809.3,-352.5/2','31n',blank(ochre)],
 [22515,3,'-808.5,-358.5/-808.7,-360.3/2','31o',{...blank('#aa9f91'),strips:[[.5,1.447,'#8e9da5','luna',0,2]],belt:'#393932'}],
 // Borriana, west to east. The houses have similar plan widths but
 // the first has two projecting boxes, the second has one large frame.
 [22481,1,'-774.5,-305.9/-777.8,-306.1/1','31u',{...all([4,3,-777.9,-307.6]),tone:chalk,storeys:[1,2.201],ground:[],
   patches:[[.438,1.877,.436,.628,'#d7cfc2','lamas']]}],
 [22482,0,'-778.7,-320.3/-778.6,-318.2/2','31u',{...all([11,3,-783.2,-317.9,7,-786.5,-321.5]),...bay,
   upper:[[.391,1.142,'carbon']],solar:[[.374,1.22,1,1]]}],
 [22482,2,'-779.5,-318.2/-783.2,-317.9/2','31u',{...bay,ground:[window(.51,2.781)],sunScreens:[[.439,2.918,3.361,2.923,sepia,.772]],
   ledges:[[.5,3.733,3.03,.381,.96],[.5,3.725,6.266,.565,.96],[.041,.322,3.362,2.955,.96],[.911,.662,3.362,2.913,.96]]}],
 [22482,4,'-783.3,-318.3/-786.2,-318.1/2','31u',{...bay,dado:[granite,3.127,'sillar'],ground:[window(.604,1.321,'liston','#904f34')],
   sunScreens:[[.426,2.097,3.271,2.972,sepia,.19]],ledges:[[.5,2.879,3.03,.313,.46],[.878,.657,3.316,2.935,.461],[.5,2.937,6.219,.59,.471]]}],
 [22482,6,'-786.3,-318.5/-786.5,-321.5/2','31n',{...blank(white)}],
 [22484,0,'-778.7,-320.3/-785.4,-319.8/2','31n',{...all([13,5,-787.6,-328.9,11,-779.1,-325.7]),storeys:[2,6.771],solar:[[.493,.114,5,4,1.008,1.72,.092,.214]]}],
 [22484,4,'-787.2,-323.8/-787.6,-328.9/2','31n',{...blank(white),upper:[window(.411,1.308,'luna')],ground:[]}],
 [22483,0,'-787.2,-323.8/-790.9,-323.5/1','31u',all([8,3,-791.3,-329.4])],
 [22485,1,'-784.7,-329.9/-784.9,-332.9/1','31u',all([5,2,-784.9,-332.9],chalk)],
 [22477,0,'-763.8,-316.4/-770.7,-315.9/2','31u',{...all([4,2,-770.8,-317.9]),...bay,ground:[window(.307,1.142,'liston','#744939'),window(.722,2.437)],
   sunScreens:[[.328,2.188,3.507,2.814,sepia,.463],[.819,1.825,3.507,2.814,sepia,.463]],
   strips:[[.565,3.934,grey,'luna',1,2]],
   ledges:[[.5,6.977,2.856,.708,.723,white],[.5,6.962,6.248,.569,.723,white],
     [.065,.921,3.546,2.732,.723,white],[.953,.633,3.546,2.732,.723,white],[.5,6.913,2.53,.237,.966,dark]]}],
 [22479,0,'-770.8,-317.9/-770.9,-318.9/2','31u',{...all([13,7,-771.1,-330.9,11,-764.4,-323.8]),storeys:[2,6.796]}],
 [22479,11,'-764.4,-323.8/-764,-318.3/2','31u',{...blank(white),upper:[window(.73,1.507,'luna')],ground:[window(.581,2.812)]}],
 [22478,0,'-772.6,-321.1/-775.6,-320.9/1','31u',all([6,3,-770.9,-327.6],chalk)],
 [22480,1,'-765.2,-331.3/-764.8,-326.2/1','31u',all([4,2,-764.8,-326.2],white)],
 [22451,1,'-772.4,-337.5/-782,-336.8/1','31q',{...all([12,6,-777.2,-339.3]),...garden}],
 [22453,0,'-733.9,-335.4/-743.5,-334.7/1','31r',{...all([12,9,-736.1,-337.4]),...garden}],
 [22461,24,'-728.6,-335.4/-733.9,-335/2','31r',{...all([26,11,-734.8,-347.1,23,-730,-355.6],chalk),...frame,rest:blank(chalk)}],
 [22461,5,'-739.1,-337.3/-743.2,-337.6/2','31r',darkGlass],[22461,3,'-736.1,-337.4/-739.1,-337.2/2','31r',fascia],[22461,23,'-730,-355.6/-728.6,-335.4/2','31r',blank(ochre)],
 [22473,0,'-781.9,-336.4/-787.3,-336/2','31p',{...all([27,10,-774.1,-354,21,-777.2,-339.4]),...frame,tone:white,ledges:[[.5,5.381,6.167,.518,.451,white]]}],
 [22473,20,'-773.1,-340.3/-777.2,-339.4/2','31p',darkGlass],[22473,22,'-777.2,-339.3/-780.1,-339.1/2','31p',fascia],[22473,1,'-787.3,-336/-788.8,-356.2/2','31p',blank(white)]
]
