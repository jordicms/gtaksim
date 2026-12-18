// The gaps in the row are as important as the houses. Only the walls
// seen across them have evidence for individual openings. No facsimile
// of the reconstruction advertisements on the abandoned court.
const white='#fbfaf4',ochre='#f1c074',pale='#ffdf95',teja='#d4a47f',brown='#76371e'
const slate='#716f6d',silver='#737674'
const flat={tone:white,plain:true,roofTone:'#cec1a8',trim:white,ground:[]}
const casa={...flat,tone:ochre,trim:pale}
const plain={...flat,roofTone:'#868788',trim:'#ebeae5'}
const tiled=(w,h)=>[.501,w,h,.473,.229,white,false]
const fixed=(t,w,y,c=white)=>[t,w,y,.141,.428,c]
const steel=(t,w=1.348,b=.728,c='#e6e3d8')=>[t,w,'persiana',b,2.251,c]
const wood=(t,w=1.091,b=.818,h=2.216)=>[t,w,'mallorquina',b,h,brown]
const clay=(t,w,b=5.552)=>[t,w,b,.358,.206,teja,false]
const roof=(t,d,h=1.172)=>[t,d,h,.497,white,slate]
const arch={from:0,to:0,walkIn:true,guard:0,wall:0,lining:'#dfdad1',inside:'#a9a69d',soffit:.355,
  arc:[.827,'#e1dfd6',.074,.391]}
const ledge=(w,y,c='#b7b3a5')=>[.5,w,y,.107,.296,c]
const returnBay={...casa,porticoSide:true}

export const porche=[
 // Intersecting grey eaves and a recessed white portico across the plot.
 [22316,1,'-484.5,-126.4/-478.7,-126.2/1','5bu',{...plain,storeys:[1,3.376],ground:[steel(.758,1.539)],
   loggias:[{...arch,t:.307,w:3.153,d:1.946,slots:[[.424,1.323,.172,2.237,'carbon']]}],
   ledges:[fixed(.5,6.382,3.194),ledge(6.414,3.341,slate)]}],
 [22316,2,'-478.7,-126.2/-479.5,-114/1','5bq',{...plain,ground:[steel(.251,2.227,.153),steel(.827,1.651)],
   loggias:[{...arch,t:.552,w:3.604,d:2.542,slots:[[.572,1.612,.18,2.299,'vidrio']]}],
   hip:[4.631,.821,.419],ledges:[fixed(.501,12.891,3.187),ledge(12.81,3.331,slate)]}],
 [22316,3,'-479.5,-114/-483.4,-114.3/1','5as',{...plain,ground:[steel(.611,1.985)],ledges:[ledge(4.128,3.263,slate)]}],
 [22316,0,'-484.4,-128.3/-484.5,-126.4/1','5bu',{...plain,ledges:[fixed(.534,2.242,3.148)]}],
 [22316,8,'-490.5,-128.1/-490.5,-128.7/1','5bu',{...plain,ground:[steel(.534,2.768,.089)],ledges:[fixed(.522,2.978,3.117)]}],
 [22316,9,'-490.5,-128.7/-484.4,-128.3/1','5bu',{...plain,ground:[[.54,3.584,'lacado',.02,2.292,'#deded6']],
    ledges:[fixed(.5,6.695,3.126),ledge(6.654,3.253,slate)],hip:[3.92,.574,.367]}],
 [22312,1,'-500.9,-128.7/-490.5,-128.1/1','5bu',{...plain,ground:[steel(.534),steel(.699,1.025)],hip:[3.425,.558,.229],
   ledges:[fixed(.5,10.741,3.206),ledge(10.825,3.287,slate)]}],[22312,0,'-501.2,-125.1/-500.9,-128.7/1','5bc',plain],
 [22315,6,'-490.7,-125.3/-482.7,-124.7/2','5bu',{...plain,storeys:[2,5.854],hip:[10.224,1.076,.276,10.588,.223,null,5.1,silver],
    flues:[roof(.242,1.488,1.447)],ledges:[ledge(8.309,5.814,slate)]}],
 [22315,7,'-482.7,-124.7/-483.4,-114.8/2','5bp',{...plain,upper:[steel(.357,1.685),steel(.786,1.32)],ledges:[ledge(10.322,5.826,slate)]}],
 [22315,8,'-483.4,-114.8/-489.1,-114.8/2','5at',{...plain,upper:[steel(.518,1.341)],ledges:[ledge(6.027,5.809,slate)]}],
 [22314,2,'-501.2,-125.1/-490.7,-124.7/2','5bu',{...plain,storeys:[2,5.592],upper:[steel(.718,1.241)],ledges:[ledge(10.721,5.601,slate)]}],
 [22314,1,'-501.9,-113.5/-501.2,-125.1/2','5bc',{...plain,upper:[steel(.254,1.71),steel(.692,1.169)],ledges:[ledge(11.938,5.543,slate)]}],
 [22314,0,'-498.6,-113.3/-501.9,-113.5/2','5as',{...plain,ledges:[ledge(3.716,5.558,slate)]}],
 [22314,7,'-493.8,-113/-498.6,-113.3/2','5as',{...plain,upper:[steel(.535,2.053)],ledges:[ledge(4.952,5.477,slate)]}],
 [22313,1,'-489.2,-112.7/-493.8,-113/1','5as',{...plain,ground:[steel(.513,2.521)],hip:[3.45,.713,.321]}],
 [22313,0,'-489.1,-114.8/-489.2,-112.7/1','5at',plain],[22313,2,'-493.8,-113/-493.7,-116.4/1','5as',plain],

 // The small return on both storeys remains fully open. The rear doors
 // belong to the separate BU behind the arcade.
 [22305,1,'-468.6,-170.3/-469.1,-162/2','5by',{...casa,storeys:[2,6.438],ledge:true,
    colonnade:{n:2,width:.475,depth:.447,inside:'#97643b',shade:'#cd8e4a',rail:white}}],
 [22305,2,'-469.1,-162/-472.2,-162.1/2','5by',returnBay],[22305,0,'-471.7,-170.5/-468.6,-170.3/2','5br',returnBay],[22305,3,'-472.2,-162.1/-471.7,-170.5/2','5by',returnBay],
 [22303,4,'-471.7,-170.5/-472.2,-162.1/2','5br',{...casa,storeys:[2,6.288],ground:[wood(.241,1.636,.083,2.371),wood(.769,1.841,.081,2.379)],
    upper:[wood(.237,1.669,.093,2.319),wood(.773,1.679,.114,2.347)],
    ledges:[fixed(.5,8.278,6.122,ochre)]}],
 [22303,0,'-472.2,-162.1/-482.4,-162.7/2','5by',{...casa,pitch:[1.631,8.498,.351,teja,.201,3.391],ground:[wood(.753,1.054,.129)],upper:[wood(.337,.781),wood(.699,1.329)],
    hoods:[clay(.326,1.09,5.509),clay(.719,1.657,5.487),clay(.76,1.393,2.369)],
    flues:[[.761,5.129,1.746,.617,ochre,'#4e4c45']],
    ledges:[ledge(10.607,6.263,pale)]}],
 [22303,3,'-481.9,-171/-471.7,-170.5/2','5bt',{...casa,ground:[wood(.449,1.138)],upper:[wood(.392,1.192)],hoods:[clay(.392,1.583,5.543)]}],
 [22303,2,'-482,-168.7/-481.9,-171/2','5bw',casa],[22303,1,'-482.4,-162.7/-482,-168.7/2','5bv',casa],
 [22301,2,'-486.5,-168.9/-482,-168.7/1','5bv',{...casa,hip:[6.023,.659,.276],ledges:[ledge(4.831,3.399,pale)]}],
 [22301,1,'-486.9,-162.9/-486.5,-168.9/1','5bv',casa],[22301,0,'-482.4,-162.7/-486.9,-162.9/1','5bv',casa],
 [22296,0,'-482.4,-162.7/-482.6,-157.7/1','5bx',{...casa,ground:[[.436,2.88,'portada',.037,2.484,'#c89472']],
    ledges:[ledge(5.054,3.273,teja)]}],
 [22296,1,'-482.6,-157.7/-491.3,-158.2/1','5bv',{...casa,storeys:[1,3.051],ground:[steel(.321,3.137,1.31)],
    ledges:[ledge(9.137,3.005,teja)],flues:[[.444,3.162,1.358,.568,ochre,slate]],
    hip:[4.999,.951,.284]}],
 [22298,2,'-490.7,-169.2/-486.5,-168.9/1','5bw',{...flat,hip:[6.084,.656,.134,0,0,null,1.793],ground:[steel(.5,2.637,.271)]}],
 [22296,2,'-491.3,-158.2/-491.1,-163.2/1','5bc',{...casa,ledges:[ledge(5.226,3.001)]}],
 // The house served by the interior path is only glimpsed between
 // the roofs and palms, from the left-hand end of the gap.
 [22294,0,'-491.3,-158.2/-493.8,-158.3/1','5bv',{...flat,ground:[wood(.534,1.651)],hoods:[tiled(2.819,3.261)]}],
 [22294,2,'-493.8,-158.8/-498.3,-159.1/1','5bv',{...flat,ground:[wood(.686,1.617)],hoods:[tiled(4.853,3.264)],hip:[4.59,.78,.309,.126,2.467]}],
 [22294,3,'-498.3,-159.1/-498,-163.5/1','5bc',{...flat,hoods:[tiled(4.532,3.243)]}],
 [22295,1,'-499.9,-163.6/-499.5,-172.2/2','5bc',{...flat,upper:[wood(.337,1.217),wood(.77,1.181)],
    hoods:[clay(.337,1.471),clay(.77,1.452),tiled(8.947,6.409)]}],
 [22295,0,'-498,-163.5/-499.9,-163.6/2','5bv',flat],
 [22295,5,'-491.1,-163.2/-498,-163.5/2','5bv',{...flat,upper:[wood(.633,1.271)],
    loggias:[{t:.243,w:2.935,d:1.778,wall:1.006,guard:0,blind:'carbon',lining:'#d2b292'}],
    hoods:[clay(.631,1.582)],pitch:[1.266,11.616,.508,teja,1.939,.044]}],
 [22295,4,'-490.7,-169.2/-491.1,-163.2/2','5bv',{...flat,upper:[wood(.465,.851)],hoods:[clay(.463,1.214)]}],
 [22295,3,'-490.6,-171.7/-490.7,-169.2/2','5bw',{...flat,ground:[wood(.509,1.223,.154)],upper:[wood(.537,.898)],
    hoods:[clay(.535,1.237)]}],
 [22300,1,'-499.5,-172.2/-499.3,-175.3/2','5bc',flat],[22300,2,'-499.3,-175.3/-490.4,-174.9/2','5bw',{...flat,upper:[wood(.36,1.077),wood(.776,1.178)],hoods:[clay(.36,1.432),clay(.776,1.444)]}],
 [22300,3,'-490.4,-174.9/-490.6,-171.7/2','5bw',{...flat,ground:[wood(.512,1.016)],hoods:[tiled(3.517,6.398)]}]
]
