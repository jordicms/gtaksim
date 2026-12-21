// B3.1, from the play area to Correus. Source keys and dates in
// docs/fidelidad/parcelas/ab3. BU numbers always refer to the uncut rings.
// Keep the original survey of every neighbouring shop, including corners.
const white='#fbfaf3',ivory='#fff3db',ink='#302c2b',umber='#764737',clay='#b36449'
const door=(t,w,c=white,leaf='portal',head=2.58)=>[t,w,leaf,.056,head,c]
const roller=(t,w,c=white)=>door(t,w,c,'persiana')
const grille=(t,w,c=ink)=>[t,w,'media',.57,2.4,white,c]
const tall=(t,w,c=white,name='lamas')=>[t,w,name,.103,2.498,c]
const balcony=(t,w,c=ink,d=.437,type='forja')=>[t,w,d,type,c]
const side=(tone)=>({tone,plain:true,ground:[],upper:[]})
const tileRoof={tone:ivory,trim:white,eave:.346,teja:true,frame:white}
const frame={tone:'#ab6956',trim:'#f9f4e3',finish:'ladrillo',courses:[white,0,.151,.093]}

// Near-collinear survey vertices split some doors, jambs and even a bow
// window. Keep all the other vertices and tie the replacement to points
// far apart on the original ring. The same outline drives privateGround.
function span(whole,ring,i,face,storeys,flat=false){
 const rest=side(face.tone)
 const faces=Object.fromEntries(ring.map((_,k)=>[k,k===i?face:rest]))
 return {...rest,whole,storeys,rest,envelope:{ring,faces,domestic:true,flat}}
}

const blades=[.079,.33,.585,.827,.961]
const casino={tone:'#f9f6ec',trim:white,
 rows:[[[.5,7.99,'galeria',.15,2.491,'#ccd8c6']],
   ...[1,2,3].map(()=>[.206,.462,.706,.886].map((t,j)=>[t,j===3?.724:1.482,'luna',.403,2.642,'#c7cecb']))],
 ledges:blades.map((t,j)=>[t,j===4?.598:.434,6.419,9.602,.643,white]),
 patches:[[.5,8.867,3.682,2.634,'#686d51']],belt:white,storeys:[5,16.19],eave:.392}
const casement={tone:'#f6f1e2',trim:white,frame:white,ground:[],plain:true}
const cornerBrick={...frame,align:[-853.9,-227.1],storeys:[5,15.95]}
const redBlock={...frame,trim:'#e2c47f',slab:'#dbb86e',courses:undefined,storeys:[4,13.43],
 ground:[roller(.166,1.746,'#e1d3b3'),[.505,2.042,'cerrada',.55,2.52,white,ink],door(.828,1.341,white,'liston')],
 upper:[tall(.153,1.27),tall(.509,1.692,white,'media'),tall(.849,1.29)],
 rails:[balcony(.5,8.173,'#3f4035',.811,'barras')],eave:.716}

// These two very narrow BUs are upper bays, not houses in front of
// the garage and the stair. Draw their projections with the main wall.
const upstairs=(whole,j)=>({whole,cantilever:[3.187,j],enclosed:true,continuation:true,domestic:true,ground:[]})
const posts=[.212,.57,.851]
const oldHouse={...tileRoof,tone:'#e2c78e',trim:'#ead7ad',frame:'#ead7ae',brow:'#d8ba87',
 dado:['#b8a689',.46,'pelado'],storeys:[2,7.638],pipes:[.041,.969],eave:.349,
 ground:[door(.082,.851,'#ab8564','arco',2.93),grille(.221,1.127),door(.539,2.193,'#b58769','arco',3.24),grille(.85,1.364)],
 upper:posts.map((t,j)=>tall(t,j===1?1.128:1.01,'#8e624c',j===1?'nogal':'lamas')),
 rails:[balcony(.57,2.252,ink,.575)],curls:'#c7ac79',disks:[[.161,6.862,.117,umber],[.796,6.862,.117,umber]],
 ledges:[[.5,9.654,7.236,.134,.199,'#d7be8a']]}
const quoins=[.026,.976].flatMap(t=>Array.from({length:7},(_,j)=>[t,.387,3.65+j*.421,.101,.092,'#49362e']))
const meson={...tileRoof,tone:'#ead1b1',trim:'#49372e',frame:'#51382b',brow:'#4d372d',
 storeys:[2,6.967],dentils:16,eave:.525,slab:ivory,ledges:quoins,
 upper:[.177,.485,.813].map((t,i)=>tall(t,i===1?1.154:.963,white,'nogal')),
 rails:[balcony(.485,2.145,ink,.52)]}

export const bayerB3=[
 // Three very different roofs beside the white cafeteria. The whitish
 // two-floor oriel turns with the diagonal in front of the playground.
 [21224,11,'-869.8,-190.4/-869,-186.8/1','31w',{tone:'#eddfbf',trim:ivory,ground:[roller(.47,2.792,'#958c71')],
   upper:[[.467,1.88,'media']],dado:['#4b4945',3.241],storeys:[2,6.523]}],
 [21224,12,'-869,-186.8/-868,-181.8/1','31plaza',{tone:'#eddfbf',ground:[roller(.46,2.835,'#554f4b')],dado:['#4b4945',3.241],
   patches:[[.897,.878,.064,3.168,white]],upper:[],trim:ivory}],
 [21228,9,'-873.4,-194.8/-869.8,-190.4/4','31w',{tone:'#fbf9f3',trim:white,slab:white,storeys:[3,9.763],dado:['#d0996d',.889],
   ground:[[.29,2.034,'media',1.012,2.271,'#ce9271'],door(.769,1.057,'#884c2e','nogal')],
   bows:[[.47,5.232,.914,.79,'oriel',1,2,'#ac663f']],plain:true}],
 [21228,10,'-869.8,-190.4/-875.1,-190.6/4','31w',side('#f2efe9')],
 [21240,3,'-876.9,-199.3/-873.4,-194.8/3','31w',{...tileRoof,tone:'#f9ebce',storeys:[2,6.687],
   ground:[roller(.597,3.103,'#cea572')],upper:[tall(.666,1.143,'#956c4c')],rails:[balcony(.659,1.775,'#564943',.258,'barras')]}],
 [21240,1,'-880.5,-200.3/-876.9,-199.4/3','31w',side('#f4ebdf')],
 [21232,4,'-877.2,-204.2/-876.9,-199.4/2','31w',{tone:'#89896d',upper:[[.729,1.889,'galeria',.15,2.667,'#bbc7bd']],trim:white,storeys:[2,6.471]}],
 [21237,2,'-877.7,-213.1/-877.2,-204.2/4','31w',casino],
 [21237,1,'-888.2,-215.5/-877.7,-213.1/4','31b',{tone:ivory,trim:white,upper:[[.242,1.945,'cerrada'],[.793,1.143,'media']],belt:white}],
 [21238,0,'-890.2,-207.3/-889.4,-210.7/5','31w',side('#edeae3')],
 // The pink return and the two separate shopfronts on Les Creus.
 [21702,1,'-866,-225.9/-877,-225.3/2','31creus',{tone:'#f1d8be',trim:'#ae5c4c',upper:[tall(.182,1.223),[.413,1.432,'media'],tall(.816,1.123)],
   rails:[balcony(.234,4.267,white,.582,'barras'),balcony(.816,2.174,white,.471,'barras')],teja:true}],
 [21703,14,'-866.1,-226.4/-877.1,-225.8/3','31b',{tone:'#eed1b1',trim:'#9f493c',belt:'#a35442',ground:[],storeys:[2,6.667]}],
 [21698,0,'-853.8,-226.4/-864.6,-225.8/4','31creus',{...cornerBrick,upper:[.173,.535,.781].map(t=>[t,1.688,'media',.903,2.401,'#ebc4a4']),
   strips:[.173,.535,.781].map(t=>[t,1.822,'#f8f6e8']),eave:.378}],
 [21699,2,'-854.2,-236.8/-853.5,-230.5/4','31x',{...cornerBrick,ground:[door(.147,1.142,'#66463b','nogal'),grille(.455,1.043),grille(.797,1.312)],
   strips:[[.203,1.311,white],[.627,1.481,white],[.908,.765,'#ca7857','roseton']],vent:[.087,2.807],
   upper:[[.203,1.302,'media',1.171,2.421],[.627,1.461,'cerrada',1.171,2.421]],
   rows:[[[.203,1.31,'media',1.154,2.432],[.627,1.45,'media',1.154,2.432]]],
   patches:[[.5,6.324,-.392,3.585,white]]}],
 [21700,6,'-854.3,-230.4/-853.9,-227.1/5','31x',{...cornerBrick,tone:'#f9f6eb',finish:undefined,upper:[tall(.49,2.534,white,'vidrio')],ground:[door(.403,1.388)],
   slab:'#ded8c4',rails:[[.49,3.339,.88,'peto','#306941',1,1],[.49,3.339,.88,'barras',ink,2,4]]}],
 [21700,7,'-853.9,-227.1/-864.6,-226.5/5','31c',{...side(clay),storeys:[5,15.95]}],
 [21701,0,'-865.9,-231.7/-865.9,-232/6','31x',{...side(clay),storeys:[5,15.95]}],
 // Two curved lips over the garage, then the brick balconies. Only
 // the roofs immediately behind their front sections are brought down.
 [21695,0,'-859.2,-237.2/-859.6,-242.8/3','31d',span([13,5,-856.2,-246.7,9,-855.1,-237.4,11,-857.2,-237.3],
   [[-859.2,-237.2],[-859.6,-242.8],[-859.2,-242.8],[-859.7,-246.5],[-859.2,-246.5],[-856.2,-246.7],[-855.1,-237.4]],5,
   {...casement,ground:[door(.086,1.08,'#724932','nogal'),roller(.465,3.834,'#ab8969'),door(.901,1.179,'#926345','nogal')],
    upper:[tall(.256,1.886,white,'vidrio'),tall(.733,2.282,white,'media')],
    bows:[[.265,4.141,1.176,.412,'ciego',1,2],[.734,4.411,1.128,.48,'oriel',1,2]],
    ledges:[[.5,9.263,9.372,.166,1.067]],teja:true,plain:false,eave:1.109},[3,9.613])],
 [21696,8,'-859.7,-246.5/-859.2,-242.8/4','31c',{...side(ivory),storeys:[3,9.625]}],
 [21691,0,'-859.2,-246.5/-859.9,-252.5/5','31d',span([7,3,-857.2,-255.2,6,-856.2,-246.7],
   [[-859.2,-246.5],[-859.9,-252.5],[-860.2,-255],[-857.2,-255.2],[-856.2,-246.7]],3,redBlock,[4,13.43])],
 [21692,0,'-867,-246/-867.6,-254.5/6','31d',{...side(clay),storeys:[4,13.465]}],
 [21693,0,'-859.9,-252.5/-863.3,-252.2/6','31d',{...side(clay),storeys:[4,13.465]}],
 [21690,2,'-857.7,-259.6/-857.2,-255.2/2','31d',{tone:white,trim:'#b5604d',wave:true,ground:[door(.172,.927,white,'liston'),[.722,1.418,'media',.81,2.32,white,'rombos']],
   loggias:[{t:.51,w:3.765,d:1.132,rail:white,inside:'#b9624e',lining:'#ad5a41',blind:'cerrada'}]}],
 [21688,2,'-858.2,-264.1/-857.7,-259.6/2','31e',{tone:white,teja:true,trim:white,frame:white,ground:[door(.262,.952,'#634337','nogal'),[.69,1.576,'mate',.09,2.557,white,'#ddd7c2']],
   patches:[[.494,3.061,-.237,2.893,'#b6b3ae','sillar']],upper:[tall(.54,1.01,white,'vidrio')],rails:[balcony(.54,1.036,'#d7d2c8',.104,'barras')]}],
 [21684,0,'-858.3,-264.5/-858.8,-269.8/2','31e',upstairs([4,3,-857.6,-264.5],0)],
 // Preserve all 15 BU vertices for the aerial UV frame and the two
 // missing parapet edges on the party wall. The door axes stay in place
 // on the long centre segment of the three-piece front.
 [21685,9,'-858.8,-269.8/-858.3,-264.5/3','31e',{
   whole:[15,0,-876.9,-262.7,4,-866.9,-267.5,8,-858.9,-270.2,11,-858.2,-264.1],
   rest:{...side('#d6af87'),domestic:true},storeys:[3,9.489],continuous:true,
   tone:'#d6af87',trim:ivory,frame:ivory,dado:['#d9cab0',.849,'sillar'],
   ground:[roller(.351,2.91,'#cf9861'),door(.911,.94,'#423e3b','liston')],
   upper:[[.218,1.64,'cerrada',.83,2.517,'#906043'],[.774,1.662,'cerrada',.83,2.517,'#8c5941']],
   ledges:[[.5,6.136,3.011,.292,.333],[.5,5.946,6.159,.279,.155]]}],
 [21682,1,'-867,-269.6/-862.6,-269.9/4','31e',{...side('#cda580'),storeys:[3,9.486]}],
 // PNOA shows a second, deeper roof on this side of CP6036. Keep the
 // two-storey frame and its mural facing the *other* street in A1.
 [21640,0,'-881.5,-282.3/-881.9,-286.7/7','31f',span([12,3,-878.6,-290.7,8,-862.2,-292,11,-878,-282.6],
   [[-861.3,-292.1],[-858.9,-270.2],[-877.6,-268.8],[-879.06,-282.51],[-881.5,-282.3],[-881.9,-286.7],[-878.3,-287],[-878.6,-290.7]],0,
   {...side('#aaa59b'),unfinished:true,roofTone:'#c3bdb0'},[4,13.186],true)],
 [21641,10,'-860.5,-274.4/-860.1,-270.1/2','31e',side('#9b9686')],
 [21680,0,'-861.4,-293.4/-861.4,-293.5/2','31g',upstairs([6,3,-861.7,-295.9,5,-860.4,-293.5],2)],
 [21679,0,'-880.1,-290.5/-880.5,-295/3','31g',span([23,4,-874.2,-298.5,8,-862,-299.4,14,-861.3,-292.1,19,-869.6,-291.4],
   [[-880.1,-290.5],[-880.5,-295],[-875.2,-295.5],[-875.5,-298.4],[-862,-299.4],[-861.3,-292.1],[-865.4,-291.7],[-865.7,-294.1],[-869.9,-293.8],[-869.6,-291.4]],4,
   {tone:'#f7f3e8',trim:white,frame:white,dado:['#cdc4b1',.802,'sillar'],cap:['barras',2,.883,ink],
    ground:[door(.15,.923,'#433730','liston'),roller(.731,2.904)],
    rows:[[[.387,1.581,'media'],tall(.784,1.392,white,'lamas')],[tall(.379,1.824,'#ad7653','vidrio'),[.747,1.59,'cerrada',.912,2.258,'#b48461']]],
    boxes:[[.373,2.741,.861,white,1,1,'media',1.693]],rails:[[.777,2.756,.772,'barras',ink,1,1],[.358,2.872,.804,'barras',ink,2,2]]},[3,9.81])],
 [21677,4,'-862.9,-306.7/-862,-299.4/2','31g',{...tileRoof,tone:white,trim:'#eee9d9',brow:'#e0d9ce',dado:['#afa79b',.891,'sillar'],
   ground:[door(.092,1.151,'#876544','arco'),grille(.386,1.441),door(.772,1.951,'#825234','arco',2.92)],
   upper:[tall(.239,1.071,white,'nogal'),tall(.72,1.091,white,'nogal')],rails:[balcony(.49,6.416,ink,.436)]}],
 [21704,2,'-863.3,-310.4/-862.9,-306.7/1','31h',{tone:white,trim:ivory,ground:[door(.485,2.687,'#334d3c','liston')],cap:['barras',2,.591,ink]}],
 [21673,0,'-878.3,-315.5/-878.4,-316.9/2','31h',span([15,4,-877.8,-323.4,8,-865.1,-326.2,11,-864,-316.5],
   [[-878.3,-315.5],[-878.4,-316.9],[-877.3,-317.1],[-877.9,-325.4],[-865.1,-326.2],[-864,-316.5]],4,oldHouse,oldHouse.storeys)],
 // Two businesses with a separate dwelling and wrought-iron balcony
 // in between. The awnings and signs below are already placed by Brisa.
 [21672,1,'-866,-334.8/-865.1,-326.2/2','31i',{...tileRoof,tone:'#dfb376',brow:white,trim:ivory,frame:white,storeys:[2,6.977],
   upper:[.16,.494,.812].map(t=>tall(t,1.083,'#c6a780','lamas')),rails:[balcony(.488,2.289,ink,.458),balcony(.16,1.202,ink,.081),balcony(.812,1.173,ink,.09)]}],
 [21669,3,'-866.7,-340.9/-866,-334.8/2','31i',{...tileRoof,tone:white,frame:ivory,dado:['#d5c7b5',.358,'sillar'],storeys:[2,6.94],
   ground:[door(.333,2.014,'#704128','arco',2.95),[.779,1.213,'nogal',.063,2.719,white,ink]],
   upper:[tall(.327,1.12,'#bc804b'),tall(.77,1.124,'#634335','media')],rails:[balcony(.326,3.015,ink,.518,'barras')]}],
 [21667,5,'-867.7,-350.8/-866.7,-340.9/2','31j',meson],
 [21667,4,'-889.2,-349.2/-867.7,-350.8/2','31j',{...tileRoof,tone:'#e9cfaf',trim:'#483930',frame:'#684631',eave:.44,dentils:27,
   ground:[door(.189,1.349,'#75462c','arco'),grille(.461,1.215),grille(.838,1.112)],
   upper:[.193,.548,.836].map(t=>tall(t,1.064,white,'nogal')),ledges:[[.5,21.45,3.415,.142,.144,ivory]]}],
 [21760,0,'-869.7,-358.2/-885.7,-356.6/5','31j',{...frame,tone:'#885439',trim:'#ebd2b7',courses:[ivory,0,.252,0],
   upper:[.11,.328,.577,.834].map(t=>[t,1.24,'media',.84,2.23,'#d7c6ba']),plain:true}],
 [21760,9,'-870,-360.8/-869.7,-358.2/5','31j',{...frame,tone:'#885439',trim:ivory,ground:[],upper:[[.467,1.196,'cerrada']]}]
]
