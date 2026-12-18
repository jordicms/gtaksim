// The southern row of Rafael Gil. References in the CP photograph
// register. The garden is in front of the side porch at BOTH white
// houses. The low timber boards turn onto the narrower entrance flight.
const white='#fffdf6',cream='#f9f1e2',stone='#fffbef',ink='#302a2b',door='#47352a'
const gold='#dfc393',green='#b4c97d',burgundy='#965658',salmon='#efbd96'
const pale=(t,w=1.218,y=.944,h=2.328)=>[t,w,'mallorquina',y,h,white]
const yellow=(t,w)=>[t,w,3.073,.226,.069,21,'#dfb954',white]
const band=(x,w,y=3.023)=>[x,w,y,.144,.127,white]
const back={plain:true,porticoSide:true,ground:[],tone:white}
const second={...back,aboveCorner:true}
const base=(tone,align)=>({tone,trim:white,ground:[],align,roofTone:'#c89c75'})
const a=base(gold,[-274.9,-114.3]),b=base(burgundy,[-251.5,-114.2]),c=base(green,[-251.5,-114.2])
const d=base(salmon,[-237.1,-112.8]),e=base(white,[-217.2,-111.5]),f=base(white,[-196.3,-110.4])
const ledge=[stone,.727,'piedra']
const side=(s,width,depth,offset)=>({...s,
  cornerPorch:{width,depth,post:.308,segments:3,stair:['side',offset,1.396,4,.292,.177,'piedra',stone,'tablones','#985537'],
    windows:[[1.943,1.523,.747,1.992,'mallorquina',door]]},
  pipes:[.031],valance:yellow(.478,width-.27),teja:true})
const grilled=s=>({...s,ground:[[.453,1.337,'mallorquina',1.814,2.833,'#73543d',ink]],dado:ledge,teja:true})
const room=(s,w=1.239)=>({...s,ground:[pale(.5,w,1.398,2.886)],dado:ledge,teja:true})
const edge={from:0,to:0,walkIn:true,wall:0,guard:0,d:2.271,inside:green,lining:green,soffit:.301}
const stripes='#4b9177'
export const tablones=[
 [95,0,'-275.5,-107/-278.7,-107.3/1','F1089',room(a)],[95,1,'-278.7,-107.3/-278.1,-114.5/1','F1089',{...a,teja:true,ground:[pale(.36,1.395,1.627,2.882)],dado:ledge,
   pitch:[.669,3.275,0,'#ddb897']}],
 [95,2,'-278.1,-114.5/-274.9,-114.3/1','F1089',{...a,ground:[pale(.541,1.432,1.447,2.884)],dado:ledge,teja:true}],
 // The BU notch above the gate is over the stair. Do not box it in below.
 [96,0,'-274.9,-114.3/-270.2,-114.1/1','F1089',{...second,ground:[pale(.401,1.187,1.473,2.837)],patches:[[.398,3.738,-.441,1.067,stone,'piedra']],
    teja:true,plain:false}],
 [96,1,'-270.2,-114.1/-270.1,-115.1/1','F1089',back],[96,2,'-270.1,-115.1/-268.8,-114.9/1','F1089',back],[96,3,'-268.8,-114.9/-268.9,-113.9/1','F1089',back],[96,4,'-268.9,-113.9/-267.5,-113.8/1','F1089',back],
 [96,5,'-267.5,-113.8/-267.8,-110/1','F1089',{...a,cornerPorch:{width:3.654,depth:3.414,post:.303,segments:5,
    stair:['side',1.948,1.317,6,.295,.154,'piedra',stone,'balaustre',white],pier:[null,gold],
    windows:[[1.799,1.372,.937,2.118,'mallorquina',white]]},
    teja:true,valance:[.511,3.336,3.132,.239,.116,14,'#efe5cf',cream]}],
 [96,6,'-267.8,-110/-268.6,-109.3/1','F1089',a],[96,7,'-268.6,-109.3/-268.9,-105.6/1','F1089',room(a,1.034)],[96,8,'-268.9,-105.6/-271.2,-105.8/1','F1089',{...a,cap:['balaustre',2,.724,white]}],
 [96,9,'-271.2,-105.8/-271.2,-106.6/1','F1089',a],[96,10,'-271.2,-106.6/-275.5,-107/1','F1089',room(a)],
 // 9. The porch is continuous between the two wings. A single blue
 // glazed pier supports the junction of the two lower roofs.
 [97,3,'-257.9,-106.3/-257.4,-114.5/2','F1090',{...second,tone:burgundy,trim:white,frame:white,surround:cream,
   upper:[[.641,1.021,'media'],[.82,1.291,'media']],ground:[[.824,1.152,'media',.711,2.252]],
   ledges:[band(.244,4.039,2.911),band(.498,8.225,6.317)],
   valance:[.232,3.817,2.614,.221,.095,29,stripes,white],skirt:[.262,.211,.379,.311,-4.126,3.077]}],
 [97,4,'-257.4,-114.5/-251.5,-114.2/2','F1090',{...b,upper:[[.531,1.414,'media']],frame:white,teja:true,
   cornerPorch:{width:5.598,depth:3.883,post:.377,inside:green,pier:['flor','#a0bdff'],
     windows:[[1.799,1.513,.773,1.495,'media',white],[3.716,1.087,-.048,2.257,'portada',white],[2.718,1.212,.821,1.446,'vidrio',white,true]]},
   ledges:[band(.51,6.154,2.904)],valance:[.511,5.818,2.697,.156,.051,35,stripes,white],
   skirt:[.283,.207,.393,0,.387,3.069]}],
 [97,0,'-248.8,-105.7/-250.8,-105.8/2','F1090',{...b,upper:[pale(.5,.835)]}],[97,1,'-250.8,-105.8/-253.1,-106/2','F1090',b],
 [97,2,'-253.1,-106/-257.9,-106.3/2','F1090',{...b,teja:true,ground:[pale(.681)],upper:[pale(.278)]}],
 // 7. The porch behind the lowered blind has three hanging pots on
 // the return. The chimney is on the outside of the green wall.
 [98,0,'-251.5,-114.1/-244.3,-113.7/2','F1091',{...c,upper:[[.328,1.543,'vidrio'],[.748,1.328,'vidrio']],frame:cream,
   loggias:[{...edge,t:.516,w:6.528,slots:[[.267,1.377,.712,1.578,'media'],[.718,1.221,-.08,2.341,'vidrio']]}],
   valance:[.513,6.614,1.534,.349,1.134,39,'#4e9880','#fffbed'],
   ledges:[band(.492,7.287,2.885)],skirt:[.261,.214,.397,.287,0,3.039],teja:true}],
 [98,1,'-244.3,-113.7/-244.8,-104.9/2','F1091',{...c,upper:[[.622,.907,'vidrio']],frame:white,
   ground:[[.349,1.106,'portada',.018,2.283],pale(.752)],teja:true,
   skirt:[.282,.214,.399,-4.217,.249,3.029],
   ashlar:[[.469,.49,-.346,8.14,.322,-.147,white,null]],
   flowers:[[.724,.727,.321,.194],[.909,1.683,.381,.097],[.73,1.454,.302,.09],[.798,.968,.281,.151],
     [.628,1.751,.252,.069],[.582,1.044,.247,.221],[.635,1.211,.363,.103]],
   ledges:[band(.756,4.726,2.874),[.431,.14,2.183,.211,.174,cream],[.823,.143,2.197,.209,.162,cream]]}],
 [98,2,'-244.8,-104.9/-248.8,-105.2/2','F1091',{...c,upper:[pale(.392)],ground:[pale(.563)]}],[98,3,'-248.8,-105.2/-248.8,-105.7/2','F1091',c],
 // The tall feature is a stone chimney against a two-storey wall,
 // not another complete storey over the west wing.
 [99,2,'-240.3,-113/-237.1,-112.8/3','F1092',{...d,storeys:[2,6.292],upper:[pale(.638)],ground:[pale(.662,1.358)],
    skirt:[.347,.258,.45,.011,.381,3.051],teja:true}],
 [99,1,'-240.8,-105.4/-240.3,-113/3','F1092',{...d,upper:[pale(.338),pale(.726)],ground:[pale(.579)],teja:true}],
 [99,0,'-237.5,-105.2/-240.8,-105.4/3','F1092',{...d,ground:[pale(.497)]}],
 [103,2,'-237.1,-112.8/-232.9,-112.6/2','F1092',{...d,storeys:[2,6.292],ground:[pale(.499,1.498)],teja:true,
   skirt:[.337,.25,.461,.269,.012,3.056],
   ashlar:[[.971,.693,-.235,7.842,.416,-.167,'#c7ab83']],
   ledges:[[.972,.823,7.544,.124,.497,'#d7c6a9',-.197],[.971,.763,7.746,.11,.464,'#e1cfb1',-.181]],
   flowers:[[.952,1.618,.373,.435],[.962,2.36,.425,.438],[.934,2.78,.454,.489],[.842,2.729,.391,.331],
     [.797,2.738,.406,.393],[.721,2.741,.371,.342],[.918,3.024,.391,.472]]}],
 [103,3,'-232.9,-112.6/-233.1,-108.6/2','F1092',{...d,upper:[pale(.623,1.27,.241,2.351)],teja:true}],
 [103,4,'-233.1,-108.6/-233.3,-105/2','F1092',{...d,upper:[pale(.287)],teja:true}],[103,0,'-233.3,-105/-237.5,-105.2/2','F1092',{...d,upper:[pale(.344)]}],
 [100,2,'-232.9,-112.6/-229.5,-112.4/1','F1092',{...second,valance:[.509,3.174,2.619,.298,.159,21,'#e2cbab',white],
   skirt:[.307,.223,.431,.351,.331,3.094]}],
 [100,3,'-229.5,-112.4/-229.7,-108.4/1','F1092',{...d,cornerPorch:{width:3.814,depth:3.177,post:.343,pier:[null,'#d4aa7e'],
    windows:[[1.801,1.491,.557,1.886,'mallorquina',white,true],[1.235,1.362,.582,1.977,'vidrio',white]],
    stair:['side',1.69,1.147,4,.317,.141,'mamposteria','#cfb598','baranda',white]},
   valance:[.517,3.611,2.661,.296,.14,23,'#e2cbab',white],
   skirt:[.286,.26,.466,.331,.337,3.095],ledges:[[.499,3.951,3.282,.253,.046,white]],cap:['baranda',3,.831,white]}],
 [100,4,'-229.7,-108.4/-230.4,-108.4/1','F1092',d],[101,3,'-230.4,-108.4/-230.6,-104.8/1','F1092',{...d,ground:[pale(.472,1.547)],cap:['baranda',2,.759,white]}],
 [101,0,'-230.6,-104.8/-233.3,-105/1','F1092',d],[102,0,'-230.6,-104/-233.3,-104.2/1','F1092',d],[102,1,'-233.3,-104.2/-233.3,-105/1','F1092',d],[102,3,'-230.6,-104.8/-230.6,-104/1','F1092',d],
 [104,1,'-217.2,-111.5/-212.4,-111.3/1','F1093',{...second,ground:[pale(.707,1.172,1.297,2.747)],patches:[[.641,3.287,-.321,1.014,stone,'piedra']],
   plain:false,teja:true}],[104,2,'-212.4,-111.3/-211,-111.3/1','F1093',back],[104,3,'-211,-111.3/-209.7,-111.2/1','F1093',back],
 [104,4,'-209.7,-111.2/-209.9,-107.1/1','F1093',side(e,3.933,3.328,1.748)],[104,5,'-209.9,-107.1/-210.8,-107.2/1','F1093',{...e,dado:ledge}],
 [104,6,'-210.8,-107.2/-211,-103.9/1','F1093',grilled(e)],[104,7,'-211,-103.9/-211,-102.6/1','F1093',e],[104,8,'-211,-102.6/-213.3,-102.7/1','F1093',room(e,1.051)],
 [104,9,'-213.3,-102.7/-213.2,-104/1','F1093',e],[104,10,'-213.2,-104/-217.6,-104.1/1','F1093',room(e)],
 [105,0,'-221.4,-104.2/-221.1,-111.6/1','F1093',room(e)],[105,1,'-221.1,-111.6/-217.2,-111.5/1','F1093',{...room(e),pitch:[.554,7.46,0,'#dfbb99']}],
 [105,3,'-217.6,-104.1/-221.4,-104.2/1','F1093',room(e)],
 [106,1,'-196.3,-110.4/-190.9,-110.2/1','F1094',{...second,ground:[pale(.661,1.337,1.327,2.655)],patches:[[.59,4.331,-.36,1.042,stone,'piedra']],
   plain:false,teja:true}],[106,2,'-190.9,-110.2/-189.8,-110.2/1','F1094',back],[106,3,'-189.8,-110.2/-188.6,-110.1/1','F1094',back],
 [106,4,'-188.6,-110.1/-188.8,-106.1/1','F1094',side(f,3.818,3.414,1.742)],[106,5,'-188.8,-106.1/-189.5,-106.1/1','F1094',{...f,dado:ledge}],
 [106,6,'-189.5,-106.1/-189.6,-102.9/1','F1094',grilled(f)],[106,7,'-189.6,-102.9/-196.6,-103.1/1','F1094',room(f,1.476)],
 [107,0,'-200.4,-103.2/-200.1,-110.6/1','F1094',room(f)],[107,1,'-200.1,-110.6/-196.3,-110.4/1','F1094',{...room(f),pitch:[.497,7.339,0,'#e1c2a4']}],
 [107,3,'-196.6,-103.1/-200.4,-103.2/1','F1094',room(f)]
]
