// Bayer and Estatut as seen from the other side of the A2/A3 seam.
// Both sides of the short turn through Barberà are separate elevations.
const iron='#343334',white='#fffcf5',pearl='#f4ecdf',ash='#a39384',ochre='#af7d4a'
const stone='#c6b7a3',honey='#efd5aa',sand='#e9cfaf',toast='#96664a',ink='#21386e'
const high={tone:'#eac9a7',trim:pearl,teja:true}
const reja=(t,w,c=iron)=>[t,w,'vidrio',.611,2.185,white,c]
const brown=(t,w)=>[t,w,'portal',.068,2.544]
const warm='#f9e4b7',rust='#aba399',polish='#494649'
const ornament={tone:rust,rustic:warm,trim:white,ground:[],dado:[polish,3.124],cap:['balaustre',0,.606,white]}
const painted={tone:warm,trim:white,ground:[],dado:[polish,3.124],frame:white,curls:white,
   cap:['balaustre',0,.606,white]}
const side={tone:'#c7bca4',dado:['#aba097',.882],belt:white,frame:white,surround:white,trim:white,teja:true}
const cream={tone:'#f6e5c7',trim:white,teja:true}
const strip={tone:'#f0d7b0',trim:white,frame:white,teja:true,dado:['#e8ddd3',.467]}
const rose={tone:'#dd9980',trim:'#c5b7aa',dado:['#854934',3.261],storeys:[4,12.784],belt:'#bbafa3'}
export const travesia=[
 [21218,0,'-898.7,-176.7/-899.3,-184.3/3','3ab',{tone:'#eadac8',trim:'#e7d2c1',slab:'#d2b997',patches:[3.738,5.25,6.699,8.088].map(y=>[.5,7.576,y,.421,'#ceb9a6']),
   rows:[[[.274,1.161,'mallorquina',.084,2.613,'#684734'],[.754,1.083,'mallorquina',.082,2.568,'#674732']],
    [[.349,.951,'liston',.811,2.355,'#5c4537'],[.611,.989,'liston',.811,2.337,'#5c4537']]],
   rails:[[.274,2.405,.538,'forja',iron,1,1],[.754,1.114,.105,'barras',iron,1,1]],
   friezes:[[.274,2.4,3.122,.156,'azulejo']],cap:['calado',5,.648,'#ba9b7c']}],
 // The seven small jogs in the BU line coincide with the three bays.
 [21253,9,'-898.7,-175.8/-898.7,-176.7/3','3ah',{...ornament,piers:[.197]}],
 [21253,8,'-898.6,-174.2/-898.7,-175.8/3','3ah',{...painted,ground:[[.493,1.24,'carbon',.037,2.644]],upper:[[.497,.941,'mallorquina']],
   rails:[[.5,1.704,.421,'forja',iron]],brow:white}],
 [21253,7,'-898.5,-173.7/-898.6,-174.2/3','3ah',ornament],
 [21253,6,'-898.3,-171.2/-898.5,-173.7/3','3ah',{...painted,ground:[[.5,2.403,'persiana',.038,2.208,'#6d6a64']],upper:[[.49,1.154,'mallorquina']],
   rails:[[.499,2.503,.523,'forja',iron]],crest:[[0,.446],[.264,.709],[.39,1.008],[.525,1.082],[.641,1.021],[.847,.648],[1,.446]],
   cartouche:true,brow:white,cap:null}],
 [21253,5,'-898.3,-170.7/-898.3,-171.2/3','3ah',ornament],
 [21253,4,'-898.2,-169.1/-898.3,-170.7/3','3ah',{...painted,ground:[[.49,1.353,'carbon',.141,2.524,white,iron]],upper:[[.5,.987,'mallorquina']],
   rails:[[.5,1.728,.406,'forja',iron]],brow:white}],
 [21253,3,'-898.1,-168.2/-898.2,-169.1/3','3ah',{...ornament,piers:[.779]}],
 [21213,0,'-897.7,-161.9/-898.1,-168.2/2','3ac',{tone:'#ebc6a9',trim:pearl,upper:[[.291,1.048,'nogal'],[.8,.967,'nogal']],
   rails:[[.295,1.63,.457,'barras',pearl],[.801,1.573,.495,'forja',white,1,1,[.71]]],pipes:[.972],
   friezes:[[.801,1.533,3.227,.133,'flor']],teja:true,ledges:[[.5,6.285,3.136,.119,.29,white]]}],
 [21212,5,'-897.4,-157.3/-897.7,-161.9/2','3at',{...high,ground:[brown(.194,1.013),reja(.64,1.195)],dado:['#e0c9aa',3.121,'sillar'],
   upper:[[.223,1.139,'media']],rails:[[.201,1.744,.501,'barras',iron]],pipes:[.048]}],
 [21210,0,'-896.9,-151.1/-897.4,-157.3/2','3ad',{...cream,ground:[brown(.116,1.095),[.425,1.672,'persiana',.042,2.375],[.798,.811,'rejilla',1.375,2.228]],
   upper:[[.274,.937,'cerrada'],[.706,.879,'cerrada']],brow:white,dado:['#ebd3b2',3.194,'sillar'],
   ledges:[[.5,6.11,3.051,.142,.163,pearl]],eyes:true}],
 [21207,0,'-896.6,-146.4/-896.9,-151.1/2','3ae',{tone:'#ddb779',trim:'#e0d1b3',ground:[[.167,1.052,'vidrio',.058,2.67,white,iron],reja(.741,1.256)],
   upper:[[.247,1.092,'media',.053,2.501,'#b4b49b']],rails:[[.271,1.795,.432,'forja',iron]],pipes:[.017],teja:true}],
 [21201,0,'-896.2,-141.9/-896.6,-146.4/3','3ae',{tone:'#c7a582',trim:'#a98e75',ground:[brown(.198,1.081),[.621,1.719,'carbon',.072,2.306]],
   dado:['#ebdcc9',1.642],storeys:[2,7.435],boxes:[[.294,1.706,.481,'#ae896a',1,1,'galon',1.493]],
   patches:[[.287,.741,6.647,.514,'#493122','carbon']],signs:[[.294,4.736,1.521,1.54,'media',.527],[.294,4.561,1.707,.417,'barras',.563]],
   upper:[[.815,.781,'lacado',.906,2.469,pearl,iron]],ledges:[[.287,1.921,6.358,.18,.688,'#6f4731']],teja:true}],
 [21199,0,'-895.9,-137.3/-896.2,-141.9/3','3af',{tone:'#e3c9a5',trim:stone,ground:[brown(.303,1.677),reja(.767,.849)],
   rows:[[[.381,1.031,'nogal']],[[.366,.826,'lacado',.689,2.122]]],
   rails:[[.371,1.848,.525,'forja','#6c5a4a',1,1]],teja:true,pipes:[.593]}],
 [21197,1,'-895.5,-131.3/-895.9,-137.3/1','3ae',{tone:white,trim:pearl,teja:true}],
 // Return on La Pau. The shop owns its existing hand-drawn strip at
 // the left end. No fictitious doors in the rest of the long wall.
 [21197,0,'-871.8,-129.1/-895.5,-131.3/1','3al',{tone:'#faf8f3',trim:pearl,ground:[reja(.428,1.173),[.611,1.681,'persiana',.092,2.399],
   [.819,1.112,'portal',.059,2.293]],dado:['#c9b9a2',.483],teja:true,pipes:[.387,.93]}],
 [21252,6,'-868.5,-128.8/-871.8,-129.1/2','3r',{tone:white,trim:pearl,ground:[brown(.444,1.192)],upper:[[.483,.873,'cerrada']],pipes:[.827]}],
 [20532,2,'-897,-124.4/-888.4,-123.6/2','3al',{...side,upper:[[.186,1.236,'nogal'],[.522,1.337,'vidrio'],[.814,1.247,'nogal']],
   rails:[[.188,1.746,.384,'forja',iron],[.519,1.777,.418,'forja',iron],[.822,1.713,.39,'forja',iron]],dado:null}],
 [20532,1,'-897.9,-114.3/-897,-124.4/2','3ai',{...side,ground:[[.159,1.375,'carbon',.067,2.423],[.492,1.269,'nogal',.034,2.603],[.85,1.283,'carbon',.08,2.509]],
   upper:[[.155,1.473,'carbon'],[.512,1.331,'nogal'],[.837,1.095,'carbon']],
   ledges:[[.5,10.089,3.123,.387,.141,white]],pipes:[.985]}],
 [20530,3,'-898.5,-108.1/-897.9,-114.3/2','3ai',{...side,ground:[[.206,1.097,'vidrio',.081,2.526],[.624,1.585,'carbon',.083,2.495]],
   upper:[[.147,.789,'carbon'],[.728,1.673,'carbon']],ledges:[[.5,6.19,3.016,.364,.154,white]]}],
 [20530,2,'-898.6,-106.6/-898.5,-108.1/2','3ai',{...side,ground:[],upper:[],ledges:[[.5,1.48,2.961,.343,.156,white]]}],
 [20530,1,'-899,-102.3/-898.6,-106.6/2','3as',{...side,ground:[[.294,1.513,'carbon',.095,2.601]],upper:[[.533,1.721,'carbon']],
   ledges:[[.508,4.259,2.937,.34,.155,white]],patches:[[.789,1.631,2.338,.487,'#867962','liston']],
   flag:[.959,3.154,.714,.664,'ernesto','#3e312b']}],
 [20578,1,'-899.7,-94.2/-899,-102.3/1','3aj',{tone:'#f8f6f1',trim:ash,dado:['#b8b2a7',1.072],ground:[],teja:true}],
 [20574,3,'-901,-79.8/-900.7,-82.6/3','3ar',{tone:'#f2deb6',trim:pearl,ground:[],upper:[[.419,1.015,'media']],dado:[white,3.322]}],
 // 19, 21, 23, 25 and 27. The blue storefront is painted on this lot,
 // independently of the game's directory of destinations.
 [20573,1,'-893.3,-77.3/-900.1,-78/1','3aq',{tone:'#f1d9a8',trim:pearl,storeys:[3,9.789],dado:[white,3.422],surround:ink,
   ground:[[.219,1.202,'vitrinas',.089,2.326],[.492,1.591,'portal',.081,2.498],[.788,1.297,'mallorquina',.129,2.437,'#455ca9']],
   patches:[[.5,5.611,.051,2.546,'#274589'],[.497,6.636,2.741,.574,'#865944']],
   signs:[[.497,1.879,2.718,.559,'mare',.148]],
   rows:[[[.201,.856,'media'],[.494,.887,'vidrio'],[.813,.965,'media']],[]],
   rails:[[.191,1.294,.346,'forja',iron,1,1],[.491,1.768,.511,'forja',iron,1,1],[.811,1.331,.371,'forja',iron,1,1]],
   boxes:[[.5,6.829,.847,'#f1dfb6',2,2,'galeria',5.996]],ledges:[[.5,5.571,2.551,.173,.589,white]],pipes:[.931]}],
 [20572,3,'-887.1,-77.5/-892.6,-77.9/2','3ao',{tone:'#fff6e3',trim:ochre,belt:ochre,frame:ochre,surround:ochre,teja:true,brow:ochre,
   ground:[[.325,2.279,'arco',.029,2.924],reja(.768,1.329,'#4a5844')],
   upper:[[.318,1.028,'nogal'],[.754,.899,'nogal']],rails:[[.31,2.465,.476,'forja','#704b26',1,1,[.147]],[.738,1.045,.121,'forja',iron]],
   pipes:[.959],brackets:[[.155,3.306,.44,ochre],[.474,3.306,.44,ochre]]}],
 [20570,3,'-883.5,-77.2/-887.1,-77.5/2','3am',{...cream,ground:[[.288,1.11,'vidrio',.059,2.456,white,'#878579']],surround:'#a7a5a2',upper:[[.274,.977,'cerrada',.075,2.376,'#b19b7c']],
   rails:[[.266,1.396,.474,'forja',iron]],pipes:[.828]}],
 [20567,3,'-880.4,-76.9/-883.5,-77.2/2','3am',{...cream,ground:[[.555,1.42,'arco',.077,2.739]],upper:[[.566,1.099,'nogal']],rails:[[.578,1.794,.49,'forja',iron]],brow:ash}],
 [20565,6,'-878.2,-76.8/-880.2,-76.9/2','3am',{...high,ground:[reja(.533,1.137,'#702e27')],dado:[white,3.114],upper:[[.564,1.288,'vidrio']],
   rails:[[.521,2.061,.521,'barras',iron,1,1,[.216]]]}],
 [20565,5,'-876.1,-76.6/-878.2,-76.8/2','3j',{...high,ground:[brown(.565,1.038)],dado:[white,3.128],upper:[[.5,.973,'cerrada']],pipes:[.962],
   rails:[[.418,1.951,.521,'barras',iron,1,1,[.703]]]}],
 [20500,4,'-877.1,-68.5/-871.9,-68.1/2','3an',{...strip,ground:[brown(.128,.917),reja(.504,1.197,white),[.841,.956,'vidrio',.073,2.423,white,white]],
   upper:[[.289,1.096,'media'],[.781,1.045,'cerrada',.093,2.427]],rails:[[.286,2.021,.426,'forja',white],[.779,1.14,.084,'barras',white]],pipes:[.548]}],
 [20496,5,'-882.1,-69/-877.1,-68.5/1','3an',{tone:'#ac9582',trim:'#96836e',finish:'piedra',ground:[[.35,3.071,'persiana',.032,2.49,'#6a665f'],[.838,.89,'carbon',.044,2.312,white,iron]],
   cap:['celosia',2,.643,'#c4613e'],pipes:[.972]}],
 [20493,8,'-886.5,-69.4/-882.6,-69/2','3an',{tone:'#f9f8f3',trim:'#e0e0df',ground:[[.318,2.162,'carbon',.056,2.344,white,'tijera'],[.829,.91,'vidrio',.064,2.43]],
   dado:['#807668',3.258],boxes:[[.502,3.843,.624,'#f4f4f3',1,1,'mallorquina',2.93]],pipes:[.02]}],
 [20492,2,'-889.5,-70.5/-887.6,-70.4/1','3ap',{...rose,ground:[[.503,1.123,'carbon',.092,2.418,white,'#655751']],dado:['#dccdb7',3.181],
   upper:[[.492,1.128,'media']],rails:[[.499,1.903,.628,'barras',iron]],strips:[[.501,1.893,'#ebd2b6']]}],
 [20491,2,'-895.5,-71.1/-889.5,-70.5/4','3ap',{...rose,ground:[.134,.326,.542,.735,.916].map(t=>[t,.441,'vidrio',.914,2.454]),
   upper:[[.277,1.375,'cerrada'],[.736,1.391,'media']],ledges:[[.534,5.604,2.491,.331,.511,white]]}],
 [20490,2,'-899.9,-71.5/-895.5,-71.1/1','3ap',{...rose,ground:[[.507,3.385,'vitrinas',.128,2.396]],upper:[[.225,1.02,'media'],[.773,1.073,'cerrada']],
   rails:[[.781,1.642,.664,'barras',iron]],ledges:[[.461,4.126,2.492,.318,.491,white]]}]
]

