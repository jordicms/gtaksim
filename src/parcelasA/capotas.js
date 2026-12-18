// Between Tramuntana and Gran Avinguda. The front along Torre Sant
// Vicent is on the long side of 31 but the short side of 29.
const milk='#fff9e9',white='#fffffd',stone='#eddbc5',honey='#ac7249',cocoa='#704233'
const yellow='#fae1a6',corn='#eac27d',cream='#fff0c8',peach='#ffd6a8'
const blue='#244b9a',black='#302d31',teja='#e4c09a'
const gold={plain:true,tone:yellow,trim:corn,ground:[],roofTone:yellow}
const cornice=(t,w,y,c,d=.573)=>[t,w,y-.214,.219,d,c]
const brown=(t,w=1.074,c=cocoa,b=1.023,y=2.176)=>[t,w,'mallorquina',b,y,c]
const strip=(t,w,d,y,c)=>[t,w,y,d,.16,c,false]
const shot=(t,w,lo=0,hi=1)=>[t,w,stone,'mamposteria',lo,hi]
const hood=(t,w,c=milk)=>strip(t,w,.504,2.964,c)
const lamp=t=>[[t,.086,2.581,.143,.112,'#725844'],[t,.237,2.505,.1,.154,'#403730'],[t,.169,2.345,.161,.132,'#f8f2cd']]
const hatch=(t,w)=>[t,w,'carbon',.791,2.215,white,black]
const tiled={tone:cream,trim:'#fff8e4',ground:[],teja:true,eave:.382,roofTone:'#e8d9bc'}
const apricot={...tiled,tone:peach,trim:'#fed5a4'}
const small=(t,w=.723)=>brown(t,w,cocoa,1.083,2.171)
const open=(t,w=1.264)=>[t,w,'carbon',.806,2.205]
const edge=(t,w,c)=>[[t,w,2.727,.224,.592,c],[t,w,2.931,.077,.628,'#ac7556']]
const whiteVilla={tone:'#fbfaf7',trim:white,ground:[],plain:true,roofTone:'#eee3ca'}

// The canopies and the facade of the recessed upper floor are measured
// independently of the shorter straight fragments of the BU footprint.
export const capotas=[
 [21147,0,'-530.1,-62.6/-520.9,-62.9/2','5g',{...gold,storeys:[2,6.108],pitch:[1.106,8.107,.694,teja,0,1.376],
   frontons:[[.653,8.318,6.123,1.139,.058,corn],[.738,6.581,6.071,.956,.468,corn],
     [.78,4.417,6.014,.732,.806,corn]],
   paves:[[.543,.399,1.791,4.044,.182]],
   upper:[brown(.818,1.16,'#bd875d',.782,2.126)],
   ground:[[.413,1.074,'portada',.074,2.32],hatch(.811,1.536)],
   loggias:[{from:0,to:0,walkIn:true,t:.165,w:2.646,d:1.381,soffit:.208,guard:0,wall:0,
     lining:'#d1a462',inside:'#b99463',slots:[[.579,1.434,.196,2.312,'nogal']]}],
   shutters:[[.811,1.496,.791,1.458,honey,.461]],
   ashlar:[[.611,.573,-.181,6.32,.361,-.226],[.021,.39,-.289,3.407,.197,-.223]],
   hoods:[strip(.249,5.033,.782,2.97,corn),strip(.858,3.982,.433,3.098,corn)],
   ledges:[cornice(.251,5.077,2.949,corn,.777),cornice(.85,3.911,3.121,corn,.401),
     ...lamp(.407),[.594,.186,1.824,.203,.398,white],
     [.16,3.092,3.129,.801,.216,'#bc9c78'],[.163,2.963,3.879,1.838,.264,'#bd8e6d'],
     ...Array.from({length:24},(_,j)=>[.16,2.929,3.938+.073*j,.019,.287,'#ab734e',.264])],
   patches:[[.161,3.074,3.109,.791,stone,'mamposteria']],
   signs:[[.161,3.137,3.057,.742,'mamposteria',.224]],
   fins:[.013,.301,3,3.944,1.724,.314,honey]}],
 [21147,1,'-520.9,-62.9/-520.6,-54.8/2','5t',{...gold,
   loggias:[{t:.376,w:5.627,d:1.913,walkIn:true,from:0,to:0,guard:0,wall:0,soffit:.25,
     inside:'#af7e54',lining:'#d7a254',slots:[[.218,1.821,.251,2.013,'carbon'],[.694,2.111,.087,2.369,'galeria']]}],
   hoods:[strip(.5,8.746,.617,3.037,corn)],fins:[.036,.949,6,3.839,2.087,.133,'#a87454'],
   strips:[shot(.5,8.119,1,2)],patches:Array.from({length:5},(_,i)=>[.127+.183*i,1.434,3.837,2.071,'#ebb994','persiana']),
   ledges:[[.493,8.507,2.796,.259,.541,corn],[.482,7.194,2.571,.16,.606,'#3f7459'],
     [.511,8.207,5.889,.159,.128,'#ad704a']]}],
 [21147,2,'-520.6,-54.8/-525.3,-54.6/2','5n',{...gold,upper:[brown(.76,.863,honey),brown(.288,1.119,honey)],
   hoods:[hood(.5,4.993,corn)],ground:[brown(.655,1.384,honey,.747)],teja:true,plain:false}],
 [21147,3,'-525.3,-54.6/-525.3,-55.3/2','5n',gold],[21147,4,'-525.3,-55.3/-530.8,-55.1/2','5n',{...gold,upper:[brown(.271,1.237,honey),brown(.706,.935,honey)],
    ground:[brown(.573,1.089,honey)],machines:[[.522,3.324,.41],[.726,3.378,.4]],
    teja:true,plain:false,rails:[[.741,2.485,1.172,'balaustre',cream,0,0]]}],
 [21147,7,'-531.5,-56.3/-531.6,-59.8/2','5m',{...gold,upper:[brown(.589,1.06,honey,.787,2.141)],plain:false,eave:.483,teja:true}],
 [21147,5,'-530.8,-55.1/-530.6,-56.3/2','5m',gold],[21147,6,'-530.6,-56.3/-531.5,-56.3/2','5m',gold],[21147,8,'-531.6,-59.8/-530,-59.9/2','5m',gold],[21147,9,'-530,-59.9/-530.1,-62.6/2','5m',gold],
 [21146,3,'-534.4,-62.5/-530.1,-62.6/1','5h',{...gold,storeys:[1,3.019],hoods:[hood(.5,4.718,corn)],ledges:[cornice(.5,4.769,2.964,corn)]}],
 [21146,2,'-534.3,-54.3/-534.4,-62.5/1','5m',{...gold,ground:[[.317,.874,'cerrada',.11,2.203,'#c39263'],brown(.544,.852,honey,1.035,2.163)],
   hoods:[hood(.5,8.643,corn)],ledges:[cornice(.49,8.641,2.935,corn,.476)],
   ashlar:[[.702,.769,-.166,7.696,.405,-.23]],
   machines:[[.826,1.695,.386]],
   flues:[[.702,-.082,4.496,.665,stone,'huecos'],[.857,3.526,4.161,.629,stone,'huecos']]}],
 [21146,1,'-530.7,-54.3/-534.3,-54.3/1','5n',{...gold,ground:[brown(.676,.839,honey)],hoods:[hood(.51,4.188,corn)]}],
 [21146,0,'-530.8,-55.1/-530.7,-54.3/1','5n',gold],

 [21137,2,'-509.2,-63.2/-500.7,-63.4/1','5j',{...whiteVilla,storeys:[1,3.154],ground:[hatch(.189,1.514),hatch(.804,1.483)],
   loggias:[{from:0,walkIn:true,t:.487,w:1.876,d:.986,soffit:.268,guard:0,wall:0,inside:'#b6a681',
      lining:'#ccbb94',slots:[[.494,1.155,.076,2.334,'nogal']]}],
   shutters:[[.189,1.516,.78,1.444,blue,.504],[.804,1.482,.789,1.441,blue,.481]],
   hoods:[strip(.495,9.506,.799,3.062,white)],ledges:[cornice(.501,9.581,3.071,white,.788)],
   ashlar:[[.348,.313,-.064,3.063,.227,-.128],[.617,.322,-.108,3.111,.232,-.114]],
   terraceRoom:{y:3.156,h:3.078,d:1.423,w:8.327,panes:[.181,.493,.811],blue}} ],
 [21137,1,'-509.1,-59.7/-509.2,-63.2/1','5d',{...whiteVilla,loggias:[{from:0,walkIn:true,t:.437,w:2.591,d:1.671,
    soffit:.296,guard:0,wall:0,inside:'#a69a87',lining:'#cab791',slots:[[.388,1.614,.223,2.227,'carbon']]}],
   ledges:[cornice(.491,4.106,3.104,white)]}],
 [21137,3,'-500.7,-63.4/-500.7,-58.8/1','5a',{...whiteVilla,ground:[hatch(.521,1.29)],shutters:[[.521,1.268,.8,1.398,blue]],
    ledges:[cornice(.5,5.148,3.131,white)]}],
 [21143,0,'-500.7,-58.8/-500.5,-50.1/2','5d',{...whiteVilla,storeys:[2,6.444],pitch:[.964,8.436,.521,'#e1cfb9',0,1.725],
   upper:[hatch(.343,1.319),hatch(.799,1.214)],ground:[hatch(.827,1.334)],
   shutters:[[.827,1.332,.794,1.449,blue],[.343,1.317,4.002,1.451,blue],[.799,1.217,4.009,1.448,blue]],
   strips:[shot(.071,.782,0,2)],hoods:[hood(.5,9.012,white)],ledges:[cornice(.51,9.283,3.021,white)]}],
 [21143,1,'-500.5,-50.1/-508.4,-49.7/2','5u',{...whiteVilla,paves:[[.467,.522,.107,5.611]],upper:[brown(.721,1.148,blue)],teja:true,plain:false}],
 [21143,2,'-508.4,-49.7/-508.7,-54/2','5a',{...whiteVilla,ground:[hatch(.579,1.353)],upper:[hatch(.414,1.193)],
   shutters:[[.579,1.353,.811,1.439,blue],[.414,1.193,4.006,1.413,blue]],
   hoods:[hood(.49,4.819,white)],teja:true,plain:false}],
 [21143,3,'-508.7,-54/-507.8,-54.1/2','5a',whiteVilla],
 [21143,4,'-507.8,-54.1/-508.4,-59.7/2','5a',{...whiteVilla,upper:[hatch(.449,1.214)],shutters:[[.449,1.218,4.002,1.419,blue]],
    ashlar:[[.177,.556,-.123,7.686,.322,-.278],[.88,.508,-.152,7.231,.277,-.204]],
    flues:[[.177,.013,1.077,.513,stone,'huecos'],[.88,.086,.767,.51,stone,'#a8714a']],
    teja:true,plain:false,eave:.442}],
 [21143,7,'-506.9,-60.2/-502.9,-60.4/2','5j',whiteVilla],

 // Tramuntana. Four homes face west. The first is a side wall of 31.
 [21151,2,'-533.9,-37.9/-534.2,-46/1','5o',{...apricot,storeys:[1,3.124],ground:[[.588,5.042,'carbon',.632,2.689]],
    loggias:[{from:0,walkIn:true,t:.169,w:1.324,d:.79,guard:0,wall:0,soffit:.301,
       inside:'#9a7051',lining:'#c69264',slots:[[.604,.987,.316,2.19,'nogal']]}],
    bonnet:[.167,1.607,2.316,.432,1.021,'#4e4143'],
    valance:[.596,5.183,2.592,.513,.195,37,'#e4b453','#372f30'],
    strips:[shot(.052,.396),shot(.281,.318),shot(.927,.397)],
    fins:[.301,.893,8,.582,2.094,.203,'#5e3a32',.048],
    ledges:[...edge(.498,8.483,'#ffdea6'),[.511,5.254,3.106,.738,-.616,stone,-.826],
       [.508,5.302,3.804,.073,-.566,'#63513d',-.851],[.599,5.099,.528,.147,.227,'#693e33']],
    signs:[[.511,3.156,5.171,.681,'mamposteria',-.598]],
    handrails:[[.236,1.117,.113,.371,1.347,black]]}],
 [21151,3,'-534.2,-46/-529.4,-46.1/1','5u',{...apricot,ground:[[.426,2.381,'carbon',.554,2.393]],strips:[shot(.945,.469)],
    ledges:[...edge(.494,5.302,'#ffdea6')]}],
 [21151,1,'-530.2,-38/-533.9,-37.9/1','5o',{...apricot,ground:[[.656,1.446,'carbon',.742,2.551]],strips:[shot(.06,.359)]}],
 [21140,2,'-531.4,-39.5/-531.3,-43.6/2','5o',{...apricot,storeys:[2,6.072],upper:[brown(.407,1.359)],
    ledges:[[.46,.122,5.576,.139,.149,black]],flues:[[.828,1.419,.714,.547,stone,'huecos']]}],
 [21140,3,'-531.3,-43.6/-529.3,-43.7/2','5o',apricot],[21140,1,'-530.3,-39.4/-531.4,-39.5/2','5o',apricot],[21140,4,'-529.3,-43.7/-529.4,-46.1/2','5u',apricot],
 [21140,5,'-529.4,-46.1/-519.8,-46.3/2','5u',{...apricot,pitch:[.972,8.081,.524,teja],upper:[small(.917),small(.736)],paves:[[.647,.376,.28,5.683]],
    ashlar:[[.34,.607,-.275,7.362,.291,-.246]],
    flues:[[.34,.034,1.101,.587,stone,'#dd9b62']],ground:[small(.875),small(.21)]}],
 [21140,7,'-519.5,-38.2/-523.9,-38.2/2','5p',{...apricot,upper:[brown(.455,.71)]}],[21140,8,'-523.9,-38.2/-523.9,-38.9/2','5p',apricot],
 [21140,9,'-523.9,-38.9/-530.1,-38.7/2','5o',{...apricot,upper:[brown(.066,.61)],ground:[open(.534)]}],

 // The hedge of no. 3 hides the ground-floor openings. The pair of
 // condensers is attached to the return, not centred on the facade.
 [21136,2,'-531.1,-22.6/-531.5,-30.7/1','5p',{...tiled,storeys:[1,3.061],ground:[brown(.174)],ledges:edge(.5,8.862,milk)}],
 [21136,3,'-531.5,-30.7/-527.5,-30.8/1','5p',tiled],[21136,1,'-527.7,-22.7/-531.1,-22.6/1','5q',tiled],
 [21139,2,'-528.9,-24.4/-529,-28.4/2','5q',{...tiled,storeys:[2,6.069],upper:[brown(.265,1.184,cocoa,.879,2.26)]}],
 [21139,3,'-529,-28.4/-527.4,-28.5/2','5p',tiled],[21139,4,'-527.4,-28.5/-527.5,-30.8/2','5p',tiled],[21139,1,'-527.8,-24.6/-528.9,-24.4/2','5q',{...tiled,machines:[[.498,3.686,.381,2]]}],
 [21139,5,'-527.5,-30.8/-518,-31/2','5p',{...tiled,pitch:[1.176,8.136,.5,teja],upper:[small(.677),small(.293)],
    paves:[[.569,.536,.414,5.377]],flues:[[.112,.532,.936,.663,stone,'#e7c9a7']]}],
 [21139,7,'-517.7,-23/-520.7,-23/2','5q',{...tiled,upper:[small(.461)],flues:[[.631,.213,.986,.489,stone,'huecos']]}],
 [21139,8,'-520.7,-23/-520.8,-23.9/2','5q',tiled],[21139,9,'-520.8,-23.9/-522.5,-23.7/2','5q',{...tiled,upper:[brown(.51,.65)]}],
 [21139,10,'-522.5,-23.7/-527.7,-23.6/2','5q',{...tiled,upper:[brown(.164,.581),brown(.625,.988)],ground:[small(.822)]}],

 // Beyond the second blue-tiled hood the upper wall has an unbroken
 // stretch beside the shutter and a low dark chimney hood to its right.
 [21135,2,'-530.9,-6.4/-531.3,-14.5/1','5r',{...tiled,storeys:[1,3.129],strips:[shot(.934,.325),shot(.312,.295)],
    ground:[[.174,.996,'nogal',.171,2.343],brown(.643,1.753,cocoa,.719,2.459)],
    ledges:edge(.504,8.629,'#f8e9cf')}],
 [21135,1,'-527.4,-6.4/-530.9,-6.4/1','5s',tiled],[21135,3,'-531.3,-14.5/-527.3,-14.6/1','5r',tiled],
 [21138,2,'-528.7,-8.2/-528.8,-12.4/2','5r',{...tiled,storeys:[2,6.214],upper:[brown(.193,1.078,cocoa,.806,2.192)]}],
 [21138,1,'-527.8,-8.2/-528.7,-8.2/2','5s',tiled],[21138,3,'-528.8,-12.4/-527.3,-12.6/2','5r',tiled],[21138,4,'-527.3,-12.6/-527.3,-14.6/2','5r',tiled],
 [21138,5,'-527.3,-14.6/-517.9,-14.7/2','5r',{...tiled,pitch:[.917,8.193,.491,teja],ashlar:[[.834,.614,-.27,7.143,.311,-.146]],
    flues:[[.834,.039,.824,.593,stone,'huecos']]}],
 [21138,7,'-517.5,-6.5/-520.6,-6.5/2','5s',tiled],[21138,8,'-520.6,-6.5/-520.7,-7.3/2','5s',tiled],[21138,9,'-520.7,-7.3/-522.2,-7.5/2','5s',tiled],
 [21138,10,'-522.2,-7.5/-527.6,-7.4/2','5s',{...tiled,upper:[small(.69)],ashlar:[[.429,.681,3.246,3.837,.275,-.221]],
   flues:[[.429,.102,1.118,.689,stone,'curva']]}]
]
