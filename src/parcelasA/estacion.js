// West edge of Plaça de l'Estació. The wings of the corner shop and
// the two strips of projecting terraces belong to different survey parts.
const ivory='#faf4e9',chalk='#f9f9f5',iron='#363b3e',sand='#e9cfaa',ash='#d6c9b3'
const gold='#f5cb6e',brick='#c57558',yellow={tone:gold,trim:'#f8d990'}
const blue='#5374be',slate='#818a90'
const house={tone:'#fbfaf3',trim:chalk}
const three={tone:'#cc8060',finish:'ladrillo',trim:ash,slab:ash,storeys:[5,16.05],
  dado:['#d4c9bd',3.12],surround:'#c2b9ad',cap:['barras',0,.788,'#665852']}
const double={d:.886,bay:2,rail:iron,lining:'#a9684e',inside:'#ac9579',beams:[.47,.928],unit:[1,3]}
const pair={tone:'#d98966',trim:'#da906e',finish:'vertical',storeys:[6,19.28],plain:true,
  cap:['barras',2,.593,'#bc896d']}
const inner={d:.953,rail:chalk,wall:.612,guard:1.101,soffit:.544,inside:'#b2725a',lining:'#b76f50'}
const leaves='#929063'
const newDoor=(t,w,c)=>[t,w,'persiana',.053,2.4,c]
export const estacion=[
 [21216,4,'-867,-177.3/-865.4,-170.2/1','3a',{...house,ground:[[.184,1.882,'liston',.066,2.574,'#a47b5e'],[.496,1.383,'nogal',.042,2.623,ivory,'#a58463'],
  [.707,.618,'carbon',1.133,2.207,ivory,'#b08554'],[.866,1.069,'portal',.082,2.254]],pipes:[.609],
  ledges:[[.293,4.212,2.731,.14,.395]],terrace:[[.283,3.54,.192,'#886446']]}],
 [21258,4,'-865.4,-170.2/-864.3,-163.2/4','3a',{tone:'#ecefee',finish:'sillar',trim:'#e9d8bd',teja:true,eave:.54,frame:'#dfd2b2',
   upper:[[.205,1.071,'mallorquina',.122,2.401,'#c7a781'],[.419,1.081,'mallorquina',.122,2.401,'#c7a781'],[.767,1.194,'mallorquina',.128,2.441,'#c7a781']],
   rows:[[[.204,1.063,'nogal'],[.418,1.142,'mallorquina',.125,2.393,'#d7b889'],[.767,1.198,'mallorquina',.119,2.398,'#cba77e']]],
   rails:[[.316,3.305,.684,'forja',iron],[.77,1.773,.625,'forja',iron]],
   patches:[[.213,1.209,12.19,.325,'#65492d','rejilla'],[.497,1.74,12.19,.325,'#684930','rejilla'],[.815,1.14,12.19,.325,'#684931','rejilla']]}],
 [21258,0,'-864.3,-163.2/-864.2,-162.4/4','3a',{...house,finish:'sillar',ground:[],teja:true}],
 [21244,2,'-864.2,-162.4/-863.6,-155/4','3b',{tone:chalk,trim:'#d8d8d6',upper:[[.267,2.716,'carbon',.129,2.78],
   [.553,1.439,'mallorquina',.206,2.789,slate],[.773,1.70,'mallorquina',.201,2.78,slate]],
   rails:[[.27,2.784,.767,'mate','#7590a6']],guard:1.061,piers:[.033,.965],pipes:[.984]}],
 [21247,7,'-863.6,-155/-863.3,-150.9/2','3b',{...yellow,upper:[[.464,1.784,'cerrada',.722,2.499]],frame:'#d99d57',
   ledges:[[.464,2.067,5.896,.231,.093,'#c68b4c']],cap:['celosia',3,.617,'#b95d3a']}],
 [21248,6,'-863.3,-150.9/-862.9,-144.6/5','3c',{...yellow,upper:[[.24,1.652,'cerrada'],[.743,1.99,'media']],
   rows:[[[.235,1.717,'cerrada'],[.743,1.957,'cerrada']],[[.24,1.733,'galeria'],[.743,1.983,'media']]],
   rails:[[.728,3.004,.845,'barras','#8a884c']],slab:'#fbd680',units:[.564,.225,1,3],pipes:[.441,.976],
   cap:['barras',3,.86,iron]}],
 [21248,7,'-862.9,-144.6/-865.9,-145/5','3c',{tone:'#f5e1bc',trim:sand,ground:[],plain:true}],
 [21250,5,'-865.9,-145/-866,-142.4/1','3y',{...house,ground:[]}],
 [21203,2,'-862.4,-140.3/-862,-135.6/3','3d',{tone:'#ded1bd',trim:'#fff8e9',boxes:[[.449,3.591,.747,brick,1,2,'carbon',3.033]],
   ledges:[[.449,3.59,3.27,.268,.765,ivory],[.449,3.59,6.42,.253,.765,ivory]],
   pipes:[.978]}],
 [21203,1,'-867.1,-140.9/-862.4,-140.3/3','3d',{tone:'#ddd0ba',trim:'#e8dbc5',ground:[],plain:true}],
 [21251,5,'-862,-135.6/-861.4,-128.2/1','3r',{tone:chalk,trim:'#b0694b',ground:[[.292,1.071,'vidrio',.929,2.021,ivory,iron],[.649,1.291,'portal',.05,2.463]],
   plain:true,disks:[[.067,1.78,.321,'#d66462'],[.399,2.104,.356,'#d47472'],[.545,1.678,.111,'#df6969']],
   cap:['barras',3,.775,'#86837e'],pipes:[.918]}],
 [21251,6,'-861.4,-128.2/-868.5,-128.8/1','3r',{...house,plain:true}],
 // The four floors above the blue roller doors are continuous to the left.
 [20550,2,'-870.6,-122.5/-861.1,-121.8/4','3e',{...three,ground:[[.176,3.205,'persiana',.073,2.506,blue],[.655,2.181,'persiana',.831,2.423,blue]],
   strips:[[.18,1.18,'#d8c29e'],[.406,1.65,'#d8c29e'],[.662,1.591,'#d8c29e']],
   upper:[[.183,1.059,'media'],[.409,1.477,'carbon'],[.66,1.469,'cerrada']],
   rails:[[.413,1.44,.101,'barras',iron,2,2],[.655,1.496,.104,'barras',iron,2,2]],belt:ash}],
 [20542,3,'-860.1,-121.7/-859.9,-115.5/4','3q',{...three,ground:[newDoor(.239,2.428,blue),newDoor(.704,2.757,blue)],
   loggias:[{...double,t:.467,w:5.644,unit:[1,2],beams:[.02,.52,.929]}],
   ledges:[[.5,6.144,3.102,.232,.144,ash]]}],
 [20541,3,'-859.9,-115.5/-859.6,-108.9/4','3l',{...three,ground:[newDoor(.423,2.404,ivory),newDoor(.842,1.666,ivory)],
   strips:[[.281,1.821,'#d8bea0'],[.715,1.819,'#dac2a0']],belt:'#dac8aa',
   rows:[[[.281,1.499,'cerrada'],[.717,1.488,'cerrada']],[[.281,1.471,'media'],[.713,1.48,'media']]],
   upper:[[.282,1.47,'carbon'],[.717,1.491,'cerrada']],
   rails:[[.282,1.536,.113,'barras',iron,3,3],[.717,1.56,.111,'barras',iron,3,3]]}],
 [20548,1,'-859.6,-108.9/-859.3,-102.5/4','3s',{...three,ground:[newDoor(.292,2.789,chalk),[.78,1.644,'portal',.084,2.552,'#ad987f','#ad9378']],
   loggias:[{...double,t:.497,w:5.028,partition:'#b5b6ae',blinds:[['cerrada','media'],['galeria','media']]}],
   ledges:[[.5,6.342,3.106,.196,.146,ash]]}],
 [20547,1,'-859.3,-102.5/-859.2,-99.2/4','3s',{...three,ground:[newDoor(.426,2.401,'#e1ddcd')],strips:[[.487,1.84,'#c7ae90']],
   belt:ash,upper:[[.48,1.433,'cerrada']]}],
 // Two deep openings in the vertical brickwork, separated by the
 // narrower strip above the largest door. Only the end glass is a shop.
 [20560,1,'-859.1,-98.2/-859.3,-95.3/4','3z',{...pair,ground:[newDoor(.448,2.373,ivory)],dado:['#e8dbc3',3.084],upper:[[.658,1.387,'cerrada']]}],
 [20559,1,'-859.3,-95.3/-859.5,-92/4','3m',{...pair,loggias:[{...inner,t:.474,w:2.99,unit:[3],fabric:[2,4,5]}]}],
 [20558,1,'-859.5,-92/-859.7,-87.9/4','3m',{...pair,upper:[[.477,2.278,'galeria']],
   rows:[[[.477,2.319,'cerrada']],[[.477,2.301,'media']],[[.477,2.291,'galeria']]]}],
 [20557,1,'-859.7,-87.9/-859.9,-84.9/4','3aa',{...pair,loggias:[{...inner,t:.502,w:2.939,d:.964,fabric:[3,5]}]}],
 [20556,1,'-859.9,-84.9/-860.5,-75.4/4','3aa',{...pair,wingWidth:6.338,ground:[newDoor(.834,2.415,chalk)],
   patches:[[.829,3.231,0,3.094,'#bd9c80'],[.781,.491,2.581,.339,'#896952','rejilla'],[.889,.49,2.581,.339,'#95755c','rejilla']],
   upper:[[.456,1.321,'cerrada'],[.786,2.414,'galeria']],
   rows:[[[.456,1.322,'media'],[.787,2.46,'galeria']]],pipes:[.665]}],
 [20556,2,'-860.5,-75.4/-861.6,-75.4/4','3t',{...pair,ground:[],upper:[[.5,.882,'media']],dado:[chalk,3.23]}],
 [20561,1,'-861.6,-74.4/-869.1,-75/4','3h',{...pair,upper:[[.135,1.31,'media'],[.518,1.794,'cerrada'],[.882,1.38,'cerrada']]}],
 [20561,0,'-861.6,-75.4/-861.6,-74.4/4','3t',{...pair,dado:[chalk,3.221],ground:[],upper:[[.5,.873,'media']]}],
 [20563,6,'-869.7,-76.1/-876.1,-76.6/2','3j',{...house,frame:ash,upper:[[.259,1.327,'vidrio'],[.726,1.29,'cerrada',.08,2.563]],
   rails:[[.255,2.569,.529,'forja',leaves,1,1,[.373,.716]],[.738,2.576,.542,'forja',leaves,1,1,[.276,.562]]],
   ledges:[[.249,3,3.021,.123,.211,iron],[.736,3,3.019,.133,.19,iron]],brow:'#d0c7bb',teja:true,pipes:[.047]}]
]

