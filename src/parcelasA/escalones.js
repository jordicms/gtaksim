// Sant Tomàs, Metge Segarra, el Trinquet and the side facing Correus.
// The opposite frontage of a deep parcel may belong to a separate house.
const chalk='#fffaf1',cream='#eee3c7',dark='#292933',white='#ffffff',rust='#a84835'
const pale='#f6edd6',iron='#363335',steel='#8c9dad'
const rear={tone:pale,trim:pale,plain:true,ground:[],upper:[]}
const vanes=(t,w,c)=>[t,w,'carbon',.861,2.4,white,c]
const flat=(t,w)=>[t,w,'galeria',.18,2.53]
const apertures=[.392,.577,.767]
export const escalones=[
 [20659,12,'-985.5,-202.9/-986.2,-194.2/2','1bz',{tone:'#c7bd89',trim:chalk,frame:chalk,piers:[.019,.981],dentils:29,
   upper:[[.157,1.514,'media',.84,2.235],[.846,1.558,'cerrada',.84,2.235]],
   boxes:[[.495,2.95,.415,'#dad0a6',1,1,'galeria',2.55]],arcadeCap:[2,.811,.269,.391,chalk,rust]}],
 [21280,4,'-970.5,-183.3/-970.1,-189.1/3','1ca',{tone:'#d6c4a4',trim:'#ded7c3',belt:'#a58f73',teja:true,
   ground:[[.229,1.092,'carbon',.026,2.539,white,iron],[.625,1.932,'nogal',.056,2.616]],dado:['#aba8a0',2.953,'sillar'],
   upper:[[.633,1.375,'mallorquin',.127,2.391]],rails:[[.635,1.632,.234,'forja',iron]],pipes:[.048]}],
 // Unlike the bank windows on the main street the lower wall is blind.
 [21488,1,'-994.9,-270.1/-999,-270.3/2','1by',{...rear,trim:'#fff8e9',ledges:[[.5,4.099,3.291,.114,.072,pale]],piers:[.961]}],
 [21488,2,'-999,-270.3/-998.2,-278.9/2','1bx',{...rear,tone:'#ece1ca',teja:true,ledges:[[.483,8.231,3.221,.133,.137,chalk]]}],
 [21487,0,'-998.2,-278.9/-997.8,-283.7/3','1ch',{tone:'#f1eee0',trim:'#f9f4e3',plain:true,dentils:11,
   ground:[vanes(.69,1.083,iron)],rows:[[[.304,1.011,'carbon'],[.69,1.098,'carbon']],[]],
   ledges:[[.5,4.817,6.426,.125,.195,chalk]]}],
 // Shopfront returns around a corner. The commerce and its GPS entrance
 // remain on the short front. No second establishment on the long side.
 [21811,1,'-937.3,-330/-956.5,-329.2/2','1cb',{tone:'#e2cc9c',trim:chalk,screen:[1,.518],dado:['#858480',3.044,'sillar'],displays:[[2,'#ede7ba','#88ac87'],[3,'#c8d598','#5b8166'],[4,'#cce2d7','#619aa8'],[5,'#dfacc0','#9c436c']],
   ground:[.083,.217,.351,.486,.62,.753].map(t=>[t,2.326,'vitrinas',.165,2.461]).concat(
     [[.847,1.158,'nogal',.015,2.432],[.941,1.556,'vitrinas',.221,2.416]]),
   upper:[[.221,1.697,'galeria',.299,2.47],[.394,1.256,'cerrada'],[.546,1.285,'media'],[.711,1.467,'cerrada'],flat(.904,2.343)],
   ledges:[[.5,19.147,3,.219,.554,cream],[.293,11.157,2.414,.527,.133,'#94beb6']],
   boxes:[[.079,3.002,.437,'#e1d1b3',1,2,'galeria',2.817]],rails:[[.221,2.127,.635,'baranda',white],[.914,3.251,.663,'barras',chalk]],
   belt:'#efdebe'}],
 [21665,1,'-911.7,-347.5/-889.2,-349.2/5','1cd',{tone:'#b86347',trim:steel,finish:'ladrillo',belt:steel,dado:['#a4b2c5',3.121,'sillar'],
   ground:[[.092,1.245,'vidrio',.144,2.71],[.183,1.236,'carbon',.076,2.582],[.252,.813,'carbon',1.597,2.258],
     ...apertures.map(t=>[t,3.374,'carbon',1.917,2.458])],
   upper:[[.171,1.319,'media'],[.334,1.469,'cerrada'],[.558,1.276,'media'],[.881,1.812,'media',.157,2.337]],
   strips:[[.17,1.462,'#e5e3dd'],[.336,1.584,'#e7dfd7'],[.56,1.37,'#efe7dc'],[.88,2.207,'#f3eddf']],
   patches:[[.5,22.545,-.284,1.034,'#504d50','sillar']],ledges:[[.5,22.517,2.978,.345,.359,'#465866']],
   rails:[[.888,2.923,.671,'barras','#8593ad']]}]
]
