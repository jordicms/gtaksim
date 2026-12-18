// Tirant lo Blanc, both sides. The large single-storey house opens
// into its garden. The three windows facing Tirant are raised and barred.
// Only the return of the porch is visible above the flowers on the left.
const white='#fbfaf3',cream='#f8e6bd',honey='#925739',brown='#665139',iron='#3e3430'
const chalet={tone:cream,plain:true,ground:[],trim:'#f0e2c3',dado:['#bc9c78',.446,'mamposteria']}
const attic={tone:'#fbefda',trim:'#efe6d9',ground:[],roofTone:'#eee8dd',eave:.074}
const south=[.264,.546,.763]
const plinth={tone:'#ece5d9',ground:[],trim:'#e2ccad',plain:true,dado:['#b8a396',.293]}
const shed={tone:'#fff9f0',ground:[],trim:'#e9cf9f',plain:true,finish:'pelado'}
const courtyard={tone:'#ded6c9',ground:[],plain:true,trim:'#c7b5a1'}
const lights=[.521,.794].flatMap(t=>Array.from({length:6},(_,i)=>[t-.069+i*.0261,.041,3.719,1.947,.097,'#dfd7c6']))
export const alicatado=[
 [22359,0,'-709.1,-136.6/-707,-125.7/1','4ed',{...chalet,storeys:[1,3.312],
   loggias:[{t:.062,w:1.291,d:2.545,from:0,to:0,walkIn:true,wall:0,guard:0,bay:0,soffit:.522,inside:'#a4815d',lining:'#caa881'}],
   ground:south.map((t,i)=>[t,i===1?.863:1.479,'carbon',1.148,2.339,white,iron]),
   shutters:south.map((t,i)=>[t,i===1?.862:1.473,1.145,1.209,honey,i===1?.31:.444,.19]),
   patches:[[.131,.36,.105,2.774,'#e1c59f'],[.879,1.526,.189,.77,'#ebd1b3']],
   ledges:[[.537,9.578,-.247,.461,1.963,cream],[.131,.327,.15,2.912,.492,cream],
     ...[.153,.409,.881].flatMap(t=>[[t,.141,2.419,.202,.195,brown],[t,.096,2.459,.114,.213,white]])]}],
 [22359,10,'-709.2,-137.5/-709.1,-136.6/1','4w',chalet],
 [22359,9,'-722.1,-135/-709.2,-137.5/1','4ec',{...chalet,hip:[12.29,1.948,.672,0,12.221,[-1,.537,.978,.872,[10,8,6]]],
    ground:[[.157,1.202,'carbon',1.094,2.31,white,iron],[.463,1.738,'carbon',1.117,2.307,white,iron]],
    shutters:[[.157,1.21,1.1,1.226,honey,.346],[.463,1.732,1.124,1.197,honey,.34]]}],
 [22359,1,'-707,-125.7/-719.9,-123.4/1','4ac',{...chalet,plain:false,eave:.587,teja:true,
   loggias:[{t:.562,w:2.467,d:2.459,from:0,walkIn:true,wall:0,guard:0,bay:0,beams:[.44],
     inside:'#aa906c',soffit:.528,lining:'#dfc48b',slots:[[.51,1.627,.104,2.277,'carbon']]},
     {t:.731,w:1.393,d:2.439,from:0,walkIn:true,wall:0,guard:0,bay:0,inside:'#aa906c',
       soffit:.528,lining:'#dfc48b',slots:[[.5,1.099,.581,1.787,'carbon']]}]}],
 [22359,2,'-719.9,-123.4/-719.8,-122.7/1','4ac',chalet],
 // The little band of glass can only be seen from across the orchard.
 [22360,0,'-724.3,-128.2/-714.6,-130.1/2','4ec',{...attic,storeys:[2,5.201],
   upper:[[.796,3.619,'carbon',.887,2.273]],
   ledges:[[.789,3.847,4.887,.113,.39,white]]}],
 [22360,1,'-714.6,-130.1/-713.7,-125.2/2','4ed',attic],[22360,2,'-713.7,-125.2/-717.5,-124.5/2','4ee',attic],[22360,3,'-717.5,-124.5/-717.8,-126.6/2','4ee',attic],
 [22360,4,'-717.8,-126.6/-723.8,-125.5/2','4ef',attic],[22360,5,'-723.8,-125.5/-724.3,-128.2/2','4ec',attic],
 // The little roof in front of no. 6 is not another house. It crosses
 // almost the whole opening, with pale uprights and a dark soffit.
 [22352,0,'-689.2,-129.6/-688.7,-138.2/1','4t',{...courtyard,storeys:[1,2.88],
   loggias:[{from:0,t:.271,w:4.209,d:3.532,walkIn:true,wall:0,guard:0,bay:0,soffit:.233,inside:'#796555',
      lining:'#c8c0ab',slots:[[.282,1.125,.976,1.369,'carbon']]},
     {from:0,t:.748,w:3.647,d:3.411,walkIn:true,wall:0,guard:0,bay:0,soffit:.233,inside:'#8c7758',lining:'#b49680'}],
   ridge:[3.894,.456,3.487,.126,'#e0c3a2'],ledges:[[.519,8.393,2.674,.179,.046,white]]}],
 [22352,1,'-688.7,-138.2/-684.8,-138/1','4v',{...courtyard}],[22352,4,'-685.2,-129.5/-689.2,-129.6/1','4af',courtyard],
 [22350,0,'-685.2,-129.5/-684.9,-136.2/1','4t',{...plinth,storeys:[1,3.563],pitch:[1.063,12.765,.488,'#f4d0b1',1.662,1.347],
   rafters:[.549,'#efe5d6',brown,.381],ground:[[.288,1.922,'media',.84,2.659],[.698,1.51,'carbon',.109,2.633]],
   patches:[[.299,2.472,2.742,.698,'#443634','barras']],ledges:[[.477,7.718,3.391,.109,.412,'#b87862']]}],
 [22350,13,'-671.7,-128.9/-685.2,-129.5/1','4af',{...plinth,plain:false,eave:.343,teja:true,ground:[[.317,1.83,'media',.84,2.401],[.682,2.073,'carbon',.519,2.481]]}],
 [22350,4,'-678.9,-137.5/-678.6,-143.1/1','4v',{...plinth,teja:true,plain:false,flues:[[.565,3.147,.946,.317,'#674c38','#403833']]}],
 [22350,3,'-681.8,-137.6/-678.9,-137.5/1','4v',plinth],[22350,2,'-681.9,-136.1/-681.8,-137.6/1','4v',plinth],
 // At the tiled storehouse the only passage is beside the blank frontage.
 [22512,2,'-688.2,-147.5/-687.9,-152.6/1','4ae',{...shed,storeys:[1,3.053],ridge:[8.342,1.251,3.998,.285,'#f7dabb',null,4.66],
   ledges:[[.524,4.879,2.784,.146,.271,'#edd3a1'],[.619,.625,-.217,1.539,.216,'#dddad3'],
     [.035,.224,-.048,3.011,.086,'#debf96']],
   patches:[[.6,.348,1.431,.381,'#766e5a','rejilla'],[.959,.239,1.863,.265,'#d3b075','chapa']]}],
 [22512,3,'-687.9,-152.6/-687.7,-156.6/1','4ae',{...shed,ledges:[[.482,4.119,2.784,.146,.271,'#edd3a1']],
   patches:[[.127,.928,.749,1.663,'#847462','pelado']]}],
 [22512,4,'-687.7,-156.6/-687.7,-157.3/1','4ae',shed],
 [22512,5,'-687.7,-157.3/-683.8,-157.1/1','4x',{...shed,piers:[.056],eave:.239,plain:false}],
 [22512,1,'-679.8,-147/-688.2,-147.5/1','4v',{...shed,ground:[[.268,1.201,'carbon',.96,2.147,white,iron],[.793,1.627,'nogal',.063,2.143]],
   piers:[.051,.912],patches:[[.287,.274,2.679,.156,'#5e4733','rejilla'],[.797,.294,2.679,.156,'#5e4733','rejilla']],
   shades:[[.562,4.636,2.526,'#573b31',0,0]]}],
 [22513,2,'-683.8,-157.1/-679.3,-156.8/2','4x',{...shed,storeys:[2,5.057],pitch:[.693,4.974,.481,'#f0d7b6'],upper:[[.503,.756,'sol',.42,1.737]],
   ledges:[[.5,4.427,4.891,.139,.184,'#ecd19c']],piers:[.054,.94]}],
 [22513,1,'-684,-152.1/-683.8,-157.1/2','4ae',{...shed,plain:false,eave:.244,teja:true}],
 [22514,2,'-677,-151.7/-679.6,-151.8/1','4x',shed],
 // Stop the brick façade at the end of the return visible over the
 // pierced parapet. The porch further north is outside the lote.
 [22414,2,'-673.6,-180.2/-673.5,-183.2/2','4ag',{tone:'#be7957',trim:'#f3ddb8',ground:[],finish:'ladrillo',cap:['ático',0,.631,'#e3cfb2'],
   patches:[[.514,2.922,5.87,.579,'#e1c7a6']],ledges:[[.41,.138,0,6.111,.131,'#8e5c4c']]}],
 [22414,1,'-663.1,-179.8/-673.6,-180.2/2','4ag',{tone:'#c98868',trim:'#ecd6b6',finish:'ladrillo',plain:true,
   ground:[[.521,1.636,'carbon',.124,2.56],[.794,1.362,'carbon',.124,2.56]],
   upper:[[.521,1.636,'mate',.211,2.349],[.794,1.362,'mate',.211,2.349]],
   ledges:[...lights,[.5,10.582,5.881,.753,.116,'#e0cfae'],[.915,1.328,.043,6.667,.299,'#eddcbb'],
     ...[.076,.125,.195,.349,.409].map(t=>[t,.141,.029,5.98,.134,'#aa634f'])]}],
 [22414,0,'-663.4,-172.3/-663.1,-179.8/2','4ag',{tone:'#f1ddbd',ground:[],cap:['ático',0,1.241,'#e7d0ac']}]
]
