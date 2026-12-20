// Torre 14 and 12. The two houses have a similar arrangement but
// different upper setbacks, porch spans, eaves, chimney and joinery.
const milk='#fffcf0',white='#fffcf7',clay='#b47650',brown='#906242',ivory='#fff4d8'
const a=[-318.9,-84.5],b=[-300.9,-83.5]
const low={tone:milk,trim:white,ground:[],align:a,roofTone:'#d0b59b',storeys:[1,3.271]}
const tile={...low,teja:true,roofTone:clay}
const top={tone:milk,trim:white,ground:[],align:a,roofTone:'#e8dfd3',plain:true}
const shut=(t,w,c='#c79a65')=>[t,w,'mallorquina',.875,2.127,c]
const door=(t,w=1.135)=>[t,w,'nogal',.12,2.253]
const porch={from:0,to:0,walkIn:true,guard:0,wall:0,soffit:.251,lining:'#e3dac6',inside:'#f2e7d2',timber:true}
const twelve={...low,tone:white,trim:white,align:b,roofTone:'#ba8f62',storeys:[1,3.148]}
const lounge={...top,tone:white,align:b,storeys:[2,6.253]}
export const veleta=[
 // Entrance path curves slightly under the trees to the left of the
 // separate garage. The short high bay is on the right, with one window.
 [406,1,'-312.7,-87.4/-318.9,-84.5/1','F1143',{...low,skirt:[1.292,.513,.418,.288,.411],
   loggias:[{...porch,t:.513,w:6.143,d:2.886,plates:[.887,1.161,3],slots:[
     [.249,1.651,.432,1.722,'nogal'],[.642,1.133,-.193,2.486,'lacado','#784237']]}],
   friezes:[[.487,6.434,2.762,.133,'liston']]}],
 [406,2,'-318.9,-84.5/-321.8,-90.7/1','6e',{...tile,ground:[shut(.584,1.141)]}],
 [406,4,'-320.6,-91.2/-322.3,-94.9/1','6e',{...tile,ground:[shut(.418,1.156)]}],
 [406,5,'-322.3,-94.9/-314.3,-98.6/1','F1143',{...tile,ground:[shut(.191,1.153),shut(.719,1.413)]}],
 [406,0,'-313.4,-89.1/-312.7,-87.4/1','F1143',low],
 [408,1,'-314.1,-90.6/-318.8,-88.5/2','F1143',{...top,upper:[door(.27,1.424),door(.739,1.371)],
   rails:[[.494,5.346,1.758,'balaustre',white]],skirt:[1.169,.429,.417,.312,.272],
   flues:[[.101,1.354,.827,.497,white,'huecos']],hoods:[[.5,4.817,5.819,.197,.133,ivory,false]]}],
 [408,5,'-310.5,-90.4/-313.4,-89.1/2','6t',{...top,upper:[shut(.548,1.186)],cap:['ático',0,.418,white]}],
 [408,4,'-312.6,-94.9/-310.5,-90.4/2','6t',{...top,cap:['ático',0,.418,white]}],
 [408,0,'-313.4,-89.1/-314.1,-90.6/2','F1143',top],[408,3,'-320.1,-91.4/-312.6,-94.9/2','F1143',top],
 // F1143 and 6t support the white return. No window is visible behind the slats.
 [407,0,'-307.8,-91.7/-310.5,-90.4/1','F1143',{...low,ground:[shut(.476,1.091)],
   whole:[6,2,-312.6,-94.9,3,-309.9,-96.2],rest:{...low,plain:true}}],
 // The next house has a separate shuttered garage and ochre tile forecourt.
 [485,2,'-303.8,-91.4/-307.1,-90.1/1','6w',{...twelve,tone:'#fafaf5',roofTone:'#ece8db',ground:[[.514,2.887,'persiana',.032,2.372,'#dddacb']],
   ledges:[[.5,3.719,2.956,.231,.311,white]]}],
 [485,1,'-305.6,-96.4/-303.8,-91.4/1','F1164',{...twelve,roofTone:'#ece8db'}],
 [484,1,'-294.1,-85.7/-300.9,-83.5/1','F1164',{...twelve,skirt:[1.732,.643,.513,.297,.226,3.148,'#ddc1a8'],
   loggias:[{...porch,t:.486,w:6.314,d:2.854,plates:[.839,1.071,4,2],
     slots:[[.232,1.137,-.183,2.478,'lacado','#7e4938'],[.564,1.167,.743,1.491,'mallorquina','#976746']]}]}],
 [484,2,'-300.9,-83.5/-303.4,-90.4/1','F1164',{...twelve,ground:[shut(.428,1.381,'#997459'),shut(.866,.76)],
   dado:['#d4b992',.247,'mamposteria'],patches:[[.753,.318,2.697,.135,'#a69b83','persiana'],[.439,.315,2.699,.134,'#9b907a','persiana']]}],
 [484,4,'-302.3,-90.9/-303.7,-94.7/1','F1164',{...twelve,ground:[shut(.387,.945)]}],
 [484,5,'-303.7,-94.7/-298.4,-96.7/1','F1164',{...twelve,teja:true,ground:[shut(.443,1.674)]}],
 [484,8,'-299.3,-99.1/-296.2,-100.3/1','6t',twelve],
 [484,9,'-296.2,-100.3/-294.1,-94.6/1','6y',{...twelve,teja:true,ground:[shut(.214,1.124,'#95603c')]}],
 [484,10,'-294.1,-94.6/-292,-88.8/1','6v',{...twelve,teja:true,ground:[shut(.659,1.543)]}],
 [484,11,'-292,-88.8/-294.9,-87.7/1','6v',twelve],
 [483,2,'-295.6,-89.3/-300.4,-87.5/2','6s',{...lounge,upper:[shut(.35,1.451,'#985d4a'),door(.792,.939)],
   cheek:[.013,2.278,3.19,3.486,2.592],cap:['ático',0,.385,white],
   rails:[[.521,4.848,2.248,'balaustre',ivory]],flowers:[[.69,4.153,2.329,3.373]],
   ledges:[[.501,4.633,5.944,.118,.218,white],[.5,.518,5.672,.122,.092,'#674c37']],
   flues:[[.007,2.939,1.324,.645,milk,'huecos']],vane:[.007,2.939,1.377]}],
 [483,1,'-296.9,-92.9/-295.6,-89.3/2','6v',{...lounge,cap:['ático',0,.386,white]}],
 [483,0,'-301.7,-91.1/-296.9,-92.9/2','6y',lounge],[483,3,'-300.4,-87.5/-301.7,-91.1/2','F1164',{...lounge,cap:['ático',0,.385,white]}]
]
