// Windows high above a semi-basement in the front wing of no. 33.
// The second roof is set back. Only its high vent is visible over the
// arrival to the house. The vestibule sits on the garage roof.
const chalk='#fffce9',grey='#b4a089',salmon='#c58a72',peach='#f4c3a9',brown='#70463a'
const pale={tone:chalk,trim:'#f9e3cb',plain:true,ground:[],dado:['#bcaf98',.357]}
const gables=[.211,.501,.771]
const leaf='#7b9d65',almond='#f2cfac',wheat='#f4d0ad',iron='#363b38'
const ochre={tone:'#e6c6a2',trim:almond,ground:[],finish:'ladrillo',plain:true}
const porch={from:0,to:0,walkIn:true,wall:0,guard:0,bay:0,soffit:.251,inside:'#a48562',lining:'#c79a72'}
const patio={tone:'#d9a17c',trim:'#ddba99',plain:true,ground:[],finish:'ladrillo'}
export const aljibe=[
 [21074,2,'-587.4,-66.3/-576.6,-66.8/2','4ar',{...pale,storeys:[2,5.144],pitch:[1.752,11.629,.518,peach,.153,.305],
   rafters:[.61,'#faebd9',salmon,.444],
   upper:gables.map((t,j)=>[t,j===0?1.372:1.524,'carbon',.381,1.816]),
   hoods:gables.map(t=>[t,1.912,4.657,.344,.25,brown,false]),
   patches:[[.347,.391,5.004,.157,'#a69b83','rejilla'],[.612,.391,5.004,.157,'#a69b83','rejilla']],
   ledges:gables.map(t=>[t,1.566,2.911,.068,.134,grey])}],
 [21074,1,'-587,-55.1/-587.4,-66.3/2','4ap',{...pale,upper:[[.341,1.245,'carbon',.38,1.836],[.72,1.105,'carbon',.38,1.836]],
   ledges:[[.5,11.657,4.989,.218,.314,salmon]]}],
 [21074,0,'-579.8,-55.1/-587,-55.1/2','4av',{...pale,upper:[[.271,1.398,'media',.34,1.848],[.742,1.893,'carbon',.371,1.789]]}],
 [21074,3,'-576.6,-66.8/-576.5,-64.4/2','4aq',{...pale,ledges:[[.5,2.72,5.003,.176,.354,salmon]]}],
 [21073,9,'-576.5,-64.4/-571,-64.5/1','4bc',{...pale,storeys:[1,4.963],pitch:[2.521,9.359,1,peach,2.163,7.819],
   rafters:[.763,chalk,salmon,.444],
   ground:[[.41,3.319,'persiana',.049,2.143,'#47423e']],
   loggias:[{from:0,to:0,t:.625,w:3.376,d:1.381,soffit:.305,wall:2.26,guard:0,bay:0,
     inside:'#b6ad98',lining:'#cab99d',slots:[[.604,1.292,2.283,2.16,'arco','#e5bea2']]}],
   ledges:[[.541,5.128,2.089,.194,1.47,grey],[.08,.256,-.11,4.793,.97,chalk],
     [.97,.276,.061,4.623,.854,chalk],[.578,4.912,4.596,.327,1.22,chalk],
     [.505,5.382,2.262,.065,1.494,'#b58665'],
     ...Array.from({length:13},(_,j)=>[.879,1.278,-.159,2.465-j*.171,1.783+j*.318,'#c7a687',1.45+j*.318]),
     ...Array.from({length:5},(_,j)=>[.768,.049,2.211-j*.513,1.004,1.588+j*.954,'#816e53',1.539+j*.954])],
   handrails:[[.768,3.21,1.572,2.079,3.86,'#816e53']],
   patches:[[.872,.681,5.398,.891,'#e1e2d9','carbon']]}],
 [21073,0,'-571,-64.5/-568.9,-64.6/1','4bd',{...pale,patches:[[.44,1.674,2.883,1.083,'#a79785','media']]}],
 [21073,1,'-568.9,-64.6/-568.7,-52.6/1','4av',{...pale,ground:[[.183,1.071,'media',2.527,3.918],[.426,1.293,'carbon',2.29,4.134],
   [.766,1.683,'media',2.357,4.121]],ledges:[[.52,12.752,4.769,.219,.291,salmon]]}],
 [21073,2,'-568.7,-52.6/-575.1,-52.5/1','4av',{...pale,plain:false,teja:true,eave:.489,ground:[[.41,1.762,'carbon',2.558,4.042]]}],
 [21073,4,'-575,-52/-579.8,-51.9/1','4av',pale],
 // No. 2. A closed sunroom on the first floor and a darker, recessed
 // loggia beneath, with green bars and timber shutters on the right.
 [21183,6,'-566.6,-37.4/-566.3,-27.6/2','4ba',{...ochre,storeys:[2,6.246],ridge:[7.492,1.208,3.713,.426,'#86a274'],
   loggias:[{...porch,t:.473,w:7.468,d:2.182,
     slots:[[.169,1.327,.847,1.424,'nogal'],[.407,1.354,.193,2.301,'carbon','#ffffff','#536343'],
       [.686,1.843,.265,2.119,'carbon','#ffffff','#49683d'],[.898,.789,.723,1.552,'nogal']],
     beams:[.337,.76]}],
   upper:[[.163,1.177,'mate',.481,2.442],[.299,1.393,'mate',.481,2.442],[.446,1.418,'carbon',.481,2.442],
     [.59,1.336,'media',.481,2.442],[.802,1.688,'media',.694,2.342]],
   ledges:[[.412,6.553,3.041,.627,.164,almond],[.433,6.722,5.543,.121,.254,almond],
     [.057,.413,-.062,6.203,.313,wheat],[.918,.421,.009,6.198,.287,wheat]],
   hoods:[[.471,9.362,2.855,1.536,.693,leaf,false]],
   flues:[[.077,5.733,1.436,.653,almond,brown],[.944,3.616,1.807,.57,wheat,brown]],
   patches:[[.057,.43,.239,5.827,'#fff2dc','piedra'],[.917,.449,.047,6.102,'#fee4bf','piedra']]}],
 [21183,0,'-566.3,-27.6/-573.6,-27.2/2','4ba',{...ochre,ground:[[.201,1.094,'carbon',.63,2.246,'#ffffff',iron],[.481,1.217,'carbon',.872,2.214,'#ffffff',iron],
   [.741,1.318,'nogal',.648,2.435]],upper:[[.211,.906,'carbon',.847,2.36],[.367,.774,'carbon',.808,2.36],
     [.854,1.48,'mate',.498,2.352]],strips:[[.563,.487,wheat,'piedra',0,2]],
   ledges:[[.562,.393,.314,5.461,.244,almond],[.88,1.681,3.121,.577,.104,wheat]]}],
 [21183,5,'-570.5,-37.4/-566.6,-37.4/2','4av',{...ochre,upper:[[.373,1.436,'media']]}],
 [21181,0,'-573.6,-27.2/-581.1,-26.9/1','4ba',{...ochre,ground:[[.27,.984,'carbon',.837,2.127]],eave:.342,plain:false,teja:true}],
 // No. 6. The grille at the top of the short ramp and the right-hand
 // pier can be seen through the fan-shaped gate. The pool remains behind
 // the lower hedge. Inside the garden the joinery is an estimate.
 [21185,4,'-564.1,-19.5/-564,-17.1/1','4ba',{...patio,storeys:[1,3.591],ground:[[.529,1.257,'carbon',.339,2.464,'#fff8dd','#bfb9aa']],
   hoods:[[.512,2.737,2.783,1.277,.485,'#925944',false]],
   ledges:[[.909,.371,-.21,3.067,1.063,'#a87256'],[.522,2.217,-.154,.543,1.276,'#b68869'],
     [.511,2.721,2.597,.195,1.268,'#ad7653']]}],
 [21185,5,'-564,-17.1/-563.7,-9/1','4ay',{...patio,ground:[[.267,1.464,'carbon',.794,2.379],[.722,1.945,'media',.147,2.374]],
   hoods:[[.414,8.35,2.849,.65,.417,'#91583b',false]],
   pitch:[1.411,5.019,.48,'#ecb285',.13,2.671]}],
 [21185,3,'-578.4,-19.2/-564.1,-19.5/1','4ba',{...patio,ground:[[.193,1.218,'media',.905,2.514],[.496,1.172,'carbon',.886,2.543]],
   ridge:[6.337,.891,3.719,.357,'#eca77d',null,0,-4.918],plain:false,eave:.362}],
 [21186,4,'-569.6,-13.6/-569.5,-9.2/2','4ay',{...patio,storeys:[2,5.148],upper:[[.528,.993,'carbon',.722,2.11]],
   pitch:[.747,3.917,.425,'#e6a678'],flues:[[.827,1.139,1.584,.427,'#da9a74',brown],[.697,1.139,1.584,.425,'#e0ad87',brown]]}],
 [21186,3,'-573.1,-13.6/-569.6,-13.6/2','4ay',patio],[21186,0,'-569.5,-9.2/-573,-9.2/2','4ay',patio],
 [21184,2,'-576.7,-6.9/-583.8,-6.8/1','4ay',{...patio,plain:false,eave:.35,teja:true}]
]
