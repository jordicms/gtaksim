// Chornet 18–27. The projecting bay over Rebecca is a suspended
// cadastral volume in its own right. Keep the existing shop below it.
const sand='#dccab2',white='#fffdf5',iron='#302d31',teja='#b66548'
const pearl='#f7f1e7',salmon='#e08d69',green='#294c47',fir='#446359'
const grey={tone:'#bbb6ab',trim:sand,frame:white,surround:pearl,teja:true,storeys:[2,6.78],dado:['#ccc0af',.692]}
const belesa={tone:'#bdc7a4',belt:pearl,trim:white,frame:pearl}
const rebeca={tone:'#d9c4ad',trim:'#b49687',frame:'#ac9087'}
const viña={tone:'#f6efdb',trim:'#efe6d5',slab:green,eave:.415}
const clear=(t,w,d)=>[t,w,d,'mate','#a4bcb8']
const vent=(t,w=1.132)=>[t,w,'persiana',.988,2.273,fir]
const shutter=(t,w=3.72)=>[t,w,'media',.111,2.475,'#92ae9b']
const wing={...viña,datum:19.67,continuous:true,ground:[],dado:['#ccb59a',3.263]}
const garamar={tone:salmon,trim:white,slab:pearl}
const division=t=>[t,1.103,1.83,'#d99f54']
const cladding=['#b7b2c2',3.223,'pizarra']
const suites={tone:'#fcf8f2',trim:white,dado:cladding,plain:true}
const vents=(t,w=.707)=>[t,w,'liston',.353,.934,'#654f4a']
const room=t=>[t,1.355,'vidrio',.861,2.247]
const grille='#3d424f'
// 41fd. Five low vents continue under the Sunna ceramic rainscreen.
const cellar=(t,w)=>[t,w,'carbon',.141,.487,'#a49179','barras']
export const chornet=[
 [20519,0,'-900,-22.5/-904,-22.8/3','3by',{...grey,ground:[[.472,1.421,'nogal',.478,2.57,white,iron]],upper:[[.47,1.126,'nogal',.336,2.432]],
   rails:[[.47,1.223,.116,'barras',iron]],brow:sand,sign:[.483,6.005,.34,.353,'rejilla']}],
 [20519,6,'-897.9,-22.3/-900,-22.5/3','3bo',{...grey,surround:white,ground:[[.488,1.187,'arco',.071,2.467,'#817672']],
   patches:[[.489,1.966,.126,2.883,white]],upper:[[.489,1.036,'nogal']],brow:pearl,
   rails:[[.497,2.094,.471,'forja',iron]],sign:[.48,6.006,.364,.368,'rejilla']}],
 [20519,5,'-897.1,-22.2/-897.9,-22.3/3','3by',{...grey,ground:[],pipes:[.674]}],
 [20517,5,'-891.4,-21.8/-897.1,-22.2/2','3by',{tone:'#edc46f',trim:pearl,teja:true,frame:pearl,dado:[teja,1.022,'ladrillo'],
   ground:[[.27,1.55,'portal',.073,2.522,'#a8a393'],[.727,1.312,'vidrio',.683,2.299,white,'#c7c7bc']],
   patches:[[.273,2.24,1.014,2.242,'#faf6e9']],upper:[[.264,1.244,'cerrada'],[.743,1.027,'portal',.33,2.55]],
   rails:[[.274,2.391,.455,'forja','#d1d1b4'],[.744,1.12,.096,'balaustre',pearl]],pipes:[.041]}],
 [20514,7,'-886.6,-21.4/-891.4,-21.8/2','3bz',{tone:'#c76e4d',trim:'#aa7960',teja:true,finish:'ladrillo',
   ground:[[.188,1.111,'portal',.069,2.408],[.641,2.255,'media',.51,2.19,white,iron]],
   upper:[[.25,1.747,'vidrio'],[.714,1.282,'vidrio']],rails:[[.25,2.27,.649,'forja',iron]],
   pipes:[.924],signs:[[.188,.137,1.012,2.232,'cortina',.096],[.25,3.221,2.277,.145,'flor',.699]],
   units:[.166,.344],slab:'#385597'}],
 [19814,2,'-901.5,-12.7/-893.4,-11.9/3','3az',{...belesa,dado:[white,3.287],ground:[[.116,1.361,'vidrio',.812,2.247],[.435,1.949,'vitrinas',.845,2.369],[.695,.941,'vidrio',.717,2.268,white,'#e1e2dd'],[.904,.903,'carbon',.073,2.512]],
   upper:[[.412,1.413,'media'],[.733,1.205,'cerrada']],strips:[[.119,1.887,'#ecd193','ladrillo']],
   shades:[[.37,5.871,.337,white,0,0]],pipes:[.543]}],
 [19817,5,'-893.4,-11.9/-886.6,-11.3/3','3bp',{...rebeca,upper:[[.786,1.66,'media']],slab:'#ad9481',
   rails:[[.769,2.817,1.132,'barras',white,1,1],[.769,2.817,1.132,'barras',white,2,2,[.123,.337]]]}],
 [19816,1,'-890.7,-12.9/-886.9,-12.5/2','3bp',{...rebeca,ground:[[.5,2.973,'cerrada',.894,2.311,white]],upper:[[.502,2.993,'cerrada']],
   strips:[[.071,.535,'#b38d7d',null,0,2],[.928,.541,'#b38d7d',null,0,2]],belt:'#cab098',plain:true}],
 [19816,0,'-890.8,-11.7/-890.7,-12.9/2','3bp',{...rebeca,ground:[],plain:true}],
 [19816,2,'-886.9,-12.5/-887,-11.3/2','3bp',{...rebeca,ground:[],plain:true}],
 [19818,5,'-886.6,-11.3/-879.9,-10.7/2','3bp',{tone:'#f1d59d',trim:'#e9d8b7',frame:'#bcad97',surround:'#ccb693',ground:[[.227,2.218,'persiana',.085,2.463,'#dbc9ad'],
   [.543,1.102,'liston',.086,2.35,'#9b795a'],[.812,1.28,'vidrio',.489,2.261,white,iron]],
   upper:[[.318,1.331,'persiana',.816,2.253,'#5d5050'],[.718,1.352,'persiana',.818,2.252,'#554c49']],cap:['barras',0,.555,iron]}],
 [19820,5,'-879.9,-10.7/-873.5,-10.1/2','3ax',{tone:'#ebc58b',trim:'#dfbb89',frame:'#dc9d68',surround:'#b87453',dado:['#b16448',.781,'ladrillo'],
   ground:[[.157,1.032,'vidrio',.038,2.48],[.468,1.306,'vidrio',.542,2.349,white,'rombos'],[.784,1.244,'vidrio',.54,2.383,white,'rombos']],
   upper:[[.283,1.486,'media',.513,2.233],[.709,1.382,'cerrada',.516,2.23]],
   patches:[[.269,2.381,6.31,.564,'#945336','celosia'],[.729,2.601,6.31,.564,'#9f5838','celosia']],
   rails:[[.283,1.504,.086,'baranda',white],[.711,1.407,.091,'baranda',white]],guard:.4}],
 // La Viña. The building to the right of number 23 shares a roofline with
 // the entrance and the three shutters, despite the separate BU strip.
 [20521,0,'-886,-21.3/-886.6,-21.4/3','3bz',{...viña,storeys:[4,12.58],ground:[],dado:['#cdb99d',3.161],pipes:[.596]}],
 [20521,8,'-881.6,-20.9/-881.8,-20.9/3','3bz',{...viña,ground:[],dado:['#cdb99d',3.161]}],
 [20521,9,'-881.8,-20.9/-886,-21.3/3','3bz',{...viña,ground:[[.472,2.815,'persiana',.066,2.532,'#5a5554']],dado:['#cab497',3.161],upper:[shutter(.49,3.414)],
   rails:[clear(.49,3.704,.789)],shades:[[.494,4.047,.434,pearl,0,0]],belt:pearl}],
 [20523,0,'-876.2,-20.5/-881.6,-20.9/4','3ba',{...viña,ground:[[.544,3.59,'carbon',.048,2.592,white,'rombos']],dado:['#cfbd9d',2.93],
   upper:[vent(.232,1.115),vent(.753,1.225)],ledges:[[.5,5.408,2.777,.124,.188,green]],pipes:[.967]}],
 [20523,43,'-861.3,-19.2/-876.2,-20.5/4','3bb',{...viña,upper:[shutter(.164,4.218),shutter(.487,3.805),vent(.752),vent(.92)],
   rails:[clear(.168,4.68,.741),clear(.489,4.236,.791)],pipes:[.334,.66,.99]}],
 // Side return in Querol. The olive-grey service shutter spans three
 // short, nearly collinear BU edges. These share the same upper datum.
 [20523,42,'-861.2,-19.8/-861.3,-19.2/4','3ca',wing],
 [20523,41,'-861,-21.8/-861.2,-19.8/4','3ca',{...wing,ground:[[.43,1.426,'carbon',.205,2.627]],upper:[shutter(.479,1.448)],rails:[clear(.475,1.811,.239)]}],
 [20523,40,'-861,-22.3/-861,-21.8/4','3cc',wing],
 [20523,39,'-860.7,-25/-861,-22.3/4','3cc',{...wing,ground:[[.526,2.294,'vitrinas',.076,2.447]],upper:[shutter(.506,2.147)],rails:[clear(.51,2.498,.883)],
   shades:[[.502,2.584,.486,pearl,0,0]]}],
 [20523,38,'-860.6,-25.8/-860.7,-25/4','3cc',{...wing,pipes:[.559]}],
 [20523,37,'-860.4,-28.5/-860.6,-25.8/4','3cc',{...wing,upper:[shutter(.503,2.179)],rails:[clear(.514,2.551,.865)]}],
 [20523,36,'-860.3,-29/-860.4,-28.5/4','3cc',wing],
 [20523,35,'-860.1,-31/-860.3,-29/4','3cc',{...wing,ground:[[.412,3.291,'persiana',.043,2.646,'#cac391']],upper:[shutter(.48,1.431)],
   rails:[clear(.475,1.694,.205)],pipes:[.976]}],
 [20523,34,'-860,-31.5/-860.1,-31/4','3cc',wing],
 [19823,4,'-873.5,-10.1/-862.4,-9.1/5','3ca',{...garamar,upper:[[.127,1.326,'cerrada'],[.37,1.399,'media'],[.627,1.357,'cerrada'],[.878,1.236,'media']],
   rails:[[.5,11.148,1.191,'barras',white]],dividers:[.245,.49,.753].map(division),units:[.188,.355],cap:['barras',0,.715,'#645657']}],
 [19823,5,'-862.4,-9.1/-863.1,-1.2/5','3bi',{...garamar,ground:[[.259,1.748,'vidrio',1.196,2.658],[.766,1.906,'vidrio',1.118,2.688]],
   dado:['#d9b795',1.036,'sillar'],upper:[[.753,1.328,'cerrada']],pipes:[.97],
   strips:[[.5,7.919,white]],belt:'#be6e59',flag:[.772,3.443,.721,2.946,'garamar',white]}],
 [19823,6,'-863.1,-1.2/-864.1,9.9/5','3bh',{...garamar,
   // B4 · 41ha/c. Recessed service gate below the first window on Querol.
   ground:[[.094,.982,'carbon',.06,1.994,'#8e775e',white],[.148,1.61,'vidrio',2.093,3.012],
     [.425,2.471,'media',1.294,2.781],[.829,2.348,'vidrio',1.258,2.761],
     ...[.386,.606,.82].map(t=>[t,1.099,'carbon',.147,.923,'#aa9480',white])],
   recesses:[[0,.32,'#99523b']],
   dado:['#e2c29f',1.11,'sillar'],upper:[[.135,1.38,'media'],[.368,1.327,'cerrada'],[.639,1.339,'media'],[.868,1.451,'cerrada']],
   dividers:[.23,.494,.745].map(division),rails:[[.506,10.793,1.157,'barras',white]],units:[.527,.422]}],
 // Sunna. The service leaf on Querol and the entrance below the rolled
 // screen on the chamfer are different openings.
 [19601,0,'-853.4,-1.9/-852.9,-6.3/4','3br',{...suites,ground:[vents(.354,.821)],upper:[[.791,.91,'vidrio',.638,2.269]]}],
 [19601,1,'-852.9,-6.3/-850,-8.2/4','3cd',{...suites,dado:null,upper:[[.498,1.461,'vidrio']],bows:[[.498,4.568,1.593,.951,'trama',1,3,grille]],
   terrace:[[.502,3.473,.572,grille]]}],
 [19601,2,'-850,-8.2/-841.4,-7.4/4','3bq',{...suites,ground:[[.21,1.109,'vidrio',.936,2.342],[.678,3.236,'vitrinas',.223,2.675]],
   upper:[room(.079),[.323,.904,'vidrio',.981,2.172],room(.574),room(.824)],
   strips:[[.312,2.039,'#989097','pizarra']],ledges:[[.723,4.769,3.211,.162,.417,white]]}],
 [19602,0,'-853.7,1.6/-853.4,-1.9/5','3bg',{...suites,ground:[vents(.408),[.818,.897,'vidrio',.044,2.532]],upper:[[.724,.968,'vidrio',.678,2.18]],
   ledges:[[.283,1.957,3.185,.173,.389,white]]}],
 [19603,4,'-841.4,-7.4/-829.8,-6.4/4','3cb',{...suites,ground:[[.413,1.161,'vidrio',.754,2.225],[.645,1.102,'vidrio',.712,2.244],[.928,1.057,'vidrio',.804,2.288]],
   upper:[.133,.383,.548,.801].map(room),sign:[.175,1.255,2.738,1.164,'sunna'],ledges:[[.46,10.605,3.128,.175,.479,white]]}],
 [19603,5,'-829.8,-6.4/-829.4,-0.6/4','3bs',{...suites,datum:19.224,lightJoinery:true,
   ground:[cellar(.086,.924),cellar(.24,.383),cellar(.558,1.169),cellar(.84,1.159),
     [.299,.68,'vidrio',2.026,2.794],[.645,1.22,'vidrio',1.447,2.788]],
   upper:[[.421,1.422,'vidrio'],[.797,.922,'vidrio']],rails:[[.5,5.743,.984,'trama',grille]],dividers:[[.943,.968,1.782,iron]]}],
 [19600,6,'-829.4,-0.6/-829.1,3.5/5','3bv',{...suites,datum:19.222,lightJoinery:true,farPlinth:'#655b56',
   ground:[[.229,1.037,'carbon',.06,2.775,'#383532'],cellar(.588,1.178),[.588,1.243,'vidrio',1.491,2.81]],
   recesses:[[0,.913,'#514842']],upper:[[.615,1.391,'vidrio']],
   rows:[null,null,null,[]],rails:[[.506,4.044,.984,'trama',grille,1,3],[.506,4.066,1.028,'peto',white,4,4]]}]
]
