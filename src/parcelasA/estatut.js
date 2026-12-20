// The last streets before the station. The shop catalogue retains its
// own dates. Materials were compared independently of shop names.
const black='#29282a',iron='#36353a',cream='#f2e7d6',white='#fffcf4'
const sand='#e7c7a6',hazel='#6e4a31',grey='#706e6b',milk='#f7f3e8'
const clear={tone:milk,trim:white,belt:white}
const lace={tone:'#f0e2d4',brow:white,trim:white,frame:white,teja:true}
const brush={tone:'#f1d8b8',trim:'#f9e4ca',dado:['#986b48',.791],pipes:[.939]}
const brick={tone:'#dfbf9f',trim:milk,finish:'ladrillo'}
const salmon={tone:'#dc9180',trim:'#aea29e',slab:'#bdb5a8',belt:'#c6b8ae',frame:'#bd8479'}
const hatch=(t,w)=>[t,w,'media',.787,2.38,white,iron]
const swept={tone:'#c6b99b',trim:milk,ground:[],upper:[],plain:true}
const salmonBay={tone:'#e8d0ba',trim:'#b2a194',ground:[],upper:[[.497,1.39,'media']],rails:[[.5,2.392,.756,'barras',iron]]}
const plaster={tone:'#bbb0a7',trim:'#f8f2eb',slab:'#efe6dc',frame:milk}
const hostal={tone:'#efe0be',trim:'#f2e5ce',slab:'#bdad92',frame:'#ebe1cf'}
const stone={tone:'#e3c9a6',trim:'#be976b',finish:'piedra',teja:true}
const repeated={tone:'#aa6d52',finish:'ladrillo',trim:'#f1cd7a',slab:'#e8b967'}
const golden={...repeated,ground:[[.497,2.485,'vitrinas',.504,2.517]],upper:[[.52,2.244,'media']],
   rails:[[.501,3.456,.293,'barras',white]],ledges:[1,2,3,4].map(n=>[.5,3.451,n*3.16+.025,.601,.253,'#925437'])}
const fold={...repeated,ground:[],upper:[],plain:true,
   rails:[[.5,.951,.129,'barras',white]],ledges:[1,2,3,4].map(n=>[.5,.96,n*3.16+.037,.602,.107,'#925937'])}
export const estatut=[
 // Taller doorway and a glass balcony, then bay 5 and the white reliefs of 3.
 [21358,3,'-904.8,-160.6/-904.6,-157/2','2cl',{tone:'#f1dda7',trim:milk,ground:[[.514,2.432,'persiana',.037,2.435]],
   upper:[[.492,1.657,'media']],rails:[[.493,2.526,.664,'mate','#e1ece5']],teja:true,eave:.65}],
 [21361,5,'-904.4,-155.7/-904,-149.8/2','2cl',{...clear,tone:'#c8c6c6',frame:white,
   ground:[[.231,1.227,'lacado',.733,2.189],[.766,1.779,'arco',.092,2.698]],
   upper:[[.238,1.152,'sol',.243,2.414],[.754,1.315,'sol']],rails:[[.232,1.241,.156,'forja',grey],[.756,1.978,.485,'forja',grey]],
   ledges:[[.5,5.896,6.049,.101,.122],[.501,5.898,6.259,.088,.173]],pipes:[.517]}],
 [21362,2,'-904,-149.8/-903.5,-143.3/2','2ck',{...lace,ground:[[.242,1.174,'lacado',.787,2.396,white,iron],[.715,2.239,'portal',.076,2.818]],surround:white,
   upper:[[.28,1.126,'lacado',.259,2.388],[.713,1.348,'lacado',.133,2.408]],rails:[[.279,1.282,.148,'forja',black],[.715,2.722,.556,'forja',black]],
   brackets:[[.549,3.18,.419,cream],[.875,3.18,.419,cream]],pipes:[.412]}],
 [21371,4,'-902.6,-141.3/-902.1,-134/4','2cm',{tone:'#e1bc80',trim:'#d6b883',ground:[[.243,2.203,'lamas',.073,2.869,iron],[.708,2.067,'vitrinas',.561,2.422,white,iron]],
   dado:['#52493c',3.322],strips:[[.296,.417,'#884c37','ladrillo'],[.846,.441,'#8e4d35','ladrillo']],
   upper:[[.126,1.257,'media'],[.513,2.343,'cerrada',.804,2.417],[.903,1.077,'sol']],rails:[[.139,1.942,.453,'barras','#284636'],[.887,1.662,.46,'barras','#264b35']],units:[.188,.192,1,1]}],
 // Estatut, 2. Two divided walls between 4 Bis and the side of La Pau.
 [20622,2,'-903.4,-125/-904.2,-113.7/2','2co',{...brush,ground:[[.177,1.238,'portal',.083,2.527],hatch(.417,1.216),[.687,2.133,'persiana',.082,2.37,'#bea894'],hatch(.891,1.598)],
   upper:[[.151,1.154,'sol'],[.417,1.103,'cerrada'],[.655,1.177,'sol'],[.881,1.167,'sol']],teja:true}],
 [20620,3,'-904.2,-113.7/-904.4,-110.3/1','2co',{...brush,ground:[[.285,1.256,'media',.868,2.274,white,iron],[.754,.937,'portal',.093,2.315]],cap:['ático',0,.741,sand]}],
 [20623,3,'-904.4,-110.3/-904.7,-106.9/1','2cn',{tone:'#eed1ab',trim:'#f3dfc5',dado:['#a08972',.669],screen:[1,.34],
   ground:[[.217,1.013,'carbon',.072,2.442,white,iron],[.697,1.418,'media',.734,2.414,white,iron]],upper:[],
   patches:[[.5,3.376,3.419,2.628,'#f9efdf']],rails:[[.561,2.899,.622,'barras','#9b6b46']],slab:'#bb886a',
   wave:true,pipes:[.901],plain:true}],
 [20621,2,'-904.7,-106.9/-904.9,-103.4/2','2cn',{tone:'#edcfac',trim:'#d9b795',ground:[hatch(.265,1.524),hatch(.776,.914)],upper:[],plain:true,pipes:[.519]}],
 [20625,2,'-905,-102.4/-905.4,-99/3','2cp',{...brick,dado:['#848489',3.168],patches:[[.5,3.414,-.334,1.178,'#505158']],
   ground:[[.173,1.054,'vitrinas',1.125,2.319]],sign:[.646,.795,2.157,1.764,'peces'],upper:[[.527,1.212,'sol']],
   ledges:[[.5,3.414,3.083,.174,.329],[.192,1.271,2.473,.135,.329,white]]}],
 [20576,4,'-900.1,-90.2/-899.7,-94.2/4','2cp',{tone:'#ead9ac',trim:milk,dado:[white,3.181],surround:'#234278',ground:[[.487,1.247,'carbon',.079,2.321]],
   upper:[[.536,1.389,'sol']],belt:milk}],
 [20576,3,'-900.4,-86.7/-900.1,-90.2/4','2cp',{...clear,ground:[[.479,1.165,'vidrio',.795,2.218]],surround:'#22406b',upper:[],plain:true}],
 [20577,1,'-901,-86.8/-900.7,-90.2/2','2cq',{...brick,ground:[[.5,2.327,'media',.743,2.288]],upper:[[.5,2.326,'cerrada']],belt:milk}],
 [20577,0,'-900.4,-86.7/-901,-86.8/2','2cq',{...brick,ground:[[.499,.447,'media',.731,2.268]],upper:[[.5,.434,'cerrada']],belt:milk}],
 [20576,2,'-900.7,-82.7/-900.4,-86.7/4','2cq',{tone:'#ecdaac',trim:milk,dado:[white,3.227],surround:'#645b52',ground:[[.496,1.269,'vidrio',.091,2.455]],
   upper:[[.473,.941,'carbon',1.27,2.158]],belt:milk}],
 // The upper terraces alternate with salmon panels across the same base.
 [20489,1,'-900.8,-62.8/-900,-70.6/4','2cr',{...salmon,upper:[[.144,1.337,'media'],[.463,1.909,'vidrio',.816,2.314],[.812,1.354,'cerrada',.876,2.325]],
   rails:[[.155,2.283,.688,'barras',iron]],strips:[[.15,2.312,'#d7c5a9']],ledges:[[.155,2.091,3.334,.827,.586,'#548076']],eave:.389}],
 [20488,1,'-901,-60.4/-900.8,-62.8/1','2cs',{...salmonBay,ground:[[.52,1.386,'carbon',.085,2.488]],dado:['#905139',3.173],screen:[3,.31]}],
 [20486,1,'-901.9,-52.4/-901,-60.4/4','2cs',{...salmon,upper:[[.234,1.88,'media'],[.681,1.77,'vidrio']],eave:.31}],
 [20485,1,'-902.1,-49.9/-901.9,-52.4/1','2cu',{...salmonBay,ground:[[.49,1.477,'portal',.107,2.283]],dado:['#c79669',3.37],screen:[3,.387]}],
 // The roof is low behind the richly decorated, two-tier front on Lucio.
 [20481,0,'-901.8,-44.8/-901.3,-48.9/1','2dd',{tone:'#fcf7ed',screen:[2,.713],trim:'#f9f3e6',teja:true,
   rows:[[[.334,1.229,'medioPunto',.091,2.725],[.683,1.219,'medioPunto',.091,2.725]],[[.496,1.367,'medioPunto',.108,2.647]]],
   rails:[[.502,3.288,.613,'forja',black,1,1],[.497,2.045,.67,'forja',black,2,2]],
   signs:[1,2].flatMap(n=>[[.25,3.268+n*3.604,2.065,.283,'diente'],[.75,3.268+n*3.604,2.065,.283,'diente']]),
   ledges:[[.5,4.114,7.062,.129,.19,'#9b7958'],[.5,4.114,10.614,.144,.24,'#927152'],[.503,2.17,10.743,.161,.329,'#b48458']]}],
 [20520,2,'-902.4,-38.4/-901.8,-44.8/3','2ct',{tone:'#ecdabe',trim:'#e7d8c0',frame:'#423b35',ground:[hatch(.192,1.13),hatch(.466,1.074),hatch(.823,.927)],
   rows:[[[.206,1.14,'media'],[.459,1.075,'cerrada'],[.831,.924,'media']],[]],cap:['barras',2,.613,grey]}],
 // The wall of El Corralet ends with a separate slit and a beaded curtain.
 [19902,7,'-908.8,-53.8/-909.1,-50.1/1','2eb',{...stone,finish:'mamposteria',
   patches:[[.107,.197,1.264,.391,milk,'chapa'],[.814,.457,1.035,.681,milk,'chapa'],[.923,.247,1.078,.587,milk,'chapa']],
   ground:[[.555,1.055,'cortina',.087,2.347]],screen:[1,.338],
   upper:[[.544,.789,'cortina',.127,2.554]],rails:[[.533,1.317,.447,'barras','#614b3b']],eave:.43,
   ledges:[[.553,2.462,2.903,.138,.568,milk]]}],
 [19901,0,'-909.1,-50.1/-909.5,-45.4/2','2dc',{...plaster,ground:[[.497,2.513,'liston',.047,2.532,'#573f36']],dado:[milk,3.196,'cuadro'],upper:[[.476,1.789,'media']],
   rails:[[.487,3.151,.68,'barras',milk]],surround:'#524942'}],
 [19903,8,'-909.5,-45.4/-911.5,-23.3/3','2db',{...plaster,dado:[milk,3.387,'cuadro'],
   ground:[[.085,3.121,'persiana',.051,2.489,'#635a50'],[.674,1.679,'lamas',1.806,2.645,'#aea69d'],[.799,.984,'carbon',1.662,2.456,white,grey],
     [.92,2.586,'liston',.07,2.473,'#6d4d3b']],patches:[[.419,18.433,-.362,1.055,'#876756','sillar']],
   upper:[[.145,1.355,'media'],[.364,1.607,'media'],[.56,1.407,'cerrada'],[.742,1.355,'media'],[.915,1.392,'vidrio']],
   boxes:[[.682,2.059,.519,'#bbaea4',1,2,'media',1.55]],rails:[[.139,5.852,.687,'barras',milk],[.901,3.887,.622,'barras',milk]],
   ledges:[[.496,21.98,3.284,.17,.419]],pipes:[.488]}],
 // Chornet. The Estatut side of the hotel already has a hand-crafted
 // entrance further south. Carry its dark soffit just round this corner.
 [19766,14,'-921.8,-14.2/-913.9,-13.5/5','2da',{...hostal,dado:[white,3.396],surround:hazel,
   ground:[[.174,1.706,'vidrio',.583,2.331],[.482,1.374,'portal',.082,2.53],[.785,1.701,'vidrio',.587,2.378]],
   upper:[[.239,1.784,'media'],[.814,1.499,'cerrada',.833,2.359]],
   strips:[[.497,2.297,'#bf985f']],rails:[[.232,3.544,.667,'barras','#e7d5b9']],
   ledges:[[.5,7.895,3.013,.301,.85,'#453a34']]}],
 [19814,0,'-905.2,0.5/-904.1,-10.5/3','2cx',{tone:'#b7c8a9',trim:white,belt:white,ground:[[.177,1.511,'persiana',.081,2.367],[.502,2.441,'vitrinas',.36,2.405],[.803,1.723,'vidrio',.077,2.555]],
   dado:[white,3.215],patches:[[.519,7.51,2.575,.529,'#871f29']],
   upper:[[.184,1.318,'media'],[.533,1.014,'cerrada'],[.853,.988,'media']],cap:['ático',0,.537,'#b7c8a9']}],
 [19754,3,'-956.4,-17.1/-950.5,-16.6/3','2cy',{...clear,tone:'#dfd2c0',ground:[[.236,1.091,'vidrio',.073,2.508],[.664,2.987,'persiana',.051,2.313,'#acaca4']],
   patches:[[.663,2.932,2.386,.506,'#aba8a1','lamas']],rows:[[],[[.58,2.372,'media',.84,2.27]]],
   boxes:[[.543,5.324,.686,'#e1d4c2',1,1,'galeria',4.844]],cap:['barras',2,.593,iron]}],
 [19758,6,'-950.5,-16.6/-945.4,-16.2/2','2cy',{...clear,tone:'#dcc7b0',ground:[[.244,.959,'liston',.066,2.338,grey],[.702,1.524,'carbon',.658,2.347,white,iron]],
   dado:['#f3ded2',.847],surround:'#a45f57',upper:[[.545,1.254,'lacado']],rails:[[.51,4.274,.356,'barras',grey]],
   strips:[[.104,.391,'#ad6655','ladrillo'],[.918,.388,'#af654e','ladrillo']],cap:['barras',2,.517,grey]}],
 [19760,6,'-945.4,-16.2/-940.1,-15.7/2','2cz',{...brick,tone:'#b3674c',ground:[[.317,1.22,'carbon',.711,1.983,white,black],[.757,1.042,'carbon',.099,2.337]],dado:['#e4ded5',3.212,'cuadro'],
   patches:[[.498,5.23,-.33,1.043,'#ada28e','piedra']],upper:[[.352,2.146,'vitrinas',.693,2.39],[.779,1.193,'nogal']],
   rails:[[.777,1.609,.196,'barras','#693c2e']],ledges:[[.497,5.178,5.785,.692,.084,'#aa9887']]}],
 // North edge of the shop on Sant Tomàs and the two genuine folds in BU.
 [20587,2,'-975.8,-110.2/-975.6,-113.7/5','2di',{...golden,boxes:[[.5,3.379,.409,'#e1bf80',4,4,'galeria',3.191]],rails:[[.49,3.417,.297,'barras',white,1,3]]}],
 [20587,3,'-975.6,-113.7/-974.7,-114.2/5','2di',fold],[20587,1,'-975.1,-109.4/-975.8,-110.2/5','2di',fold],
 [20588,2,'-976.2,-105.3/-975.9,-108.8/5','2dk',{...golden,ground:[[.497,2.481,'vitrinas',.36,2.52]]}],
 [20588,1,'-975.4,-104.6/-976.2,-105.3/5','2dk',fold],[20588,3,'-975.9,-108.8/-975.1,-109.4/5','2di',fold],
 [20589,3,'-974.7,-114.2/-974.6,-115.9/6','2di',{...repeated,ground:[[.502,1.069,'carbon',.075,2.447]],upper:[[.48,1.109,'sol']],belt:'#dbb479'}],
 [20589,0,'-975.5,-102.6/-975.4,-104.6/6','2dk',{...repeated,ground:[[.511,1.215,'vidrio',.087,2.424]],upper:[[.486,1.198,'media']],belt:'#debb80'}],
 [20589,6,'-973.2,-102.5/-975.5,-102.6/6','2dk',{...swept,tone:'#eee1c6',strips:[[.5,2.182,'#d7c6ae','liston']]}],
 [20042,17,'-996.4,-75/-996.8,-69.9/3','2dg',{...brick,boxes:[[.487,4.769,.478,'#caa682',1,1,'galeria',4.354]],
   rows:[[],[[.535,2.347,'lamas',.735,2.422,'#806e60']]],rails:[[.487,4.648,.53,'barras',iron,2,2]],eave:.625,teja:true}],
 [20057,3,'-998.6,-47.9/-999,-43.4/2','2df',{...lace,upper:[[.228,1.041,'lacado',.55,2.417],[.756,1.043,'lacado',.529,2.411]],
   shades:[[.498,4.404,.727,'#cfbca6',0,0,22]],eave:.392}],
 [20059,8,'-999,-43.4/-999.5,-36.6/2','2dh',{...clear,boxes:[[.519,5.472,.507,'#f1eee8',1,1,'galeria',5.061]],pipes:[.939]}]
]
