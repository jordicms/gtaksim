import {kit,ivory,sand,white,ink,wood,green,light,clay} from './hotelGardens.js'
import {pinarSites as sites} from './pinarlandia.js'

const sea='#1d767d',ochre='#dca553',silver='#a7afad',moss='#236e47',dark='#293737'
const brick='#a6674c',stone='#cbbaa2',water='#51818a',red='#c73527',sky='#a2c6cd'
const tile='#c29f82',pale='#e9e2d3',gold='#eab441',blue='#294978'

function washing(view){
 const {b,t,sign,floor}=kit(view,sites.lavalu)
 floor('#818988',0,2.139,14.216,4.271,.071,'#929a9a')
 for(const x of [-4.284,0,4.284]){
   b(red,x,1.681,3.126,4.246,.133,3.546)
   b(red,x,3.418,3.054,4.301,.388,.202)
   sign('LAVALU',x,3.528,3.064,3.248,.327,red,ivory)
   b(white,x,1.461,2.936,.093,.074,2.575)
   b(ink,x,2.564,2.964,1.244,.053,.063)
   for(let j=0;j<10;j++){
     const a=(j+.5)*Math.PI/10
     b(ink,x+.894*Math.cos(a)-.27,2.564,2.964-1.026*Math.sin(a),.326,.048,.045,0,0,Math.atan2(1.026*Math.cos(a),.894*Math.sin(a)))
   }
   for(const s of [-1,1])floor(white,x+1.328*s,2.041,.09,3.985,.075)
   floor('#647f83',x,1.77,1.568,2.152,.073)
   floor(dark,x,3.865,2.954,.247,.078)
   for(let j=-9;j<=9;j++)floor(silver,x+j*.151,3.861,.059,.257,.081)
 }
}

function market(view){
 const {b,floor,sign}=kit(view,sites.jaume)
 floor('#bbb9ad',0,2.554,23.634,5.08,.087,'#b4b1a6')
 for(const z of [1.207,3.91])floor('#555a57',0,z,23.646,.255,.096)
 b(silver,0,.331,3.486,23.257,.178,.818)
 b('#5f6e68',0,.721,3.407,23.254,.096,.082)
 for(const x of [-6.146,6.136]){
   b(white,x,.498,2.138,.102,2.407,.121)
   b(stone,x,.517,.437,7.963,.262,.312)
 }
 // The taller block faces Barcelona, across the camping entrance.
 const side=kit(view,sites.termas)
 side.floor('#bcbdb3',-5.678,4.944,47.841,9.888,.094,'#c7c9be')
 side.floor('#81a044',0,5.966,21.672,3.716,.101,'#87a94a')
 side.floor('#d2d1bd',0,5.047,2.733,9.976,.105)
 for(let j=0;j<12;j++)side.floor(pale,-9.843+j*1.784,5.962,.561,3.772,.107)
 side.b('#b9c3c0',0,.242,3.226,22.017,6.418,.52)
 for(let i=0;i<35;i++)side.b('#838f90',0,.521,.241+i*.176,22.05,.023,.043)
 side.b(dark,0,.783,2.087,11.948,4.159,.563)
 for(let i=-3;i<=3;i++){
   const x=i*1.638
   side.b(i===0?'#142d2d':i%2?'#477077':'#3e5b61',x,1.083,1.783,1.583,3.213,.094)
   side.b(silver,x,1.164,.632,1.571,.08,.063)
   side.b('#c1c7bd',x,1.167,1.277,1.57,.064,.076)
   side.b(white,x-.804,1.099,1.785,.086,3.242,.176)
   side.b(i%2?gold:moss,x,1.142,1.718,.32,.172,.037)
   if(Math.abs(i)!==0)side.b('#9cb8b4',x-.478,1.152,2.634,.166,.881,.027,0,0,-.415)
 }
 side.b(ink,0,1.543,3.663,12.266,.244,1.907)
 side.b(silver,0,2.401,3.717,12.372,.197,.235)
 side.sign('MERCADONA',0,.575,5.107,11.274,1.536,'#bfc9c5','#116a43')
 for(const x of [-8.157,8.157]){
   side.b(water,x,.532,1.543,2.529,2.903,.139)
   for(const j of [-1,0,1])side.b(silver,x+j*1.225,.665,1.515,.078,2.951,.079)
 }
}

function bonterra(view,awning){
 const k=kit(view,sites.bonterra),{b,sign,floor}=k
 floor('#d0b894',-.209,5.894,7.216,11.846,.078,'#caba9e')
 floor('#efd245',-3.721,7.815,.227,14.842,.09)
 awning(k,-.228,.134,2.925,2.759,5.997,.527,sea,'BONTERRA   RESORT',white)
 b(white,2.878,6.806,3.136,1.314,.216,13.512)
 sign('RECEPCIÓN',1.213,3.026,2.014,2.16,.393,white,sea)
 const deck=kit(view,sites.bar)
 // A thin layer under the horizontal water stays below the copings.
 deck.floor('#dbc6a0',-24.788,4.218,39.17,20.216,.026,'#e1ccac')
 deck.floor('#dfc7a4',-13.111,15.752,20.729,4.062,.026)
 deck.floor('#dfc7a4',-3.574,11.971,10.051,5.301,.026)
 // Air photographs show tile over the restaurant and solar modules
 // over the wider rear block. Use the same roof height as its shell.
 const roof=kit(view,deck.q(-30.1,-28.5))
 const level=roof.y0+3.517-deck.y0
 deck.b('#b5613e',-.314,-5.517,level+.109,14.289,.18,10.914)
 for(let j=0;j<66;j++)deck.t('#c8794b',-7.158+j*.208,-5.477,level+.194,.081,10.893,.082,0,Math.PI*.5)
 for(let j=0;j<7;j++){
   const n=j<3?10:4
   for(let i=0;i<n;i++){
     const x=-27.497+i*1.892,z=-24.965+j*1.419
     deck.b(white,x,z,level+.179,1.844,.164,1.275,0,.146)
     deck.b('#354856',x,z,level+.261,1.752,.081,1.212,0,.146)
   }
 }
 const cafe=kit(view,sites.bar)
 cafe.floor('#d0a47b',1.678,4.622,16.988,9.413,.078,'#d7ad8a')
 cafe.floor(pale,10.243,-3.464,2.516,23.467,.075)
 awning(cafe,0,.506,4.638,2.744,13.716,.423,ivory,'BONTERRA    Bar Restaurante',sea)
 cafe.b(white,0,4.528,2.67,13.623,.129,.143)
 for(const x of [-5.381,-2.698,.022,2.852,5.669]){
   cafe.t(ink,x,2.716,2.782,.022,.49,.022)
   cafe.o('#ffd497',x,2.716,2.442,.148,.166,.148)
 }
 const camp=kit(view,sites.avenida)
 camp.floor('#c8b7a3',17.571,6.714,111.192,2.019,.098,'#d4c8b7')
 camp.floor('#91a852',5.469,10.701,49.294,5.833,.068,'#9bb360')
 // The kerb bends around the entrance instead of crossing the service lane.
 for(let j=0;j<15;j++){
   const a=j*.061
   kit(view,camp.q(-21.776-3.218*Math.sin(a),9.37-3.211*Math.cos(a),-a)).b('#ffd13b',0,0,.162,.241,.179,.147)
 }
 for(let j=0;j<8;j++){
   const bay=kit(view,camp.q(36.823+j*5.496,10.159,Math.PI))
   bay.b(ivory,0,0,3.41,5.435,.237,1.57)
   bay.b('#b56d41',0,0,3.77,5.425,.193,2.343,0,.226)
 }
}

function parking(view){
 const k=kit(view,sites.parking)
 for(let j=0;j<8;j++){
   const x=-18.127+5.582*j
   // The car park drops more than two metres along the portico.
   const cell=kit(view,k.q(x,-11.209+.086*x,-.086))
   const delta=cell.point(2.791,0,0)[1]-cell.point(-2.791,0,0)[1]
   const tilt=Math.atan2(delta,5.582)
   cell.b('#9da7a3',0,0,3.111,5.645,.163,5.78,0,0,tilt)
   for(const z of [-2.814,2.814])cell.b('#657172',0,z,3.047,5.66,.238,.138,0,0,tilt)
   for(const u of [-2.791,0,2.791])cell.floor(white,u,0,.089,5.458,.089)
 }
 const shop=kit(view,sites.lidl)
 shop.floor('#c9c4b8',0,2.081,9.079,4.161,.084,'#d7d1c6')
 // Un rótulo cuadrado en cada cara de la esquina, a la altura de la foto
 for(const [x,z,a] of [[-.2,.21,0],[4.51,-3.1,Math.PI/2]]){
   const face=kit(view,shop.q(x,z,a)),y=5.76+shop.y0-face.y0
   face.b('#17489a',0,0,y,3.04,3.04,.22)
   face.o('#d8232a',0,.09,y,1.36,1.36,.065)
   face.o('#ffe01e',0,.12,y,1.25,1.25,.07)
   face.sign('LIDL',0,.21,y,1.86,.68,'#ffe01e','#17489a')
 }
 const king=kit(view,sites.burger)
 king.floor('#86a94a',7.992,6.811,10.491,5.028,.051)
 king.floor('#c5a68d',8.247,6.811,9.192,4.316,.081,'#d6b69b')
 king.b(white,0,.392,4.398,20.027,.426,1.296)
 king.b(red,-5.535,.411,4.678,8.872,.129,1.316)
 king.b('#f9efce',8.25,6.823,3.274,9.418,.189,4.919)
 for(const z of [4.382,9.276])king.b(brick,8.25,z,3.141,9.482,.29,.238)
 for(let j=0;j<14;j++)king.b(wood,4.034+j*.651,6.821,3.116,.104,.158,4.697)
}

function euro(view){
 const k=kit(view,sites.euro),{b,sign,floor}=k
 floor('#ccbfa8',-2.807,5.881,15.425,6.324,.099,'#d2c2aa')
 b('#5a8185',-7.839,1.831,1.763,5.169,3.358,.127)
 for(let i=-3;i<=3;i++)b(white,-7.839+.85*i,1.915,1.781,.061,3.451,.071)
 b(red,-3.062,2.523,4.598,14.148,.884,.482)
 sign('MERCA   EURO',-2.116,2.781,4.605,7.991,.783,red,ivory)
 for(const s of [-1,1])for(let j=0;j<3;j++)
   k.o([gold,blue,white][j],-3.051+s*(5.433+.623*j),2.812,4.604,.228,.243,.059)
 b(white,-3.257,5.642,3.089,14.256,.167,.14)
 for(let j=0;j<20;j++)b(white,-10.117+j*.716,4.086,3.182,.119,.133,3.183)
 for(const y of [4.969,5.93])b(white,-3.073,1.641,y,14.522,.117,.138)
 view.local(sites.euro,view.glass,sky,-3.073,1.628,5.447,14.379,1.016,.057)
 for(let i=-5;i<=5;i++)b(silver,-3.088+1.384*i,1.638,5.44,.06,1.011,.088)
 const home=kit(view,sites.azalea)
 home.floor('#bdb19e',0,1.891,7.976,3.763,.071)
 for(let j=0;j<=8;j++)home.b(white,-3.163,.098,.247+j*.339,1.392,.216,.085)
}
export function barcelonaView(view,awning){
 washing(view)
 market(view)
 bonterra(view,awning)
 parking(view)
 euro(view)
}
