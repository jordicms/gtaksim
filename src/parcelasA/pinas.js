// The numbering is read on the gates, not from the street-view labels.
// Short sides used by the ramps are inside the boundary of CP 5897.
const white='#fbfaf5',stone='#f3e5d6',cap='#dcc0aa',black='#2a282c',clay='#deaf7f'
const a=[-461.6,-3.3],b=[-462.126,-19.53],c=[-462.579,-33.283],d=[-463.089,-48.913],e=[-463.6,-63.8]
const masonry={plot:5897,barePiers:true,bond:1.168,pierFinish:'tosca'}
const screen=[.947,'lamasBlancas',white,2.371]
const leaf={leaf:'calada',iron:'rombo',c:'#484449',h:1.593,bow:.294,apron:[.372,'#504c50'],recess:.245}
const arch={leaf:'calada',iron:'granada',c:black,recess:.244,h:1.429,bow:.218,apron:[.342,black]}
const circles={leaf:'calada',iron:'anillas',c:'#625d59',h:1.387,bow:.24,recess:.31}
const planter=(t,h=1.921)=>[t,.703,h,stone,'#ece0cf','piña']
const light=(t,h=1.348,w=.756)=>[t,w,h,stone,'#ceb7a3','farol']
const fixtures=[[10.674,1.942],[12.371,1.939],[15.321,1.916]]
export const pinas=[
 {...masonry,id:'gran-96',source:'5v',a:d,b:e,reserve:12.158,wall:[.846,.246,stone,'tosca'],top:screen,
   piers:[[.255,.493,1.819,stone,cap],[5.98,.424,1.872,stone,cap],planter(11.562),planter(13.483)],
   numbers:[[13.435,1.106,96,.113,'#373432','#ece1d9']],
   entries:[{u:12.52,w:1.197,leaf:'lamasBlancas',h:1.811,c:white,back:'#b4b1b2',recess:.242,
      pad:[10.55,'#d7af8c',.098,'ceramica']}],
   slide:[1.634,4.741,1.61],solids:[[1.056,2.114,4.382,5.115]],
   beds:[['#c5b498',[.12,.148],[13.636,.164],[14.351,11.497],[.107,11.737]]]},
 {id:'gran-96-medianera',source:'5ak',a:d,b:[-490.6,-47.9],plot:5897,
   wall:[1.232,.177,'#ddc6a9','tosca'],top:[.749,'lamasBlancas',white]},
 {...masonry,id:'gran-98',source:'5ae',a:c,b:d,reserve:12.589,
   wall:[1.374,.284,stone,'tosca','#b87956'],top:screen,
   piers:[[.237,.471,2.373,stone,'#bf997d'],...fixtures.map(([u,h])=>[u,.666,h,clay,'#ab7356'])],
   boxes:[[12.386,1.172,.163,.194,'#5d6164',-.027,'galon'],[10.681,1.759,.179,.104,'#ba9959']],
   numbers:[[12.362,1.654,98,.068,'#ba915e','#e6dac4']],
   entries:[{...leaf,u:11.522,w:1.018,pad:[8.342,'#d7b29d',.079,'ceramica']},
     {...leaf,u:13.845,w:2.271,handle:false,pad:[16.274,'#c8af97',.029,'ceramica']}],
   rusticHat:[10.131,15.616,2.569,.933,fixtures],
   panels:fixtures.flatMap(([t,h])=>[[t,.686,h+.141,-.149,'ladrillo','#ebc4a0',-.021]]),
   palms:[[2.483,8.448,3.137,.483]],trees:[[6.071,7.378,4.597,'orchard',1.371],[5.613,7.501,4.936,'orchard',1.282],[4.852,7.011,4.031,'orchard',1.123]],
   beds:[['#a98c77',[.053,.218],[15.622,.313],[15.478,12.129],[.05,12.77]],
     ['#86a061',[3.51,4.789],[9.376,4.77],[10.038,10.497],[3.629,10.918]]]},
 {id:'gran-98-lateral',source:'5al',a:c,b:[-493.2,-32.4],plot:5897,pierFinish:'ladrillo',
   wall:[1.088,.159,'#e1c4af','tosca'],top:[1.196,'lamasBlancas',white],
   piers:[3.116,7.381,11.648,15.846].map(t=>[t,.242,2.391,'#deb797','#b1744f'])},
 {...masonry,id:'gran-100',source:'5al',a:b,b:c,reserve:14.729,
   wall:[1.566,.277,stone,'tosca'],top:[.992,'lamasBlancas',white,2.389],
   piers:[[.289,.567,2.674,stone,cap],[4.731,.543,2.623,stone,cap],[8.957,.543,2.632,stone,cap],
     light(10.576,1.454),[13.573,.361,2.247,stone,cap]],
   entries:[{...arch,u:9.728,w:.973,pad:[9.618,'#d49c7a',.013,'ceramica'],steps:[9.876,1.278,9.614,.343,7,.159,13.674]},
     {...arch,u:12.169,w:2.396,shield:[.371,1.377,'#353131'],handle:false,
       basement:[11.767,1.738,.253,'#e3cfb6',true]}],
   boxes:[[10.597,.747,.406,.282,'#362f30',-.058,'correo'],[13.511,.632,.339,.219,'#796756',-.041,'rejilla']],
   numbers:[[8.967,1.037,100,.112,black,white]],
   trees:[[10.467,6.968,2.249,'scrub',.531],[10.325,7.596,2.812,'scrub',.651]],
   beds:[['#c3a48a',[.119,.061],[10.371,.083],[10.316,11.879],[.044,11.59]],
    ['#93a557',[.404,6.047],[8.389,5.951],[8.434,10.645],[.148,10.473]]]},
 {id:'gran-100-lateral',source:'5ad',a:b,b:[-492.7,-18.2],plot:5897,wall:[1.652,.186,stone,'tosca'],
    top:[.801,'lamasBlancas',white]},
 {...masonry,id:'gran-102',source:'5ad',a,b,reserve:13.019,
   wall:[1.532,.25,'#f1dbc0','tosca'],top:[.822,'lamasBlancas','#ecd8c7',1.54],
   bands:[[.015,10.947,-.094,.678,'#d4c6b7',-.027,.133],[.02,10.939,.562,.058,'#b49777',-.033,.128]],
   piers:[[.292,.566,2.349,stone,cap],[6.128,.442,2.29,stone],[11.197,.649,1.438,stone],
     light(13.065,1.401,.858),[15.981,.493,1.518,stone]],
   entries:[{...circles,u:12.104,w:1.074,recess:.348,pad:[10.188,'#dcb99d',.014,'ceramica'],steps:[12.208,1.374,10.18,.329,6,.155,13.648]},
     {...circles,u:14.607,w:2.231,handle:false,basement:[14.322,1.619,.421,'#e8c9a4']}],
   boxes:[[10.415,.462,.442,.316,'#5e6060',-.044,'rejilla'],[13.081,1.032,.201,.066,'#332c34'],
     [15.989,.428,.21,.756,'#d6d3cd',-.026,'caja']],
   numbers:[[11.174,1.104,102,.084,'#695141',white]],
   clipped:[[8.794,11.57,.033,3.181,.849,1.21],[11.031,11.468,1.022,3.653,3.689,.243]],
   vines:[[1.861,4.314,2.32,'#a05079',1.667],[3.691,5.976,2.479,'#ac6549',1.132],
     [5.901,8.356,2.36,'#836297',1.436],[8.221,9.712,2.391,'#cd6844',1.527],[10.471,11.359,2.721,null,1.492]],
   specimens:[[1.331,1.534,5.119,'yuca']],trees:[[3.613,1.647,3.466,'scrub',.682],[6.819,2.339,3.651,'scrub',.685],[7.948,1.535,3.469,'orchard',.521]],
   palms:[[4.413,4.792,7.041,.46],[10.891,4.016,10.579,.638]],
   beds:[['#87a458',[.243,.141],[12.848,.111],[12.665,11.079],[.37,11.113]],
     ['#d4b895',[9.745,4.752],[13.274,4.506],[13.279,12.419],[9.289,12.513]]]},
 {id:'gran-102-cipreses',source:'5aa',plot:5897,a,b:[-488.3,-2.4],wall:[.977,.197,'#cdc2ad'],
   conifers:[[1.375,16.817,.194,3.223,.564]]}
]
