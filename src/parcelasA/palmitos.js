// The opposite pavement of Joaquín Ibáñez García and the return on
// Oceania. The exposed frame, carport, half-open terrace, brick gallery
// and covered balcony have different outlines on the aerial photograph.
const white='#fffef9',bone='#f8eddc',grey='#676467',coal='#433b32',timber='#8f593b'
const chalk={tone:'#fcfaf4',plain:true,ground:[],trim:white}
const limestone={tone:'#c7bca9',plain:true,ground:[],trim:'#d8cfbe',finish:'ladrillo',surround:'#a39889'}
const wood='#70442c',shade='#ad9a81',beige='#efe1c3'
const palm={...chalk,tone:'#f9e8c7',trim:'#f9efdf'}
const gallery={...palm,tone:'#d5906b',finish:'ladrillo'}
const warm={...chalk,tone:'#f1ba8c',trim:bone}
const middle={...chalk,tone:'#fbe8d6',surround:'#f7e6d4'}
const tiled='#f1c394'
const service=(t,w=.869)=>[t,w,'carbon',1.076,2.273,'#aa8d78']
const trim=[.5,5.189,5.781,.179,.257,white]
const pier=(t,d)=>[t,.102,-.207,3.257,d,wood,d-.111]
const lines=(t,w,h,n)=>Array.from({length:n},(_,j)=>[t,w,h+.152*j,.024,.218,white,.179])
const porch=(t,w)=>({t,w,d:2.552,walkIn:true,from:0,to:0,wall:0,guard:0,soffit:.244,
   inside:'#bc875c',lining:'#dc9b70',slots:[[.464,1.51,.173,2.189,'vidrio',white,'#f3ebe4']]})
const tints=['#ece4d7','#fcf8f2','#e1b89a']
export const palmitos=[
 [22353,3,'-619.4,-158.9/-621.6,-159/1','4ea',{...chalk,storeys:[1,3.186],ground:[[.515,.956,'carbon',.137,2.342]],surround:'#ece4d7'}],
 [22353,0,'-621.6,-159/-621.5,-161/1','4ea',chalk],[22353,2,'-619.3,-160.9/-619.4,-158.9/1','4ea',chalk],
 // 10. Slim screen on a single long opening. In the skyline the slats
 // become a board. They retain their silhouettes on both normal LODs.
 [22354,1,'-601.2,-150.2/-609.8,-150.6/2','4dt',{...chalk,roofTone:'#fcfaf4',
   upper:[[.474,4.641,'carbon',.891,2.126,'#dbccc3']],frame:coal,
   fins:[.333,.61,33,4.087,1.343,.157,timber,.042],
   ledges:[[.475,4.787,4.023,.072,.159,coal],[.475,4.787,5.409,.079,.159,coal],
     [.472,2.357,4.105,1.273,.071,'#432d23'],[.47,12.001,2.797,.294,2.362,white],
     [.134,.229,3.967,.272,.076,'#94989a'],[.858,.064,.043,2.766,.142,'#7f7974'],pier(.064,2.194),pier(.487,2.194)],
   ground:[[.243,3.661,'carbon',.078,2.656],[.722,2.357,'carbon',.087,2.617]],
   patches:[[.358,2.481,2.573,.144,'#624f40']]}],
 [22354,2,'-609.8,-150.6/-609.5,-156.1/2','4dy',{...chalk,upper:[[.614,3.971,'carbon',.732,2.513,'#685c55']],frame:coal,
   ground:[[.713,2.918,'carbon',.123,2.481]],ledges:[[.713,4.626,2.788,.282,1.925,white],pier(.423,1.743)]}],
 [22354,3,'-609.5,-156.1/-607.7,-156/2','4dy',chalk],[22354,4,'-607.7,-156/-607.5,-160.3/2','4dy',chalk],[22354,11,'-598.8,-152.5/-601.1,-152.6/2','4du',chalk],[22354,12,'-601.1,-152.6/-601.2,-150.8/2','4du',chalk],
 [22354,0,'-601.2,-150.8/-601.2,-150.2/2','4du',chalk],[22354,5,'-607.5,-160.3/-603.7,-160.2/2','4ea',chalk],[22354,10,'-598.5,-158.7/-598.8,-152.5/2','4du',chalk],
 [22355,13,'-591.8,-150.4/-598.9,-150.7/1','4du',{...limestone,storeys:[1,3.378],
   ground:[service(.285,.7),service(.551,.722),service(.868,.922)],
   ledges:[[.493,6.964,3.264,.122,.061,'#ded2c4']]}],
 [22355,0,'-598.9,-150.7/-601.2,-150.8/1','4dy',{...chalk,ground:[[.362,1.104,'carbon',.081,2.548]],ledges:[[.5,2.361,2.784,.317,1.236,white]]}],
 [22355,11,'-588.6,-152.8/-591.7,-152.9/1','4du',{...limestone,ground:[[.492,2.49,'portal',.073,2.472,timber]]}],
 [22355,12,'-591.7,-152.9/-591.8,-150.4/1','4du',limestone],[22355,9,'-588.3,-158.2/-588.6,-153.5/1','4du',limestone],
 [22356,1,'-603.7,-160.2/-603.5,-163.3/1','4ea',chalk],[22356,3,'-600.6,-163.1/-600.8,-160/1','4ea',chalk],
 // 8. Brick around a white arch, a closed shutter and one recessed
 // window above. The pale cornice continues around the left side.
 [22446,1,'-579.9,-149.5/-585.1,-149.7/2','4dx',{...palm,storeys:[2,6.081],
   ground:[[.429,1.265,'arco',.179,2.563,white]],surround:white,upper:[[.351,1.171,'persiana',.863,2.132]],
   loggias:[{from:1,t:.768,w:2.357,d:1.027,wall:.857,guard:0,lining:'#dfca9e',soffit:.286,inside:'#ebd2b3',
     slots:[[.499,1.197,3.891,1.354,'vidrio']]}],
   strips:[[.334,3.459,'#dca073','ladrillo',0,1]],hoods:[[.332,4.171,2.839,.84,.249,'#f4e3d2',false]],
   ledges:[[.5,5.411,5.953,.119,.342,white],trim,[.332,4.284,2.585,.224,.853,white],
      [.355,1.295,3.841,.071,.168,'#f3ede9']],
   patches:[[.825,1.152,1.739,.224,'#514f47','galeria']],pipes:[.018]}],
 [22446,2,'-585.1,-149.7/-585,-150.9/2','4dx',{...palm,ground:[],strips:[[.504,1.179,'#da9a71','ladrillo',0,1]],plain:false,eave:.339,teja:true}],
 [22447,2,'-584.9,-154/-584.8,-155.5/2','4dx',{...palm,upper:[[.673,.547,'vidrio',.778,2.073]],plain:false,teja:true,eave:.364,
   ground:[[.287,.612,'sol',1.563,2.38]],pipes:[.963]}],
 [22447,1,'-585,-150.9/-584.9,-154/2','4dx',{...palm,plain:false,teja:true,eave:.358,upper:[[.326,.561,'vidrio',.857,2.173]],
   ground:[[.372,.569,'vidrio',1.172,2.291]]}],
 [22447,8,'-574.9,-153.7/-575,-150.4/2','4cl',{...palm,upper:[[.547,1.124,'persiana',.829,2.318]]}],
 [22447,6,'-580.9,-159.3/-574.6,-159/2','4cl',{...palm,upper:[],plain:false,teja:true}],
 [22447,9,'-575,-150.4/-579.9,-150.6/2','4dv',{...palm,storeys:[2,6.103],
   loggias:[{from:1,t:.334,w:2.446,d:.782,wall:.92,guard:0,blind:'vidrio',inside:'#b99e72',lining:'#e3c696'}],
   ridge:[8.874,1.215,4.378,.304,tiled,null,5.227,.113],
   ledges:[[.501,5.212,5.763,.208,.31,white],[.5,5.027,5.921,.114,.366,white]],
   flues:[[.544,5.144,1.288,.388,'#e1d0b1','#b07b56']]}],
 [22449,9,'-570.7,-150.1/-575,-150.4/1','4dv',{...palm,storeys:[1,3.214],
   loggias:[{from:0,to:0,t:.497,w:3.88,d:2.982,wall:0,guard:0,soffit:.344,walkIn:true,
     lining:'#c8ab81',inside:'#ad9370',slots:[[.49,2.89,.091,2.183,'galeria']]}],
   ridge:[7.689,.727,1.816,.476,tiled,null,0,1.459]}],
 [22449,3,'-568.4,-152/-568.5,-151.6/1','4cl',palm],[22449,4,'-568.5,-151.6/-568.8,-151.1/1','4cl',palm],[22449,5,'-568.8,-151.1/-569.2,-150.8/1','4cl',palm],[22449,6,'-569.2,-150.8/-569.7,-150.4/1','4cl',palm],
 [22449,7,'-569.7,-150.4/-570.3,-150.2/1','4cl',palm],[22449,8,'-570.3,-150.2/-570.7,-150.1/1','4cl',palm],
 [22448,0,'-584.9,-154/-588.4,-154.2/1','4dx',{...palm,storeys:[1,2.988],ground:[[.47,3.091,'galeria',.593,2.518,'#e9b988']],
    ledges:[[.49,3.562,2.636,.161,.345,wood],...[.031,.312,.57,.955].map(t=>[t,.091,-.117,2.891,.135,wood])]}],
 [22448,1,'-588.4,-154.2/-587.7,-162.1/1','4cl',palm],

 // The left end of 22 has a brick gallery behind the two pollarded
 // trees. The main gable and the lower porch cross at right angles to it.
 [22443,0,'-556.2,-146.5/-559.8,-146.7/1','4dw',{...gallery,storeys:[1,3.349],ground:[[.514,3.191,'vidrio',.392,2.284]],
    ledges:[[.5,3.689,2.681,.423,.157,white],...lines(.507,3.226,.586,10)],
    hoods:[[.515,3.751,3.139,.471,.317,wood,false]]}],
 [22443,1,'-559.8,-146.7/-559.7,-147.9/1','4dw',{...chalk,teja:true,plain:false}],
 [22445,7,'-556.1,-147.6/-559.7,-147.9/2','4dw',{...gallery,upper:[[.497,3.334,'vidrio',.777,1.874,white]],
    ledges:[[.5,3.783,5.386,.211,.173,white],[.5,3.671,5.637,.054,.327,white],
      ...lines(.499,3.352,3.843,8)],teja:true,plain:false,eave:.236,
    flues:[[.093,1.993,.969,.593,'#c1835d','#b98c65'],[.761,5.819,1.372,.493,'#ce8664','#b98c65']]}],
 [22445,0,'-559.7,-147.9/-559.2,-155.7/2','4cm',{...gallery,upper:[[.091,1.205,'vidrio',.731,2.236]],ground:[],
   pipes:[.02],ledges:[[.552,7.877,5.973,.142,.27,white]]}],
 [22445,5,'-547,-148.6/-556,-149.2/2','4cm',{...gallery,upper:[[.222,2.696,'vidrio',.841,2.118],[.692,2.154,'persiana',.831,2.217]],
   ledges:[[.51,9.169,5.97,.162,.31,white]],flues:[[.918,7.28,1.858,.469,'#cb9272','#af6e40']]}],
 [22445,4,'-546.5,-156.4/-547,-148.6/2','4dg',{...gallery,storeys:[2,6.095],pitch:[1.387,12.631,.523,'#edd5ae'],
   upper:[[.103,.793,'vidrio',.878,2.143,white,white]],
   lights:[[.597,1.236,4.089,1.293,white]],
   ledges:[[.683,2.731,3.591,.089,.784,white],...lines(.604,2.218,3.781,6)],
   patches:[[.312,.362,5.938,.099,grey],[.715,.333,5.921,.106,grey]]}],
 [22445,3,'-555.4,-157/-546.5,-156.4/2','4dh',{...gallery,upper:[[.298,1.677,'persiana']],plain:false,eave:.269,teja:true}],
 [22444,5,'-544.3,-156.2/-545,-145.8/1','4dg',{...palm,storeys:[1,3.058],pitch:[1.096,8.822,.411,'#edd4af'],
   ground:[[.827,2.742,'persiana',.176,2.521]],
   loggias:[{from:0,to:0,t:.32,w:6.113,d:1.381,walkIn:true,soffit:.222,guard:0,wall:0,inside:'#dab78c',
     lining:'#dbc09d',slots:[[.733,1.086,.092,2.249,'nogal']]}],
   hoods:[[.821,3.889,2.952,.513,.313,white,false]]}],
 [22444,6,'-545,-145.8/-556.2,-146.5/1','4cn',{...palm,plain:false,eave:.358,teja:true,ground:[[.455,1.336,'mallorquina',1.117,2.151]]}],
 [22444,4,'-546.5,-156.4/-544.3,-156.2/1','4dh',palm],
 // The ground floor of Oceania 20 is open back to its porch. The two
 // square piers at the front support the open upper gallery.
 [22435,1,'-541.3,-174.5/-541.8,-165.7/2','4do',{...warm,storeys:[2,6.147],loggias:[
   porch(.251,3.776),porch(.756,3.784),
   {from:1,t:.498,w:7.989,d:2.271,wall:.137,guard:1.044,kind:'balaustre',rail:white,soffit:.146,
      inside:'#bd8c68',lining:'#e3ae83',slots:[[.255,1.376,3.158,2.31,'mallorquina',white,white],
      [.724,1.431,3.158,2.31,'mallorquina',white,white]]}],
   ledges:[[.5,9.071,5.99,.179,.539,bone],[.5,9.097,2.91,.191,.179,white],[.5,.199,3.079,1.087,.076,white,-.17]],
   hoods:[[.5,9.177,2.413,.57,.361,bone,false]],plain:false,eave:.481,teja:true}],
 [22435,2,'-541.8,-165.7/-545.2,-165.9/2','4di',{...warm,
   loggias:[{t:.399,w:2.493,d:1.454,wall:.169,guard:1.039,kind:'balaustre',rail:white,
     inside:'#bb7a5a',lining:'#eeb990',blind:'media'}],plain:false,eave:.393,teja:true}],
 [22435,0,'-544.7,-174.7/-541.3,-174.5/2','4dj',{...warm,plain:false,teja:true,eave:.357}],
 [22433,0,'-545.2,-165.9/-554.1,-166.4/2','4di',{...warm,storeys:[2,6.271],upper:[[.241,1.214,'persiana']],
    flues:[[.168,7.852,1.533,.516,bone,'huecos']],ridge:[8.754,.964,4.383,.361,tiled]}],
 [22433,1,'-554.1,-166.4/-553.6,-175.2/2','4dh',{...warm,plain:false,teja:true,eave:.279}],
 [22433,3,'-545.1,-174.7/-544.7,-174.7/2','4di',warm],
 [22438,3,'-544.9,-179.1/-545.1,-174.7/1','4do',{...middle,storeys:[1,3.293],ground:[[.463,1.404,'vidrio',1.413,2.091,white,white]],
   ridge:[8.535,.93,4.162,.317,tiled,null,.079,4.393],hoods:[[.445,1.786,2.245,.213,.106,bone,false]]}],
 [22439,3,'-544.7,-183.5/-544.9,-179.1/1','4do',{...middle,storeys:[1,3.294],ground:[[.482,1.884,'carbon',1.018,2.462]],
    ledges:[[.482,1.996,1.022,.098,.212,grey]],patches:[[.101,.154,2.415,.146,coal]],
    shutters:[[.487,1.886,1.088,1.358,white,.437]]}],
 [22438,1,'-553.6,-175.2/-553.4,-179.6/1','4dj',middle],[22439,1,'-553.4,-179.6/-553.1,-184/1','4dj',middle],

 // Three related pairs backing onto Ibáñez. Only the gables, solar
 // fields and low connecting wings have support in the observations.
 // Keep the existing openings on the less certain rear façades.
 [22416,0,'-612.7,-170.3/-621.2,-170.8/2','4ea',{tone:tints[0],trim:white,plain:false,teja:true,
    pitch:[1.318,8.52,.514,tiled,0,3.203],patches:[[.336,.261,6.192,.134,grey,'rejilla']]}],
 [22417,2,'-609.5,-170.2/-612.7,-170.3/2','4ea',{tone:tints[0],ground:[],teja:true,eave:.33}],
 [22417,1,'-609,-178.6/-609.5,-170.2/2','4ea',{tone:tints[0],plain:false,eave:.307,teja:true,solar:[[.501,.183,5,1,1.127,2.371,.574,.518]]}],
 [22422,0,'-588.8,-169/-597.2,-169.5/2','4dl',{tone:tints[1],teja:true,plain:false,eave:.277,
   pitch:[1.326,8.512,.497,tiled,0,3.3]}],
 [22424,2,'-585.5,-168.8/-588.8,-169/2','4dl',{tone:tints[1],teja:true,ground:[]}],
 [22424,1,'-585,-177.3/-585.5,-168.8/2','4dl',{tone:tints[1],plain:false,eave:.308,teja:true,solar:[[.428,.17,4,1,1.046,2.334,.583,.514]]}],
 [22428,0,'-565.6,-167.8/-574,-168.2/2','4dk',{tone:tints[2],plain:false,teja:true,eave:.31,
    pitch:[1.235,8.521,.514,tiled,0,3.21]}],
 [22430,2,'-562.3,-167.6/-565.6,-167.8/2','4dk',{tone:tints[2],teja:true,ground:[]}],
 [22430,1,'-561.9,-176/-562.3,-167.6/2','4dk',{tone:tints[2],plain:false,eave:.331,teja:true}],
 // Brick wing across the orchard. The eight lights and the short turn are clear
 // from the orchard. The north wing beyond the site is unchanged.
 [22414,11,'-638.4,-171.2/-663.4,-172.3/2','4eb',{tone:'#c68b6f',trim:bone,plain:true,finish:'ladrillo',
   ground:[.077,.158,.281,.369,.538,.633,.797,.904].map(u=>[u,1.394,'persiana',.958,2.087,white,grey]),
   upper:[.077,.158,.281,.369,.538,.633,.797,.904].map((u,i)=>[u,1.393,i===4?'persiana':i<2?'vidrio':'carbon',.696,1.948]),
   cap:['ático',0,.748,'#dbbd99'],ledges:[[.5,25.104,5.655,1.113,.206,'#e5cdab'],
     [.5,25.122,5.592,.094,.229,bone],[.998,.316,-.241,7.364,.165,'#dcba90'],
     ...[.552,.808,.879].flatMap(t=>[[t,.618,3.378,.56,.365,'#efeee7'],
       ...Array.from({length:6},(_,j)=>[t,.395,3.426+j*.082,.026,.376,grey])])],
   flues:[.156,.273,.342,.478,.54,.69,.748,.841,.936].map(t=>[t,1.787,1.018,.297,'#ada599','rejillas'])}],
 [22414,10,'-638,-186.6/-638.4,-171.2/2','4dz',{tone:'#c48f74',trim:'#f1e0c3',plain:true,finish:'ladrillo',
   upper:[[.194,1.22,'media',.84,2.137],[.379,1.096,'media',.826,2.072]],
   ledges:[[.486,15.185,5.764,1.408,.156,'#ead2b1']],
   ground:[[.203,1.264,'vidrio',1.004,2.222,white,grey]]}]
]
