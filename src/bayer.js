import {carPark,levante} from './bayerParking.js'
import {offset} from './ratlla.js'
import {gardenPlan} from './gardenPlan.js'
import {buildingIndex} from './geo.js'

// Local origin at the centre of each front, x to the right as seen
// from the pavement, z outwards. Keep the same frames in both editions.
export const bayerSites={
 solet:[-875.72,-357.6,.099669],
 imprenta:[-882.75,-582.3,1.65679],
 sarthou:[-798,-598.2,3.05845],
 asador:[-927,-534.65,2.54539],
 dinamic:[-1102.7,-119.8,3.113822],
 nou:[-1111.45,-120.5,3.02561],
 arbas:[-1089.25,-119.05,3.05093],
 moldova:[-1040.55,-115.1,3.0601406],
 also:[-881.3,-474.1,1.673003],
 ciento:[-918.25,-439.4,4.7903556],
 velvet:[-876.15,-426.2,1.6832235],
 ruben:[-924.18,-421.09,1.6228819],
 alameda:[-874.1,-407.65,1.6721428],
 seguros:[-872.95,-396.75,1.6865555],
 rosa:[-869.75,-367.95,1.6718997],
 patio:[-919.86,-359.97,1.6459235],
 juanjo:[-918.95,-348,1.6421038],
 meson:[-867.2,-345.85,1.671465],
 dulce:[-918.35,-339.7,1.670465],
 rebost:[-865.59,-330.85,1.6750679],
 adela:[-909.95,-324.75,4.7932931],
 llanos:[-916.95,-322.3,1.6456562],
 horno:[-909.4,-317.35,4.7843366],
 mare:[-915.05,-297.05,1.6373645],
 privato:[-914.75,-292.7,1.6421038],
 aluminio:[-907,-286.35,4.7812455],
 bonita:[-904.5,-254.15,4.8051453],
 denny:[-904.15,-249.75,4.7789571],
 chandra:[-903.8,-245.55,4.7812455],
 campanar:[-902.95,-233.05,4.7891609],
 pintura:[-1003.1,-209.55,0.8362019],
 herjovi:[-908.1,-205.35,1.6313283],
 solea:[-1014.35,-197.25,0.8298134],
 dos:[-899,-180.5,4.7911729],
 dual:[-897.9,-165.05,4.7757959],
 nina:[-1034.05,-153.8,4.3564312],
 dispensa:[-1036.7,-146.8,4.3430553],
 mejillon:[-895.7,-134.3,4.7789571],
 clementina:[-935,-134.85,6.1873262],
 guindilla:[-909.85,-132.7,6.1994654],
 lupi:[-1073.55,-131.15,0.816638],
 lola:[-864.95,-128.5,6.1988786],
 pescado:[-913.85,-125.8,3.0522787],
 oficina:[-892.7,-124,3.0488363],
 favorita:[-884.35,-123.25,3.0553871],
 mala:[-1076.46,-118.96,3.0779532],
 susana:[-1054.25,-111.7,4.5256996],
 panis:[-1064.1,-95.65,1.3667783],
 lerele:[-1065.95,-45.3,4.5302207],
 monxo:[-1079.7,-13,1.3940875],
 sport:[-1094.1,63,1.3734008],
 pipes:[-1090.05,90.7,4.5106266],
 adara:[-1113.48,164.43,1.3940875],
 natura:[-1117.35,185.64,1.3894766],
 taina:[-917.15,-334.1,1.6421038],
 atras:[-912.8,-363.6,4.772921],
 mural:[-906.25,-278.9,4.7925738],
 esquina:[-891.307,-130.911,6.1906236],
 plaza:[-1054.25,-111.7,4.5256996],
 cales:[-1036.7,-146.8,4.3430553],
 paseo:[-872.95,-396.75,1.6865555],
 bayer:[-920,-362.35,1.7033479],
 pau:[-911.3,-132.85,6.1835167]
}

// Maximum width to assign on shared walls, then the pedestrian's
// position relative to the shopfront. The street guide uses these too.
export const bayerDoors={
 'dinamic':['dinamic',19,-.376,7.44],
 'nou-cafe':['nou',19,1.151,8.209],
 'clinica-miriam-arbas':['arbas',19,-.527,6.574],
 'casa-moldova':['moldova',19,-.341,5.575],
 'also-restaurant':['also',19,0.39,9.127],
 'ciento-2':['ciento',19,0.99,6.18],
 'velvet-coffee':['velvet',19,0.622,8.474],
 'ruben-abargues':['ruben',6.24,-2.16,6.56],
 'alameda-55':['alameda',19,0.876,8.343],
 'pepe-vallejo':['seguros',19,0,4.38],
 'la-pimienta-rosa':['rosa',19,0.813,7.898],
 'el-patio-de-la-masia':['patio',6.23,2.57,6.581],
 'juanjo-bellido':['juanjo',19,0,6.78],
 'meson-estafeta':['meson',10.05,-1.602,12.715],
 'dulcemelo':['dulce',19,0,6.44],
 'rebost-dels-roures':['rebost',6.23,1.703,12.763],
 'prensa-adela':['adela',19,-0.15,5.88],
 'llanos':['llanos',19,-0.733,6.41],
 'jose-maria':['horno',10.9,0,6.37],
 'mare-nostrum':['mare',19,0,6.77],
 'privato':['privato',19,0,6.44],
 'adrian-fernandez':['aluminio',19,0.47,4.491],
 'bonita-mia':['bonita',19,0,6.18],
 'denny-s-bar':['denny',19,0,5.88],
 'chandra':['chandra',19,-0.3,5.88],
 'el-campanar':['campanar',19,-0.06,5.57],
 'pinturas-benicassim':['pintura',19,0,5.88],
 'calzados-herjovi':['herjovi',19,0,6.48],
 'solea-house':['solea',19,-1.99,5.88],
 'dos-puertas':['dos',19,0,6.44],
 'dual-estilistas':['dual',19,0,6.18],
 'taberna-la-nina':['nina',19,0.794,5.697],
 'la-dispensa':['dispensa',19,-0.142,5.642],
 'el-mejillon':['mejillon',6.34,0.671,5.869],
 'clementina':['clementina',19,0,5.394],
 'la-guindilla':['guindilla',13.6,0,5.609],
 'che-fame-da-lupi':['lupi',19,0,4.68],
 'lola':['lola',19,0,5.642],
 'la-pescaderia':['pescado',19,-0.17,5.24],
 'ernesto':['oficina',19,-0.61,4.91],
 'la-favorita':['favorita',19,0,5.24],
 'mala-pecora':['mala',6.38,0.31,8.52],
 'susana':['susana',19,-3.28,5.83],
 'homo-panis':['panis',19,0,6.6],
 'lerele-tasca':['lerele',19,0,5.773],
 'monxo-s-burger':['monxo',19,0,7.08],
 'beni-sport':['sport',19,0,7.68],
 'pipes-i-carasses':['pipes',19,-0.3,7.08],
 'adara':['adara',5.3,0,8.88],
 'natura':['natura',5.68,0,8.88],
 'viatges-taina':['taina',19,-0.98,5.74]
}
export function approachBayer(id){
 const line=bayerDoors[id]
 return line&&offset(bayerSites[line[0]],line[2],line[3]).slice(0,2)
}

// centre, setback, leading edge, span, clear height, and canvas.
// The two rows of columns are real obstacles. A path runs between
// the shop windows and the inner row, even when the tables are occupied.
export const bayerRoofs=[
 ['also',-.28,3.012,6.955,8.36,2.93,'sun'],
 ['velvet',-.04,2.658,6.135,6.65,2.87,'wine'],
 ['alameda',-.37,2.636,6.146,6.05,2.81,'tan'],
 ['rosa',.22,2.743,6.411,9.026,2.88,'berry'],
 ['meson',.12,2.609,6.006,9.483,2.79,'amber'],
 ['rebost',-.25,2.718,5.884,6.03,2.859,'sand']
]

export function bayerPlan(map,obstacles,parked){
 if(map.buildings[21808]?.p[0][0]!==-884.4)return
 const {focus,meal,props,dining,shades,areas,guests}=gardenPlan(bayerSites,obstacles,'bayer')
 const ink=['#3c3b39','#322f2c','#645548'],mint=['#92b9ac','#72756c','#694837']
 const brick=['#842937','#373937','#2f3438'],cream=['#f6ead4','#705648','#997455']
 const sky=['#3082b1','#305e77','#d7b28a'],metal=['#abb2b2','#535959','#b57c4d']
 const dark=['#403b38','#383633','#9c6a48'],white=['#efede1','#888785','#f4e3c2']
 function tables(venue,xs,z,colors,high=false){
   const key=bayerDoors[venue][0]
   for(const x of xs){
     const p=offset(bayerSites[key],x,z)
     // Bar stools face each other along the wall in the narrower streets.
     if(high)p[2]+=Math.PI*.5
     meal(venue,p,0,0,.088,colors,high)
   }
 }
 for(const [name,x,start,end,w,h] of bayerRoofs){
   const {area,element}=focus(name)
   area(x,(end+.06)*.5,w+.94,end+1.97)
   const spans=w>7?3:1
   for(let j=0;j<=spans;j++)for(const z of [start+.094,end-.094])
     element('cafePost',x+(j/spans-.5)*(w-.188),z,.101,.101,h)
 }
 {
   const {area,element}=focus('paseo')
   area(1.76,5.779,164.54,6.148)
   // Pollarded planes and globe lamps along the kerb. Leave the two
   // junctions with Mar and Correus open to the carriageway.
   for(const x of [-68.976,-60.73,-54.14,-46.62,-38.331,-31.53,-21.08,-13.73,-6.57,
     1.73,10.23,20.71,28.82,37.013,45.26,54.51,63.42,72.16,81.39])
     element('plane',x,7.648+x*.0207,.56,.52,8.3+.6*Math.sin(x*2.35))
   // La fila de levante, en la franja de césped entre el cordón y el aparcamiento:
   // contada copa a copa en la vista aérea; el lado sale de la foto de 2024.
   for(const x of [-36.1,-28.3,-15.5,-5,4.6,10.7,19.8,32.1,37.6,45.8,55.3,63,72.2,80.8,95.9,102])
     element('plane',x,levante(x),.42,.42,7.9+.7*Math.sin(x*1.7))
   for(const x of [-64.13,-49.82,-34.82,-17.42,-2.34,6.061,24.341,40.875,59.082,76.015])
     element('globes',x,7.613+x*.0207,.287,.287,4.14)
 }
 tables('also-restaurant',[-3.319,-1.839,1.076,2.595],5.118,ink)
 tables('velvet-coffee',[-2.279,-.891,1.051,2.423],4.358,brick)
 tables('alameda-55',[-2.502,-1.09,1.566],4.424,cream)
 tables('la-pimienta-rosa',[-3.39,-1.916,1.655,3.133],4.604,mint)
 tables('meson-estafeta',[-3.471,-1.942,1.883,3.519],4.341,cream)
 tables('rebost-dels-roures',[-2.312,.226,1.747],4.331,ink)
 for(const [key,z,xs] of [['also',6.82,[-2.42,1.87]],['meson',5.97,[-2.372,2.636]],['rosa',6.34,[-2.13,2.61]]])
   for(const x of xs)focus(key).hedge(x,z,3.536,.392,.871)
 for(const [key,x,z] of [['also',-4.478,2.097],['velvet',2.769,1.984],['alameda',-3.407,2.161],
   ['rosa',-3.151,1.184],['meson',3.974,1.589],['rebost',-2.283,1.057]])
   focus(key).element('board',x,z,.606,.543,1.187,.276)
 for(const x of [-4.117,4.541])focus('rosa').element('screen',x,4.632,.079,3.316,1.457)
 {
   const {area,element}=focus('patio')
   area(.23,1.042,7.17,2.167)
   for(const x of [-2.65,2.655])element('potPalm',x,.715,.783,.727,1.876)
 }
 for(const [key,xs,z] of [['atras',[-1.456,2.619],.433],['ciento',[-2.212,2.136],.671],
   ['dulce',[-1.157],.738],['privato',[-1.599,1.649],.741],['bonita',[1.187],.659],
   ['dos',[-2.773,2.799],.714],['taina',[-2.798],.619],['dual',[2.708],.647],
   ['solea',[-1.011,2.608],.427],['adara',[-2.296,1.562],.804],['natura',[2.319],.818]]){
   for(const x of xs)focus(key).element('planter',x,z,.507,.488,1.186)
 }
 for(const x of [-1.409,1.52])focus('adela').element('news',x,.432,.687,.499,1.542)
 focus('herjovi').element('shoes',-.61,.79,.742,.621,1.18)
 tables('denny-s-bar',[-.988],.433,brick,true)
 tables('el-campanar',[-.793],.368,sky,true)
 {
   const {area,element}=focus('guindilla')
   area(-1.417,1.016,16.769,2.183)
   tables('la-guindilla',[-6.235,-3.072,2.243,5.878],.783,dark,true)
   element('board',-.978,.863,.65,.56,1.16,.22)
 }
 {
   const {area,element}=focus('esquina')
   area(0,.961,8.713,2.372)
   for(const x of [-3.583,3.669])element('planter',x,.668,.522,.509,1.167)
   tables('el-mejillon',[-2.274,-.109],.594,dark,true)
   for(const x of [-2.167,.527]){
     const p=offset(bayerSites.esquina,x,.777)
     p[2]+=Math.PI*.5
     meal('el-mejillon',p,0,0,.088,dark,true)
   }
 }
 tables('la-pescaderia',[-2.061,1.589],.735,sky,true)
 tables('ernesto',[-3.14,-1.024,2.637],.728,metal,true)
 tables('la-favorita',[-2.157,1.373],.749,brick,true)
 tables('lola',[-3.15,-1.048,2.597],.733,metal,true)
 focus('lola').element('crates',1.281,.539,.48,.357,.727)
 focus('clementina').element('board',2.103,.687,.567,.498,1.178,-.297)
 focus('pescado').element('board',-.036,.597,.608,.493,1.186,.129)
 {
   const {area,element}=focus('dispensa')
   area(-3.92,4.379,16.527,3.34)
   for(const x of [-10.642,-4.225,2.819])element('planter',x,4.214,.628,.636,1.481)
 }
 tables('la-dispensa',[-1.954,1.214],4.101,metal)
 tables('taberna-la-nina',[-2.181,-.224,1.979],4.224,white)
 // Keep both tables between the wooden entrance and the patio arch.
 tables('lerele-tasca',[.611,2.733],.517,metal,true)
 tables('monxo-s-burger',[-1.564,1.578],.884,brick,true)
 tables('pipes-i-carasses',[-1.381,1.713],.811,cream,true)
 focus('sport').element('board',-2.283,.957,.773,.579,1.343,.184)
 focus('panis').element('grain',-.874,.873,.677,.625,1.376,.288)
 // Rotate the narrow terrace so both chairs face along the pavement.
 for(const x of [-1.918,.217,2.359]){
   const seat=offset(bayerSites.nou,x,.691)
   seat[2]+=Math.PI*.5
   meal('nou-cafe',seat,0,0,.088,['#373536','#353234','#97714e'])
 }
 const entrance=focus('nou')
 entrance.area(0,.691,10.36,1.426)
 for(const x of [-4.886,-2.982,-.85,1.291])entrance.element('bollard',x,1.476,.116,.116,.814)
 focus('moldova').element('produce',.938,.132,1.423,.142,.83)
 // Reuse the tall bar stools on Correus. The two gaps are the
 // recessed door and the turn onto the paseo beside the chamfer.
 const stools=['#f8f6ec','#f2f3ed','#957559']
 for(const x of [-4.47,1.339,4.444]){
   const seat=offset(bayerSites.solet,x,.66)
   seat[2]+=Math.PI*.5
   meal('solet',seat,0,0,.088,stools,true)
 }
 meal('solet',[-866.74,-361.45,3.019],0,0,.088,stools,true)
 const cafe=focus('solet')
 cafe.area(.12,.76,12.61,1.49)
 cafe.element('heater',2.92,.687,.47,.47,2.152)
 const print=focus('imprenta')
 print.area(-1.27,2.264,19.65,4.36)
 for(const x of [-10.281,-3.18,5.08])
   print.element('plane',x,3.37,.52,.52,6.14+.4*Math.sin(x))
 print.element('renderedWall',7.981,.04,10.11,.152,2.74,.048)
 const salon=focus('sarthou')
 salon.area(1.165,4.21,26.8,8.48)
 for(const x of [-8.993,-4.831,6.018,12.154])
   salon.element('plane',x,6.047,.55,.55,6.58+.49*Math.sin(x))
 salon.element('board',-1.931,.935,.691,.458,1.18,.32)
 for(const x of [3.667,-5.192])salon.element('potPalm',x,.889,.761,.727,1.789)
 const roast=focus('asador')
 roast.element('planter',-2.04,.449,.372,.355,1.09)
 const parking=carPark(bayerSites,obstacles,parked)
 focus('paseo').area(-48.66,25.29,304.56,27.7)
 const inCourt=buildingIndex(areas)
 return {parking,props,dining,shades,guests,reserved:(x,z)=>inCourt(x,z,.715)}
}
