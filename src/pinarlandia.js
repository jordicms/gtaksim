import {offset,footprint} from './ratlla.js'
import {gardenPlan} from './gardenPlan.js'
import {buildingIndex} from './geo.js'

export const pinarSites={
 serra:[-239.45,-1073.65,2.9726398],
 galeria:[-290.65,-1102.1,6.1150897],
 ronda:[-379,-1190,4.06],
 avenida:[-539,-1000,4.08407],
 parking:[-815,-716,0.04],
 termas:[-541.35,-976,4.0905647],
 princi:[-217.645,-1069.931,2.9726398],
 arroz:[-230.297,-1072.089,2.9726398],
 vive:[-235.517,-1072.979,2.9726398],
 luna:[-242.205,-1074.12,2.9726398],
 india:[-250.116,-1075.469,2.9726398],
 bicis:[-258.603,-1076.917,2.9726398],
 gelats:[-267.317,-1078.404,2.9726398],
 bierzo:[-293.45,-1075.3,2.9770295],
 pollo:[-189.8,-1061.4,2.9733859],
 pinar:[-290.65,-1102.1,6.1150897],
 trattoria:[-274.3,-1099.4,6.1240486],
 pizza:[-248.55,-1100.55,6.1294778],
 pinos:[-373.25,-1073.45,1.2618656],
 vista:[-386.9,-1245.15,1.2560387],
 selma:[-358.85,-1222.25,4.0904673],
 lavalu:[-445.55,-1146.85,0.9380475],
 sardana:[-420.2,-1330.55,6.2000441],
 paella:[-309.127,-1399.407,6.1932645],
 vilamar:[-325.5,-1400.85,6.196249],
 farmacia:[-274.5,-1399.6,1.4773195],
 jaume:[-484.15,-971.4,1.4775714],
 bonterra:[-548.2,-1047.2,1.3329604],
 bar:[-561.9,-1026.85,1.1798054],
 azalea:[-653.4,-833.2,4.096092],
 burger:[-827.635,-680.33,0.0449697],
 euro:[-831.65,-552.95,4.6217291],
 lidl:[-770.7,-742.23,6.2306]
}
export const pinarDoors={
 'super-princi':['princi',20.49,-4.537,12.453],
 'la-casa-del-arroz':['arroz',5.25,0.182,5.69],
 'vive-saludable':['vive',5.34,-0.517,4.69],
 'entre-sol-y-luna':['luna',8.23,0.416,5.64],
 'india-bisbe':['india',7.82,0.398,5.8],
 kassimrent:['bicis',9.4,-2.386,6.261],
 'angelo-bisbe-serra':['gelats',8.28,1.698,6.256],
 'bierzo-galicia':['bierzo',26.83,-2.215,12.603],
 'meson-del-pollo':['pollo',10.72,-4.845,9.562],
 pinarlandia:['pinar',16.67,-1.166,7.416],
 'la-clandestina':['trattoria',15.92,1.637,7.344],
 'pizzeria-pinarlandia':['pizza',7.17,-0.437,12.639],
 'finca-los-pinos':['pinos',4.76,0.249,24.54],
 'hotel-vista-alegre':['vista',4.47,-4.095,13.027],
 'selma-junior':['selma',13.89,-1.536,11.774],
 lavalu:['lavalu',13.02,-4.487,12.36],
 iplg:['sardana',5.91,-0.812,8.741],
 'ricas-paellas':['paella',12.276,2.02,12.12],
 'consultorio-vilamar':['vilamar',17.1,3.243,9.172],
 'farmacia-irene-edo':['farmacia',6.4,0.722,9.41],
 'mercadona-av-de-barcelona':['jaume',19.372,-1.455,5.321],
 'bonterra-resort':['bonterra',6.735,-1.98,9.321],
 'restaurante-bonterra':['bar',14.14,0.668,11.86],
 azalea:['azalea',5.754,2.997,12.631],
 'burger-king':['burger',19.922,-2.296,8.943],
 'merca-euro-av-de-barcelona':['euro',5.49,1.313,9.816],
 lidl:['lidl',8.5,.41,4.17]
}
export function approachPinar(id){
 const line=pinarDoors[id]
 return line&&offset(pinarSites[line[0]],line[2],line[3]).slice(0,2)
}

export function pinarPlan(map,obstacles,parked,height){
 if(map.buildings[2193]?.p[9]?.[0]!==-271.4)return
 const poolDeck=new Set()
 const {focus,meal,props,dining,shades,areas,guests}=gardenPlan(pinarSites,obstacles,'pinar')
 const almendra=['#d9b786','#704d32','#f3e7d4'],nieve=['#e3dbcd','#fff8ec','#768572']
 const vino=['#79563e','#343234','#a4513f'],azul=['#d3b797','#427584','#f8f2de']
 function serve(id,name,xs,zs,colors,y=.088){
   for(const z of zs)for(const x of xs)meal(id,offset(pinarSites[name],x,z),0,0,y,colors)
 }
 function car(name,x,z,a){
   const q=offset(pinarSites[name],x,z)
   q[2]+=a
   parked.push({p:q.slice(0,2),a:-q[2],seed:Math.abs(x*1.231+z*.764)%1,v:0,parked:true,avenida:true})
   obstacles.push({p:footprint(q,1.91,4.52),pinar:'parking',parked:true})
 }
 // The two runs of rail flank the public passage. Keep the centre
 // open all the way from the crossing to the back of the shops.
 {
   const {area,element,palm,hedge}=focus('serra')
   area(1,2.4,72,8)
   area(36,-4,8,21)
   for(const x of [33.53,39.27])element('redRail',x,-.793,.128,11.882,1.13)
   for(const x of [-32.03,-12.24,-1.69,14.53,31.72])palm(x,4.477,5.51+Math.abs(x)%2.18)
   for(const x of [-28.36,-23.222,-18.111,-13.251])element('canopy',x,1.818,.083,.086,2.413)
   element('fruit',-30.521,.814,2.96,1.109,1.46)
   element('fruit',-14.634,.811,2.18,1.082,1.19)
   element('juice',-5.786,1.104,1.021,1.417,.97)
   element('rack',22.479,3.98,2.161,.885,.814)
   element('box',33.031,4.94,1.031,.54,.39)
   hedge(41.378,-2.636,1.423,7.88,1.084)
 }
 {
   const {area,element,palm}=focus('bierzo')
   area(0,6.886,27.7,14.8)
   serve('bierzo-galicia','bierzo',[-10.348,-7.22,-4.039,6.095,9.23,11.966],[1.995],vino)
   for(const x of [-11.797,-8.311,-4.812,-1.666,3.167,6.88,10.38])element('tap',x,5.38,1.283,.827,1.082)
   element('rack',-9.778,8.589,2.961,.947,.905)
   for(const x of [-12.77,-2.71,3.151,12.604])element('canopy',x,3.472,.119,.119,2.739)
   // C6. Las tres plazas públicas del Bisbe Serra siguen la diagonal
   // de la batería y dejan la banda de paso detrás del maletero.
   for(const x of [2.16,5.67,9.09])car('bierzo',x,11.95+(x-2.16)*.024,.751)
   palm(11.733,8.323,6.24)
 }
 {
   const {area,element}=focus('pollo')
   area(0,4.34,13.43,11.88)
   for(const x of [-5.297,-1.323,1.251,5.268])element('canopy',x,6.524,.134,.134,2.761)
   for(const x of [-3.321,3.269])element('screen',x,6.517,3.841,.076,2.268)
   for(const x of [-5.297,5.268])element('screen',x,3.254,.096,6.327,2.268)
   serve('meson-del-pollo','pollo',[-4.091,-1.862,1.897,4.146],[1.806,4.689],almendra)
   element('pine',6.192,7.423,.69,.69,6.76)
 }
 {
   const {area,element,hedge}=focus('galeria')
   area(21.54,1.07,73.452,13.508)
   // Portillos in both terraces follow the actual sight lines from the pavement.
   for(const [a,b,t] of [[-8.32,-3.22,'rim'],[-.45,8.229,'rim'],[8.47,15.954,'darkRim'],[19.3,24.59,'darkRim'],[31.04,39.93,'rim'],[43.55,53.01,'rim']]){
     const z=a>30?3.484:4.246
     element(t,(a+b)*.5,z,b-a,.24,1.187)
     for(const x of [a,b])element('brick',x,z,.344,.342,1.487)
   }
   for(const x of [-8.129,8.187,24.553])element('rim',x,2.044,.194,3.972,1.095)
   for(const x of [-7.812,-3.004,.359,7.66,9.062,14.116,20.561,24.118])element('canopy',x,3.69,.105,.105,2.76)
   for(const x of [-7.231,6.964,10.101,23.386,32.264,51.863])element('banana',x,4.933,.592,.601,1.957)
   hedge(-10.79,1.566,4.395,3.477,1.334)
   serve('pinarlandia','galeria',[-6.108,-4.052,.423,2.514,4.647,6.746],[1.901],nieve)
   serve('la-clandestina','galeria',[9.79,11.805,13.848,15.89,19.498,21.515,23.46],[1.994],vino)
   for(let j=0;j<=22;j++){
     const x=-8.54+j*1.551
     if(Math.abs(x+1.79)<1.17||Math.abs(x-17.53)<1.61||Math.abs(x-28.36)<1.95)continue
     element('marker',x,6.76,.133,.138,.72)
   }
   for(const x of [25.074,30.591])element('ramp',x,-1.134,.264,8.383,1.065)
   for(const x of [25.046,30.574])element('brick',x,3.206,.546,.542,2.954)
   for(const x of [31.582,36.132,39.677,43.804,48.131,52.464])element('canopy',x,2.724,.125,.125,2.638)
   for(const x of [31.061,52.98])element('rim',x,-.987,.226,8.583,1.113)
   serve('pizzeria-pinarlandia','galeria',[32.917,35.197,37.422,39.656,44.214,46.552,48.897,51.145],[-3.195,.402],almendra)
 }

 {
   const {area,element,palm,hedge}=focus('pinos')
   area(1.47,8.214,31.54,34.898)
   for(const s of [-1,1]){
     element('slats',s*8.224,20.36,11.538,.224,1.773)
     element('gateLamp',s*2.087,20.351,.55,.548,2.46)
     element('topiary',s*2.118,18.806,.843,.838,2.513)
     element('banana',s*2.834,1.841,.747,.734,2.314)
     element('box',s*4.276,1.943,1.843,.673,.535)
     palm(s*6.782,8.872+s*1.72,s>0?7.141:8.322)
     element('pine',s*12.911,14.13-s*1.25,.693,.693,9.34)
     hedge(s*9.336,19.41,8.841,1.21,.912)
   }
   for(const z of [-3.61,4.211,11.846])element('oleander',-12.596,z,1.511,1.417,1.76)
 }
 {
   const {area,element,palm,hedge}=focus('vista')
   area(-5,5.23,22.932,19.31)
   for(const x of [-4.685,-1.081])element('stairRail',x,1.311,.088,2.52,1.294)
   for(const x of [-4.864,.612])element('arbour',x,3.98,.275,.267,3.27)
   for(const x of [1.761,3.264,4.767])element('meetingFlag',x,8.642,.094,.094,6.248)
   element('board',2.584,10.451,3.234,.137,1.663)
   for(const x of [-5.342,.256])element('gateLamp',x,9.681,.442,.442,1.932)
   palm(-9.714,5.623,7.234)
   palm(4.569,4.754,8.249)
   hedge(3.127,9.603,5.144,1.026,.918)
   hedge(-8.531,9.57,5.689,1.056,.839)
   for(const x of [-7.639,1.121])element('oleander',x,7.342,1.423,1.357,1.456)
 }
 {
   const {area,element,palm,hedge}=focus('selma')
   area(-2.141,4.116,28.384,18.787)
   for(const [a,b] of [[-12.578,-3.521],[.552,12.673]]){
     element('iron',(a+b)*.5,9.478,b-a,.291,1.438)
     for(const x of [a,b])element('gateLamp',x,9.478,.41,.41,1.933)
     hedge((a+b)*.5,8.503,b-a-.641,.81,.732)
   }
   for(const x of [-5.857,-3.197,.473,6.068])element('banana',x,3.897,.758,.758,1.557)
   for(const x of [-6.734,-2.929,2.375,6.723])element('canopy',x,3.151,.103,.103,2.841)
   for(const x of [-8.08,7.684])element('globe',x,6.952,.217,.217,3.355)
   palm(9.064,3.546,6.477)
   palm(-11.67,1.417,6.995)
   serve('selma-junior','selma',[-5.499,-3.508,1.551,3.703,5.715],[1.588],nieve)
 }
 {
   const {area,element}=focus('lavalu')
   area(.237,2.31,23.364,7.299)
   for(const x of [-6.413,-2.134,2.128,6.427]){
     element('canopy',x,3.227,.146,.146,3.01)
     element('screen',x,1.243,.141,2.396,1.956)
   }
 }
 {
   const {area,element,hedge}=focus('paella')
   area(2.336,5.6,64.78,13.763)
   area(18.181,19.997,48,20.598)
   for(const x of [-25.517,-19.406,-14.016,-7.696])element('arbour',x,2.157,.274,.261,3.214)
   for(const x of [-5.334,-1.957,1.365,5.439,9.481,13.369,17.11])element('arbour',x,5.379,.24,.247,3.132)
   for(const x of [-5.43,5.395,17.043])element('box',x,6.158,1.517,.649,.453)
   serve('ricas-paellas','paella',[-4.241,-2.213,1.993,4.209,6.321,8.844,11.031,13.428,15.77],[1.562,4.082],nieve)
   for(const [x,z] of [[-23.56,13.175],[-11.47,9.401],[3.854,15.741],[9.221,11.886],[15.751,17.156],[20.353,10.166],[26.386,15.743],[6.342,23.679],[-6.467,18.657]])element('pine',x,z,.576,.576,7.512+Math.abs(x)%2.88)
   for(const [x,z] of [[1.762,13.641],[14.481,13.441],[18.312,19.231]])element('bench',x,z,2.365,.627,.821)
   for(const [x,z] of [[5.588,16.477],[23.475,13.412],[29.113,6.973]])element('globe',x,z,.147,.147,3.354)
   for(const [x,w] of [[4.076,9.138],[21.731,18.114]])element('picket',x,17.287,w,.138,.805)
   element('bus',28.77,25.93,3.879,1.44,2.553,1.032)
   for(const [x,z] of [[-16.858,15.87],[-23.466,25.116],[-7.124,29.384],[.67,32.467],[7.794,28.882],[9.763,34.121],[12.417,29.364],[16.863,35.105],[20.561,29.448],[19.587,23.116],[22.457,20.411],[23.221,24.237],[31.27,12.699]])element('pine',x,z,.632,.632,7.451+Math.abs(x)%2.746)
   element('slide',4.982,20.673,5.18,1.71,2.452)
   element('swing',14.661,22.621,4.366,2.641,2.483)
   element('horse',6.062,24.581,1.228,.498,.994)
   element('horse',7.756,24.641,1.228,.498,.994)
   element('basin',33.625,11.836,.63,.684,.989)
   hedge(23.621,5.542,8.798,.773,1.032)
   for(const x of [22.171,26.547,30.895,34.214])element('arbour',x,2.348,.251,.251,3.268)
 }
 {
   const {area,element,hedge}=focus('farmacia')
   area(0,6.854,14.894,15.13)
   for(const x of [-5.27,2.573])hedge(x,4.122,3.118,1.095,.61)
   element('rack',-2.536,4.132,1.912,.883,.884)
   element('pharmacy',3.042,8.275,.254,.258,3.471,-.263)
 }
 {
   const {area,element,hedge}=focus('sardana')
   area(.521,4.541,17.44,10.11)
   element('topiary',-4.237,4.94,.628,.612,2.651)
   hedge(5.347,5.51,3.311,1.094,1.11)
   for(const x of [-3.114,3.523])element('gateLamp',x,5.726,.452,.452,1.695)
 }

 {
   const {area,element}=focus('jaume')
   area(-1.5,2.035,30,7.815)
   for(const x of [-10.369,-7.577,-4.78,4.809,7.585])element('bollard',x,3.98,.139,.139,.766)
   element('market',11.442,4.683,1.733,.199,4.399)
 }
 {
   const {area,element}=focus('termas')
   area(-7.853,4.053,55.161,12.224)
   for(const x of [-8.943,-5.82,-2.636,2.636,5.82,8.943])element('boxWhite',x,5.853,2.655,1.165,.741)
   for(const x of [-28.245,-21.391,-14.481,14.119])element('pine',x,6.158,.659,.653,6.876+Math.abs(x)%2.34)
   element('rack',-12.388,3.964,3.172,.904,.817)
 }
 {
   const {area,element,palm,hedge}=focus('bonterra')
   area(-1,6.291,8.422,16.477)
   for(const x of [-3.11,2.724])element('canopy',x,2.725,.147,.147,2.851)
   element('box',2.671,4.763,1.083,2.186,.546)
   element('box',-3.601,1.758,.782,1.418,.561)
   palm(2.141,10.664,6.982)
   hedge(2.198,7.366,1.682,2.461,1.177)
   element('camp',1.014,11.882,1.286,.178,2.316)
 }
 {
   const {area,element,palm,sun}=focus('bar')
   area(1.632,5.176,18.531,13.858)
   for(const x of [-6.617,-2.94,1.421,6.578])element('canopy',x,4.497,.136,.137,2.811)
   for(const x of [-4.117,3.264,7.955])sun(x,6.762,1.867,'square')
   serve('restaurante-bonterra','bar',[-5.543,-3.306,1.797,4.002,6.143],[2.071],azul)
   serve('restaurante-bonterra','bar',[-5.216,-3.017,2.122,4.419,6.796,9.039],[6.762],azul)
   for(const x of [-6.424,10.557])palm(x,9.44,x>0?6.676:7.117)
   element('box',7.141,9.441,3.492,.602,.512)
 }
 {
   const {area,element,palm,hedge,sun}=focus('bar')
   area(-23.486,5.08,44.927,29.904)
   for(const [x,z] of [[-30.719,9.754],[-31.082,-3.381],[-25.113,13.407],[-3.219,16.894],[-17.889,14.982]])palm(x,z,6.292+Math.abs(z)%2.534)
   for(const [x,z] of [[-27.986,3.126],[-34.221,5.971],[-12.313,-.282],[-19.335,11.654]])sun(x,z,1.495,'reed')
   for(const [x,z,a] of [[-27.466,1.967,-1.7],[-27.473,4.257,-1.7],[-34.392,7.111,1.584],[-34.416,4.835,1.584],[-20.835,10.555,-1.917],[-18.283,11.653,-1.952],[-13.484,.162,-.374],[-11.028,.138,-.402]])element('lounger',x,z,2.267,.761,.457,a)
   hedge(-43.559,5.484,.833,14.716,.896)
   hedge(-31.823,14.592,16.842,.854,1.218)
   hedge(-11.953,18.272,17.264,.854,1.111)
   for(const ring of map.pools||[]){
     const [x,z]=ring[0]
     if(!(x===-578.1&&z===-993.3||x===-571.8&&z===-1004.3))continue
     obstacles.push({p:ring,pinar:'basin'})
     poolDeck.add(ring)
   }
 }
 {
   const {area,element,hedge,palm}=focus('avenida')
   area(18.631,9.341,114.72,7.88)
   for(const x of [-19.041,-15.86,-12.554])element('meetingFlag',x,10.447,.122,.122,7.528)
   for(const x of [-17.197,-9.443,-3.419,6.161,15.791,22.968,29.692])element('pine',x,11.416,.536,.532,6.14+Math.abs(x)%3.27)
   for(const x of [-20.478,-1.983,10.588])palm(x,14.72,6.476)
   hedge(-6.19,8.072,26.29,1.543,1.591)
   hedge(17.844,8.072,21.943,1.546,1.582)
   for(let j=0;j<10;j++)element('ceramic',32.325+4.31*j,7.964,4.312,.251,1.849)
   element('resort',-18.926,7.164,4.281,.17,1.358,Math.PI)
   element('resort',47.615,7.745,5.582,.176,1.117,Math.PI)
 }
 {
   const {area,element,hedge}=focus('azalea')
   area(-2.436,3.449,22.45,8.391)
   for(const x of [-4.424,4.14]){
     element('gateLamp',x,2.944,.478,.478,1.827)
     hedge(x*1.656,2.647,4.282,1.132,1.761)
   }
   element('oleander',-7.922,1.287,1.644,1.314,1.771)
 }
 {
   const {area,element}=focus('burger')
   area(.353,2.231,29.614,15.64)
   // The lane runs right in front of the glass. The tables are on the far
   // strip between this lane and the entrance to the retail park.
   for(const x of [3.916,8.033,12.683])for(const z of [4.71,8.983])element('arbour',x,z,.161,.161,3.248)
   serve('burger-king','burger',[5.036,7.043,9.664,11.712],[6.829],vino)
   element('box',8.361,9.011,6.681,.523,.345)
   element('burgerSign',-7.108,7.584,1.75,.376,5.051)
 }
 {
   const {area,element,palm}=focus('parking')
   area(.419,-10.751,48.937,12.121)
   for(let i=0;i<16;i++){
     const x=-19.521+2.791*i,z=-11.218+.086*x
     if(![2,5,6,9,13].includes(i))car('parking',x,z,-.086)
   }
   for(let i=0;i<=8;i++){
     const x=-20.918+5.582*i
     element('carport',x,-11.209+.086*x,.182,.391,2.927,-.086)
   }
   for(const x of [-20.190,-6.887,8.968,22.358])palm(x,6.778+.086*x,6.464+Math.abs(x)%1.914)
 }
 {
   const {area,element}=focus('lidl')
   // Puerta en la esquina acristalada, con el paso de cebra al lado. Las bicis
   // se dejan al otro lado del vial, como en la foto del Catastro.
   area(0,2.1,9.2,4.2)
   for(const x of [-3.88,-2.31,2.94,4.13])element('bollard',x,4.41,.142,.144,.827)
   element('rack',-10.3,12.71,3.171,.953,.874)
 }
 {
   const {area,element}=focus('euro')
   area(-2.292,4.735,21.614,10.478)
   for(const x of [-10.141,-5.761,-2.367,3.631])element('canopy',x,5.649,.125,.125,3.176)
   for(const x of [-1.767,2.732])element('stone',x,5.634,.286,5.782,.583)
   for(const x of [-9.856,-5.706])element('box',x,6.376,1.754,.632,.528)
 }
 const inCourt=buildingIndex(areas)
 const [a,b,t]=pinarSites.vista,datum=height(a,b)
 function pavement(x,z){
   if(x<a-8||x>a+8||z<b-8||z>b+8)return 0
   const u=(x-a)*Math.cos(t)-(z-b)*Math.sin(t)
   const v=(z-b)*Math.cos(t)+(x-a)*Math.sin(t)
   if(u< -4.685||u> -1.081||v< -2.046||v>2.632)return 0
   return datum+.137*(v<1.88?3:v<2.256?2:1)-height(x,z)
 }
 const poolFloor=ring=>poolDeck.has(ring)?height(...ring[0])+.026:undefined
 return {props,dining,shades,guests,pavement,poolFloor,reserved:(x,z)=>inCourt(x,z,.715)}
}
