// The ridge behind the theatre and two returns into Sant Tomàs.
// Units follow the BU divisions, including the narrow intervening jambs.
const black='#29282a',iron='#3d4148',ink='#1a2e3b',cream='#f2e7d6',white='#fffcf4'
const mud='#9d5442',red='#aa5e49',mortar='#e9e0ca',grey='#b4a893',teal='#36616a'
const clay='#a26141',gold='#ecce74',blue='#315e76'
const clear={tone:'#fbf8f2',trim:white,belt:white}
const lace={tone:'#eee1d5',brow:white,trim:white,frame:white,teja:true}
const cased={tone:'#eacb8d',trim:white,frame:white,belt:white}
const bay={tone:'#bd9875',trim:cream,finish:'ladrillo'}
const balcony=(x,w,c=black,d=.414)=>[x,w,d,'forja',c]
const door=(x,w,c=white)=>[x,w,'portal',.069,2.528,c]
const bars=(x,w,c=black)=>[x,w,'media',.624,2.374,cream,c]
const tin=(x,w,c=white)=>[x,w,'persiana',.032,2.563,c]
const halves=[.259,.743]
const rail=(x,w,c=white,d=.481)=>[x,w,d,'barras',c]
const ochre='#b78560'
const concrete={tone:'#686562',plain:true,ground:[],upper:[]}
const elbow={...bay,tone:'#c8926c',slab:'#dbb68c',trim:'#f1e2cf'}
const stone={tone:'#c7ac96',trim:white,finish:'sillar',frame:white}
const sill=[.14,2.398]
export const bayer=[
 [21825,0,'-957.2,-352.4/-957.6,-359.3/3','1aj',{tone:'#ede8cf',trim:'#eee9d6',frame:'#79786f',rows:[
   [[.202,2.132,'media',.137,2.152],[.471,1.023,'cerrada',.146,2.152],[.778,2.349,'cerrada',.117,2.152]],
   [[.212,2.261,'media',.357,2.156],[.494,1.01,'media',.347,2.156],[.781,2.371,'media',.35,2.156]]],
   ledges:[[.5,6.821,6.398,.103,.172],[.501,6.802,8.868,.098,.159]],cap:['ático',0,.466]}],
 [21816,1,'-957.1,-349.1/-957.2,-351.5/4','1aj',{...clear,teja:true,frame:cream,upper:[[.497,1.672,'media',.243,2.452]],eave:.491,
   rails:[rail(.497,2.231,white,.309)]}],
 [21816,0,'-957,-348.2/-957.1,-349.1/4','1aj',{...clear,ground:[],teja:true}],
 [21816,2,'-957.2,-351.5/-957.2,-352.4/4','1aj',{...clear,ground:[],teja:true}],
 // Thin retailer returns have independent concrete behind the top of
 // their sign. Keep these footprints, including the half-metre recess.
 [21459,1,'-976.8,-344/-976.1,-339.7/2','1ak',{tone:'#b66347',finish:'ladrillo',trim:'#dbc0a9',
   upper:[[.514,3.221,'galeria',.557,2.18]],ledges:[[.511,4.2,3.228,.22,.331,cream]]}],
 [21458,5,'-977.2,-344/-976.6,-339.6/3','1ak',{...bay,tone:'#b76849',ground:[],rows:[[],[[.491,3.329,'galeria',.538,2.367]]]}],
 [21454,2,'-978.6,-349.7/-977.3,-344.4/3','1ak',{tone:'#fbf2da',trim:white,frame:white,ground:[[.308,1.363,'carbon',.103,2.601,white,iron],tin(.731,2.148)],
   upper:[[.3,1.342,'media'],[.735,1.428,'cerrada']],rails:[rail(.491,4.823,black,.438)]}],
 [21402,1,'-955.1,-302.2/-955.3,-305.2/1','1al',{...clear,plain:true}],
 [21399,1,'-955,-298.1/-955.1,-300.9/2','1am',{...clear,upper:[[.502,2.63,'galeria',.46,2.536]],ledges:[[.502,2.751,5.697,.102,.164,'#d49561']]}],
 [21400,5,'-954.2,-298.1/-954.3,-300.9/3','1am',{...clear,ground:[],rows:[[],[[.501,2.648,'galeria',.343,2.46]]],cap:['celosia',2,.416],
   ledges:[[.496,2.724,6.541,.106,.167,'#dfa879']]}],
 [21398,0,'-953.9,-293.3/-954.1,-297.4/2','1am',{tone:'#eee6d4',trim:cream,teja:true,dentils:11,upper:[[.562,1.299,'lacado']],
   rails:[rail(.562,2.488,black,.317)]}],
 [21395,0,'-953.7,-288.8/-953.9,-293.3/2','1am',{...clear,upper:[[.242,1.18,'cerrada',.747,2.253]],patches:[[.731,1.876,3.804,1.807,black]],teja:true}],
 [21480,5,'-976.7,-300/-977.2,-294.9/2','1an',{...clear,upper:[[.267,1.354,'lacado'],[.731,1.315,'nogal']],rails:[balcony(.51,4.741,iron,.451)]}],
 [21295,0,'-969,-205.2/-968.6,-211.3/2','1ao',{...clear,plain:true,upper:[[.26,1.711,'carbon',.669,1.448]],patches:[[.504,4.923,3.384,.647,'#bc4945']]}],
 [21291,0,'-969.5,-197.3/-969,-205.2/3','1ao',{...bay,tone:'#d2ab78',trim:'#98836c',
   boxes:[[.62,5.813,.636,'#9b856d',1,2,'cerrada',5.273,'#cfac76']],
   strips:[[.062,.565,'#c8a373','ladrillo']],cap:['barras',3,.761,iron]}],
 [21289,10,'-969.8,-193.8/-969.6,-196.7/3','1bi',{...bay,tone:'#c67c60',ground:[door(.46,1.47,'#d4cbb7')],
   boxes:[[.495,2.821,.719,'#ae8070',1,2,'media',2.352,'#bb694e']],cap:['barras',2,.672,black]}],
 [21284,0,'-970.1,-189.1/-969.8,-193.1/4','1bi',{...bay,tone:'#cb9e65',teja:true,
   boxes:[[.497,3.622,.786,'#b4956f',1,3,'galeria',3.512]],frame:cream}],
 [20761,4,'-1012.2,-199.6/-1016.5,-194.9/2','1ap',{...clear,crown:[4.597,.811],upper:halves.map(t=>[t,1.181,'carbon',.133,2.48]),
   rails:halves.map(t=>[t,1.269,.165,'barras',ink,1,1,[.74]]),ledges:[[.5,6.265,3.124,.126,.184,ink]],pipes:[.048]}],
 [20764,7,'-1016.5,-194.9/-1021,-190/2','1aq',{tone:'#dc885b',trim:'#f6d4b8',surround:cream,teja:true,
   ground:[bars(.223,1.257),[.658,2.415,'arco',.08,2.796]],
   upper:[[.295,.923,'nogal',.652,1.784],[.646,1.215,'nogal',.116,2.338]],
   rails:[rail(.634,1.667,iron,.406)],shades:[[.526,5.806,.56,'#83273e']],pipes:[.957]}],
 // Bayer north, turns toward Correus and Trinquet.
 [21858,9,'-920.1,-363.1/-919.4,-353.8/3','1bh',{...lace,tone:'#bdab99',frame:cream,
   upper:[.177,.501,.83].map(t=>[t,1.136,'nogal',.19,2.247]),slab:'#b39d87',
   rails:[[.176,1.561,.152,'forja',iron],[.83,1.525,.167,'forja',iron],[.498,2.476,.531,'forja',iron]],
   brackets:[.404,.59].flatMap(t=>[[t,3.179,.522,cream],[t,6.329,.522,cream]]),
   patches:[4.318,5.042,5.736,7.435,8.139,8.852].map(y=>[.5,9.279,y,.039,cream])}],
 [21814,3,'-919.3,-352.9/-919.2,-350.8/2','1bh',{tone:'#f9e3be',trim:'#fcf1d8',ground:[[.492,1.51,'carbon',.08,2.56]],finish:'sillar',teja:true,
   upper:[[.504,1.559,'media']],rails:[[.504,1.669,.241,'barras',iron,1,1,[.19,.785]]]}],
 [21814,2,'-919.4,-353.8/-919.3,-352.9/2','1bh',{...clear,ground:[],teja:true}],
 [21814,4,'-919.2,-350.8/-919.1,-350.1/2','1bh',{...clear,ground:[],teja:true}],
 [21860,6,'-919.1,-350.1/-918.8,-345.9/2','1ar',{tone:'#eddbb6',trim:cream,upper:[[.696,1.168,'vidrio',.108,2.383,white,cream]],cap:['calado',3,.648],
   rails:[rail(.703,1.767,black,.222)]}],
 [21863,1,'-918.8,-345.9/-918.5,-341.2/2','1ar',{...clear,dado:['#51433d',3.169,'sillar'],ground:[[.238,1.443,'lamas',.036,2.746,'#4e4a42'],[.704,1.523,'portal',.087,2.656,'#655b51']],
   upper:[[.237,1.345,'media'],[.722,1.099,'lamas']],rails:[rail(.235,1.605,white,.15),rail(.721,1.307,white,.151)],teja:true}],
 [21865,7,'-918.5,-341.2/-918.2,-338.2/2','1as',{tone:'#b77e73',finish:'piedra',trim:'#ccb5a2',upper:[[.463,1.079,'sol',.137,2.248]],
   rails:[rail(.46,1.313,white,.428)],pipes:[.949],ledges:[[.447,.611,3.422,.58,.227,'#bdb7aa']]}],
 [21665,0,'-910.4,-331.3/-911.7,-347.5/5','1at',{...bay,tone:'#ae5c40',trim:'#92a4ae',belt:'#91a4b3',
   strips:[[.37,4.418,white],[.713,4.312,white]],upper:[.076,.3,.433,.646,.777].map((t,j)=>[t,j?1.77:1.961,j%2?'media':'cerrada',j?.914:.186,2.213]),
   guard:.311,rails:[rail(.369,4.128,'#777479',.124),rail(.712,4.086,'#737373',.128)],
   bows:[[.073,2.189,.662,.017,'corte',1,4,iron]]}],
 [21660,1,'-910.9,-327.3/-911.1,-330.5/4','1au',{...stone,tone:'#dcc3b1',ground:[[.5,2.472,'vidrio',.072,2.527]],
   boxes:[[.5,3.114,.397,'#dcc6b2',1,3,'media',2.741]],shades:[[.5,2.937,.873,'#d5c6a9',0,0]]}],
 [21658,0,'-909.8,-322.9/-910.1,-326.6/3','1au',{tone:'#edd39b',trim:'#e2c996',teja:true,
   upper:[[.461,1.099,'nogal',.164,2.442]],rails:[rail(.453,1.633,black,.506)],pipes:[.07]}],
 [21656,0,'-909,-311.8/-909.8,-322.9/2','1av',{...clear,slab:white,upper:[[.789,2.838,'media']],
   boxes:[[.318,6.853,.757,white,1,1,'media',6.159]],rails:[[.81,3.968,.872,'tijera',white]],
   strips:[[.983,.269,black]],ledges:[[.805,4.119,6.315,.153,.87]]}],
 [21418,2,'-916.7,-319.6/-916.3,-313.5/3','1aw',{...lace,tone:'#d6c6b5',surround:'#a28768',ground:[bars(.223,1.489),[.704,2.467,'arco',.103,2.811]],
   upper:[[.254,1.077,'lacado',.343,2.243],[.74,1.349,'nogal',.136,2.37]],rails:[[.229,1.26,.108,'forja',iron],balcony(.729,2.128,black,.449)],
   slab:'#ad886d',brackets:[.618,.837].flatMap(t=>[[t,3.231,.422,'#9d876f'],[t,6.492,.423,'#9d876f']])}],
 [21422,3,'-916.3,-313.5/-915.8,-307.6/3','1aw',{...lace,tone:'#deb998',ground:[door(.189,1.11),tin(.66,3.064,'#624d48')],
   upper:[[.212,1.042,'media',.513,2.28],[.614,1.242,'cerrada'],[.876,.753,'media',.551,2.224]],
   rails:[balcony(.604,2.086)],piers:[.033,.964]}],
 [21425,3,'-915.5,-302.8/-915.3,-299.9/3','1ax',{tone:'#c6bfb8',trim:'#a18e76',ground:[door(.254,.977),bars(.75,.894,white)],teja:true,
   boxes:[[.503,2.831,.608,'#987154',1,2,'galeria',2.592]]}],
 [21429,4,'-915.2,-299.3/-914.9,-294.8/3','1ax',{tone:'#e9d99b',trim:cream,frame:'#d9c696',teja:true,upper:[[.439,1.115,'carbon']],
   rails:[balcony(.426,2.464,black,.549)],pipes:[.041]}],
 [21430,10,'-914.9,-294.8/-914.6,-290.6/2','1ay',{tone:'#e3e1dc',trim:white,frame:white,teja:true,dentils:9,eave:.493,pipes:[.929],
   upper:[[.347,1.189,'vidrio']],rails:[rail(.341,1.716,black,.631)]}],
 [21649,2,'-907.2,-288.4/-907.7,-295.8/3','1az',{...cased,tone:'#dfae51',ground:[[.28,1.96,'portal',.084,2.663,white,iron],[.693,1.762,'vidrio',.093,2.624,cream,iron]],
   upper:[[.268,1.475,'lamas',.167,2.379,'#9b6849'],[.69,1.279,'lamas',.701,2.373,'#ae6f44']],
   rails:[[.267,2.121,.424,'barras',iron,1,1,[.041,.133,.815,.946]],[.267,1.882,.287,'barras',iron,2,2]],teja:true}],
 [21645,1,'-906.9,-284.9/-907.1,-287.8/3','1az',{...bay,tone:'#a98969',upper:[]}],
 [21643,1,'-907.6,-284.8/-907.9,-287.7/2','1az',{...bay,tone:'#b3946e',trim:'#bc9e7b',teja:true,ground:[],upper:[],
   boxes:[[.5,2.741,.126,'#b49777',0,1,'lamas',2.107,'#b99a79']],fins:[.095,.91,9,.067,.527,.185,'#ab8c73']}],
 // One continuous two-storey frame in PNOA and the views from both
 // sides. The painted hoarding and the columns remain in bayerView.
 [21642,0,'-905.8,-273.3/-906.7,-284.5/7','1bf',{...concrete,storeys:[2,6.5]}],
 [21641,0,'-904.9,-260.6/-905.8,-273.3/2','1bg',{...concrete}],
 // The small core is enclosed by the same unfinished roof on plot
 // 6036. Leaving the original nine levels produces a detached spire.
 [21635,1,'-886.7,-282.5/-890.2,-282.3/9','1bf',{...concrete,storeys:[2,6.5]}],
 [21628,0,'-904.3,-252/-904.7,-256.3/2','1bb',{tone:'#be9e5e',trim:'#d3c4a4',teja:true,upper:[[.32,1.093,'cerrada',.091,2.188]],
   rails:[rail(.305,1.616,iron,.294)],eave:.409,pipes:[.931]}],
 [21627,0,'-904,-247.5/-904.3,-252/3','1bb',{tone:'#c79650',trim:cream,storeys:[2,7.218],frame:'#d2aa70',upper:[[.241,1.113,'media']],
   rails:[balcony(.238,1.217,black,.168)],piers:[.033,.965],cap:['forja',2,.539,black],
   ledges:[[.493,4.259,3.54,.132,.179,white],[.5,4.442,6.65,.147,.117,'#b38b51']]}],
 [21622,1,'-903.7,-244.1/-903.9,-247/3','1bc',{tone:'#315f79',trim:blue,slab:blue,teja:true,
   boxes:[[.5,2.723,.677,'#cea779',1,2,'media',2.625]],ledges:[[.5,2.904,3.166,.212,.754,blue]]}],
 [21622,2,'-903.9,-247/-904,-247.5/3','1bc',{tone:blue,trim:blue,teja:true,ground:[]}],
 [21622,0,'-903.7,-243.6/-903.7,-244.1/3','1bc',{tone:blue,trim:blue,teja:true,ground:[]}],
 [21620,2,'-903.6,-243/-903.7,-243.6/3','1bc',{tone:'#e5b155',trim:white,ground:[],teja:true}],
 [21620,1,'-903.5,-241/-903.6,-243/3','1bc',{...cased,tone:'#e2af59',ground:[[.383,.963,'lamas',.051,2.295,'#615647']],dado:['#e9d8bd',2.993],
   upper:[[.669,1.021,'cerrada',.105,2.302]],rails:[[.725,1.831,.541,'forja',iron]],teja:true}],
 [21620,0,'-903.4,-239.1/-903.5,-241/3','1bc',{...cased,tone:'#e2af59',ground:[bars(.466,1.512)],dado:['#e9d8bd',2.993],teja:true}],
 [21611,3,'-902.8,-231.1/-903.1,-235/2','1bd',{tone:'#ebdfc3',trim:cream,teja:true,upper:[[.512,2.516,'vidrio',.594,2.264]]}],
 [21611,2,'-902.7,-228.8/-902.8,-231.1/2','1bd',{tone:'#e7c7a6',trim:white,curls:white,teja:true,ground:[bars(.518,.718)],
   upper:[[.508,.716,'lamas',.726,2.167,'#ae9a7f']],friezes:[[.507,.527,5.84,.388,'rejilla']]}],
 [21611,1,'-902.4,-224.6/-902.7,-228.8/2','1bd',{tone:'#e7c7a6',trim:white,curls:white,teja:true,ground:[door(.239,1.39),bars(.77,.69)],
   upper:[[.237,1.051,'lamas',.13,2.31,'#af9b86'],[.761,.715,'lamas',.716,2.172,'#b3a68a']],
   rails:[rail(.24,2.031,iron,.511)],friezes:[[.24,.519,5.833,.394,'rejilla'],[.764,.514,5.838,.398,'rejilla']]}],
 [21330,12,'-908.3,-208.3/-908.2,-207/2','1be',{tone:'#f1e0cf',dado:['#ac8f77',3.097,'sillar'],trim:white,ground:[[.503,.98,'cerrada',.099,2.537]],
   upper:[[.459,.991,'cerrada',.714,2.184]]}],
 [21330,13,'-908.2,-207/-908,-203.7/2','1be',{tone:'#f1e0cf',trim:white,slab:'#f3dfd1',upper:[[.177,.991,'cerrada'],[.623,1.251,'cerrada']],
   rails:[[.47,3.481,.693,'calado',white]],terrace:[[.473,3.462,.667,white]]}],
 [21330,14,'-908,-203.7/-907.9,-202.4/2','1be',{tone:'#f1e0cf',trim:white,dado:['#ac8f77',3.15,'sillar'],ground:[],upper:[[.538,.96,'cerrada']]}],
 [21333,1,'-907.9,-202.4/-907.4,-196.1/1','1be',{tone:'#a38f77',trim:white,dado:['#aa917b',3.285,'sillar'],ground:[door(.251,1.306),tin(.714,2.775,'#676053')],plain:true}],
 [21331,4,'-907.9,-202.4/-908.9,-196.4/2','1be',{tone:'#b09c88',trim:cream,ground:[],upper:[[.553,3.418,'carbon']],
   rails:[[.497,5.563,1.314,'peto',white]],terrace:[[.498,5.584,1.33,white]],brackets:[[.12,3.157,1.068,white],[.834,3.157,1.086,white]]}]
]
