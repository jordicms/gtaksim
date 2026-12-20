// Sant Tomàs, starting at the crossing with Els Dolors and going south.
// Keep the original decorated bases. All references are in fuentes.md.
const milk='#fcfaf2',sand='#f1d9ab',iron='#2f2c2d',oak='#73513c',grey='#73685f',ice='#d4e4ea'
const stone='#c6a69a',clay='#b87955',red='#aa6041'
const clear={tone:milk,trim:milk,teja:true}
const apricot={tone:'#e5b68f',trim:milk,teja:true,frame:milk}
const shutter=[[.502,1.411,'sol']]
const alabaster={tone:'#d9d4cd',trim:'#ebeae3',slab:'#f3ede6',belt:'#a99e98',ground:[]}
const sideGlass={...alabaster,upper:[[.513,1.413,'media']],rails:[[.5,2.035,.684,'mate',ice]]}
const outside={tone:'#ab7457',trim:'#eed3ad',belt:'#f7e9d4',finish:'ladrillo',slab:'#f0dcc1'}
const flagClay='#e88a4e'
const canada={tone:'#bf8562',trim:'#b97857',belt:'#a7664a',finish:'ladrillo',teja:true}
const symple={tone:'#965945',trim:'#f1e4ce',belt:'#f2e6d7',finish:'ladrillo'}
const asoko={tone:'#9d6049',trim:'#f1e5d0',finish:'ladrillo',slab:'#fae9cd',belt:'#f7e6cc',teja:true}
const charcoal='#575757',archGrey='#85878b'
const two={tone:milk,trim:'#e3dbc6',teja:true,belt:'#d9d1c5'}
const front=[.218,.782]
const blue='#73939a'
const gold='#dfc898'
const grilled=(x,c,h=2.216)=>[x,1.23,'lacado',.65,h,milk,c]
const saffron={tone:'#f6deb1',trim:milk,belt:milk,teja:true}
const cool={tone:'#f3f0e9',trim:milk,slab:milk,frame:'#d5d4ce'}
const slim=(x,c)=>[x,1.572,.322,'barras',c]
const gallery={tone:'#e5ded2',trim:milk,slab:'#e8e3d6',upper:[]}
const blind={tone:milk,trim:milk,plain:true,ground:[],upper:[]}
export const tomas=[
 // The low mallorquina and the two ends of the bank carry across Z=-180.
 [20669,5,'-987.2,-182.5/-987.5,-178.5/2','2y',{tone:'#f6e2bb',trim:'#dfc697',upper:[[.495,1.536,'mallorquina',.05,2.321,'#625442']],
   rails:[[.495,2.77,.423,'barras']],terrace:[[.503,3.911,.21,iron]],pipes:[.072]}],
 [20679,2,'-987.5,-178.5/-988.9,-162.3/4','2y',{tone:'#f4e3bf',trim:milk,belt:'#e1d3be',frame:milk,teja:true,
   upper:[.101,.362,.633,.898].map((t,j)=>[t,j===0?1.687:1.824,j===2?'cerrada':'carbon',.159,2.399]),
   bows:[.101,.362,.633,.898].map(t=>[t,2.16,.671,.342,'corte']),eave:.473}],
 [21278,0,'-970.9,-177.2/-970.5,-183.3/4','2z',{...clear,trim:'#f4efdf',slab:'#d5c8b7',
   rows:[[[.407,1.095,'carbon'],[.678,1.718,'sol']],[[.506,3.339,'media']],[[.475,2.477,'vidrio']]],
   rails:[[.548,4.217,.843,'mate','#bed3dc',1,1],[.507,3.647,.809,'mate',ice,2,2],[.469,2.877,.732,'mate',ice,3,3]]}],
 [21275,1,'-971.2,-171.9/-970.9,-176.6/5','2z',{tone:'#c69b6b',finish:'ladrillo',trim:'#bb885a',slab:'#bf9365',upper:[[.51,2.223,'vidrio']],
   bows:[[.5,3.788,1.139,.575,'ladrillo',1,4,milk]],eave:.15}],
 [21275,2,'-970.9,-176.6/-970.9,-177.2/5','2z',{tone:'#bf9268',finish:'ladrillo',ground:[],upper:[],plain:true}],
 [21271,0,'-971.6,-165.5/-971.3,-171.5/2','2z',{...clear,dado:['#c6b59b',.759],ground:[[.198,1.28,'portal',.077,2.427],[.716,2.462,'persiana',.077,2.442,'#594e4b']],
   upper:[[.354,1.119,'lacado'],[.737,1.159,'nogal',.91,2.423]],rails:[[.357,2.151,.477,'barras']],pipes:[.933]}],
 [20685,10,'-988.9,-162.3/-989.6,-154.2/3','2aa',{...clear,dado:[stone,.831,'piedra'],trim:stone,piers:[.036,.324,.689,.961],
   ground:[grilled(.166,iron,1.984),[.501,1.771,'portal',.11,2.763],grilled(.841,iron,1.984)],
   rows:[[[.162,1.113,'sol',.91,2.146],[.504,1.384,'lacado'],[.837,1.132,'nogal',.89,2.182]],[[.182,.923,'carbon',.171,1.101],[.817,.941,'media',.181,1.101]]],
   bows:[[.51,2.701,.482,.069,'arco',1,1]],slab:'#cc9277',patches:[[.5,7.99,8.477,.293,'#c59882','calado']],dentils:12}],
 [20689,2,'-989.6,-154.2/-989.7,-153.6/4','2aa',alabaster],[20689,3,'-989.7,-153.6/-989.9,-151.3/4','2aa',{...sideGlass,ground:[[.509,1.981,'persiana',.069,2.477,'#807870']]}],
 [20689,4,'-989.9,-151.3/-990.1,-149.2/4','2aa',{...alabaster,tone:'#c7b1a7',upper:[[.5,.57,'sol',1.159,2.286]],strips:[[.409,.35,'#73666d']],ground:[[.5,1.487,'vidrio',.109,2.357]]}],
 [20689,5,'-990.1,-149.2/-990.3,-146.8/4','2aa',{...sideGlass,ground:[[.473,2.251,'vitrinas',.476,2.479]]}],
 [20689,6,'-990.3,-146.8/-990.3,-146.2/4','2aa',alabaster],
 [21268,0,'-972.1,-158.4/-971.6,-165.5/3','2ab',{...saffron,tone:'#e7d09e',upper:[[.222,.842,'carbon',.806,1.894],[.739,1.051,'nogal',.678,2.022]],pipes:[.965]}],
 // Two houses with a common eave. The first is a storey too low in BU.
 [21266,0,'-972.6,-151.8/-972.1,-158.4/2','2ab',{...clear,storeys:[3,9.7],frame:'#e3dbcf',dado:['#d4c8ae',.73,'sillar'],
   ground:[[.29,1.342,'lacado',.819,2.218,milk,iron],[.792,1.678,'portal',.067,2.657]],
   rows:[[[.318,1.305,'lacado'],[.74,1.337,'nogal']],[[.312,.752,'carbon',.642,1.633],[.744,1.093,'lacado',.072,2.043]]],
   rails:[[.738,2.335,.535,'forja',iron,1,1],[.738,1.94,.434,'forja',iron,2,2]],pipes:[.526],eave:.518}],
 [21263,0,'-973,-144.7/-972.6,-151.8/3','2ab',{...apricot,dado:['#a2846f',.885],ground:[[.23,1.42,'portal',.063,2.513],[.682,1.923,'sol',.661,2.274,milk,iron]],
   rows:[[[.213,1.326,'nogal'],[.732,1.382,'sol']],[[.214,1.144,'nogal',.081,2.101],[.746,.74,'carbon',.576,1.683]]],
   rails:[[.216,2.271,.52,'forja',iron,1,1],[.22,1.893,.431,'forja',iron,2,2]],pipes:[.04],eave:.49}],
 [20694,2,'-989.6,-142.8/-990.3,-134.6/5','2ac',{...outside,upper:[[.252,1.986,'media',.731,2.34],[.753,1.941,'cerrada',.761,2.358]],
   patches:[3.256,6.388,9.543,12.673].map(y=>[.5,8.226,y,.32,'#f8e8d1'])}],
 [20696,2,'-989.4,-145.4/-989.6,-142.8/5','2ac',{...outside,upper:[[.453,1.593,'carbon']],rails:[[.52,2.475,1.253,'barras',iron,1,4,[.734]]],eave:1.281}],
 [20695,2,'-990.3,-134.6/-990.6,-132/5','2ac',{...outside,upper:[[.548,1.516,'media']],rails:[[.473,2.451,1.182,'barras',iron]],eave:1.218}],
 [20704,2,'-991.6,-131.4/-992.2,-124.7/2','2ac',{tone:'#dfb48b',trim:milk,brow:milk,frame:milk,teja:true,
   upper:[[.271,1.093,'lacado',.081,2.122],[.722,1.154,'nogal',.083,2.095]],rails:[[.528,5.201,.624,'barras',milk]],pipes:[.932]}],
 // La Pau. The corner wing is a suspended volume. Do not ground it.
 [21261,1,'-973.5,-138.1/-973,-144.7/5','2ad',{...canada,upper:front.map(t=>[t,1.705,'media',.436,2.433]),guard:.429,
   rails:front.map(t=>[t,1.783,.172,'barras','#655642']),flag:[.224,4.458,1.423,5.341,'canada',flagClay],piers:[.022,.5,.978]}],
 [21261,0,'-957.9,-136.8/-973.5,-138.1/5','2ev',{...canada,
   ground:[.205,.505,.797].map(t=>[t,3.346,'vidrio',.103,2.911]),
   dado:[milk,3.087,'cuadro'],crosses:[.205,.505,.797].map(t=>[t,3.343,1.816,.976,'#242329',.127,milk]),
   ledges:[[.5,15.596,.365,.122,.066,iron],[.5,15.596,1.581,.119,.074,iron],[.5,15.611,3.046,.237,.45,iron]],
   numbers:[[.356,1.872,'VINUP',.165,milk,'#191a1c',-.139]],
   upper:[[.114,1.562,'media',.41,2.438],[.356,.826,'carbon'],[.526,.777,'carbon'],[.716,1.617,'sol',.405,2.411],[.903,1.512,'media',.392,2.405]],
   strips:[.018,.24,.619,.81,.986].map(t=>[t,.196,'#c28d69']),guard:.433,rails:[.114,.716,.903].map(t=>[t,1.673,.155,'barras','#605544']),flag:[.057,4.121,.857,2.977,'canada',flagClay]}],
 [20593,0,'-974.9,-121.7/-974.3,-130.6/5','2ad',{...symple,ground:[[.187,1.603,'cerrada',.729,2.42],[.504,1.794,'media',.677,2.397],[.829,1.651,'vidrio',.664,2.341]],
   upper:[[.181,1.712,'cerrada',.739,2.403],[.507,1.79,'vidrio',.682,2.413],[.825,1.624,'media',.711,2.407]],
   patches:[.045,3.169,6.364,9.523,12.679].map(y=>[.5,8.922,y,.546,'#f8ede1'])}],
 [20595,0,'-975.1,-119.5/-974.9,-121.7/5','2ad',{...symple,ground:[[.477,1.384,'carbon',.121,2.339]],upper:[[.47,1.485,'media']],rails:[[.501,2.181,.578,'barras',milk,0,4]]}],
 [20592,1,'-975.3,-116.8/-975.1,-119.5/5','2di',{...symple,ground:[[.513,1.551,'media',.714,2.411]],upper:[[.485,1.556,'vidrio',.729,2.344]],
   patches:[.045,3.169,6.364,9.523,12.679].map(y=>[.5,2.704,y,.546,'#f8ede1'])}],
 [20705,6,'-992.3,-123.8/-992.7,-119/2','2ae',{...cool,frame:archGrey,trim:archGrey,brow:archGrey,wave:true,piers:[.031,.936],
   upper:[[.242,1.063,'vidrio',.024,2.16],[.73,1.066,'nogal',.064,2.141]],rails:[[.49,4.092,.516,'calado',milk]],belt:milk,slab:milk}],
 [20705,7,'-992.7,-119/-992.8,-117.9/2','2ae',{...blind,trim:archGrey,cap:['ático',0,.524,milk]}],
 [20022,4,'-995.1,-111.4/-993.5,-109.5/4','2ae',{...asoko,ground:[[.519,1.825,'vitrinas',.036,2.722]],dado:['#27262b',3.067],
   upper:[[.481,1.349,'carbon',.739,2.243]],patches:[3.109,6.266,9.419,12.57].map(y=>[.5,2.479,y,.27,'#fcecd1'])}],
 [20022,5,'-993.5,-109.5/-993.9,-105/4','2ae',{...asoko,storeys:[5,15.8],upper:[[.281,1.588,'carbon'],[.759,1.265,'vidrio']],
   rails:[[.501,4.494,1.229,'barras',iron]],ledges:[3.25,6.412,9.554,12.706].flatMap(y=>[[.201,1.821,y,.875,1.233,'#a4624c'],[.917,.703,y,.795,1.235,'#a36044']]),eave:1.242}],
 [20024,2,'-993.9,-105/-994.3,-100.4/3','2ag',{...two,tone:'#c1b6a5',frame:milk,brow:milk,upper:[[.533,1.519,'nogal']],rails:[[.537,2.7,.358,'forja',iron]]}],
 [20028,2,'-994.3,-100.4/-994.6,-96/3','2ag',{...two,frame:'#dedad5',upper:[[.269,1.018,'carbon'],[.742,1.1,'media']],rails:[[.49,3.579,.468,'barras',grey]]}],
 [20031,2,'-994.6,-96/-995.2,-89.2/2','2ah',{...two,trim:'#a2acb0',frame:'#b6bfc1',upper:[[.221,1.193,'media'],[.672,1.26,'cerrada']],
   rails:[[.485,5.65,.438,'forja','#739095']],pipes:[.067]}],
 [20585,0,'-975.9,-96.9/-975.5,-102.6/2','2af',{...clear,upper:[[.251,1.336,'nogal'],[.721,1.254,'lacado']],rails:[[.248,2.187,.476,'forja'],[.73,2.207,.414,'forja']],dentils:18}],
 [20582,1,'-976.3,-91.2/-975.9,-96.9/3','2af',{...two,frame:'#dedaca',upper:[[.221,1.116,'nogal'],[.717,1.227,'lacado']],
   rails:[[.224,1.741,.234,'forja',grey],[.715,2.351,.53,'forja',grey]],dentils:13}],
 [20581,1,'-976.7,-85.4/-976.3,-91.2/2','2af',{...two,tone:'#e4dec6',ground:[[.236,1.53,'portal',.12,2.699],[.675,1.265,'media',.634,2.19,milk,iron]],
   upper:[[.487,1.223,'nogal']],bows:[[.52,2.683,.69,.274,'curva']],pipes:[.883]}],
 [20581,0,'-961.5,-84.1/-976.7,-85.4/2','2ai',{...two,tone:'#efe2c9',ground:[[.419,1.294,'lacado',1.251,2.28,milk,grey]],upper:[],dado:['#d4c5a6',.639,'piedra']}],
 [20035,4,'-995.2,-89.2/-995.8,-82.2/3','2ah',{...clear,tone:'#d2c8b9',trim:milk,ground:[[.281,1.312,'lacado',.199,2.644,milk,iron],[.688,1.996,'arco',.049,2.747,'#d7c6b5']],
   dado:['#d8d1bd',.565,'sillar'],upper:[[.266,1.25,'nogal'],[.7,1.391,'lacado']],rails:[[.473,5.016,.512,'barras',iron]],pipes:[.064]}],
 [20038,2,'-995.8,-82.2/-996.3,-75.4/3','2ah',{...two,tone:'#f0e8d5',dado:['#cea498',.696,'piedra'],ground:[[.307,1.284,'lacado',.335,2.396,milk,iron],[.709,1.944,'arco',.039,2.638,'#b8aa9d']],
   upper:[[.272,1.231,'lacado'],[.699,1.262,'lacado']],rails:[[.269,1.542,.249,'barras'],[.69,1.712,.289,'barras']],pipes:[.499]}],
 [19878,0,'-977.5,-71/-977,-77.4/2','2ai',{...clear,frame:blue,trim:blue,slab:blue,upper:[[.291,1.143,'nogal'],[.722,1.138,'nogal']],
   rails:[[.51,5.433,.781,'forja','#829493']],brackets:[.129,.509,.888].map(t=>[t,3.26,.732,blue]),
   ledges:[[.5,6.41,5.931,.097,.192,blue]],piers:[.028,.965]}],
 [19876,0,'-978,-65/-977.5,-71/2','2ai',{...saffron,ground:[[.314,1.384,'portal',.127,2.601],[.72,1.523,'media',.721,2.431,milk,iron]],
   upper:[[.289,1.209,'sol'],[.714,1.33,'nogal']],rails:[slim(.287,grey),slim(.716,grey)],dentils:15,piers:[.064,.93]}],
 [20046,2,'-996.9,-69.2/-997.3,-64.1/2','2aj',{tone:'#47434a',trim:milk,boxes:[[.5,5.039,.439,'#333136',1,1,'vitrinas',4.721]],teja:true}],
 [20048,2,'-997.3,-64.1/-997.7,-58.6/2','2aj',{...two,upper:shutter,rails:[[.5,3.368,.31,'barras',oak]],pipes:[.921]}],
 [20056,2,'-998.2,-53/-998.6,-47.9/2','2aj',{...clear,ground:[[.324,1.367,'portal',.091,2.711],[.711,1.771,'media',.868,2.346,milk,iron]],boxes:[[.471,4.47,.582,'#edeae1',1,1,'media',4.053]]}],
 [19873,0,'-978.4,-59.4/-978,-65/3','2ak',{tone:'#61452e',trim:'#584333',finish:'liston',upper:[],fins:[.016,.982,24,3.353,6.294,.346,'#986d46']}],
 [19869,0,'-979.3,-47.2/-978.8,-53.1/5','2ak',{tone:'#647552',trim:'#f1e5bf',frame:'#f5ebc7',belt:'#f0e4b8',piers:[.051,.927],
   upper:[[.251,1.341,'nogal',.762,2.21],[.702,1.591,'nogal']],rails:[[.704,2.239,.516,'forja',iron,1,1],[.256,1.972,.528,'forja',iron,2,4],[.741,1.83,.311,'forja',iron,2,4]],
   cap:['calado',3,.733]}],
 [19866,0,'-979.7,-41.2/-979.3,-47.2/2','2al',{tone:'#e4e6df',trim:'#c5c7bd',upper:[[.219,1.578,'carbon'],[.741,1.825,'media']],rails:[[.503,5.971,.547,'mate',ice]]}],
 [20064,3,'-999.7,-34.2/-1000.1,-29.7/2','2am',{tone:'#af3f42',trim:milk,frame:milk,upper:[[.501,1.564,'nogal']],rails:[[.501,1.656,.173,'barras']]}],
 [20069,3,'-999.1,-29.2/-999.5,-25.2/3','2am',{...gallery,boxes:[[.5,3.974,.31,'#ebe1d3',1,2,'sol',3.698]],eave:.318}],
 [20071,15,'-1000.5,-24.7/-1001,-18.8/2','2am',{...clear,tone:'#fbfbf9',trim:'#988374',eave:.482,brow:'#a99e94',
   upper:[[.697,1.071,'carbon',.189,2.15]],rails:[[.697,1.718,.509,'barras',iron]],pipes:[.971]}],
 [19747,1,'-982.3,-13.9/-981.8,-20.3/4','2an',{tone:'#d79669',trim:'#f4d8b8',belt:'#e09a74',frame:'#e4c29b',finish:'ladrillo',
   strips:[[.5,4.099,'#f3d9bd']],upper:[[.337,1.631,'media',.733,2.29],[.707,1.295,'cerrada',.791,2.233]],
   guard:.36,rails:[[.332,1.648,.177,'barras',iron],[.711,1.294,.188,'barras',iron]]}],
 [19743,1,'-982.7,-7.4/-982.7,-11.2/4','2ao',{...gallery,bows:[[.5,3.757,.532,.345,'oriel']],eave:.539}],
 [19739,9,'-982.1,-2.6/-981.8,-6.7/3','2ao',{tone:'#d4ac7d',trim:'#cca37c',finish:'ladrillo',frame:'#b48959',belt:'#c29b6d',
   rows:[[[.487,2.271,'cerrada']],[[.465,2.234,'media']]]}],
]
