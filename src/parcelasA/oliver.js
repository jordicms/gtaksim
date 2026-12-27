// The same cornice runs round the three divisions of the ochre corner,
// including the short return perpendicular to the row of garages.
const cream='#f3ecdd',white='#fffcfb',iron='#343130',ink='#30302e',slate='#343c49'
const brick='#b3654a',metal='#5d5d59',taupe='#978879',sand='#d6b38d'
const teja={tone:'#f9f4e8',trim:cream,teja:true}
const shells={tone:'#af8e64',trim:'#f6eee7',finish:'ladrillo',belt:'#f5efea'}
const gate=(x,w,c='#b9b1a2')=>[x,w,'persiana',.047,2.411,c]
const door=(x,w=1.088)=>[x,w,'portal',.077,2.424]
const glass=(x,w,metal)=>[x,w,'vidrio',.776,2.234,white,metal]
const rib='#7e4c40'
function vents(width,slots){
 const lines=[3.796,4.049,4.281,4.511,5.432].map(y=>[.5,width,y,.023,'#dfba98'])
 return {tone:'#c57860',trim:'#794635',teja:true,dado:['#e8cbb1',.696],guard:.932,
   upper:slots.map((t,i)=>[t,.869,i%2?'media':'cerrada',.116,2.307]),
   patches:lines.concat(slots.map(t=>[t,1.103,5.918,.21,'#ad6450'])),
   rails:slots.map(t=>[t,.884,.1,'chapa',white]),slab:'#894638'}
}
const green={tone:'#e0d3bd',trim:cream,frame:'#ddd6c9',belt:'#89574c'}
const pilasters=slots=>slots.map(t=>[t,1.362,'#9b9f82',null,1])
const corner={...shells,tone:'#b59470',dado:['#a2846f',.99,'sillar'],slab:white,ground:[]}
export const oliver=[
 [20866,21,'-1038.1,-235.2/-1041.5,-234.8/3','1bs',{...shells,tone:'#ab6443',dado:['#ddae59',3.229],
   ground:[glass(.193,.697),door(.711,1.244)],upper:[[.213,.995,'media'],[.727,1.143,'media']],
   strips:[[.746,1.631,'#deb05e']],rails:[[.747,1.436,.638,'barras',iron,1,1,[.161,.49,.812]],[.741,1.411,.531,'barras',iron,2,2]]}],
 [20866,20,'-1036.1,-235.4/-1038.1,-235.2/3','1bs',{tone:'#deb05e',trim:cream,ground:[door(.49,.966)],upper:[[.481,1.09,'media']],
   rails:[[.499,1.729,.723,'barras',iron,1,2,[.123,.386,.682]]]}],
 [20844,7,'-1029.7,-236.1/-1035.5,-235.5/2','1bm',{...teja,tone:'#e1dacd',dado:['#594c47',1.045,'piedra'],
   ground:[[.174,.913,'lamas',.099,2.452,'#99897e'],[.472,1.178,'media',.143,2.392,white,'#8e867c'],door(.844,.922)],
   upper:[[.163,.719,'cerrada',.553,2.263],[.476,.838,'media'],[.828,.931,'cerrada']],pipes:[.944]}],
 [20850,3,'-1023.5,-236.8/-1029.7,-236.1/2','1bm',{...teja,ground:[gate(.279,2.582,'#b68b62'),[.742,1.301,'cerrada',.236,2.291,white,iron]],
   upper:[[.299,1.323,'lacado'],[.775,.792,'carbon',1.184,2.093]],rails:[[.297,1.836,.452,'barras',iron]],eave:.387}],
 [20727,2,'-1050.8,-224.5/-1049.4,-225.8/2','1bq',{...vents(1.886,[.491]),ground:[[.484,.989,'carbon',.077,2.151,white,'tijera']]}],
 [20727,3,'-1049.4,-225.8/-1041.2,-226.3/2','1bq',{...vents(8.159,[.135,.3,.695,.848]),
   ground:[[.129,.814,'carbon',.071,2.477,white,'tijera'],[.371,2.322,'vidrio',.062,2.42,white,'tijera'],glass(.721,.97,'tijera')],
   ledges:[[.296,3.988,2.728,.372,.095,'#744331'],[.72,.929,2.729,.33,.079,'#815237']],
   pipes:[.99]}],
 [20727,4,'-1041.2,-226.3/-1037.3,-226.6/2','1br',{...vents(3.887,[.284,.662]),ground:[],ledges:[[.513,3.227,2.74,.328,.085,'#764735']]}],
 [20721,1,'-1055.9,-219.9/-1051.1,-224.2/2','1bq',{...teja,tone:'#fbfbf9',teja:false,dado:['#9b978f',.459],ground:[[.206,1.261,'carbon',.078,2.425],gate(.655,2.734,'#9b9b98')],
   boxes:[[.508,6.17,.758,'#fafaf9',1,1,'media',3.258]]}],
 [20730,1,'-1036.5,-227.7/-1031,-228.1/4','1br',{...green,ground:[door(.266,1.186),gate(.689,2.171,'#87837f')],dado:['#a09581',.817,'piedra'],
   upper:[[.239,1.081,'media'],[.748,1.086,'cerrada']],strips:pilasters([.239,.748])}],
 [20729,1,'-1031,-228.1/-1020.8,-228.8/3','1br',{...green,dado:['#998d7d',.79,'piedra'],
   ground:[[.147,.922,'cerrada',.481,2.17],gate(.396,2.405,'#756f66'),door(.631,1.07),gate(.842,2.321,'#918c88')],
   upper:[[.121,1.142,'media'],[.374,1.218,'cerrada'],[.625,1.139,'cerrada'],[.879,1.214,'media']],
   strips:pilasters([.121,.374,.625,.879]),ledges:[[.502,10.122,3.006,.119,.225,rib]]}],
 [20731,6,'-1030.5,-227.1/-1020.7,-227.8/5','1br',{...green,ground:[],rows:[[],[]],strips:pilasters([.146,.382,.629,.873]),
   upper:[[.146,1.188,'cerrada'],[.382,1.166,'media'],[.629,1.217,'media'],[.873,1.157,'cerrada']]}],
 [20734,2,'-1019.9,-227.9/-1014.7,-228.2/3','1bn',{tone:'#6f665d',trim:'#5f564e',finish:'pelado',dado:['#665d55',.62],
   ground:[[.142,.907,'carbon',.091,2.346,white,iron],gate(.611,2.869,'#909397')],upper:[[.597,2.746,'galeria',.041,2.426]],
   strips:[[.587,3.173,'#614a36']],rails:[[.587,3.132,.294,'barras',ink,1,1,[.73,.936]],[.587,3.151,.276,'barras',iron,2,2]],
   ledges:[[.586,3.144,3.212,.327,.267,'#e5c688'],[.586,3.144,6.451,.324,.267,'#d9b677']],pipes:[.049]}],
 [20750,3,'-1014.7,-228.2/-1009.6,-232/2','1bn',{tone:'#dfac98',trim:white,belt:white,dado:['#dfcdbf',.676],surround:'#d6c6b5',
   ground:[door(.13,.94),[.4,1.08,'lamas',1.62,2.08,white],[.82,1.205,'vidrio',.131,2.447]],
   patches:[[.27,.42,1.32,.6,'#f4f3ee'],[.585,.5,1.18,.72,'#f1f0ea']],upper:[[.286,1.829,'media'],[.776,1.221,'media']],
   rails:[[.31,2.489,.154,'mate',white],[.774,1.488,.146,'mate',white]],teja:true}],
 [20747,1,'-1009.6,-233/-1007.8,-234.6/1','1bo',{tone:'#933e35',trim:'#a9443b',dado:['#cdbbaa',3.221,'sillar'],ground:[],plain:true}],
 [20749,4,'-1009.1,-232.4/-1007.3,-234/3','1bo',{tone:'#933c38',trim:'#8d4036',ground:[],upper:[[.479,1.642,'media',1.157,2.291]]}],
 [20749,5,'-1007.3,-234/-1006.5,-234.7/3','1bo',{tone:'#953931',trim:'#96463d',ground:[],upper:[]}],
 [20740,2,'-1005.9,-235.2/-1003.8,-237.1/4','1bo',{tone:'#beaa90',trim:'#b69d87',ground:[[.709,1.124,'carbon',.076,2.424,white,iron]],
   upper:[[.492,2.012,'media']],rails:[[.514,2.589,.723,'barras',white]],strips:[[.071,.39,brick,'ladrillo']]}],
 [20739,1,'-1004.5,-237.9/-1001.7,-240.4/4','1bo',{tone:'#bb684c',finish:'ladrillo',trim:'#c6b092',ground:[[.453,2.466,'vitrinas',.074,2.566]],dado:['#d0c0a5',3.154],
   upper:[[.487,1.769,'media']],strips:[[.482,1.939,'#c7af98']]}],
 [20744,1,'-1000.5,-240/-994.3,-245.6/5','1bp',{...corner,ground:[glass(.12,.968,iron),glass(.435,1.486,iron),[.774,1.535,'carbon',.114,2.606]],
   upper:[[.174,1.246,'media'],[.431,1.529,'cerrada'],[.817,1.787,'media']],frame:cream,
   bows:[[.789,3.295,.81,.466,'corte',1,4,iron]],ledges:[1,2,3,4].map(n=>[.289,4.702,3.158*n,.516,.249,white])}],
 // The hotel continues level around the corner. Neither the old nor
 // the restored elevation has a sixth-floor balcony rising above it.
 [20658,1,'-998.3,-204.1/-992.1,-210.9/6','1bt',{tone:'#f9f8f6',trim:white,ground:[[.361,1.411,'carbon',1.494,2.52],[.873,1.627,'vidrio',1.365,2.419]],
   storeys:[4,12.531],dado:['#8e7c68',1.389],
   strips:[[.158,2.749,slate],[.563,2.427,slate],[.946,.855,slate]],upper:[[.356,.824,'carbon'],[.778,1.951,'vidrio']],
   terrace:[[.357,1.324,.16],[.774,2.353,.153]]}],
 [20658,0,'-995.4,-203.8/-998.3,-204.1/6','1bt',{tone:'#c78161',trim:'#bf7153',finish:'ladrillo',ground:[],plain:true}],
 [20658,2,'-992.1,-210.9/-991.3,-210.2/6','1bt',{tone:white,trim:white,ground:[],plain:true}],
 [20658,3,'-991.3,-210.2/-992,-203.5/6','1bt',{tone:'#9d8173',trim:cream,ground:[],plain:true}],
 [20658,4,'-992,-203.5/-993.1,-203.6/6','1bt',{tone:'#b67254',finish:'ladrillo',ground:[],plain:true}],
 [20658,5,'-993.1,-203.6/-995.4,-203.8/6','1bt',{tone:'#b67557',finish:'ladrillo',ground:[],plain:true}],
 [20659,1,'-1005.7,-196.1/-998.3,-204.1/2','1bv',{tone:'#dbcd8b',trim:cream,ground:[[.193,1.101,'carbon',.119,2.379],[.537,3.911,'vitrinas',.103,2.47]],
   dado:['#b5a286',.525,'sillar'],upper:[.117,.423,.712].map(t=>[t,1.139,'cerrada',1.19,2.373]),
   shades:[[.56,6.382,.22,cream,0,0]],pipes:[.944]}],
 [20661,0,'-1012.2,-189/-1005.7,-196.1/2','1bu',{tone:'#b85b52',trim:'#8b4e43',teja:true,frame:cream,
   ground:[[.135,1.081,'portal',.076,2.577],[.343,1.042,'carbon',.74,2.345],[.58,2.201,'vidrio',.044,2.448],[.831,1.197,'carbon',.664,2.291]],
   patches:[[.584,6.831,-.27,3.001,'#a09889','sillar'],...[.218,1.096,1.928].map(y=>[.584,6.831,y,.363,'#686d72','sillar'])],
   ledges:[[.579,7.035,2.615,.566,.328,'#303037']],signs:[[.455,2.688,2.945,.431,'manduca',.345],[.788,2.688,2.224,.431,'pizza',.345]],
   upper:[[.24,1.091,'lacado'],[.572,1.118,'nogal'],[.873,1.156,'lacado']],
   rails:[.24,.572,.873].map(t=>[t,1.221,.221,'forja',iron,1,1,[.266,.653]]),pipes:[.02]}],
 [20758,9,'-1008.2,-204/-1012.2,-199.6/2','1bk',{tone:'#faf9f7',trim:white,dado:['#aaa5a2',.796],ground:[glass(.297,1.614,white),[.779,1.694,'lamas',.102,2.519,'#ddd8cb']],
   upper:[[.593,1.556,'cerrada']],rails:[[.594,3.056,.432,'barras',white]],dentils:19,teja:true}],
 [20755,8,'-1005.3,-207.1/-1007.4,-204.9/2','1bt',{tone:'#3961ac',trim:white,frame:white,ground:[[.536,2.194,'vitrinas',.089,2.592]],
   upper:[[.617,1.265,'cerrada']],rails:[[.538,2.507,.678,'barras',white]],eave:.626,dentils:11}],
 [20735,12,'-1001.7,-211.1/-1004.5,-208/3','1bt',{tone:'#a39778',finish:'piedra',trim:'#dab67f',upper:[[.554,2.201,'lamas',.4,2.569,'#895d40']],
   strips:[[.208,.507,'#d8b576','ladrillo'],[.906,.468,'#ceaf76','ladrillo']],
   rails:[[.555,2.592,.421,'peto','#958971']]}]
]
