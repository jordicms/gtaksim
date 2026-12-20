// The return of Torre Sant Vicent. The iron street screen belongs to
// the low structure itself. The adjacent houses have separate eaves.
const white='#fbfaf3',cream='#f8eaca',stone='#f3e7d4',iron='#444144',metal='#55545a',clay='#d6926b'
const plain={tone:white,trim:white,ground:[],plain:true,roofTone:'#bb7a57'}
const low={...plain,align:[-209,-55.9],storeys:[1,2.658],roofTone:'#d8cfb9'}
const plinth=[stone,.831,'laja']
const ash=(t,w,b,h)=>[t,w,b,h,.109,-.036,stone,'laja']
const wrought=(n,extra)=>({...low,screenWall:{n,...extra}})
const cut=(t,w,d,h,slots,opts)=>({t,w,d,from:0,to:0,walkIn:false,wall:-.097,guard:0,soffit:3.231-h,
  lining:'#c8b699',inside:'#74665a',slots,...opts})
const bar=(t,w,y,h,d=.054)=>[t,w,y,h,d,iron,.137]
const sill=(t,w,h,d=.279)=>[t,w,h,d,.09,white,false]
const glass=(t,w,lo,h)=>[t,w,'carbon',lo,h,white]
const centre=.334,side=.84
const house={...plain,align:[-185.5,-36.2]}
const eave=(w)=>[[.5,w,6.237,.111,.117,white],[.5,w,6.365,.143,.187,white]]
const shutters=(t,w,head=2.363)=>({t,w,relative:true,wall:.124,guard:0,soffit:3.231-head,d:.219,
  slots:[[.5,w-.047,.127,head-.127,'carbon']],inside:'#827163',lining:'#c3ae99'})
const grille=(t,w,y=1.006,slots)=>({t,w,d:.195,wall:y,soffit:.868,from:0,to:0,guard:0,
  inside:'#5b5651',lining:'#dac9b3',slots:slots??[[.5,w-.127,y+.015,1.314,'media']]})
const vertical=(t,w)=>[[t-w,.255,3.257,2.393,clay,'ladrillo'],[t+w,.255,3.257,2.393,clay,'ladrillo']]
const lintel=(t,w)=>[[t,w,5.673,.129,.19,white],[t,w+.171,5.811,.114,.245,white]]
const narrow=(t,w)=>[t,w,.554,1,1,white,.238]
const ribbon=Array.from({length:6},(_,j)=>.109+j*.1474)
const chamfer=wrought(1,{blank:true})

export const portal62=[
 [79,13,'-214.9,-56.2/-209,-55.9/1','6by',{...low,tone:'#fff4d8',finish:'pelado',skirt:[1.677,.39,.166,.012,0],
   ground:[[.563,3.883,'persiana',.018,2.25,'#aaa9a1']],surround:'#a38567'}],
 [79,14,'-209,-55.9/-186.1,-54.7/1','6cd',{...wrought(9,{door:[16.121,1.78,3]}),
   ledges:[[.821,.648,.811,1.317,.117,'#7c7368']]}],
 [79,15,'-186.1,-54.7/-185.7,-54.5/1','6ce',chamfer],
 [79,16,'-185.7,-54.5/-185.3,-54.3/1','6ce',chamfer],
 [79,17,'-185.3,-54.3/-185,-54/1','6ce',chamfer],
 [79,18,'-185,-54/-184.8,-53.7/1','6ce',chamfer],
 [79,19,'-184.8,-53.7/-184.6,-53.3/1','6ce',chamfer],
 [79,20,'-184.6,-53.3/-184.9,-48.5/1','6ce',{...wrought(2,{blank:true}),
   ledges:[[.862,.927,-.216,1.416,.142,'#dcd3bc'],[.887,.614,.554,.488,.171,'#aaa9a1'],[.887,.652,.465,.041,.191,metal]]}],
 [79,21,'-184.9,-48.5/-193.5,-49.1/1','6ce',{...low,finish:'pelado'}],
 [79,36,'-186,-31.8/-186.7,-25.8/1','6ch',{...plain,storeys:low.storeys,
    loggias:[cut(.519,4.183,.447,2.127,[],{soffit:.338,inside:'#9e8d76',lining:'#a3937e'})],
    patches:[[.519,4.118,.079,.446,'#938c7d','lamas'],
      [.047,.376,-.286,2.791,stone,'travertino'],
      [.936,.156,1.917,.196,white,'alarma']],
    rods:[[.52,4.113,.016,2.221,.023,metal,.152,[.418,.75],[.419]]],
    ledges:[[.52,4.24,-.086,.199,.081,metal,-.112],[.52,4.247,.848,.107,.079,metal,-.106],
     [.52,4.242,2.102,.184,.078,metal,-.117],...[.177,.519,.695,.868].map(t=>[t,.131,-.074,2.355,.099,metal,-.124]),
     [.778,.297,.974,.449,.173,'#385149'],[.93,.473,.226,.92,.089,'#b1b2ac'],[.93,.443,.609,.017,.106,'#7c8079']],
    skirt:[3.792,.249,.061,-.966,-.795,2.711,'#cc9c75'],flowers:[[.071,2.487,.195,.968,'#326640']]}],
 [79,37,'-186.7,-25.8/-193.9,-26.3/1','6dg',plain],
 [80,6,'-185.5,-36.2/-186,-31.8/2','6ci',{...house,dado:plinth,ashlar:[ash(.052,.447,-.481,7.078)],
   loggias:[grille(.301,1.067),grille(.604,1.143),shutters(.458,2.207)],
   rods:[bar(.301,1.071,.951,1.429),bar(.604,1.149,.951,1.429),bar(.458,2.179,3.365,2.261,-.033)],
   patches:vertical(.458,.279),ledges:[...lintel(.458,2.794),...eave(4.406)],
   hoods:[sill(.458,3.078,6.014)],mouldings:[[.458,3.527,.746,1,2,white,.351,true]]}],
 [80,5,'-185.2,-42.7/-185.5,-36.2/2','6ck',{...house,
   loggias:[cut(centre,1.402,.728,2.431,[[.5,1.042,.002,2.153,'crema','#fffff8']],{guard:.796,kind:'forja',wall:.021,rail:iron}),
    shutters(centre,.994),grille(side,1.152),shutters(side,1.066)],
   ashlar:[ash(centre-.146,.467,-.389,3.007),ash(centre+.146,.467,-.389,3.007),ash(centre,2.352,2.436,.517)],
   patches:[[.097,1.264,-.389,1.236,stone,'laja'],[.721,3.606,-.389,1.236,stone,'laja']],
   ledges:[...lintel(centre,1.331),...lintel(side,1.404),...eave(6.492),[.47,.102,1.361,.137,.129,metal]],
   hoods:[sill(centre,1.686,6.011),sill(side,1.733,6.014)],
   mouldings:[narrow(centre,1.722),narrow(side,1.917)],
   rods:[bar(side,1.144,.924,1.476),bar(centre,.954,3.361,2.136,-.038),bar(side,1.022,3.361,2.131,-.044)],
   numbers:[[centre,2.211,'62B',.108,iron,white,.673]],ridge:[10.816,.851,5.031,.235,'#dac3aa',null,4.416,1.399],
   flues:[[.179,1.93,1.393,.578,stone,'huecos']]}],
 [80,4,'-185.1,-44.1/-185.2,-42.7/2','6cf',{...house,dado:plinth,ashlar:[ash(.847,.407,-.49,7.26)],pipes:[.574],ledges:eave(1.395)}],
 [80,0,'-186,-31.8/-196.9,-32.4/2','6dg',{...house,ashlar:[ash(.982,.386,-.411,7.074)],
   upper:ribbon.map(t=>glass(t,1.276,.562,2.401)),rods:ribbon.map(t=>bar(t,1.272,3.815,1.876,.129)),
   strips:Array.from({length:7},(_,i)=>[.035+i*.1474,.345,clay,'ladrillo']),
   ledges:[...eave(10.937),[.477,9.952,3.686,.118,.123,stone]],
   flues:[[.094,1.537,1.21,.492,stone,'huecos']],pipes:[.944]}],
 [80,1,'-196.9,-32.4/-196.2,-44.7/2','F1085',house],[80,2,'-196.2,-44.7/-193.9,-44.6/2','F1085',house],[80,3,'-193.9,-44.6/-185.1,-44.1/2','F1085',house],
 [82,4,'-184.9,-48.5/-185.1,-44.1/2','6cf',{...plain,tone:cream,storeys:[2,5.41],pitch:[1.283,8.558,0,'#e3cfb4'],
   loggias:[cut(.658,1.837,.472,2.201,[[.5,1.768,-.034,2.251,'carbon']],{guard:0,soffit:.42}),
     {...shutters(.683,1.013),soffit:.559,slots:[[.5,.953,.118,1.976,'lacado','#968064']]}],
   patches:[[.223,1.919,-.365,1.168,'#afa399','laja'],[.936,.539,-.361,1.166,'#afa399','laja'],
     [.921,.266,.367,.247,'#6f6e70','chapa']],
   rods:[[.658,1.776,.158,2.093,-.126,iron,.109,[],[]]],
   diamonds:[[.658,1.742,.026,2.269]],mouldings:[[.681,1.471,.321,1,0,'#ddd0ae',.086,false,'reja']],
   numbers:[[.924,1.923,4,.098,white,'#36516b'],[.924,1.772,62,.104,white,'#53677a']],
   pipes:[.028,.979],cords:[[0,1,2.578,.044],[.025,.953,2.623,.011]]}],
 [82,3,'-193.5,-49.1/-184.9,-48.5/2','6ce',{...plain,tone:'#f6efdb',finish:'pelado'}],
 [82,0,'-185.1,-44.1/-193.9,-44.6/2','F1086',plain],[82,1,'-193.9,-44.6/-193.8,-45.4/2','F1086',plain],[82,2,'-193.8,-45.4/-193.5,-49.1/2','F1086',plain]
]
