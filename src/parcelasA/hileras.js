// The five end walls of CP 1096. Window sizes repeat, but the handedness,
// state of the shutters, ground-floor extensions and flues differ.
// Openings at the far end of each run are extrapolations of the row.
const white='#fbfaf3',shade='#e3ded2',dark='#3e3433',tan='#9f6133',walnut='#673824'
const clay='#cea07a',slate='#6a6261',blue='#315082',beige='#edd5b3'
const home={tone:white,trim:white,ground:[],plain:true,roofTone:'#c89466'}
const low={...home,storeys:[1,3.073]}
const w=(x,width,c=white,n='mallorquina',rail)=>[x,width,n,.78,2.088,c,rail]
const shutter=(x,c=white,n='mallorquina',reja)=>w(x,.884,c,n,reja)
const cap=x=>[x,1.121,5.528,.311,.176,'#977059',false]
const line=(x,d,y=3.057)=>[x,d,y,.647,.32,white,false]
const window=(x,w,c=white,n='media')=>[x,w,n,.684,2.411,c]
const door=(x,w,n='carbon',guard)=>[x,w,n,.102,2.429,white,guard]
const val=(x,w,c=blue,y=2.613,d=.401)=>[x,w,y,d,.221,17,c,c]
const wing={from:1,to:1,wall:1.021,soffit:.251,guard:0,d:1.351,inside:'#b8a693',lining:shade}
const bay={from:0,to:0,walkIn:true,soffit:.44,wall:0,guard:0,inside:'#c7ac87',lining:'#e5d7c6'}
const tile=(w,y=2.897)=>[.5,w,y,.532,.293,white,false]
const chimney=(x,d,h=2.041)=>[x,d,h,.432,white,'rejillas']
const row=(coords,d)=>coords.map((x,i)=>chimney(x,d+(i%2?.307:-.11),i%2?2.763:2.493))
const glass=(t,n)=>[-.042,.042].map((k,i)=>[t+k,1.849,n,.87,2.784,i?'#f4f3ec':'#eee7dc'])
const tiny=t=>[t,.492,5.917,.171,'rejilla']
const inner=(x,number=1)=>({t:x,w:4.209,...wing,slots:[[.464,2.112,4.21,1.79,number?'mallorquina':'cerrada',number?walnut:white]]})
const hood=(x,w,h,z=.284)=>[x,w,h,.143,z,white]
const shadeLine=(x,w,y)=>[x,w,y,.631,.263,white,false]
const unit=(t,w,d,slots)=>({...bay,t,w,d,slots})
export const hileras=[
 // Highest northern end grazes the -180 boundary. Only the return of
 // the intersecting BU and its porch are continued beyond it.
 [122,1,'-434.5,-175.8/-433.8,-187.8/2','5cw',{...home,upper:[w(.108,1.261,white,'vidrio'),shutter(.488),shutter(.689),shutter(.885)],
   hoods:[cap(.488),cap(.689),cap(.885)],friezes:[tiny(.394),tiny(.832)],pipes:[.936]}],
 [122,5,'-407.5,-174.4/-430,-175.6/2','5ct',{...home,ridge:[12.041,1.598,6.019,.211,clay,null,4.509,0],
   flues:row([.017,.209,.591,.788,.975],5.588),
   upper:[w(.092,1.649),w(.31,1.106,white,'media'),w(.497,1.517),w(.694,1.388,tan),w(.902,1.507)],
   ground:[window(.11,1.407),window(.295,1.118),window(.479,1.334),window(.734,1.416),window(.915,1.409)],
   hoods:[tile(22.421)],machines:[[.221,3.237,.386],[.778,3.792,.411]],pipes:[.366,.614]}],
 [122,0,'-430,-175.6/-434.5,-175.8/2','5ca',{...home,upper:[w(.554,1.189)]}],
 [123,1,'-430,-174.6/-434.5,-174.8/1','5ct',{...low,ground:[window(.569,2.314,white,'vidrio')],hoods:[tile(4.694,2.811)]}],
 [124,1,'-435.5,-174.9/-434.8,-188.8/1','5bz',{...low,ground:[window(.243,1.551),window(.742,1.319,white,'mate')],hoods:[tile(14.135,2.839)]}],
 [124,0,'-434.5,-174.8/-435.5,-174.9/1','5ct',low],

 // Tall stone stack in front of the second, white-shuttered gable.
 [125,1,'-435.5,-156.3/-434.9,-168.4/2','5ct',{...home,upper:[shutter(.116,white,'media','barras'),shutter(.318,white,'media','barras'),
   shutter(.516,white,'media','barras'),w(.871,1.185,white,'vidrio')],
   hoods:[cap(.116),cap(.318),cap(.516)],friezes:[tiny(.269),tiny(.596)],
   ashlar:[[.223,.657,2.506,5.336,1.473,.001,'#d7c19f']],
   flues:[[.223,-1.136,1.862,.606,white,'rejillas']]}],
 [125,2,'-434.9,-168.4/-407.9,-167/2','5ca',{...home,ridge:[12.108,1.579,6.035,.207,clay],flues:row([.15,.332,.485,.806],5.32),
   upper:[w(.082,1.54),w(.236,1.487),w(.408,1.372),w(.581,1.456),w(.749,1.54),w(.905,1.316)],
   ground:[window(.12,1.306),window(.27,1.651),window(.405,1.56),window(.592,1.704),window(.766,1.432)],
   machines:[[.701,3.62,.417]],hoods:[tile(27.159)],pipes:[.224,.627]}],
 [125,0,'-431,-156/-435.5,-156.3/2','5cb',{...home,upper:[w(.392,1.131,white,'cerrada')]}],
 [125,5,'-408.6,-154.9/-431,-156/2','5cc',{...home,upper:[w(.112,1.511,white,'media'),w(.289,1.514),w(.496,1.311,white,'vidrio'),
    w(.714,1.366,white,'media'),w(.918,1.47,white,'cerrada')],hoods:[tile(22.503)],
   ground:[window(.097,2.069),window(.31,1.669),window(.501,2.011),window(.899,1.74)]}],
 [126,2,'-436.5,-155.3/-436,-165.3/1','5cb',{...low,hoods:[tile(10.297,2.864)],ground:[window(.318,1.264),window(.588,1.345)]}],
 [126,3,'-436,-165.3/-440.5,-165.6/1','5ca',{...low,hoods:[tile(4.707,2.867)],ground:[window(.541,2.968,white,'galeria')]}],
 [126,4,'-440.5,-165.6/-440.3,-170.1/1','5ca',{...low,hoods:[tile(4.674,2.83)],ground:[w(.436,.939,white,'mate','barras')]}],
 [126,5,'-440.3,-170.1/-434.8,-169.8/1','5ct',{...low,hoods:[tile(5.769,2.812)]}],
 [126,1,'-431.1,-155/-436.5,-155.3/1','5cc',{...low,hoods:[tile(5.592,2.838)]}],

 // Two boxed bays, two sets of solar modules and a stone-edged porch.
 [127,1,'-436.8,-132.2/-436.1,-144.5/2','5cd',{...home,
   upper:[w(.108,1.271,white,'media'),shutter(.485,tan),shutter(.697,tan),shutter(.884,tan)],
   hoods:[cap(.485),cap(.697),cap(.884)],friezes:[tiny(.396),tiny(.756)],pipes:[.964]}],
 [127,0,'-409.6,-130.7/-436.8,-132.2/2','5cx',{...home,ridge:[12.291,1.642,6.228,.198,clay,[[.237,4.061,.451,4.791,4,2],[.564,4.984,1.114,4.791,5,2]]],
   flues:row([.099,.238,.319,.526,.795,.876],5.623),
   upper:[w(.075,1.569,tan),w(.217,1.378,tan),w(.289,.923,tan),w(.409,1.467),
     w(.577,1.465,white,'media'),w(.731,1.36),w(.912,1.68)],
   ground:[window(.253,1.611),window(.415,1.695),window(.584,1.342),window(.754,1.714),window(.92,1.823)],
   hoods:[tile(27.401,3.145)],pipes:[.309,.664],
   ledges:[hood(.082,4.209,5.998,.493),hood(.258,3.829,6.019,.505)],
   strips:[[.035,.267,white,null,1],[.142,.268,white,null,1],[.199,.329,white,null,1],[.312,.317,white,null,1]],
   ashlar:[[.012,.463,-.283,3.226,.62,0,'#dac6ad'],[.147,.422,-.233,3.26,.583,0,'#d4b895']],
   loggias:[{...bay,t:.08,w:3.331,d:1.053,soffit:.454,arc:[.697,'#e5c7a6',.198,.417],
     slots:[[.501,1.315,.17,2.141,'vidrio']]}]}],
 [127,3,'-431.6,-144.3/-408.9,-143.1/2','5cc',{...home,upper:[w(.451,1.482,tan)]}],
 [127,4,'-408.9,-143.1/-409.6,-130.7/2','5cc',{...home,upper:[w(.114,1.381),w(.306,1.27),w(.505,1.684),w(.719,1.486),w(.902,1.353)],
    hoods:[tile(22.914)],ground:[window(.116,1.441),window(.323,1.584),window(.556,1.436),window(.784,1.701)]}],
 [128,1,'-437.8,-132.2/-437.1,-145.6/1','5cu',{...low,ground:[window(.301,1.13),window(.55,1.272),window(.799,1.527)],hoods:[tile(13.486,2.904)]}],
 [128,2,'-437.1,-145.6/-431.6,-145.3/1','5cc',{...low,ground:[window(.415,2.27)],hoods:[tile(5.743,2.901)]}],
 [128,0,'-436.8,-132.2/-437.8,-132.2/1','5cu',{...low,ashlar:[[.51,.94,-.325,3.245,.205,0,'#d6b894']],hoods:[tile(1.251,2.887)]}],

 // Dark enclosed gallery on the white wall behind the newer horizontal slats.
 [130,2,'-437.8,-112.4/-437.2,-124.8/2','5cf',{...home,storeys:[2,6.884],upper:[shutter(.106,walnut),shutter(.319,walnut,'carbon'),shutter(.513,walnut),
   w(.88,1.028,white,'carbon')],hoods:[cap(.106),cap(.319),cap(.513),line(.645,10.122,2.888)],
   ground:[w(.248,.87,white,'vidrio','barras'),window(.442,2.174,white,'vidrio'),window(.662,2.194,white,'vidrio'),door(.861,.903)],
   machines:[[.611,3.101,.431]],pipes:[.956],frame:white,friezes:[tiny(.225),tiny(.597)],
   ledges:[...[.342,.536,.556,.757].map(x=>[x,.072,.623,2.469,.127,dark]),hood(.635,9.573,2.701,.579)]}],
 [130,1,'-410.6,-111/-437.8,-112.4/2','5cy',{...home,ridge:[12.356,1.616,6.213,.201,clay],
   flues:row([.071,.24,.347,.479,.647,.764,.905],5.853),
   upper:[w(.102,1.711,walnut),w(.261,1.716,tan),w(.43,1.327,white,'cerrada'),w(.559,1.51,walnut),
      w(.743,1.501,white,'media'),w(.931,1.617)],
   ground:[window(.12,2.11,white,'vidrio'),window(.249,1.638),window(.433,1.656),window(.568,1.672),
     window(.75,1.768),window(.938,1.624)],hoods:[tile(27.372)],pipes:[.165,.476,.808]}],
 [130,3,'-437.2,-124.8/-410,-123.3/2','5cu',{...home,
   upper:[w(.077,1.621),w(.25,1.439),w(.421,1.51),w(.571,1.6,tan),w(.762,1.384,tan),w(.918,1.568,walnut)],
   ground:[window(.081,1.689),window(.286,1.512),window(.438,1.663),window(.6,1.579),window(.759,1.807),window(.907,1.679)],
   machines:[[.849,3.481,.397]],pipes:[.17,.668]}],
 [130,0,'-410,-123.3/-410.6,-111/2','5cu',{...home,upper:[w(.213,1.159),w(.652,1.206)]}],

 // Open corner, three enclosed galleries, an open balcony and the
 // final awning over the BU annex. Two of the six units share a pier.
 [115,1,'-439.3,-88.1/-438.7,-100.2/2','5ch',{...home,upper:[shutter(.115,white,'media'),shutter(.312),shutter(.505,white,'vidrio')],
   shutters:[[.115,.895,3.961,1.299,white,.347],[.505,.894,3.955,1.288,white,.367]],
   hoods:[cap(.115),cap(.312),cap(.505),[.501,1.17,2.533,.31,.173,clay,false]],
   ground:[shutter(.5,white,'media','barras')],loggias:[{...wing,t:.876,w:1.273,d:.548,slots:[]}],
   friezes:[tiny(.208),tiny(.579)],pipes:[.961]}],
 [115,0,'-416.6,-86.9/-439.3,-88.1/2','5cl',{...home,ridge:[12.124,1.553,6.142,.153,clay,null,0,4.436],
   flues:row([.041,.192,.349,.55,.663,.779,.953,1.136],5.619),upper:[...glass(.297,'media'),...glass(.5,'vidrio'),...glass(.698,'vidrio')],
   ground:[window(.453,2.032,white,'vidrio'),window(.546,2.027,white,'vidrio')],pipes:[.196,.604,.804],
   loggias:[unit(.1,4.138,1.556,[[.411,1.414,.236,2.337,'vidrio',white,'#734832']]),
     unit(.298,4.109,2.124,[[.5,2.11,.243,2.277,'mallorquina',walnut]]),
     unit(.697,4.103,1.877,[[.476,2.042,.239,2.324,'vidrio',white,slate]]),
     unit(.897,4.044,1.785,[[.531,1.926,.311,2.187,'vidrio',white,'#724630']]),
     inner(.1,0),{...inner(.898),unit:[1]}],
   hoods:[shadeLine(.593,18.194,2.786),shadeLine(.099,4.488,6.216),
     shadeLine(.298,4.557,6.481),shadeLine(.499,4.634,6.244),shadeLine(.708,4.346,6.473),shadeLine(.905,4.543,6.256)],
   valances:[val(.099,4.097,beige,2.536,.612),val(.296,4.019),val(.501,4.129,'#304172',2.57,.246),
     val(.701,4.175,'#253976',2.581,.666),val(.901,4.156,'#4c6b8c',2.487,.776),
     val(.103,4.119,beige,5.81,.391),val(.707,4.142,beige,5.908,.338)],
   ledges:[hood(.296,4.536,6.33,.528),hood(.7,4.554,6.347,.55)],
   friezes:[[.299,4.011,.388,.523,'azulejo']]}],
 [115,5,'-412.2,-86.7/-416.6,-86.9/2','5cm',{...home,loggias:[{...inner(.5),w:4.102,d:1.483,wall:.551,guard:.94}],
   valance:val(.498,4.249,beige,5.419,1.229),hoods:[shadeLine(.5,4.537,6.47)],machines:[[.21,3.71,.441]]}],
 [115,2,'-438.7,-100.2/-411.5,-98.7/2','5cy',{...home,upper:[w(.087,1.548),w(.262,1.384),w(.427,1.726),w(.581,1.382),
     w(.757,1.615,white,'media'),w(.912,1.616)],pipes:[.185,.637,.94],
   ground:[window(.11,1.388),window(.259,1.421),window(.428,1.631),window(.557,1.567),window(.731,1.459),window(.912,1.726)],
   machines:[[.853,3.911,.425],[.628,3.372,.387]],valances:[val(.902,3.544,beige,2.279,1.819)]}],
 [115,3,'-411.5,-98.7/-411.8,-92.7/2','5cm',home],[115,4,'-411.8,-92.7/-412.2,-86.7/2','5cn',home],
 [131,1,'-412.4,-81.7/-416.9,-82/1','5cr',{...low,roofTone:clay,hoods:[tile(4.563,2.952)],ground:[door(.15,.917,'nogal'),window(.618,2.852,white,'carbon')]}],
 [131,0,'-412.2,-86.7/-412.4,-81.7/1','5cm',{...low,roofTone:clay}],[131,2,'-416.9,-82/-416.6,-86.9/1','5cr',{...low,roofTone:clay}],
 [129,0,'-411.5,-98.7/-407.6,-98.5/1','5ch',low],[129,1,'-407.6,-98.5/-407.9,-92.5/1','5cm',low],[129,2,'-407.9,-92.5/-411.8,-92.7/1','5cn',low]
]
