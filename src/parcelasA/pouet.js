// The roof scar facing the empty lot is visible from El Pouet. The
// entrance of no. 1 is around the side, in the long paved courtyard.
const ivory='#faf7ee',lime='#eee8db',red='#be7253',warm='#e9d0a6'
const iron='#282d32',sand='#e2bc8c'
const seq=(n,fn)=>Array.from({length:n},(_,j)=>fn(j))
const house={ground:[],plain:true,align:[-96.6,2],tone:ivory,trim:ivory,roofTone:'#c9b392'}
const weather={...house,tone:'#ebe6de'}
const court=(w,d,posts,slots,misc)=>({t:.5,w,d,from:0,to:0,walkIn:true,guard:0,wall:0,posts,
 slots,lining:lime,inside:'#e3ded2',soffit:.459,...misc})
const split={...house,whole:[4],rest:house}
const terrace={...house,whole:[7,1,-93.4,13.2,5,-97.2,12.9],rest:house,loggias:[
 court(10.592,2.073,[.139,.417,.671,.89].map(t=>[t,.283,.06,.427]),[
   [.258,1.35,.916,1.53,'cerrada',ivory,'#d7d0bc'],
   [.526,1.059,.061,2.443,'lacado','#744433'],
   [.735,.952,.95,1.449,'persiana',ivory,'#e7e6dc'],
   [.906,1.181,.925,1.474,'cerrada',ivory,'#e7e6dc']
 ],{timber:true})],numbers:[[.662,1.636,'1',.165,ivory,'#344e76',.041]]}
const houses=[
 [17,0,'-104.5,2/-104.3,-2.7/1','8ay',split],
 [17,1,'-104.3,-2.7/-96.4,-2.7/1','8ay',{...weather,pitch:[1.691,4.55,.252,'#d9b8a5'],dado:['#8e8372',.126,'pelado'],
   patches:[[.246,.261,.142,4.943,'#9b8370','pelado'],[.528,.239,2.531,1.617,'#b7a99a','pelado'],
    [.094,.861,2.469,.091,'#9c8874'],[.362,.864,2.488,.097,'#a19388'],[.015,.187,.242,3.126,'#b69d89','pelado'],[.93,.987,.051,3.339,'#d7cabe','pelado']]}],
 [18,0,'-92.8,2/-96.6,2/1','8ay',split],
 [18,2,'-96.4,-2.7/-92.6,-2.7/1','8ay',{...house,dado:[red,1.437,'ladrillo'],patches:[[.5,3.175,1.424,1.054,'#666052']],
   friezes:[[.5,3.189,1.431,1.051,'floron']],
   ledges:[[.5,3.787,2.512,.172,.143,ivory],[.5,.111,1.422,1.147,.14,ivory]]}],
 [18,3,'-92.6,-2.7/-92.8,2/1','F1081',{...house,loggias:[court(4.139,1.852,[[.542,.316,.044]],[
    [.272,1.331,.882,1.519,'cerrada',ivory,'#cccac7'],[.78,1.48,.89,1.533,'cerrada',ivory,'#cccac7']])]}],
 // The second floor at the rear (BU 60) is not visible at the lot
 // line. Drop the small street shoulder, retaining the taller rear.
 [19,0,'-108.9,1.8/-108.7,-2.7/2','F1076',{...weather,whole:[4],rest:weather,storeys:[1,2.833]}],
 [19,1,'-108.7,-2.7/-104.3,-2.7/2','F1076',{...weather,pitch:[.667,4.522,0,'#d9b8a5'],patches:[[.908,.769,.121,2.651,'#d6c5a9','pelado']]}],
 [58,0,'-109.4,12.3/-109.2,7.2/1','F1081',{...house,whole:[7],rest:house}],
 [59,0,'-92.8,2/-93.4,13.2/1','F1081',terrace],
 [60,0,'-109.2,7.2/-108.9,1.8/2','F1076',split],
 [60,2,'-104.5,2/-104.8,7.5/2','F1076',{...house,upper:[[.477,1.117,'media',1.214,2.187]],teja:true}]
]

// CP 1077. The zigzag is the surveyed edge of the projecting terraces.
// The old ground floor filled the parking bays and the two side paths.
const axis=[-38.7,-2]
const buff={ground:[],plain:true,align:axis,tone:warm,trim:'#f9e6bd',roofTone:'#b17e60'}
const backing=n=>({...buff,whole:[n],rest:buff})
const opening=(t,w,name='vidrio')=>[t,w,name,.103,2.607]
const tooth={shape:[[0,1.221],[.503,4.201],[1,1.218]],edge:sand,rail:iron,lip:.254,
   count:5,span:[.247,1.05],walls:[1.571,warm],colour:'#bd5235',
   shades:[[1,2,.872,2.573,.112,.689],[3,4,1.126,2.939,.104,.717],[4,2,.448,2.785,.112,.794]]}
const flats={...buff,whole:[9,2,-79.1,5.9,6,-38.7,-2],rest:buff}
const leaf=(t,w,c)=>[t,w,'cerrada',.074,2.471,c]
const garage={...buff,surround:'#edd0a3',dado:['#d9be98',1.49],
 ground:[[.065,1.282,'carbon',.039,2.319,'#5a5550'],
  [.336,.748,'crema',.423,1.982],
  [.463,1.881,'mate',1.432,2.161,'#343c3e'],[.463,1.381,'carbon',.142,.841,'#393938'],
  [.543,1.662,'cerrada',.379,2.426,'#659b82'],leaf(.614,2.328,'#236341'),
  [.686,1.836,'cerrada',1.062,2.486,'#674033'],
  ...[.751,.816,.881,.951].map((t,j)=>leaf(t,2.204,j<2?'#603c30':'#813c29'))],
 patches:[[.612,1.897,2.619,.369,'#fdf4d7'],[.688,1.822,2.576,.241,'#d1b695','ladrillo']],
 rods:[[.463,1.885,1.431,.722,.116,iron,.099,[]]],
 upper:[opening(.043,1.947),opening(.155,2.175,'media'),opening(.213,1.453,'cerrada'),
   ...seq(5,j=>opening(.324+j*.1588,2.693,j===1?'media':'vidrio'))],
 terraces:[
  {...tooth,cover:[{1:'galeria',3:'galeria',4:'galeria'},{4:'media'},{2:'galeria'},{1:'media',5:'galeria'},{1:'galeria',3:'media'}]},
  {shape:[[0,1.354],[1,1.221]],span:[-.087,.247],edge:sand,rail:iron,lip:.254,colour:'#c55432',shades:[[0,1,.472,1.649,.055,.284],[0,4,.615,1.861,.799,.965]],cover:[{4:[.12,.758,'galeria']}]}],
 ledges:[.247,.4076,.5682,.7288,.8894].map(t=>[t,.241,3.134,18.994,1.249,'#e4c194'])}
const seaward={...buff,dado:['#b6956d',.559],
 ground:[[.103,1.344,'carbon',.403,2.563],opening(.301,2.454,'galeria'),
   opening(.568,2.639),opening(.812,2.591,'galeria'),[.971,.665,'carbon',.118,2.282]],
 upper:[opening(.053,1.172,'media'),opening(.238,1.731),opening(.501,2.433,'galeria'),opening(.751,2.29),opening(.94,1.399,'media')],
 terraces:[{count:5,span:[-.126,1.138],shape:[[0,3.374],[1,3.348]],edge:sand,rail:iron,lip:.251,
  colour:'#cf4c2b',shades:[[4,1,.846,3.514],[3,1,.813,3.502],[4,4,.929,3.581],[3,4,.475,3.439],[0,3,.618,3.5]],
  cover:[{4:'media'},{1:'galeria',3:'vidrio'},{1:'galeria',2:'galeria',3:'media',4:'galeria',5:'galeria'},
   {3:'media',6:'galeria'},{5:'media'}]}],
 ledges:seq(6,i=>[-.121+i*.25,.18,2.917,19.239,3.351,'#e4c397',3.159])}
const backStairs={...buff,upper:[[.704,.916,'mate',1.093,2.052]],pipes:[.874]}
// Looking back from Saona, the three narrow BUs are open stairs.
// A high dark vent marks the box above each open landing.
const tower=w=>({...buff,tone:'#c59975',finish:'ladrillo',
 loggias:[{from:1,to:6,t:.486,w:w-.581,d:1.829,lining:'#916c54',inside:'#b28162',
   wall:.176,soffit:.186,kind:'baranda',rail:iron,flight:'#80513c',slots:[]}],
 rows:[[],[],[],[],[],[],[[.49,w*.682,'carbon',1.407,2.185]]],
 ledges:[[.5,w+.08,24.822,.331,.209,'#cca784']]})
const rear=(w,cover,shades)=>({...buff,upper:[opening(.234,1.617),opening(.681,2.305,'media')],
 terraces:[{shape:[[0,2.419],[1,2.419]],edge:sand,rail:iron,lip:.254,
   count:w,cover,colour:'#d65a36',shades,last:6}]})
const pouetBlock=[
 [20,0,'-75,10.3/-79,10.4/1','8ba',backing(4)],[21,0,'-48.9,10/-53.2,10.1/8','8bt',{...backing(4),...tower(4.301)}],
 [22,0,'-77.5,-2.4/-74.6,-5.5/7','8aj',{whole:[18,7,-56.8,-5.9,11,-35.4,-3.5,16,-38.7,-2],align:axis,
  cantilever:[3.151,16],continuation:true,enclosed:true,ground:[]}],
 [23,0,'-59.3,6.9/-59.2,10.3/8','8bt',backing(4)],[23,1,'-59.2,10.3/-63.2,10.4/8','8bt',tower(4.002)],
 [24,0,'-49,6.6/-49,5.1/7','8au',flats],
 [24,2,'-79.1,5.9/-79.3,-0.6/7','8ba',backStairs],
 [24,3,'-79.3,-0.6/-77.5,-2.4/7','8ba',buff],
 [24,4,'-77.5,-2.4/-75.7,-1.1/7','8bb',{...buff,ground:[leaf(.508,2.064,'#7c3e2d')]}],
 [24,5,'-75.7,-1.1/-38.7,-2/7','8az',garage],
 [24,6,'-38.7,-2/-38.4,9.7/7','8au',seaward],
 [24,7,'-38.4,9.7/-48.9,10/7','8as',{...buff,upper:[opening(.209,2.563,'galeria'),opening(.675,2.911,'media')],
   terraces:[{shape:[[0,1.523],[1,1.507]],span:[0,1.31],count:3,edge:sand,rail:iron,lip:.253,cover:[{1:'galeria'},{2:'galeria'},{}]}]}],
 [25,0,'-71.3,7.2/-71.2,10.6/8','8bt',backing(5)],[25,1,'-71.2,10.6/-75,10.7/8','8bt',tower(3.799)],
 [26,0,'-75.1,7.3/-79.1,7.4/6','8bt',{...backing(9),...rear(1,[{3:'galeria',4:'galeria'}],[[0,5,1.16,2.661]])}],
 [26,5,'-53.3,6.7/-59.3,6.9/6','8bt',rear(2,[{2:'vidrio'},{3:'galeria',5:'galeria'}],[[0,3,1.214,2.821],[1,4,1.04,2.769],[0,6,.25,2.883]])],
 [26,7,'-63.3,7/-71.3,7.2/6','8bt',rear(2,[{4:'galeria'},{5:'galeria'}],[[0,5,1.481,2.698],[0,3,1.142,2.619],[1,4,.485,2.637]])]
]

// The gallery runs along the *south* side towards reception. The white
// pillars belong inside the cadastral footprint, leaving the lane clear.
const shops={...house,align:[-40.2,31.3],whole:[5,1,-82.6,33.3,4,-40.6,22.1],
 rest:{...house,align:[-40.2,31.3]},tone:ivory,
 ridge:[9.073,.978,4.553,.319,'#e1ac84'],
 loggias:[court(41.832,2.298,seq(10,i=>[(i+1)/11,.314,.103]),seq(11,j=>[
   (j+.5)/11,2.742,j<6?.363:.54,2.156,'cerrada',j<6?'#eee9df':'#465b81',j===3||j===4?'#6c6860':null
 ]),{soffit:.524,inside:ivory})]}
export const pouet=[...houses,...pouetBlock,
 [27,0,'-40.2,31.3/-82.6,33.3/1','8ax',shops],
 [27,4,'-40.6,22.1/-40.2,31.3/1','F1078',{tone:ivory,plain:true,trim:ivory,align:shops.align}]]
