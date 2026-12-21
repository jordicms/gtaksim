import {blank,outline,pane,canopy} from './casas.js'

// The gable at 10 has a projecting garage, then two mirrored porches
// with their own upper returns. No. 4 shares the style but its
// upstairs balcony projects from the main wall over a lower BU.
const white='#fbfaf3',yellow='#dbbd91',wood='#754831',iron='#453b38',wall=blank(white)
const tile='#dfa575',teak='#bb834a',shade='#e7e1d4',grey='#848689',green='#859267'
const ten=[-232.7,-247.6],eight=[-204,-244.7],six=[-204,-244.4],four=[-188.7,-244.4],two=[-182.8,-241.4]
const low=(w,d=ten,h=3.023)=>outline(w,white,d,[1,h])
const high=(w,d=ten,h=5.998)=>outline(w,white,d,[2,h])
const cap=(t,w,y,c=white)=>[t,w,y,.622,.365,c,false]
const shutter=(t,w=1.301)=>pane(t,w,'persiana',.718,2.185,white)
const tall=(t,w)=>pane(t,w,'persiana',.217,2.293,white)
const gate=(t,w)=>pane(t,w,'vidrio',.805,2.31,grey,iron)
const lowDoor=[1.083,.076,2.263,'nogal',wood],lowWindow=[1.886,.893,1.382,'vidrio','#a2998a',iron]
const patio=(reverse,d)=>({from:0,to:0,walkIn:true,t:.5,w:5.073,d,wall:0,guard:0,soffit:.222,
    lining:white,inside:shade,posts:[[reverse?.943:.057,.176,.039]],
    slots:[[reverse?.248:.752,...lowDoor],[reverse?.712:.288,...lowWindow]]})
const paired=(w,d,reverse,span)=>{
 const t=reverse?.745:.253
 return {...high(w,d),loggias:[patio(reverse,.772),{from:1,to:1,relative:true,t,w:2.22,d:.745,guard:.818,wall:.105,soffit:.269,
   lining:shade,inside:yellow,rail:iron,kind:'baranda',
   slots:[[.099,.423,.112,2.633,'ladrillo',yellow],[.894,.452,.112,2.633,'ladrillo',yellow],
     [.494,1.314,2.354,.391,'ladrillo',yellow],[.494,1.314,.236,2.111,'persiana',white]]}],
   upper:[shutter(1-t,1.595)],hoods:[cap(.5,span,2.733),cap(.5,span,5.931)],
   ledges:[canopy(.5,span,.573,5.868),[.501,span,.055,.107,.82,'#c59877']]}
}
export const pareadasVegas=[
 [985,0,'-232.7,-247.6/-232.8,-246.1/1','34dd',low([5,2,-236.1,-246.3,4,-232.6,-248.6],ten,2.691)],
 [985,1,'-232.8,-246.1/-236.1,-246.3/1','34dd',{...wall,ground:[pane(.496,2.684,'liston',.038,2.267,'#555758')],hoods:[cap(.497,3.682,2.397)]}],
 [986,0,'-223.9,-254.7/-226.1,-254.9/1','34de',low([5,2,-225.9,-258.2,4,-221.5,-254.6])],
 [987,0,'-229.9,-258.4/-230.2,-255/2','34dd',high([4,2,-232.2,-255.1,3,-231.9,-258.6],ten,4.611)],
 [988,0,'-223.5,-249.2/-227.3,-249.5/1','34de',{...low([12,6,-229.9,-258.4,11,-223.4,-251.7]),pitch:[1.788,8.898,0,'#dfa576',5.273,.106]}],
 [988,7,'-225.9,-258.2/-226.1,-254.9/1','34de',{...wall,ground:[gate(.438,1.188)]}],
 [988,9,'-223.9,-254.7/-224.1,-251.7/1','34de',{...wall,ground:[shutter(.498)]}],
 [989,0,'-223.5,-249.2/-223.7,-247/1','34de',{...low([7,3,-232.6,-248.6,6,-227.3,-249.5]),porticoSide:true}],
 [989,1,'-223.7,-247/-232.7,-247.6/1','34de',{...wall,cornerPorch:{width:3.765,depth:2.175,post:.231,soffit:.366,inside:shade,
   windows:[[2.623,1.371,.136,2.356,'nogal',wood],[.841,1.074,.89,1.418,'media',grey]]},
   ground:[gate(.393,1.396)],ashlar:[[.145,2.553,-.761,3.684,.057,0,'#cab59e','mamposteria']],
   hoods:[cap(.494,9.288,2.694)]}],
 [990,0,'-232.6,-248.6/-236,-248.8/2','34dd',{...high([6,3,-231.9,-258.6,5,-232.5,-249.3],ten,5.183),upper:[shutter(.423,1.275)],pitch:[.63,9.986,1,tile],
    ledges:[[.493,3.473,5.003,.166,.363,wood]]}],
 [990,1,'-236,-248.8/-235.3,-258.8/2','34dd',{...wall,upper:[shutter(.512)]}],

 [983,0,'-204,-244.7/-209.7,-245.1/2','34dg',{...high([5,2,-209,-254,4,-204,-245.4],eight),hip:[9.485,1.264,.226,0,0,undefined,2.962,tile]}],
 [983,1,'-209.7,-245.1/-209,-254/2','34dg',{...wall,ground:[gate(.314,1.201)],upper:[shutter(.362)]}],
 [983,2,'-209,-254/-203.4,-253.5/2','34dg',{...wall,upper:[shutter(.509)]}],
 [984,0,'-204.1,-243.8/-209.8,-244.2/2','34dg',paired([6,3,-204,-244.7,5,-204,-244.1],eight,false,5.814)],
 [981,0,'-198.4,-245/-204,-245.4/2','34di',{...high([6,3,-203.3,-254.8,5,-197.7,-254.3],six),hip:[9.323,1.279,.13,0,0,undefined,2.916,tile]}],
 [981,4,'-203.2,-254.7/-197.7,-254.3/2','34di',{...wall,upper:[shutter(.502)]}],
 [981,5,'-197.7,-254.3/-198.4,-245/2','34di',{...wall,upper:[shutter(.671)],ground:[gate(.721,1.132)]}],
 [982,0,'-198.4,-245/-198.5,-244/2','34di',high([5,2,-204,-244.4,4,-204,-245.4],six)],
 [982,1,'-198.5,-244/-204,-244.4/2','34di',paired([5,2,-204,-244.4,4,-204,-245.4],six,true,5.749)],

 [978,0,'-188.7,-244.4/-188.9,-242.4/1','34dl',low([4,2,-194,-242.8,3,-193.8,-244.8],four)],
 [978,1,'-188.9,-242.4/-194,-242.8/1','34dl',{...wall,loggias:[{...patio(true,1.772),w:4.876}],hoods:[cap(.491,5.477,2.733)]}],
 [979,0,'-190.5,-254.1/-193,-254.3/1','34dl',low([4,2,-192.8,-256.8,3,-190.3,-256.6],four,2.775)],
 [980,0,'-188.7,-244.4/-193.8,-244.8/2','34dl',{...high([5,2,-193,-254.3,4,-188,-254],four),upper:[shutter(.238,1.578),tall(.724,1.349)],
    rails:[[.749,2.367,1.925,'baranda',iron,1,1]],patches:[[.738,2.539,3.066,2.856,yellow,'ladrillo']],
    hip:[9.684,1.32,.292,0,0,undefined,2.635,tile],hoods:[cap(.486,5.853,5.954)]}],
 [980,1,'-193.8,-244.8/-193,-254.3/2','34di',{...wall,upper:[shutter(.433)]}],
 [980,4,'-188,-254/-188.7,-244.4/2','34dl',{...wall,ground:[gate(.48,1.323)],upper:[shutter(.459)]}],

 // The green eave and shutter pair can be seen over the end hedge.
 [975,0,'-172,-243.4/-172.2,-240.6/2','34dn',high([6,3,-175.3,-242.7,5,-174.3,-243.6],two,5.552)],
 [975,1,'-172.2,-240.6/-175.4,-240.8/2','34dk',{...wall,upper:[tall(.472,1.501)],ground:[gate(.524,1.78)],hoods:[cap(.49,3.577,5.468,green)]}],
 [976,0,'-182.8,-241.4/-184.9,-241.5/1','34dl',{...low([4,2,-184.4,-248.8,3,-182.3,-248.7],two),hoods:[cap(.51,2.41,2.838)]}],
 [976,1,'-184.9,-241.5/-184.4,-248.8/1','34dn',{...wall,ground:[gate(.467,1.547)]}],
 [977,0,'-175.4,-240.8/-182.8,-241.4/2','34dn',{...high([11,5,-180.6,-247.9,10,-175.3,-242.7],two),upper:[shutter(.191),shutter(.39),tall(.771,1.677)],
    ground:[gate(.316,1.37),pane(.753,3.16,'galeria',.052,2.536,'#96a4a4')],
    rails:[[.744,3.687,.862,'baranda',iron,1,1]],hoods:[cap(.518,8.296,5.924,green)],
    pitch:[1.172,6.448,.537,tile,.177,2.375],flues:[[.544,.683,1.898,.41,green,'curva']]}],
 [977,1,'-182.8,-241.4/-182.3,-248.7/2','34dn',{...wall,upper:[shutter(.327),shutter(.573)]}]
]
