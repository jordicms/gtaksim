// The return wings and the paired villas on the parking side of Goya.
// Number 54 closes the street with the ridged wicket on la Corte.
const white='#fffdf8',milk='#f5ecd9',cream='#f2deb6',wine='#793733',grey='#666463'
const beige='#ddbc93',rust='#a45f47',stone='#dec9a7',sand='#e2c197'
const ochre='#d2a679',mustard='#ddb24d',dark='#343135'
const wing=(tone,align)=>({tone,align,trim:white,ground:[],roofTone:'#c4936e'})
const back={plain:true,porticoSide:true,ground:[],tone:white}
const rise={...back,aboveCorner:true}
const roller=(t,w,y=.806,h=2.24)=>[t,w,'persiana',y,h,'#f3ede0']
const paleBlind=(t=.5,w=1.288,y=.893,h=2.246)=>[t,w,'mallorquina',y,h,white]
const metal=(t,w)=>[t,w,'media',.84,2.293,white,'barras']
const trim=[.5,3.519,2.297,.213,.139,dark]
const fold=(t,w,x=2.547,d=.249,drop=.127)=>[t,w,x,d,drop,23,'#bc896d',milk]
const sun=(t,w)=>[t,w,2.39,1.103,.482,39,'#b99987',white]
const block=(t,y,h=2.799)=>[t,.295,y,h,.157,-.119,stone,'sillar']
const a=wing(cream,[-272.9,-123.8]),b=wing('#f7f5eb',[-247.4,-122.4])
const c=wing(ochre,[-228.6,-121.3]),d=wing(mustard,[-228.6,-121.3])
const e=wing(white,[-212.4,-119.7]),f=wing(sand,[-186.6,-118.9])
const stagger=[.25,2.428,2.946,.185,.468,'#eadcbd']
export const artalia=[
 // Frai Bartolo. An open side parking space under the dark lean-to,
 // a blue door and a cream half-barrel visor at the chamfer.
 [481,0,'-272.9,-123.8/-276.4,-124/1','F1163',{...a,storeys:[1,5.183],trim:wine,teja:true,
   ground:[[.318,1.203,'vidrio',-.082,2.132,'#67829b','barras'],paleBlind(.507,1.329,3.058,4.538)],
   bonnet:[.307,1.687,2.123,.429,.884,'#fff5dc'],ledges:[[.486,3.472,2.416,.059,.127,'#a8754d']],
   pitch:[.622,7.387,1,'#d7ad8a']}],
 [481,1,'-276.4,-124/-275.6,-131.4/1','F1163',{...a,trim:wine,teja:true,dado:['#ab7653',.733,'vertical'],
   ledges:[[.515,7.479,2.914,.105,2.259,'#bbb69e'],[.519,7.44,2.97,.167,2.346,'#79523e',2.24],
     [.143,.091,-.274,3.25,1.99,'#5b3e31',1.88],[.67,.092,-.234,3.206,1.502,'#5b3e31',1.399]]}],
 [481,2,'-275.6,-131.4/-272.1,-131.2/1','F1163',{...a,trim:wine,ground:[paleBlind(.563,1.135,2.971,4.277)],teja:true}],
 [482,8,'-269.1,-123.6/-272.9,-123.8/1','F1163',{...a,ground:[paleBlind(.425,1.417,1.355,2.912)],trim:wine,teja:true}],
 [482,7,'-266.1,-123.3/-269.1,-123.6/1','F1163',{...a,trim:wine,teja:true,cornerPorch:{width:2.877,depth:3.766,
    pier:[null,cream],stair:['front',1.874,1.239,5,.297,.165,'piedra',stone,'barras',white],
    windows:[[1.291,1.277,.858,2.167,'mallorquina',white],[1.796,1.46,1.271,1.58,'media',white,true]]}}],
 [482,6,'-265.6,-127.3/-266.1,-123.3/1','F1163',back],[482,5,'-266.4,-127.3/-265.6,-127.3/1','F1163',a],[482,4,'-266,-131.1/-266.4,-127.3/1','F1163',{...a,ground:[paleBlind(.487,1.364,1.374,2.87)],trim:wine,teja:true}],
 [482,3,'-269.2,-131.5/-266,-131.1/1','F1163',{...a,ground:[paleBlind(.397,1.09)]}],[482,2,'-269.2,-130.9/-269.2,-131.5/1','F1163',a],[482,1,'-269.3,-131/-269.2,-130.9/1','F1163',a],[482,0,'-272.1,-131.2/-269.3,-131/1','F1163',a],
 // The single upper gallery stands over a raised basement. Both returns
 // share the existing hipped roof. The left garage is under the windows.
 [480,1,'-247.4,-122.4/-257.3,-122.9/2','F1162',{...b,storeys:[2,5.289],teja:true,
   ground:[[.126,2.197,'persiana',.018,1.81,'#e1dbd2']],upper:[paleBlind(.147,1.344,.413,1.803),paleBlind(.413,1.261,.38,1.736)],
   cornerPorch:{width:4.114,depth:3.141,high:true,post:.407,pier:['mamposteria','#dbbc99'],
     insideFinish:['mamposteria','#ba987b'],stair:['front',2.077,1.179,10,.187,.186,'piedra',milk,'barras',white],
     windows:[[2.268,1.284,1.968,2.156,'mallorquina',white,true],[1.789,1.267,1.938,2.27,'portada',white]]},
   ledges:[[.789,4.272,1.814,.122,.231,'#eee9df'],[.789,4.259,5.061,.132,.423,white]],
   valance:[.784,3.936,4.846,.131,.098,23,'#723131','#713938'],ashlar:[[.584,.456,-.329,5.448,.064,-.046,'#d3b99e']]}],
 [480,0,'-247.1,-129.4/-247.4,-122.4/2','F1162',{...rise,teja:true,plain:false,upper:[paleBlind(.782,1.401,.261,1.731)],ledges:[[.218,3.216,1.839,.115,.214,'#f3f0e2']]}],
 [480,2,'-257.3,-122.9/-257,-129.9/2','F1162',{...b,upper:[paleBlind(.456,1.192,.361,1.844)],teja:true}],
 [480,3,'-257,-129.9/-247.1,-129.4/2','6ah',{...b,upper:[paleBlind(.279),paleBlind(.736)],ground:[roller(.246,1.187,.739,1.669)]}],
 // 8. The closed porch wraps around the square stone corner, under
 // two very shallow tiled eaves. The Artalia tile is on the side wall.
 [479,3,'-234.8,-121/-234.3,-128.8/2','F1161',{...c,upper:[paleBlind(.262)],ground:[paleBlind(.283),roller(.782,3.004,.243,2.337)],
   patches:[[.863,1.228,4.293,.592,white,'artalia']],
   ledges:[[.789,3.071,2.28,.222,.133,dark]],ashlar:[block(.589,-.081),block(.981,-.102)],
   skirt:[.297,.232,.477,-4.43,.322,2.941],valance:[.78,3.029,2.549,.329,.082,21,'#ddd1b9',milk],teja:true}],
 [479,2,'-231.1,-120.9/-234.8,-121/2','F1161',{...c,upper:[paleBlind(.466,1.387)],ground:[roller(.5,3.287,.218,2.381)],teja:true,
   ledges:[trim],ashlar:[block(.043,-.119),block(.953,-.111)],
   skirt:[.296,.235,.469,.339,.396,2.944],valance:[.499,3.316,2.584,.233,.084,29,'#ddc6ae',white]}],
 [479,1,'-231.2,-121.4/-231.1,-120.9/2','F1161',c],[479,0,'-228.6,-121.3/-231.2,-121.4/2','F1161',{...c,upper:[paleBlind(.596,1.262)],
   ground:[[.546,1.091,'cuadro',.069,2.322,white]],hoods:[[.552,2.114,2.464,.383,.177,'#5b85ad',false]],teja:true}],
 [479,4,'-234.3,-128.8/-230.2,-128.6/2','F1161',{...c,upper:[paleBlind(.524)],ground:[paleBlind(.565)]}],
 // 6. The white entrance is on the return BELOW the short red tiles.
 [478,2,'-225,-120.6/-228.6,-120.9/2','F1160',{...d,upper:[paleBlind(.508,1.376)],teja:true,ground:[[.526,1.841,'vidrio',.445,2.488]],
    ledges:[[.529,1.782,1.247,.037,.102,white],[.529,1.791,1.897,.038,.102,white]],
    ashlar:[block(.953,-.091)],valance:fold(.505,3.515),skirt:[.359,.279,.443,.143,.402,2.944]}],
 [478,1,'-224.5,-128.3/-225,-120.6/2','F1160',{...d,upper:[paleBlind(.727)],teja:true,ground:[[.172,1.038,'cuadro',.059,2.309],paleBlind(.727,1.328)],
    ashlar:[block(.021,-.11)],ledges:[[.766,2.217,2.773,.081,.692,white],[.471,.116,1.948,.261,.227,cream]],
    skirt:[.354,.277,.45,.327,-3.814,2.947],valance:fold(.234,3.391),pipes:[.873]}],
 [478,3,'-228.6,-120.9/-228.6,-121.3/2','F1160',d],[478,0,'-230.2,-128.6/-224.5,-128.3/2','F1160',{...d,upper:[paleBlind(.699)],ground:[paleBlind(.617)]}],
 // 4. The blue entrance steps are part of the fence. A second flight
 // leads from the garden to the terrace supported by the stone pier.
 [477,0,'-212.4,-119.7/-215.4,-119.9/2','F1159',{...e,upper:[metal(.536,1.184)],teja:true,
   ground:[[.342,1.196,'portal',.661,2.817,white,'barras'],roller(.748,.928,1.21,2.478)],
   ledges:[[.296,1.947,2.979,.142,.736,'#9b4c43'],[.297,1.907,2.901,.096,.706,white]],
   ashlar:[[.022,.146,-.163,6.565,.12,-.132,beige,'sillar']]}],
 [477,1,'-215.4,-119.9/-215.4,-120.4/2','F1159',e],[477,2,'-215.4,-120.4/-218.8,-120.5/2','F1159',{...e,ground:[roller(.54,1.935)],upper:[roller(.594,1.551)],trim:rust,teja:true}],
 [477,3,'-218.8,-120.5/-218.4,-128.1/2','F1159',{...e,ground:[metal(.764,1.197)],upper:[metal(.512,1.09)],trim:rust,teja:true}],
 [477,4,'-218.4,-128.1/-211.9,-127.8/2','F1159',{...e,ground:[roller(.242,1.382)],upper:[roller(.436,1.428)],trim:rust,teja:true}],
 [476,0,'-206.8,-119.4/-212.4,-119.7/1','F1159',{...e,trim:rust,teja:true,cornerPorch:{width:5.007,depth:3.756,post:.364,pier:['sillar','#d3ac83'],
     stair:['front',4.162,1.202,4,.232,.141,'azulejo','#cccbe6','baranda',grey],
     windows:[[1.956,1.469,.632,2.251,'vidrio',white],[3.625,1.179,1.281,1.339,'media',white]]},
   valance:sun(.524,4.937),ledges:[[.527,5.504,3.198,.214,.319,white]],
   skirt:[.269,.283,.297,.164,.25,3.375,'#c6866a']}],
 [476,3,'-206.4,-127.6/-206.8,-119.4/1','F1159',{...rise,plain:false,trim:rust,ground:[metal(.813,1.533)],valance:sun(.226,3.726),
   ledges:[[.242,4.222,3.198,.213,.29,white]],skirt:[.256,.301,.318,.316,-4.117,3.371,'#cb9371']}],
 [476,2,'-211.9,-127.8/-206.4,-127.6/1','F1159',{...e,teja:true,ground:[roller(.693,1.117)]}],
 // 54. Split cornice, stone strip on the joint with the garage bay,
 // brickwork over the right half and a narrow, high stair light.
 [475,0,'-186.6,-118.9/-197.8,-119.4/2','F1158',{...f,plain:true,ground:[[.169,3.124,'persiana',.014,2.296,white],roller(.563,1.484,.956,2.21)],
   strips:[[.69,6.918,'#ecd0ac','ladrillo']],upper:[[.28,.741,'media',.171,1.877],roller(.495,1.359),roller(.659,.633)],
   ashlar:[[.377,.729,-.174,3.792,.074,-.021,stone,'piedra']],
   ledges:[stagger,[.196,4.588,6.318,.177,.379,milk],[.703,7.049,6.118,.099,.411,milk],[.701,7.014,6.25,.182,.569,white],
     [.696,7.246,6.417,.094,.657,milk],[.842,3.519,2.927,.103,.293,white]],
   skirt:[.291,.175,.633,-4.114,.193,6.481,'#d6a784'],
   cornerPorch:{width:3.356,depth:3.171,post:.408,pier:['piedra',stone],
    windows:[[1.943,1.203,.082,2.381,'portada',white],[1.381,1.114,.917,1.282,'vidrio',white,true]]},
   flues:[[.454,1.915,1.404,.527,sand,'huecos']]}],
 [475,3,'-186.2,-126.4/-186.6,-118.9/2','6ak',{...rise,plain:false,teja:true,tone:sand,upper:[roller(.279,1.47),roller(.748,1.256)],
   ground:[roller(.797,1.351)],strips:[[.5,7.435,'#e2cbad','ladrillo']],ledges:[[.216,3.383,2.935,.134,.247,white]]}],
 [475,1,'-197.8,-119.4/-197.4,-126.9/2','F1158',{...f,teja:true,upper:[[.528,.538,'carbon',.064,2.479]],ground:[roller(.872,.916,1.039,2.191)],
   cap:['balaustre',2,.724,milk],skirt:[.318,.239,.416,-4.114,.362,3.896]}],
 [475,2,'-197.4,-126.9/-186.2,-126.4/2','6af',{...f,upper:[roller(.217,1.349),roller(.777,1.267)],ground:[roller(.357,1.488),roller(.713,1.314)],teja:true,
   patches:[[.552,.602,2.741,.746,milk,'persiana']]}]
]
