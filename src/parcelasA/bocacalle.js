// Bayer and Les Creus. The gallery of the cafeteria faces the park, at
// the far end of the plot. Preserve both that entrance and the hall.
const iron='#242326',cream='#f3ecdb',pearl='#fffaf1',white='#ffffff'
const honey='#dfc898',stone='#b6aa98'
const shop={tone:'#e7d6bc',trim:cream,frame:pearl}
const grating=(t,w,c=iron,y=.738)=>[t,w,'nogal',y,2.426,white,c]
const door=(t,w,kind='nogal')=>[t,w,kind,.035,2.617]
const balcon=(t,w,d=.381)=>[t,w,d,'forja',iron]
const paired=(t=.24,u=.73)=>[[t,1.094,'nogal'],[u,1.067,'nogal']]
const glass=(n,door=false)=>({ground:[],plain:true,tone:'#798a90',glassReturn:[n,.654,door]})
const bay={tone:'#e8e4db',trim:pearl,belt:'#f7f0e2'}
const lateral={tone:'#e6ceb1',trim:cream,dado:['#735445',.891]}
const upright=(t,w)=>[t,w,'#e1cfa7','ladrillo']
const row=[.282,.471,.658,.846]
const strip='#d8d1c1',ash='#a49384'
export const bocacalle=[
 [21424,2,'-915.8,-307.6/-915.5,-303.2/2','F5976',{...shop,tone:'#f4f0e3',teja:true,ground:[grating(.33,1.35),door(.754,1.01)],
   dado:[stone,.873],upper:[[.753,.975,'mallorquin']],rails:[balcon(.746,1.343,.384)]}],
 [21652,0,'-908.3,-303.4/-908.6,-307.5/2','F6040',{tone:'#ece2cb',trim:'#cac7c1',ground:[door(.185,1.064,'carbon'),grating(.635,1.471)],
   upper:[[.369,.947,'nogal'],[.727,1.255,'cerrada',.107,2.341]],rails:[balcon(.541,3.713,.448)],
   piers:[.039,.952],dado:['#c5c3ba',3.015,'sillar'],cap:['ático',2,.883,'#cfccc5'],
   ledges:[[.5,4.059,6.097,.246,.642,'#c7c6bf']]}],
 [21654,0,'-908.6,-307.5/-909,-311.8/2','F6041',{tone:'#cd8d70',trim:'#cba786',teja:true,dado:['#e6d3bc',.887,'sillar'],
   ground:[door(.285,1.538,'portal'),grating(.736,1.319)],upper:[[.614,1.357,'mallorquin',.103,2.319]],
   rails:[balcon(.581,2.831,.524)],pipes:[.046]}],
 [21631,0,'-904.7,-256.3/-905,-260.6/2','F6035',{...shop,tone:'#eae4d7',teja:true,ground:[door(.293,1.166),door(.72,1.17)],
   upper:paired(.32,.68),rails:[balcon(.516,3.067,.566)],dado:['#b8a48d',.775],
   ledges:[[.5,4.305,5.855,.17,.247],[.5,4.305,6.007,.145,.342]],pipes:[.063]}],
 [21615,1,'-903.7,-235.7/-903.9,-238.3/2','F6030',{tone:'#eee6d4',trim:'#f9f2de',dado:['#544036',3.076],
   ground:[[.521,2.276,'persiana',.075,2.386]],screen:[3,.589],upper:[[.277,.873,'carbon'],[.715,.883,'carbon']],
   rows:[[[.5,2.183,'galeria',.697,2.378]]],rails:[[.5,2.418,.387,'barras',iron,3,3]],
   boxes:[[.5,2.507,.398,'#f3eddd',2,2,'galeria',2.088]]}],
 [21611,0,'-898.4,-224.8/-902.4,-224.6/2','F6029',{...lateral,ground:[[.535,.613,'lamas',.698,2.129,'#89694c']],teja:true,
   upper:[[.66,.787,'carbon',.632,2.243]],pipes:[.091]}],
 [21609,3,'-894.5,-225/-898.4,-224.8/3','F6029',{...lateral,ground:[door(.389,1.052)],upper:[],rows:[[[.324,.537,'carbon',.93,2.08]]]}],
 [21611,18,'-886.9,-225.3/-894.5,-225/2','F6029',{...lateral,ground:[grating(.115,.884),door(.523,1.119),grating(.811,.942)],
   upper:[[.235,1.137,'media'],[.708,.623,'carbon']]}],
 [21223,0,'-899.6,-188.5/-900.2,-196.1/3','F5919',{tone:'#f0e7dc',trim:pearl,teja:true,pipes:[.047,.973],
   upper:[[.19,1.073,'cerrada',.223,2.299,white,iron],[.509,1.62,'media'],[.815,1.051,'nogal',.245,2.283,white,iron]],
   rails:[[.511,2.432,.421,'forja',iron,1,1,[.161,.348,.511,.67,.87]],[.5,2.196,.407,'forja',iron,2,2]]}],
 [21227,1,'-900.9,-196.7/-901.1,-199.9/3','F5920',{...bay,ground:[door(.34,1.894,'persiana'),door(.81,.727,'carbon')],
   screen:[1,.568],boxes:[[.5,3.178,.238,'#dfcca9',1,3,'galeria',2.865,honey]],
   cap:['ático',2,.416,'#edd9b3']}],
 [21231,1,'-900.8,-203.6/-900.9,-205.2/3','1ce',{tone:'#eee2a3',trim:pearl,frame:pearl,teja:true,ground:[door(.504,1.403,'arco')],dado:[stone,.709],
   upper:[[.581,1.088,'nogal',.114,2.4]],rails:[balcon(.511,1.527,.261)]}],
 [21231,0,'-900.5,-200.5/-900.8,-203.6/3','F5921',{tone:'#eee2a3',trim:pearl,frame:pearl,teja:true,ground:[[.603,1.093,'carbon',.025,2.691,white,iron]],dado:[stone,.709],
   upper:[[.548,1.068,'nogal',.494,2.393,white,iron]],pipes:[.934]}],
 [21233,0,'-900.9,-205.6/-901.3,-209.9/3','1ce',{...shop,tone:'#edcbbd',teja:true,ground:[door(.244,1.26,'portal'),grating(.729,1.412,iron,.686)],dado:['#b3a397',.658],
   upper:[[.327,1.135,'nogal']],rails:[[.498,3.694,.608,'forja',iron,1,1],[.325,1.537,.231,'forja',iron,2,2]],
   pipes:[.068]}],
 // Opaque generic doorways on the folded glass wall are removed. A
 // narrow return in the middle carries the entry at the actual setback.
 [21236,0,'-901.2,-209.9/-900.6,-212.9/3','1cl',glass(2,true)],[21236,1,'-900.6,-212.9/-901.3,-213.1/3','1cl',glass(1)],[21236,2,'-901.3,-213.1/-900.8,-215.5/3','1cl',glass(2)],
 [21236,3,'-900.8,-215.5/-901.6,-215.7/3','1cl',glass(1)],[21236,4,'-901.6,-215.7/-900.9,-218.5/3','1cl',glass(2)],
 // Four continuous brick piers and four pairs of plain white blinds.
 // Floors 1 and 2 sit inside the additional metre recorded in the BU.
 [21321,3,'-923.3,-225/-909.7,-221.7/2','1cm',{...bay,screen:[1,.936],strips:[[.077,2.056,strip],upright(.175,.963),upright(.369,1.124),
   upright(.565,1.111),upright(.756,1.16),upright(.938,.836)],
   upper:[[.071,1.258,'media'],...row.map(t=>[t,1.602,'cerrada',.635,2.376])],
   rails:[balcon(.079,2.14,.469)],slab:cream,ledges:[[.502,13.933,3.035,.152,.162,strip]]}],
 [21321,4,'-909.7,-221.7/-909.6,-219.5/2','1cn',{...bay,screen:[1,.878],upper:[[.519,1.352,'media']],rails:[balcon(.507,2.12,.281)]}],
 [21322,0,'-908.5,-219.1/-908.2,-215.1/2','1cf',{...bay,screen:[1,.642],dado:[ash,3.049,'sillar'],ground:[
   [.309,1.341,'vidrio',.715,2.441],[.809,1.183,'carbon',.023,2.513]],
   strips:[upright(.728,1.897)],upper:[[.279,1.395,'media',.143,2.415]],rails:[balcon(.29,2.135,.338)]}],
 [21317,1,'-935,-226.8/-924.2,-224.2/2','F5948',{...bay,ground:[grating(.101,1.219),door(.235,.922,'carbon'),door(.462,2.632,'persiana'),door(.873,1.04,'carbon')],
   dado:['#bdb3a3',.537],upper:[[.134,1.732,'media'],[.356,1.499,'cerrada'],[.602,1.344,'media'],[.846,1.716,'cerrada']],
   strips:[upright(.256,.839),upright(.48,1.023),upright(.729,1.191),upright(.967,.662)],
   rails:[balcon(.131,2.688,.61)],pipes:[.976],friezes:[[.615,2.143,1.896,.647,'rejilla']],
   ledges:[[.5,11.081,3.093,.138,.304],[.137,2.997,6.164,.165,.833]]}],
 [21310,1,'-967.1,-230.5/-966.5,-234.6/2','F5947',{tone:'#d6af87',trim:cream,screen:[1,.896],finish:'ladrillo',
   ground:[],upper:[[.57,2.593,'cerrada',.752,2.401]]}],
 [21312,2,'-963.5,-234.7/-948.3,-231/2','F5947',{tone:'#d6af87',trim:cream,screen:[1,.813],finish:'ladrillo',
   upper:[[.137,1.86,'media'],[.365,2.25,'galeria'],[.592,2.21,'media'],[.811,2.062,'cerrada']],
   rails:[[.847,3.159,.418,'barras',pearl]],belt:'#e8d1b3'}]
]
