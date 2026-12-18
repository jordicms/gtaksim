// Torre Sant Vicent 20. Both wings and the stair share a slab line.
// Front and back are reconstructed separately, there is no wrap-around
// balcony over the three windows of the central bay.
const white='#fbfaf3',red='#b9473a',cream='#ecd3a7',brown='#906343'
const canopy={tone:white,trim:white,ground:[],plain:true,roofTone:'#bcb8ae'}
const blank={...canopy,porticoSide:true}
const align=[-386.6,-86.34]
const body={tone:cream,trim:white,finish:'ladrillo',ground:[],dado:[red,3.126],belt:'#f9eace',
 plain:true,align,roofTone:'#ac856f'}
const room={...body,ground:undefined,dado:null,hoods:Array.from({length:10},(_,i)=>[.5,8.925,(i+1)*3.14-.21,.535,.195,'#f8ebd3',false]),
 rows:[['cerrada','cerrada','media'],['vidrio','cerrada','vidrio'],['cerrada','cerrada','media'],
 ['media','vidrio','media'],['cerrada','vidrio','cerrada'],['media','cerrada','vidrio'],
 ['vidrio','media','vidrio'],['cerrada','vidrio','media'],['media','media','cerrada']].map(([l,m,r],i)=>[
  [.15,2.073,l,.909,2.428],[.5,1.091,m,1.229,2.428,i===2?'#eeae91':white],[.852,2.092,r,.909,2.428]]),
 shades:[[.15,2.16,.467,'#edc56b',2,2,15],[.5,1.23,.439,'#edc56b',2,2,9],[.85,2.172,.477,'#edc56b',2,2,15]],
 machines:[[.671,6.693,.472],[.676,16.023,.447],[.298,22.654,.481]]}
const dark=['galeria','#907763'],silver=['galeria'],closed=['cerrada'],pale=['media']
const left={glazing:{2:dark,3:silver,5:dark,6:silver,7:closed,8:silver,9:['media','#ffd6c4']},shade:[9]}
const right={glazing:{1:silver,2:pale,5:closed}}
const side={glazing:{2:closed,3:dark,6:silver},grille:1}
const wrap=(profile,extra=0,side=0)=>({...body,wrap:{...profile,side,extra}})
const eye=(t,pattern)=>pattern.split('').map(k=>[[t,1.267,k==='D'?'vidrio':k==='M'?'media':'cerrada',.916,2.363]])
const grill=(t,w=1.147)=>[t,w,'carbon',.643,1.558,white,'barras']
const stair={...body,upper:[[.225,.691,'vidrio',1.486,2.196]],
 strips:[[.775,1.006,'#8e775d']],friezes:[[.775,1.01,3.184,28.164,'calado']],
 hoods:Array.from({length:10},(_,i)=>[.5,2.43,(i+1)*3.14-.175,.455,.14,'#f9e9cc',false]),
 ground:[grill(.419)],machines:[[.258,2.04,.398],[.865,2.041,.42]]}
const laurel={tone:'#fcf8eb',trim:white,frame:'#d9c7af',roofTone:'#ba704e',teja:true,
 upper:[[.36,1.376,'nogal'],[.764,.912,'mallorquina']],ground:[]}
const terrace={...laurel,upper:[[.526,1.526,'vidrio',.107,2.36]],rails:[[.5,2.997,.419,'balaustre',white]],
 shutters:[[.526,1.526,3.349,2.218,'#674332']]}
export const mirador=[
 [192,0,'-402.8,-75.8/-407.8,-76/1','5dn',{...canopy,shelter:{points:[1,0,3,2],n:5,tilt:.138,top:2.514,fall:-.611}}],
 [192,1,'-407.8,-76/-406.4,-101.7/1','5dn',blank],[192,2,'-406.4,-101.7/-401.4,-101.5/1','5dn',blank],[192,3,'-401.4,-101.5/-402.8,-75.8/1','5dn',blank],
 [258,0,'-393.7,-75.3/-396.4,-75.4/1','5dw',{...canopy,shelter:{points:[1,0,3,2],n:2,top:2.245,tilt:.206,wall:1}}],
 [258,1,'-396.4,-75.4/-396,-83.5/1','5dw',blank],[258,2,'-396,-83.5/-393.2,-83.4/1','5dw',blank],[258,3,'-393.2,-83.4/-393.7,-75.3/1','5dw',blank],
 [261,1,'-370.9,-74.1/-376.5,-74.4/1','5do',{...canopy,shelter:{points:[2,1,0,3],n:5,tilt:-.192,top:3.193,fall:-.627}}],
 [261,0,'-367.4,-101.7/-370.9,-74.1/1','5de',blank],[261,2,'-376.5,-74.4/-372.9,-101.3/1','5dd',blank],[261,3,'-372.9,-101.3/-372.4,-101.3/1','5dd',blank],[261,4,'-372.4,-101.3/-372.3,-102.2/1','5dd',blank],[261,5,'-372.3,-102.2/-367.4,-101.7/1','5de',blank],
 [254,1,'-393.5,-85.6/-395.9,-85.7/10','5dl',wrap(left,2.205)],[254,0,'-393.5,-86.7/-393.5,-85.6/10','5dl',wrap(left,0,1)],
 [255,0,'-395.9,-85.7/-398.1,-85.8/10','5dl',{...blank,align}],[255,1,'-398.1,-85.8/-398,-88.4/10','5dm',wrap(left,0,-1)],
 [252,20,'-384.6,-86.2/-393.5,-86.7/10','5dl',room],
 [250,0,'-380.1,-84.9/-384.6,-85.1/10','5dx',wrap(right)],[250,4,'-379.9,-87.5/-380.1,-84.9/10','5dy',wrap(right,0,1)],
 [250,1,'-384.6,-85.1/-384.6,-86.2/10','5dl',wrap(right,1.506,-1)],[250,2,'-384.6,-86.2/-384.5,-87.7/10','5dl',{...blank,align}],
 [252,17,'-379.8,-90.4/-379.9,-87.5/10','5dy',{...body,rows:eye(.478,'CCCDMDCDM'),pipes:[.929],ground:[grill(.617)],machines:[[.598,2.02,.384]]}],
 [252,16,'-380.4,-90.4/-379.8,-90.4/10','5dy',body],[252,15,'-380.3,-92.8/-380.4,-90.4/10','5dy',stair],
 [228,3,'-377.9,-96/-378.1,-92.7/10','5dk',wrap(side)],[228,2,'-380.2,-96.1/-377.9,-96/10','5dk',wrap(side,0,1)],[228,4,'-378.1,-92.7/-379.7,-92.8/10','5dy',wrap(side,.61,-1)],[228,5,'-379.7,-92.8/-380.3,-92.8/10','5dy',{...blank,align}],
 [252,11,'-377.7,-99.9/-377.9,-96/10','5dy',{...body,rows:eye(.662,'CCMDMDCDM'),ground:[grill(.692,.662)],machines:[[.589,2.027,.357]]}],
 [252,10,'-387.3,-100.4/-377.7,-99.9/10','5di',{...body,upper:[[.237,1.146,'media'],[.578,.831,'vidrio',1.44,2.078]],pipes:[.853],
   strips:[[.922,.661,'#87705f']],friezes:[[.922,.668,3.16,28.24,'calado']]}],
 [249,3,'-389.3,-98.4/-389.3,-99/11','5di',{...body,strips:[[.5,1.632,'#99755c']],friezes:[[.5,1.614,3.16,31.29,'calado']]}],
 [252,3,'-395.2,-99.3/-392.4,-99.2/10','5di',body],[252,5,'-392.5,-98.6/-389.3,-98.4/10','5di',{...body,upper:[[.525,1.07,'media']]}],
 [253,1,'-398,-88.4/-397.7,-95/10','5dm',{...body,upper:[[.803,1.257,'media']],strips:[[.27,1.097,'#a58a69']],
   friezes:[[.27,1.1,3.152,28.216,'calado']]}],
 [253,3,'-397.2,-95/-396.9,-99.4/10','5dm',{...body,upper:[[.5,.922,'cerrada']]}],[253,4,'-396.9,-99.4/-395.2,-99.3/10','5dm',body],
 [256,56,'-370.7,-135.3/-374.8,-135.6/2','5dg',{...laurel,upper:[[.258,1.571,'nogal'],[.74,1.117,'media']]}],
 [256,55,'-370.6,-136.1/-370.7,-135.3/2','5dg',laurel],[256,53,'-368.9,-138.5/-370.5,-138.6/2','5dg',{...laurel,upper:[]}],[256,52,'-367.9,-138.4/-368.9,-138.5/2','5dh',laurel],
 [256,51,'-367.3,-146.6/-367.9,-138.4/2','5dq',{...laurel,ground:undefined,upper:[[.178,1.152,'nogal'],[.617,1.512,'nogal']],
   rails:[[.63,3.539,.467,'balaustre',white]]}],
 [256,49,'-368.7,-149.5/-368.9,-146.7/2','5dj',laurel],[256,48,'-367.1,-149.4/-368.7,-149.5/2','5dj',{...laurel,upper:[]}],
 [256,47,'-366.9,-153.8/-367.1,-149.4/2','5dj',{...laurel,upper:[[.471,1.244,'nogal']]}],[256,46,'-366.6,-157.6/-366.9,-153.8/2','5dj',{...laurel,upper:[[.49,1.184,'nogal']]}],
 [256,45,'-368.2,-157.7/-366.6,-157.6/2','5dj',{...laurel,upper:[]}],[256,44,'-368,-160.4/-368.2,-157.7/2','5dj',{...laurel,upper:[[.473,1.234,'mallorquina']]}],
 [256,40,'-367,-167.9/-367.3,-162.9/2','5dj',{...laurel,upper:[[.234,1.17,'nogal'],[.755,1.151,'nogal']]}],
 [216,1,'-369,-136/-370.6,-136.1/2','5dg',{...laurel,upper:[[.5,.93,'nogal']]}],[216,0,'-368.9,-138.5/-369,-136/2','5dg',laurel],
 [220,1,'-374.9,-133.1/-377.9,-133.3/2','5dq',terrace],[221,0,'-377.9,-133.3/-380.9,-133.5/2','5dq',{...terrace,upper:[[.51,1.376,'nogal']]}],
 [225,1,'-387.9,-133.1/-390.9,-133.3/2','5dq',terrace],[227,0,'-390.9,-133.3/-399.9,-133.9/2','5di',{...laurel,upper:[[.183,1.105,'nogal'],[.524,1.478,'vidrio'],[.823,1.121,'mallorquina']]}],
 [257,0,'-392.4,-156.8/-398.7,-157.2/2','5dq',{...laurel,upper:[[.222,1.236,'nogal'],[.783,1.071,'media']]}],
 [257,27,'-387.1,-160.8/-387.3,-157.5/2','5dq',laurel],[257,28,'-387.3,-157.5/-392.3,-157.8/2','5dq',{...laurel,upper:[[.533,1.211,'nogal']]}]
]
