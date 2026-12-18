// The corner has the same plan family as its neighbours but looks
// across both streets. Stone parapets and trabeation are common. The
// window pattern, upstairs setback, blinds and porch depth are not.
const milk='#fffdf1',stone='#eddbc3',oak='#935633',cedar='#653727',azure='#3c629f'
const tile='#d5b68f',ash='#625854',straw='#ffe6b7',brick='#e8a467',chalk='#fffaf1'
const bay={tone:straw,trim:'#f9dc9e',plain:true,roofTone:'#d0b596',ground:[]}
const grey={tone:'#fcfcf6',trim:'#d8c6b7',plain:true,roofTone:'#e1d4c6',ground:[]}
const cream={tone:'#ffdaa7',trim:'#edb98e',plain:true,roofTone:'#e5b284',ground:[]}
const red={tone:'#df725b',trim:milk,plain:true,roofTone:'#ddae84',ground:[]}
const open={from:0,to:0,walkIn:true,guard:0,wall:0,inside:'#b07c56',lining:'#edb783',soffit:.284}
const panel=(t,w,b=.854,hi=2.246,c=oak)=>[t,w,'mallorquina',b,hi,c]
const front=(t,w=1.047)=>[t,w,'carbon',.827,2.218]
const fascia=(w,y,c=milk)=>[.501,w,y-.216,.227,.585,c]
const eave=(w,h)=>[.497,w,h,.598,.286,'#d9b795',false]
const parapet=(t,w,b,d=.516)=>[t,w,b,.742,-d,-d-.159,stone]
const canopy=(t,w,y,c=milk,d=.447)=>[t,w,y,d,.217,Math.round(w/.139),c,milk]
const cap=(t,w,y=3.756,d=.457)=>[t,w,y,.071,-d,'#a58468',-d-.247]
const full=(b=.12)=>[.527,1.311,b,2.302,'nogal']
const grille=(t,w,d,b=.31,h=2.104)=>({t,w,d,...open,slots:[[.506,w*.717,b,h,'galeria']]})

export const gran=[
 // No. 96. Two pairs of blue stripes extend across the short facade,
 // under two different eaves. The glass return faces Torre Sant Vicent.
 [21154,2,'-474.9,-61.1/-474.5,-53/1','5ag',{...bay,storeys:[1,3.257],
   loggias:[{...open,t:.249,w:3.474,d:2.271,slots:[[.593,1.797,.299,2.225,'mallorquina',cedar]]},
     {...open,t:.708,w:3.466,d:2.113,slots:[[.493,1.826,.307,2.198,'mallorquina',cedar]]}],
   valances:[canopy(.256,3.706,2.671,azure,.337),canopy(.722,3.684,2.671,azure,.337)],
   ledges:[fascia(9.138,3.099),cap(.51,7.248,3.967,.793)],
   hoods:[eave(9.187,3.102)],ashlar:[parapet(.511,7.257,3.242,.834)]}],
 [21154,1,'-478.6,-61.1/-474.9,-61.1/1','5aj',{...bay,ground:[[.474,3.017,'carbon',.319,2.49]],
   fins:[.071,.876,7,.329,2.154,.139,cedar,.055],
   ledges:[fascia(4.39,3.109),...[.688,1.631,2.161].map(y=>[.474,3.111,y,.051,.157,cedar])],
   hoods:[eave(4.44,3.116)]}],
 [21154,3,'-474.5,-53/-479.3,-52.8/1','5ak',{...bay,ground:[panel(.62,1.531,.821,2.302,cedar)],hoods:[eave(5.472,3.141)]}],
 [21144,7,'-477.5,-59.3/-477.1,-54.9/2','5ag',{...bay,storeys:[2,6.298],upper:[panel(.231,1.431,.435,2.211),panel(.78,1.311,.439,2.219)],
   valances:[canopy(.231,2.318,5.673,azure),canopy(.791,2.349,5.673,azure)],
   hoods:[eave(5.683,6.053)],ledges:[fascia(5.712,6.068)]}],
 [21144,6,'-478.5,-59.2/-477.5,-59.3/2','5ag',bay],[21144,8,'-477.1,-54.9/-479.4,-54.8/2','5ag',bay],
 [21144,4,'-484.4,-60.1/-478.6,-60.3/2','5e',{...bay,upper:[panel(.168,.814,.866,2.062,cedar)],ground:[panel(.704,1.241,.941,2.187,cedar)],
   ashlar:[[.203,.701,-.338,7.302,.342,-.18],[.936,.626,.033,6.905,.203,-.278]],
   hoods:[eave(6.141,2.957)],ledges:[fascia(6.131,2.921,straw)],
   flues:[[.202,.037,.876,.662,stone,'curva']]}],
 [21144,5,'-478.6,-60.3/-478.5,-59.2/2','5aj',bay],[21144,3,'-484.3,-61/-484.4,-60.1/2','5d',bay],
 [21144,2,'-488.5,-60.7/-484.3,-61/2','5d',{...bay,plain:false,teja:true,upper:[panel(.811,.878,.984,2.169,cedar)]}],
 [21144,1,'-488.3,-52.6/-488.5,-60.7/2','5k',{...bay,plain:false,eave:.412,teja:true}],
 [21144,0,'-479.3,-52.8/-488.3,-52.6/2','5w',{...bay,pitch:[.964,8.225,.464,tile,.036,.837],upper:[front(.355),front(.693)],
    paves:[[.396,.427,.167,5.846]],flues:[[.553,3.553,1.249,.633,stone,'curva']]}],
 [21144,9,'-479.4,-54.8/-479.3,-52.8/2','5w',bay],

 // No. 98. Arcade in the pale brick ground floor, white roller blind
 // on the porch axis. The side array follows the 2024 orthophoto.
 [21153,2,'-475.2,-45.6/-475,-37.5/1','5af',{...grey,storeys:[1,2.879],finish:'ladrillo',tone:'#e5bc97',
   loggias:[{...grille(.316,4.032,1.583,-.23,2.341),arc:[.635,'#c28762',.113],lining:'#d89f70'},
     {...open,t:.811,w:1.858,d:1.047,slots:[full(-.389)],lining:'#dcaa85'}],
   ledges:[fascia(9.113,2.778,ash),cap(.501,7.341,3.654,.629)],
   hoods:[eave(9.109,2.789)],ashlar:[parapet(.5,7.219,2.918,.685)]}],
 [21153,1,'-478.7,-45.5/-475.2,-45.6/1','5af',{...grey,finish:'ladrillo',tone:'#e2b38a',plain:false,eave:.34,teja:true,
    ground:[front(.451,2.127)]}],
 [21153,3,'-475,-37.5/-479.8,-37.4/1','5ag',{...grey,finish:'ladrillo',tone:'#dbb28e',plain:false,eave:.399,teja:true,
    ground:[panel(.679,2.233,.301,2.376,'#fffdf4')]}],
 [21150,8,'-478,-43.1/-478,-40.4/2','5af',{...grey,storeys:[2,7.344],upper:[[.474,1.543,'persiana',.644,2.679]],
    frame:'#996449',valance:canopy(.47,2.372,6.821,milk,.214),
    ledges:[fascia(4.054,7.291),[.941,.16,6.32,.293,.165,ash]],
    hoods:[eave(4.051,7.281)]}],
 [21150,9,'-478,-40.4/-479.8,-40.3/2','5af',grey],[21150,7,'-478.6,-43.1/-478,-43.1/2','5ah',grey],[21150,10,'-479.8,-40.3/-479.8,-37.4/2','5ah',{...grey,plain:false,teja:true}],
 [21150,6,'-478.6,-44.9/-478.6,-43.1/2','5af',{...grey,plain:false,eave:.482,teja:true}],
 [21150,5,'-482,-44.9/-478.6,-44.9/2','5af',{...grey,upper:[front(.571,.571)],plain:false,teja:true}],
 [21150,4,'-486,-44.9/-482,-44.9/2','5af',{...grey,
   paves:[[.719,.432,.163,6.436]],flues:[[.352,3.841,1.523,.632,stone,'curva']]}],
 [21150,3,'-485.9,-45.5/-486,-44.9/2','5af',grey],[21150,2,'-489.3,-45.3/-485.9,-45.5/2','5af',{...grey,upper:[front(.856,.794)]}],
 [21150,0,'-479.8,-37.4/-488.9,-37.1/2','5al',{...grey,upper:[front(.424),panel(.743,1.176)],plain:false,teja:true,
   ridge:[7.786,1.091,4.382,.285,tile,[[.207,3.782,.308,4.232,2,4],[.851,3.433,.452,4.233,2,4],[.098,1.924,-.108,.211,1,1]],.135,1.517]}],
 [21152,2,'-492.3,-48.7/-489.4,-48.7/1','5w',{...cream,storeys:[1,2.479],hip:[1.894,.525,.183]}],

 // The small stairs of 100 and 102 rise inside the gates. The right
 // bay of each porch is a real recess at the top landing.
 [21149,2,'-474.7,-30.6/-474.5,-22.6/1','5ac',{...cream,storeys:[1,3.793],valance:canopy(.327,4.217,3.209,milk,.381),
   loggias:[{...grille(.313,4.342,2.011,.976,2.144),walkIn:false,wall:.976},
     {...open,t:.801,w:1.943,d:1.403,slots:[[.549,1.092,.969,2.192,'nogal']]}],
   ledges:[fascia(8.845,3.681),cap(.526,6.422,4.488,.628),[.814,2.335,3.134,.222,.361,milk]],
   hoods:[eave(8.873,3.662)],ashlar:[parapet(.528,6.344,3.746,.667)]}],
 [21149,1,'-478.1,-30.6/-474.7,-30.6/1','5ah',{...cream,plain:false,teja:true,ground:[front(.576,.941)]}],
 [21149,3,'-474.5,-22.6/-479,-22.6/1','5ac',{...cream,ground:[front(.353,1.879)],plain:false,teja:true}],
 [21145,9,'-477.3,-28/-477.3,-25.4/2','5ah',{...cream,storeys:[2,7.218],upper:[front(.492,1.281)],
    shutters:[[.493,1.279,4.397,1.494,oak,.537]],valance:canopy(.501,3.191,6.472,milk),
    ledges:[fascia(3.66,7.101)],hoods:[eave(3.662,7.108)]}],
 [21145,0,'-479,-22.6/-488.2,-22.5/2','5ab',{...cream,upper:[front(.674,.733)],pitch:[1.237,7.569,.536,tile,0,.622],
    flues:[[.671,3.271,1.348,.68,stone,'#c48359']],hoods:[eave(9.648,3.532)]}],
 [21145,6,'-484.2,-29.5/-477.9,-29.8/2','5ah',{...cream,upper:[front(.579,.679)],plain:false,teja:true}],
 [21145,10,'-477.3,-25.4/-479.1,-25.2/2','5ab',cream],[21145,11,'-479.1,-25.2/-479,-22.6/2','5ab',cream],[21145,8,'-477.9,-27.9/-477.3,-28/2','5ac',cream],
 [21145,7,'-477.9,-29.8/-477.9,-27.9/2','5ah',{...cream,plain:false,teja:true}],
 [21145,1,'-488.2,-22.5/-488.4,-26.2/2','5ab',cream],[21142,1,'-488.6,-30.4/-485,-30.4/2','5ah',{...cream,plain:false,teja:true}],

 [21141,6,'-474.3,-16.6/-474.1,-8.4/2','5ai',{...red,storeys:[2,6.957],upper:[front(.579,1.866)],
    valance:canopy(.334,4.272,3.023,milk,.551),
    loggias:[{...grille(.312,4.187,2.418,1.059,2.014),walkIn:false,wall:1.049},
      {...open,t:.821,w:1.837,d:1.337,lining:'#be644c',slots:[[.475,1.081,1.029,2.01,'nogal']]}],
    ledges:[fascia(8.907,3.424),cap(.447,6.567,4.264,-.763),[.449,6.596,3.383,.162,.797,milk],
      [.579,3.876,6.531,.216,.639,milk],[.798,.178,5.974,.349,.144,ash],[.543,7.052,3.463,.102,.136,milk]],
    hoods:[eave(8.94,3.434),eave(7.843,6.739)],
    ashlar:[parapet(.45,6.46,3.527,-.72)],flues:[[.528,3.962,1.411,.564,stone,'curva']]}],
 [21141,5,'-478.6,-16.3/-474.3,-16.6/2','5ai',{...red,upper:[front(.246,.817)],plain:false,teja:true,ground:[[.249,1.426,'medioPunto',.996,3.02,milk,'#453c37']],
    patches:[[.35,.392,.237,.274,ash,'rejilla'],[.729,.391,.237,.276,ash,'rejilla']]}],
 [21141,4,'-478.5,-15.7/-478.6,-16.3/2','5ai',red],[21141,3,'-483.9,-15.4/-478.5,-15.7/2','5ai',{...red,upper:[front(.393,.633),front(.754,.643)],teja:true,plain:false}],
 [21141,7,'-474.1,-8.4/-484.3,-8/2','5aa',{...red,pitch:[1.013,8.163,.58,tile,0,.091],upper:[panel(.218,.777)],plain:false,eave:.3}],
 [21141,0,'-484.3,-8/-484.7,-13.3/2','5aa',red],[21148,2,'-487.9,-15.7/-483.8,-16/1','5aa',{...red,plain:false,teja:true}]
]
