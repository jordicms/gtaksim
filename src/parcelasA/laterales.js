// Street-facing returns on La Pau, Barberà, Estatut and Chornet.
// Keep earlier shop artwork wherever it is supported by a street view.
const chalk='#fffaf2',cream='#eee2c9',metal='#302e2c',copper='#713f36',white='#fffeff'
const blue='#527681',black='#2b2b30',grey='#848689',brass='#a67a4d'
const plaster={tone:'#e7d6b7',trim:chalk,teja:true}
const plain={tone:'#f9f6ec',trim:'#f5efdf',teja:true}
const grain={tone:'#bd8b69',trim:'#f1e7de',finish:'ladrillo',belt:cream}
const silver={tone:'#a69a88',trim:chalk,belt:chalk,frame:chalk,teja:true}
const ceramic={tone:'#dcbea1',finish:'ladrillo',trim:'#f4ede3',belt:'#e4cbaa'}
const pine='#38645d',sky='#b6d2e8',cane='#514333',aged='#e8dfd3'
const siena='#b6846b'
const alabaster={tone:'#eee8dd',trim:cream,frame:cream,slab:chalk}
const modern={tone:'#e7e5df',trim:'#fbfaf7',slab:'#f4f4f1',belt:'#edebe2'}
const upperPair=[[.274,1.22,'nogal',.514,1.981],[.72,1.192,'nogal',.513,1.998]]
const brace=(xs,c=chalk)=>xs.map(t=>[t,3.239,.48,c])
const shutter=(t,w=1.189)=>[t,w,'lacado',.16,2.218]
const barred=(t,w=1.175,c=metal)=>[t,w,'media',.424,2.223,cream,c]
const ochre={tone:'#dbb96c',trim:chalk,belt:'#eae3db',teja:true}
const steel={tone:'#e4ded2',trim:'#d8d1c5',finish:'ladrillo',belt:chalk}
const pair=[[.269,1.244,'media',.677,2.324],[.767,1.412,'cerrada',.709,2.37]]
export const laterales=[
 [21341,4,'-906.4,-182.4/-905.9,-175.8/2','2ap',{tone:'#ad9884',trim:'#cfbcad',ground:[[.221,1.512,'portal',.079,2.582],[.684,2.851,'persiana',.037,2.546,'#776b59']],
   upper:[[.247,1.542,'sol']],rails:[[.232,3.028,.813,'barras','#a77f68']],boxes:[[.733,3.421,.788,'#c9b6aa',1,1,'galeria',3.238]]}],
 [20603,7,'-951,-128.8/-946,-128.4/2','2aq',{tone:'#eddbb6',finish:'sillar',trim:'#d0bfa5',upper:[[.514,1.878,'sol']],
   rails:[[.493,4.52,.724,'forja',metal,1,1,[.249,.339,.611,.781]]],terrace:[[.503,4.678,.12,metal]]}],
 [20606,1,'-946,-128.4/-941.9,-128/3','2aq',{tone:'#e0ebdf',trim:white,belt:chalk,teja:true,
   ground:[[.4,1.811,'portal',.09,2.613],[.841,1.07,'media',.548,1.979,white,chalk]],upper:[[.411,1.483,'nogal']],
   rails:[[.449,3.21,.442,'forja',brass]],friezes:[[.449,3.18,3.059,.129,'flor']]}],
 [20607,1,'-941.9,-128/-938.2,-127.7/2','2as',{...plain,ground:[[.5,2.016,'arco',.041,2.742]],brow:'#604537',frame:'#805844',
   upper:[[.503,1.249,'nogal',.146,2.233]],rails:[[.5,2.524,.502,'forja',copper]],slab:'#634535'}],
 [20607,2,'-938.2,-127.7/-935.5,-127.5/2','2as',{...plain,ground:[barred(.523,1.086)],upper:[],plain:true}],
 [20609,3,'-934.9,-127.5/-931.9,-127.2/2','2as',{...silver,tone:'#bda98f',ground:[barred(.487,1.559)],upper:[[.507,1.835,'sol']],pipes:[.902]}],
 [20609,4,'-931.9,-127.2/-928.7,-127/2','2as',{...silver,tone:'#baa893',ground:[[.512,1.32,'carbon',.097,2.588]],upper:[[.503,1.093,'lacado',.105,2.084]],
   brow:chalk,rails:[[.498,2.867,.43,'forja',metal]]}],
 [20611,1,'-928.3,-127/-923.8,-126.6/2','2as',{...plain,ground:[[.26,1.027,'media',.486,2.392,cream,metal],[.668,1.446,'portal',.08,2.441]],
   upper:[[.688,1.103,'sol',.106,2.166]],rails:[[.69,1.986,.388,'barras',metal]],brow:chalk,pipes:[.11],
   friezes:[[.244,.24,5.903,.24,'cuatro'],[.544,.24,5.903,.24,'cuatro']]}],
 // Projecting slab over the old Beer Up sign. The base belongs to the
 // later shop. Retain the suspended volume so the covered passage is clear.
 [21373,4,'-932.4,-133.9/-937.8,-134.3/4','2ar',{...alabaster,ground:[[.493,2.185,'galeria',.816,2.5]],upper:[[.478,2.1,'media']],strips:[[.938,.61,'#d7bc91','ladrillo',0,4]]}],
 [20601,2,'-967.5,-130.8/-956.1,-129.9/5','2aq',{tone:'#a86d56',trim:cream,belt:chalk,finish:'ladrillo',
   upper:[[.147,1.655,'cerrada',.721,2.21],[.379,1.725,'media'],[.656,1.77,'vidrio'],[.881,1.552,'media']],
   rails:[[.644,2.584,.894,'barras',white]],patches:[3.099,6.237,9.349,12.455].map(y=>[.5,11.432,y,.399,'#f1e5d6'])}],
 // The amber house, the floral strips, the grey and the pub sign are
 // separate properties. Preserve the 7 address and site in the directory.
 [20580,4,'-953.5,-83.3/-957.1,-83.7/1','2ba',{...plaster,ground:[],dado:['#e0d1b3',.48,'piedra']}],
 [20644,1,'-944.9,-82.6/-953.5,-83.3/2','2ba',{tone:'#edca82',trim:chalk,frame:chalk,surround:chalk,teja:true,belt:chalk,brow:chalk,
   ground:[barred(.16,1.214),[.501,2.259,'arco',.087,2.754],barred(.845,1.212)],
   upper:[.16,.5,.844].map(t=>[t,1.138,'lacado',.095,2.158,'#c7c0ad']),
   rails:[[.167,1.825,.478,'forja'],[.5,2.422,.614,'forja'],[.842,1.815,.496,'forja']],
   brackets:brace([.092,.236,.396,.601,.779,.913]),pipes:[.051],
   friezes:[.159,.495,.846].map(t=>[t,.252,5.992,.248,'cuatro']),ledges:[[.5,8.62,5.798,.076,.124,cream]]}],
 [20643,4,'-939.6,-82.1/-944.9,-82.6/3','2az',{tone:'#fffcf4',trim:'#774c37',frame:'#7c5642',belt:chalk,brow:'#674532',teja:true,
   ground:[[.261,1.282,'portal',.082,2.603],[.721,1.194,'lacado',.448,2.399,cream,grey]],
   rows:[[shutter(.266),shutter(.726)],upperPair],friezes:[[.05,.41,-.047,9.626,'flor'],[.951,.401,-.057,9.56,'flor'],[.501,.377,6.257,3.31,'flor']],
   slab:chalk,rails:[[.49,4.798,.504,'forja',copper,1,1],[.262,1.365,.254,'forja',copper,2,2],[.729,1.362,.247,'forja',copper,2,2]],
   brackets:brace([.087,.371,.623,.911],copper),pipes:[.986]}],
 [20640,3,'-934.3,-81.7/-939.6,-82.1/3','2az',{...silver,tone:'#bcae9e',rows:[[[.257,1.193,'cerrada',.121,2.232],[.735,1.185,'cerrada',.125,2.243]],upperPair],
   rails:[[.499,4.706,.56,'forja',metal,1,1],[.261,1.255,.208,'barras',metal,2,2],[.73,1.269,.207,'barras',metal,2,2]],
   friezes:[[.492,4.962,3.044,.126,'flor'],[.496,5.212,6.224,.119,'flor'],...[.126,.387,.611,.868].map(t=>[t,.101,3.299,2.467,'flor'])],
   patches:[4.419,5.229,6.091,7.049,7.939,8.749].map(y=>[.5,5.293,y,.029,chalk]),brackets:brace([.109,.366,.632,.893])}],
 [20637,4,'-928.9,-81.2/-934.3,-81.7/3','2ay',{...silver,tone:'#b59e85',ground:[[.251,1.792,'carbon',.095,2.736,cream,'tijera'],barred(.699,1.37,chalk)],
   rows:[[[.267,1.359,'nogal',.102,2.104],[.729,1.316,'nogal',.111,2.141]],upperPair],
   brow:white,rails:[[.499,5.063,.639,'forja',black,1,1],[.256,1.352,.204,'barras',metal,2,2],[.726,1.315,.205,'barras',metal,2,2]],
   brackets:brace([.062,.45,.877]),sign:[.51,4.164,4.17,.799,'letras',.719],
   patches:[.747,1.494,2.24,2.991,6.414].map(y=>[.5,5.352,y,.042,chalk])}],
 [20633,2,'-920.8,-80.5/-928.9,-81.2/2','2ay',{...plaster,ground:[barred(.204,1.636),[.688,2.747,'persiana',.028,2.327,'#c3baae']],
   upper:[[.21,1.987,'cerrada'],[.719,1.964,'sol']],pipes:[.05],friezes:[[.171,.224,5.986,.216,'cuatro']]}],
 [20626,17,'-911.9,-79.7/-915.7,-80/3','2ax',{...grain,tone:'#ab7659',ground:[[.372,2.603,'liston',.062,2.362,'#a5a9a9'],[.858,.842,'portal',.078,2.439,cream,metal]],
   dado:['#b9a58f',3.157,'sillar'],boxes:[[.497,3.479,.47,'#bd8368',1,2,'media',2.93,'#ad7558']],pipes:[.968]}],
 [20624,9,'-907.5,-79.3/-911.8,-79.6/2','2ax',{...ceramic,upper:[],boxes:[[.587,3.411,.87,'#e1cba5',1,1,'sol',3.272]],eave:.932,teja:true}],
 [20624,8,'-906.6,-87.8/-907.5,-79.3/2','2av',{...ceramic,ground:[],dado:['#f5f2ee',3.241],
   upper:[[.181,1.506,'media'],[.581,1.413,'sol'],[.801,1.251,'cerrada']],strips:[[.398,.431,'#bdae82','ladrillo']],
   patches:[.369,.468,.551,.759].map(t=>[t,.502,2.422,.344,'#897866','lamas']),ledges:[[.5,8.531,3.196,.175,.458]]}],
 [20624,7,'-905.4,-99/-906.6,-87.8/2','2av',{...ceramic,upper:[[.117,1.359,'cerrada'],[.32,1.574,'media'],[.623,1.604,'sol'],[.892,1.433,'carbon']]}],
 [19890,1,'-929,-73/-923.4,-72.5/3','2bc',{...ochre,upper:[[.485,2.956,'media']],rails:[[.501,3.686,.561,'forja',black,1,1,[.14,.695,.811]],[.497,3.696,.483,'forja',metal,2,2]]}],
 [19895,8,'-923.4,-72.5/-918.8,-72.2/2','2bc',{...plain,ground:[[.28,1.32,'portal',.09,2.67],barred(.724)],
   upper:[[.263,1.132,'nogal',.091,2.163],[.732,1.084,'sol',.149,2.191]],rails:[[.505,3.888,.377,'barras',metal]],brow:white,dado:['#b69279',.922,'sillar']}],
 [19898,4,'-913.4,-71.7/-907.2,-71.2/3','2aw',{...ceramic,upper:pair}],
 [19898,5,'-907.2,-71.2/-907.9,-64.1/3','2aw',{...ceramic,ground:[[.19,1.132,'portal',.109,2.377],[.646,3.384,'persiana',.051,2.568,'#918b82']],upper:pair}],
 [19898,6,'-907.9,-64.1/-908.1,-61.2/3','2aw',{...ceramic,upper:[[.467,1.336,'sol']],ground:[[.472,2.262,'vitrinas',.056,2.424]]}],
 [19900,3,'-908.1,-61.2/-908.4,-57.9/2','2aw',{...ceramic,tone:'#c4a785',upper:[[.504,1.698,'sol']],ground:[[.51,2.351,'vitrinas',.049,2.558]],dado:['#d4d0c8',3.222]}],
 [19902,6,'-908.4,-57.9/-908.8,-53.8/1','2aw',{tone:'#d6c1a8',trim:'#c5a58b',plain:true,cap:['ático',0,1.844,'#c9b59c'],
   patches:[[.5,4.129,3.524,1.82,'#e0c9b6','piedra']]}],
 [19902,7,'-908.8,-53.8/-909.1,-50.1/1','2aw',{tone:'#d1ba98',trim:'#cbb598',finish:'piedra',ground:[[.408,1.458,'arco',.109,2.621,'#e1ba91']]}],
 // Chornet. The projecting volumes have no door at street level.
 [19751,2,'-971.3,-19.4/-963.6,-18.7/4','2bd',{tone:'#f9eddb',trim:chalk,frame:'#f3ede1',belt:chalk,
   ground:[[.212,2.4,'carbon',.172,2.491],[.512,1.26,'media',.831,2.45],[.868,1.36,'cerrada',.797,2.46]],
   upper:[[.212,2.411,'carbon',.194,2.462],[.512,1.27,'cerrada',.816,2.45],[.868,1.357,'media',.81,2.461]],
   strips:[.039,.396,.7,.971].map(t=>[t,.393,'#b45f46','ladrillo',0,4]),rails:[[.211,2.453,.201,'barras',metal,0,3]]}],
 [19749,4,'-975.5,-18.7/-956.4,-17.1/5','2bd',{...plain,teja:false,belt:chalk,frame:cream,
   upper:[[.097,1.496,'media'],[.286,1.33,'cerrada'],[.839,1.33,'media'],[.944,1.08,'sol']],
   strips:[.018,.162,.395,.768,.892,.989].map(t=>[t,.308,'#ab5943','ladrillo']),rails:[[.289,2.079,.174,'barras',black]]}],
 [19747,2,'-981.8,-20.3/-975.4,-19.7/4','2bd',{...ceramic,tone:'#d79669',trim:'#f4d8b8',strips:[[.5,5.532,'#fff6df']],
   upper:[[.231,1.417,'cerrada'],[.525,1.336,'media'],[.818,1.228,'media']],guard:.319,
   rails:[[.231,1.624,.133,'barras',metal],[.53,1.415,.136,'barras',metal],[.812,1.307,.136,'barras',metal]]}],
 [19859,20,'-966,-28.2/-974.7,-29/4','2be',{...modern,ground:[[.337,4.663,'persiana',.043,2.619,'#444341'],[.718,1.357,'media',.901,2.279,white,metal],[.911,1.214,'carbon',.032,2.566]],
   upper:[[.214,2.681,'media'],[.68,4.638,'galeria',.721,2.306,'#b3b0ae']],strips:[[.69,5.289,'#b2b2aa']],
   rails:[[.191,3.257,.649,'mate',white]]}],
 [19859,19,'-960.4,-27.7/-966,-28.2/4','2be',{...modern,upper:[]}],
 [19862,1,'-960.6,-27/-966,-27.5/3','2be',{...modern,ground:[[.164,1.151,'media',.236,2.438],[.49,1.31,'cerrada',.165,2.438],[.819,1.08,'media',.106,2.438]],
   upper:[[.157,1.186,'cerrada'],[.49,1.349,'media'],[.823,1.091,'vidrio']],rails:[[.5,5.315,.264,'mate',white,0,2]]}],
 [19918,1,'-949.4,-26.7/-958.4,-27.5/2','2bf',{...grain,tone:'#cc8050',trim:cream,frame:cream,
   upper:[[.254,3.168,'cerrada',.55,2.484],[.751,3.199,'sol',.548,2.507]],
   rails:[[.254,3.647,.182,'barras',black],[.751,3.689,.184,'barras',black]],guard:.658,
   shades:[[.254,3.421,.72,'#34825a',1,1,17],[.751,3.361,.421,'#297b51',1,1,17]],cap:['barras',5,.839,metal]}],
 [19914,13,'-943.3,-26.1/-949.4,-26.7/2','2bg',{...plaster,slab:'#f3d9b8',bows:[[.32,3.72,.872,.423,'oriel']],upper:[[.795,1.562,'media']],
   rails:[[.805,2.288,.811,'barras',cream,1,1,[.347,.76]]]}],
 [19913,10,'-937.1,-25.6/-943.3,-26.1/2','2bg',{...silver,tone:'#a69c90',finish:'piedra',dado:['#a37963',3.152,'piedra'],
   ground:[[.283,2.412,'persiana',.046,2.553,'#626974'],[.784,1.463,'portal',.077,2.585]],upper:[[.274,1.466,'sol'],[.767,1.486,'media']],
   rails:[[.269,1.953,.289,'barras',chalk],[.77,1.982,.282,'barras',chalk]],pipes:[.939]}],
 [19909,2,'-932.9,-25.2/-937.1,-25.6/2','2bi',{...ochre,tone:'#e3ae63',ground:[[.258,1.312,'portal',.06,2.591],barred(.744,1.368)],upper:[[.526,2.958,'lamas',.122,2.51,'#855537']],
   rails:[[.498,3.918,.751,'baranda',copper]],cap:['celosia',3,.617,'#ba5737']}],
 [19908,3,'-928.8,-24.8/-932.9,-25.2/2','2bi',{...plain,dado:['#ceccc4',.776,'sillar'],ground:[barred(.299,1.499),[.774,1.147,'carbon',.079,2.639]],
   upper:[[.509,1.359,'vidrio',.132,2.503]],rails:[[.517,2.342,.199,'mate',white]],pipes:[.077]}],
 [19907,3,'-924.7,-24.5/-928.8,-24.8/2','2bi',{...plain,tone:'#f9e4ca',upper:[[.54,1.996,'sol']],rails:[[.523,2.205,.228,'baranda',chalk]],
   ledges:[[.522,2.711,5.697,.113,.543,'#aa4e2e']],shades:[[.526,2.62,.871,white]]}],
 [19905,8,'-919.7,-24/-924.7,-24.5/2','2bj',{...plaster,tone:'#faf0dc',upper:[[.506,1.619,'media',.917,2.599]],pipes:[.911]}],
 [19903,9,'-911.5,-23.3/-919.7,-24/3','2bj',{...modern,tone:'#b4aaa4',frame:cream,rows:[
   [[.176,1.512,'sol'],[.655,4.682,'lamas',.119,2.633,'#915931']],
   [[.174,1.548,'media'],[.562,1.992,'media'],[.844,1.494,'cerrada']]],
   rails:[[.656,5.442,.793,'barras',chalk]],slab:chalk}],
 [19763,3,'-940.1,-15.7/-921.8,-14.2/4','2bh',{...grain,trim:cream,tone:'#b2543a',
   upper:[[.763,1.665,'sol'],[.907,1.498,'media']],boxes:[[.187,6.521,.654,'#b35641',1,3,'galeria',5.802,'#ac523c'],[.52,5.531,.666,'#ae5139',1,3,'galeria',5.092,'#a04a37']],
   strips:[[.822,6.083,'#b96549','ladrillo']]}],
 [20519,1,'-904,-22.8/-903,-32.9/3','2bk',{...ochre,tone:'#d9b766',dado:['#987553',1.359,'sillar'],ground:[barred(.285,1.652),barred(.722,1.661)],rows:[pair,[]]}],
 [19814,1,'-904.1,-10.5/-901.5,-12.7/3','2bk',{tone:'#b7ccad',trim:chalk,belt:chalk,frame:chalk,ground:[[.514,1.333,'media',.726,2.396,white,metal]],
   upper:[[.503,1.522,'media']],rails:[[.5,3.293,.49,'barras',black]]}]
]
