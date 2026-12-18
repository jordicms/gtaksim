// Oceania. The longitudinal walls are partly visible across the lots
// and through the wide gap facing the two pruned trees.
const white='#fbfaf4',wood='#874527',brown='#562d24',tile='#d7ad87'
const base={plain:true,ground:[],tone:white,roofTone:'#c89170',trim:white}
const shoe=(t,w=1.267,y=.771,c=wood,h=2.078)=>[t,w,'mallorquina',y,h,c]
const bars=(t,w,b=.814,h=2.257)=>[t,w,'vidrio',b,h,'#eee8df','#f4f4e9']
const eave=(w,y=3.111,d=.426)=>[.5,w,y,d,.215,white,false]
const gasket=(w,y=3.254)=>[.48,w,y-.137,.139,.328,white]
const mullion=(t,w=.156,b=-.216,h=3.147)=>[t,w,b,h,.546,white,.413]
const teeth=(t,w,y)=>[t,w,y,.398,.166,white,false]
const cut=(t,w,y=5.583)=>[t,w,y,.124,.289,white]
const arch={from:0,to:0,walkIn:true,guard:0,wall:0,inside:'#b8b2a1',lining:'#d1cbc1',soffit:.208}
const hood=(c,h)=>[.88,.313,h,.566,c,'huecos']

export const canalon=[
 // 6. Paired windows and a proper opening under the tiled overhang.
 // The chimney is unusually far forward beside the little porch.
 [22320,1,'-525.2,-112.8/-525,-115.8/1','5ba',{...base,storeys:[1,3.027],hoods:[eave(3.399,2.788,.986)],
   loggias:[{...arch,t:.447,w:1.886,d:1.188,slots:[[.496,1.323,.067,2.266,'cortina','#e5c7b4']]}],
   ledges:[gasket(3.467,2.769),mullion(.926,.114,.028,2.726)]}],
 [22320,0,'-523.4,-112.7/-525.2,-112.8/1','5bh',{...base,hoods:[eave(2.146,2.77)]}],
 [22321,1,'-523.4,-112.7/-523.2,-115.7/2','5ba',{...base,storeys:[2,6.011],upper:[shoe(.234,1.143,.824)],
   ledges:[gasket(3.314,5.965)],hoods:[eave(3.252,6.003)],flues:[[.784,.144,1.762,.521,white,'huecos']]}],
 [22321,3,'-524.6,-115.8/-524.5,-118/2','5ba',{...base,upper:[shoe(.399,1.117,.81)],ground:[bars(.35,1.019)],
   ledges:[[.914,.567,2.731,4.676,.456,white,-.314],gasket(2.616,2.739)],hoods:[eave(2.566,6.023),eave(2.621,2.819,1.159)],
   machines:[[.045,3.812,.346]]}],
 [22321,2,'-523.2,-115.7/-524.6,-115.8/2','5ba',{...base,hoods:[eave(1.742,6.04)]}],
 [22321,0,'-512.6,-112/-523.4,-112.7/2','5bk',{...base,ridge:[5.236,.804,2.648,.31,tile, null,1.22,.084],
   upper:[shoe(.569,1.221)],hoods:[teeth(.57,1.501,5.229)],patches:[[.344,.671,5.602,.121,'#7c715e','rejilla']]}],
 [22321,4,'-524.5,-118/-513.5,-117.3/2','5bc',base],[22321,6,'-512.3,-117.2/-512.6,-112/2','5aq',{...base,upper:[shoe(.651,1.387)]}],
 [22323,1,'-510.6,-117.1/-510.9,-111.9/1','5ar',{...base,hoods:[eave(5.533,3.112)]}],
 [22323,2,'-510.9,-111.9/-512.6,-112/1','5aq',{...base,hoods:[eave(2.032,3.157)]}],

 // The small covered barbecue and low openings between the two wings.
 [22322,1,'-524.5,-118/-524.1,-124.4/1','5bh',{...base,
   ground:[shoe(.157,.968,.163,brown,2.178),bars(.431,1.137),bars(.711,1.122)],
   shutters:[[.431,1.152,.872,1.296,wood,.293],[.711,1.13,.834,1.331,wood,.302]],
   ledges:[gasket(6.669,2.818),mullion(.339,.134,-.067,2.799),mullion(.798,.091,-.147,2.843),
     [.902,1.013,.928,.812,.633,'#433329'],[.902,1.219,.827,.126,.714,'#b36f54'],[.902,1.102,1.744,.809,.663,white]],
   hoods:[eave(6.777,2.809,1.216)]}],
 [22322,3,'-513.1,-123.7/-513.5,-117.3/1','5as',{...base,hoods:[eave(6.778)]}],
 // No. 8. The stripes at the end of the shed belong to this house.
 [22325,1,'-524.4,-126.6/-524.2,-129.6/1','5bb',{...base,storeys:[1,3.075],hoods:[eave(3.344,2.899)],
   ground:[bars(.489,1.177,.273,2.286)],valance:[.508,2.471,2.623,1.057,.398,14,'#5f6575',white],
   flues:[hood('#b16848',.842)]}],
 [22325,2,'-524.2,-129.6/-522.3,-129.5/1','5bc',{...base,hoods:[eave(2.21,2.914)]}],
 [22324,1,'-524.1,-124.4/-524,-126.6/2','5ba',{...base,storeys:[2,6.174],upper:[bars(.689,.918,.685,2.026)],
   shutters:[[.687,.896,3.801,1.351,brown,.412]],hoods:[eave(2.56,6.11)],
   ledges:[cut(.686,2.316,5.393)]}],
 [22324,2,'-524,-126.6/-522.5,-126.5/2','5bb',{...base,hoods:[eave(1.677,6.144)]}],
 [22324,3,'-522.5,-126.5/-522.3,-129.5/2','5bb',{...base,hoods:[eave(3.13,6.087)],flues:[[.68,.176,1.571,.568,white,'#aa6549']]}],
 [22324,4,'-522.3,-129.5/-511.6,-128.8/2','5bc',{...base,ridge:[5.291,.955,2.63,.32,tile,null,.096,1.311],
   upper:[shoe(.303,1.21,.912,brown),shoe(.798,.989,.897,brown)],ground:[shoe(.313,1.422),shoe(.762,.843)],
   hoods:[teeth(.307,1.528,5.346),teeth(.799,1.277,5.357),teeth(.313,1.718,2.312),teeth(.762,1.162,2.338)],
   patches:[[.443,.866,5.727,.124,'#918574','rejilla'],[.657,.499,5.71,.127,'#786962','rejilla']]}],
 [22324,5,'-511.6,-128.8/-511.9,-123.6/2','5bc',base],[22324,6,'-511.9,-123.6/-513.1,-123.7/2','5bc',{...base,upper:[shoe(.351,1.316)]}],[22324,0,'-513.1,-123.7/-524.1,-124.4/2','5ba',base],
 [22326,1,'-509.9,-128.7/-510.2,-123.5/1','5bd',{...base,hoods:[eave(5.529)]}],[22326,0,'-511.6,-128.8/-509.9,-128.7/1','5bc',{...base,hoods:[eave(1.863)]}],

 // No. 12. Brown shutters on the landing are offset vertically. A solid
 // parapet turns towards the palms. The solar panels are visible from above.
 [22293,5,'-517.6,-170.3/-516.7,-179.5/2','5bf',{...base,storeys:[2,6.331],
   upper:[shoe(.296,1.056,.684,wood,1.943),shoe(.538,1.105,.198,wood,1.437)],
   ground:[bars(.511,2.513,.105,2.378),shoe(.264,.978)],
   hoods:[teeth(.297,1.409,5.412),teeth(.542,1.426,4.921)],
   patches:[[.412,.327,5.899,.131,'#665e57','rejilla'],[.866,.324,5.947,.123,'#665e59','rejilla']]}],
 [22293,6,'-516.7,-179.5/-514,-179.3/2','5bg',base],[22293,7,'-514,-179.3/-508.2,-178.7/2','5bw',{...base,upper:[shoe(.512,1.012)],ground:[shoe(.585,1.123)]}],
 [22293,8,'-508.2,-178.7/-509.1,-169.5/2','5bv',{...base,upper:[shoe(.514,1.052)],hoods:[teeth(.514,1.463,5.511)]}],
 [22292,2,'-517.8,-167.5/-517.6,-170.3/2','5be',{...base,storeys:[2,6.331],
   loggias:[{t:.481,w:2.332,d:1.32,wall:.921,guard:0,blind:'carbon',lining:'#f9eddb'}],
   ledges:[gasket(3.11,3.275)]}],
 [22292,1,'-509.4,-166.7/-517.8,-167.5/2','5be',{...base,ridge:[12.041,1.431,7.71,.362,tile,[[.492,7.784,.254,2.043,7,1],[.51,7.551,2.57,4.341,7,1]],.041,.131],
   loggias:[{t:.501,w:7.626,d:1.823,wall:.936,guard:0,bay:3,lining:'#edccad',fabric:[1]}],
   ground:[bars(.44,2.818,.179,2.261),bars(.807,1.739)],ledges:[gasket(8.831,3.253)],hoods:[eave(8.976,3.119)]}],
 [22292,0,'-509.1,-169.5/-509.4,-166.7/2','5bv',{...base,upper:[shoe(.612,1.093,.912)]}],
 [22297,1,'-514,-179.3/-513.7,-182.9/1','5bg',{...base,ground:[shoe(.334,1.091)],hoods:[eave(3.723,3.334)]}],
 [22297,2,'-513.7,-182.9/-507.9,-182.3/1','5bg',{...base,ground:[shoe(.695,.873)],hoods:[eave(6.022,3.303)],hip:[3.627,.689,.176]}],
 [22297,3,'-507.9,-182.3/-508.2,-178.7/1','5bg',base]
]
