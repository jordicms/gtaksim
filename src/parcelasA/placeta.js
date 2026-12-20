// The direction of these elevations changes at the triangular square.
// The former shop names on the photographs are not reused as destinations.
const iron='#363532',umber='#695045',white='#ffffff',pearl='#fffaf1'
const chalk='#f3efdf',rust='#ad543b'
const porch=(t,w,name='nogal',c=white)=>[t,w,name,.051,2.528,c]
const bars=(t,w,metal=iron)=>[t,w,'carbon',.834,2.345,white,metal]
const loge=(t,w,d=.385,c=iron,plants)=>[t,w,d,'forja',c,1,1,plants]
const eave={tone:'#e5d8b8',trim:chalk,teja:true}
const twin={...eave,dado:['#787c75',.962]}
const box={tone:'#cbc5bd',trim:'#e2ded1',screen:[1,.735]}
const rim={tone:'#f6e5c4',trim:'#fbf2da',dado:['#d4c4a4',.596]}
const pistachio={tone:'#eee6be',trim:pearl}
const faded='#f2e5df'
export const placeta=[
 // Short windows in the plain rear of the bank-side block differ from
 // those on Sant Tomàs and do not warrant a second restaurant door.
 [20743,2,'-994.3,-245.6/-990.4,-249.1/4','1cu',{tone:'#d6b189',trim:'#eedfd2',finish:'ladrillo',dado:['#e8ddd2',3.097],
   patches:[[.5,5.222,-.195,1.022,'#95775d','ladrillo']],ground:[[.352,1.047,'carbon',1.208,2.116,white,iron],[.619,1.027,'carbon',1.208,2.116,white,iron]],
   upper:[[.527,2.456,'media']],belt:pearl,ledges:[1,2,3].map(n=>[.5,5.197,n*3.153,.372,.119,pearl])}],
 [20858,6,'-1012.4,-238/-1017.8,-237.4/2','1ct',{tone:'#d28c72',trim:chalk,upper:[[.237,1.312,'media'],[.721,1.425,'cerrada',.446,2.415]],
   teja:true,belt:'#cec8b6',rails:[loge(.245,1.876,.546),loge(.724,1.914,.567)],
   ledges:[[.491,4.946,5.714,.146,.129,pearl]]}],
 [20856,8,'-1017.8,-237.4/-1023.5,-236.8/2','1ct',{tone:'#d6cdb9',trim:umber,teja:true,
   upper:[[.303,1.096,'nogal'],[.639,.681,'carbon',1.384,2.274,white,iron]],rails:[loge(.306,1.459,.297)]}],
 [20862,5,'-1009.4,-247.2/-1009.6,-242.1/2','1ah',{tone:'#f3ede3',plain:true,ground:[],upper:[],piers:[.091],pipes:[.809],
   ledges:[[.688,.76,.362,1.147,.091,'#ada69c']]}],
 [20868,15,'-1041.5,-234.8/-1047.7,-234.1/2','1cs',{tone:faded,trim:'#c7a894',teja:true,upper:[[.239,1.113,'cerrada'],[.71,1.49,'media']],
   rails:[loge(.699,1.957,.52,pearl,[.168,.367,.566,.765].map((t,j)=>[t,j%2?'#a23021':'#d98629',.994,.203]))],
   friezes:[.238,.694].map(t=>[t,.246,5.817,.247,'rejilla']),pipes:[.955]}],
 [20870,4,'-1047.7,-234.1/-1054.8,-233.4/4','1cs',{tone:'#d9d4da',trim:'#d8cfcc',storeys:[3,9.685],cap:['barras',3,.606,'#67737b'],upper:[[.258,1.2,'cerrada',.867,2.185,'#d7a47f'],[.692,1.273,'cerrada',.862,2.178,'#d7a47f']],
   rows:[[[.264,1.439,'mallorquin',.913,2.402],[.681,1.501,'mallorquin',.12,2.438]]],
   rails:[loge(.663,2.285,.476,'#4c575c',Array.from({length:9},(_,j)=>[.049+.112*j,j%3===1?'#648ab7':'#415f87',.351]))],
   patches:[[.604,2.606,5.907,.102,'#c7c1bd'],[.343,.478,5.841,.162,'#c7c1bd']]}],
 [20870,0,'-1054.8,-233.4/-1054.1,-239.9/4','F5845',{tone:'#d9d4da',dado:['#b8b2aa',.917],ground:[],upper:[],plain:true,pipes:[.071]}],
 // Return with two small windows above the dado. CP 5835 also has a
 // two-bay terrace front perpendicular to it on Metge Segarra.
 [20835,0,'-1053,-252.2/-1051.9,-264.2/2','F5835',{...rim,ground:[bars(.694,.931)],upper:[[.336,.728,'carbon',1.215,2.197],[.691,.93,'carbon',.913,2.194]],teja:true,pipes:[.949]}],
 [20834,1,'-1053.4,-247.9/-1053,-251.9/2','F5835',{...rim,ground:[],upper:[[.593,.757,'media',1.173,2.223]],teja:true}],
 [20835,2,'-1051.6,-264.2/-1047,-264/2','F5835',{...rim,ground:[bars(.223,1.101),porch(.681,1.357,'portal')],upper:[[.221,.971,'carbon'],[.716,1.083,'media']],
   rails:[[.494,4.068,.339,'barras','#8a877c']],cap:['barras',4,.736,'#746957'],pipes:[.963]}],
 // Between the white projecting bays and the corner with the palms.
 [20719,2,'-1060,-216.2/-1056.2,-219.6/2','1cr',{...twin,tone:'#c7aa7f',ground:[porch(.149,.97,'carbon'),[.473,1.627,'media',.952,2.003,white,iron],porch(.835,1.18,'portal')],
   upper:[[.283,1.124,'media'],[.731,1.095,'media']],rails:[loge(.494,4.674,.592,iron,[.168,.732])]}],
 [20832,2,'-1068.6,-209.4/-1065,-212.7/1','F5834',{...box,ground:[porch(.335,2.147,'persiana','#998478'),bars(.758,.871)],finish:'pelado',
   boxes:[[.54,4.322,.157,'#c7c1af',1,1,'galeria',4.084]],cap:['ático',2,.42,'#d7cabe']}],
 [20828,2,'-1073.5,-205/-1069.6,-208.6/1','F5834',{...box,ground:[porch(.394,2.695,'lamas',pearl),porch(.803,.874,'crema')],
   boxes:[[.49,4.88,.18,'#c9c0b5']],ledges:[[.49,4.96,3.012,.29,.198,'#bec2bf']]}],
 [20717,1,'-1076,-201.7/-1073.2,-204.2/1','F5796',{...pistachio,ground:[porch(.44,2.22,'lamas','#99b1c2')],belt:'#615c54',pipes:[.045]}],
 [20716,5,'-1079.1,-198.9/-1076,-201.7/2','F5795',{...twin,ground:[porch(.23,1.274),bars(.75,.982)],
   upper:[[.239,1.046,'nogal',.274,2.356,white,iron],[.741,.987,'nogal',.258,2.317,white,iron]],pipes:[.951]}],
 // The change from stepped shallow overhangs to the protruding cream
 // oriel is particularly visible from the tables outside number five.
 [20752,7,'-997.7,-215.5/-999.4,-213.6/2','F5807',{tone:'#ddac4d',trim:chalk,teja:true,dado:['#c9ad8a',1.252],ground:[porch(.506,1.268)],
   upper:[[.484,.982,'nogal']],rails:[loge(.467,1.604,.467)]}],
 [20752,0,'-999.4,-213.6/-1001.7,-211.1/2','F5807',{tone:'#ddac4d',trim:chalk,teja:true,dado:['#c9ad8a',1.252],ground:[bars(.404,1.452)],
   upper:[[.704,.623,'nogal',1.286,2.211]],pipes:[.064]}],
 [20746,1,'-993.9,-218.5/-996.3,-215.8/1','F5806',{tone:rust,trim:chalk,finish:'ladrillo',screen:[1,.694],ground:[porch(.464,2.769,'persiana','#6c6464')],
   boxes:[[.509,3.424,.215,'#a7604c',1,1,'galeria',3.207]],cap:['barras',3,.719,pearl]}],
 [20766,1,'-1023.1,-186.9/-1025.5,-184.3/1','F5813',{...pistachio,ground:[porch(.357,2.246,'persiana'),porch(.838,.786,'carbon')],screen:[1,.568],
   boxes:[[.5,3.445,.113,'#ece0ae',1,1,'cerrada',3.122]],cap:['ático',2,.611,'#e4d7b3']}],
 [20772,1,'-1025.8,-183.6/-1028.2,-181/1','F5814',{tone:'#d7cdb5',trim:'#e4d7b3',screen:[2,.692],ground:[porch(.208,.912,'lacado','#c8a07b'),[.522,.533,'carbon',1.112,2.273,white,iron],porch(.794,.664,'nogal')],
   patches:[[.522,1.208,.017,2.735,'#bd3c2b']],ledges:[[.522,.648,1.056,.131,.169,rust]],boxes:[[.5,3.229,.357,'#d7c6a9',1,1,'mallorquin',2.92]],
   diamonds:[[.5,.331,6.525,.37,rust,-.137]],upper:[[.518,2.336,'mallorquin',.215,2.474]],rails:[[.5,3.221,.436,'forja',iron,1,1],[.503,3.253,.156,'peto','#ded3ba',2,2]],teja:true}],
 [20776,1,'-1029,-181.2/-1031.9,-178.1/2','F5815',{tone:'#f4f3ed',trim:'#e9e9e7',screen:[1,.776],ground:[porch(.388,1.894,'carbon')],
   upper:[[.386,1.063,'media']],rails:[loge(.389,1.751,.352),[.388,1.42,.24,'forja',iron,2,2]],teja:true,pipes:[.849]}]
]
