// The opposite side of the small street marked Urbanización Goya.
// The exterior of the return is 54 de la Corte, not a second garage.
// The signed parking court is outside the CP and is left completely free.
const chalk='#fffdf8',butter='#f5e1b5',bone='#f5eede',black='#323435'
const gold='#d3a046',tan='#c69c73',red='#b25842',sand='#e9cfab',grey='#b2b1ad'
const a=[-277.7,-136.1],b=[-279.3,-124.2],c=[-276.3,-121.1],d=[-260.1,-120.3]
const e=[-239.7,-119.3],f=[-228.8,-118.7],g=[-221,-118.3],h=[-200.7,-117.3]
const i=[-176.7,-116.1],j=[-175,-131.5],k=[-200,-132.1],l=[-210.3,-132.6]
const corner={plot:1163,source:'F1163',wall:[.711,.207,butter,'viejo'],top:[.765,'balaustre',chalk,1.076]}
const label=(u,h=1.752)=>[u,.362,h,butter,chalk,'bola']
const straight=(u,w,h=1.491)=>({u,w,leaf:'calada',iron:'varillas',c:black,recess:.092,h})
const vane=(u,w,h=1.736)=>({u,w,h,leaf:'lamasBlancas',c:chalk,back:'#e8e8e5',recess:.086,handle:w<2})
const edge=(u,w=.384,h=1.934)=>[u,w,h,bone,bone]
const crest=(u,w=.319,h=1.612)=>[u,w,h,gold,'#474643']
const wall=(a,b,plot,extra={})=>({id:'gil-divider-'+plot,source:'F'+plot,plot,a,b,wall:[1.566,.159,bone,'viejo'],...extra})
const louvres=[1.046,.878,11,chalk,'#939592',2.92]
const rough={plot:1158,wall:[1.061,.22,'#f2dfc4','tosca'],bond:1.248,louvres,pierFinish:'tosca'}
const caps=(u,h=1.941,w=.436)=>[u,w,h,'#efdaba',bone]
const frame=(u,h=1.054)=>[u,.215,h,chalk,bone]
const split=[-213.713,-117.941]
export const goya=[
 {...corner,id:'gil-retorno-frai',a,b,reserve:2.011,piers:[label(.184),label(5.842),label(11.732,1.849)],
   beds:[['#c2af9d',[.112,.053],[11.881,.058],[11.957,3.719],[.127,3.886]]]},
 {...corner,id:'gil-diagonal',a:b,b:c,reserve:2.871,
   entries:[{...straight(2.121,3.777,1.434),sections:2,pad:[2.067,'#dbccc3',.013,'ceramica']}],
   piers:[[.129,.223,2.185,'#ece8db'],label(4.127,1.897)]},
 {...corner,id:'gil-puerta-azul',a:c,b:d,reserve:9.081,entries:[{...straight(8.194,1.151,1.568),c:chalk,pad:[1.986,'#e1c4a2',.034]}],
   piers:[label(3.622,1.787),label(7.429),label(8.96),label(15.996)],
   specimens:[[13.483,2.447,3.271,'olivo',1.572],[10.969,6.712,3.721,'yuca']],
   beds:[['#819349',[10.367,.091],[15.939,.104],[15.339,13.745],[9.731,13.354]]]},
 wall(d,[-258.7,-135.1],1163,{clipped:[[3.856,14.496,.153,1.946,.664]]}),
 {id:'gil-escalera',plot:1162,source:'F1162',a:d,b:e,reserve:9.261,
   wall:[1.039,.212,'#f5edda','sillar'],louvres:[1.023,.829,8,chalk,grey,3.211],
   piers:[edge(.159),edge(2.114),edge(5.772),edge(9.79),edge(11.233),edge(15.712),edge(20.202)],
   entries:[{...vane(3.942,3.245,1.817),pad:[2.886,'#b4aa9c',.037],sections:1},
     {...vane(10.506,1.05,1.843),pad:[.817,'#d7c8b7',.066]}],
   boxes:[[11.251,1.134,.233,.326,bone,-.046,'correo']],
   specimens:[[18.462,3.181,4.157,'suelta',1.862],[16.778,8.491,3.682,'olivo',1.678],[1.488,6.391,4.828,'yuca']],
   palms:[[14.825,10.343,8.132,.757]],
   beds:[['#a8a195',[.138,.108],[16.159,.162],[16.373,11.337],[.189,12.531]]]},
 // F1161 shows the slotted interlock between the two gardens.
 wall(e,[-238.7,-134.1],1161,{wall:[1.637,.168,chalk],top:[.487,'entrelazo',bone,.292]}),
 {id:'gil-artalia',a:e,b:f,plot:1161,source:'F1161',reserve:8.967,wall:[.973,.194,tan,'viejo'],top:[.572,'ovalos',chalk,.405],
   piers:[[.151,.298,1.598,tan,tan],[.793,.381,1.68,tan,tan,'tiesto'],[4.781,.412,1.673,tan,tan,'tiesto']],
   entries:[{...vane(2.796,3.577,1.705),sections:3,pad:[9.587,'#c7aea7',.043,'ceramica']}],
   panels:Array.from({length:34},(_,i)=>[5.049+i*.169,.167,.154,.014,'flor','#acafe2']),
   specimens:[[7.712,1.117,1.829,'yuca'],[6.336,1.012,1.518,'pala'],[10.33,1.019,1.907,'suelta',.772]]},
 {id:'gil-buzon-verde',a:f,b:g,plot:1160,source:'F1160',reserve:8.711,wall:[.154,.193,gold],top:[1.364,'palmetas','#f4e3ba',.529],
   piers:[crest(.146,.279),crest(4.164,.328),crest(5.733,.323),crest(7.588)],
   entries:[{...straight(4.948,1.21,1.511),c:chalk,iron:'parejas',pad:[4.241,'#e1d5bc',.03]}],
   boxes:[[4.127,1.268,.309,.327,'#326242',-.107,'correo']],numbers:[[4.182,.961,6,.138,black,bone]],
   bands:[[.109,4.229,1.512,.077,gold],[5.737,7.743,1.512,.077,gold]],
   specimens:[[1.491,1.148,1.791,'pala'],[2.512,1.073,1.761,'yuca'],[6.794,6.912,4.328,'suelta',1.372]]},
 wall(g,[-220.2,-133.1],1160,{wall:[1.101,.156,chalk],clipped:[[.361,14.434,.139,1.966,.617]]}),
 {id:'gil-portillo-cruces',plot:1159,source:'F1159',a:g,b:split,reserve:8.991,
   wall:[.843,.182,'#d2b18c','tosca'],bond:1.214,top:[.726,'barras',black,1.356],
   entries:[{...straight(1.891,2.974,1.288),sections:2,pad:[2.493,'#c5b39f',.024]},
     {...straight(6.519,1.053,1.351),pad:[1.6,'#cacbd2',.023,'azulejo']}],
   piers:[frame(.174,1.419),[3.544,.249,1.482,'#dcbc97',bone],[5.801,.274,1.552,'#dcbc97',bone]],
   steps:[6.519,1.149,.792,.253,4,.173,2.021]},
 {id:'gil-cruces-rojas',plot:1159,source:'F1159',a:split,b:h,reserve:10.971,
   wall:[.192,.174,chalk],top:[.796,'suma',red,.419],
   piers:[frame(.098),frame(3.412),frame(6.894),frame(9.83),frame(12.867)],
   bands:[[.012,13.003,.981,.077,chalk],[.012,13.003,1.141,.037,chalk]],
   mesh:['barras',chalk,.841,.965,.79],clipped:[[.193,12.96,.21,2.064,.799,.083]],
   climbers:[[.81,1.187,.997],[3.926,4.329,1.054],[7.329,8.071,1.105]],
   specimens:[[9.371,3.841,3.766,'suelta',2.017],[11.558,6.248,4.447,'candelabro']]},
 // Retain partyWalls 178 between the two hedges, adding only its ends.
 wall(h,[-200.64,-118.5],1159,{wall:[1.336,.167,chalk]}),
 {id:'gil-seto-trasero',plot:1159,source:'6af',a:[-200.27,-126.49],b:k,wall:[1.416,.165,chalk],clipped:[[.012,5.485,.174,1.916,.618]]},
 {...rough,id:'gil-dos-puertas',source:'F1158',a:h,b:i,reserve:10.626,
   entries:[{...vane(4.504,4.715,1.907),pad:[2.409,'#d1c6b7',.026],sections:1,repeat:3}],
   piers:[caps(.187),caps(1.924,2.089),caps(7.219,2.036,.675),caps(11.233),caps(15.826),caps(19.488)],
   boxes:[[7.283,1.011,.293,.48,'#ede7d2',-.052,'caja'],[7.788,.416,.395,.539,'#dfd9c2',-.074,'caja']],
   specimens:[[.975,4.385,2.899,'yuca'],[13.042,1.206,1.846,'pala'],[17.113,3.397,5.702,'suelta',2.557]],
   trees:[[20.754,2.939,8.274,'pine',1.12]],palms:[[15.986,8.799,6.734,.487]],
   beds:[['#82a147',[14.627,.209],[23.877,.166],[24.838,9.724],[14.437,9.847]]]},
 {...rough,id:'gil-54',source:'6al',a:i,b:j,reserve:4.414,
   entries:[{...vane(7.521,1.092,1.434),recess:.238,pad:[4.088,'#bc9a83',.015]}],
   piers:[caps(.248),caps(3.514),caps(6.724,2.109,.467),caps(8.303,2.108,.461),caps(11.931),caps(15.253)],
   numbers:[[6.781,1.193,54,.107,chalk,'#254785',-.052]],hippedGate:[7.526,2.643,2.307,1.334,.518],
   palms:[[12.785,1.416,5.317,.562]],specimens:[[3.318,1.934,4.713,'suelta',2.041],[5.481,2.294,3.436,'pala']]},
 {id:'gil-piscina-trasera',plot:1158,source:'6af',a:j,b:k,wall:[1.017,.201,sand,'viejo'],louvres,
   piers:[4.326,8.532,12.704,16.882,20.981,24.826].map(u=>[u,.271,1.918,sand,bone]),
   clipped:[[.079,3.833,.203,1.876,.614],[21.281,24.605,.238,1.973,.559]]},
 {id:'gil-aparcamiento',plot:1159,source:'6ab',a:k,b:l,wall:[.813,.16,bone,'viejo'],
   clipped:[[.174,10.288,.057,1.543,.576,.103]]}
]
