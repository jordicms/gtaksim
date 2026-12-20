// The corner of the long ochre block projects over a white plinth.
const ivory='#fbf6ed',cream='#f6efdb',white='#ffffff',sand='#e9cf9b',steel='#3e4444'
const frost='#e1ecef',brown='#845339',black='#363534'
const ochre={tone:sand,trim:cream,courses:[cream,.152,.27,0],storeys:[4,12.76],align:[-1077.2,-43.3]}
const short=[.09,.206,.338,.45,.551,.656,.741,.882]
const folded={tone:'#f9f5eb',trim:'#f9f7f1',frame:'#4d5152',storeys:[4,12.764],teja:true,
 dado:['#5c5b59',3.042,'sillar'],align:[-981.2,-28.9]}
const panes=[.183,.526,.821]
const plain={tone:'#f8f2e7',trim:'#ebe0cc',ground:[],upper:[],plain:true}
const beam='#613c31'
const corner='#f6eddc'
const rounded={tone:corner,trim:'#e7dec5',upper:[],ground:[],plain:true,storeys:[3,9.731],align:[-1001.5,-.7]}
const terrace=(n,w)=>Array.from({length:n},(_,i)=>[(i+.5)/n,w/n-.036,9.847,.931,'#975339',.107])
const rail=w=>[[.5,w,9.738,.127,.144,'#ba724f'],[.5,w,10.769,.067,.107,brown]]
const screen=(t,w)=>[t,w,'#cc9680',null,1,3]
const shutter=t=>[t,1.357,'cerrada',.794,2.573]
const flank={tone:'#f4ecda',trim:'#dbd0c0',ground:[],upper:[],plain:true,cap:['ático',0,1.053,'#aa6549']}
const stripe=[.231,.724]
const vents=(x)=>[x,.267,5.983,.206,white,'rejilla']
export const caminos=[
 [19955,10,'-1074.3,-42.3/-1077.2,-43.3/5','F5597',{...ochre,dado:['#e8c591',3.055],ground:[[.754,.67,'media',1.609,2.369,white,steel]],
   upper:[[.511,1.495,'media',.114,2.451]],rails:[[.481,3.008,.919,'barras','#8c938f']],slab:cream}],
 [19957,1,'-1077.5,-42.4/-1093.8,-48.6/3','F5597',{...ochre,dado:['#ffefcc',1.153],
   ground:[[.188,1.03,'persiana',.075,2.571],[.354,3.663,'persiana',.016,2.567],
     [.704,.679,'carbon',1.417,2.312,white,steel],[.883,.738,'carbon',1.462,2.311,white,steel]],
   upper:short.map((t,i)=>[t,i===2||i===7?1.433:.746,i===1||i===6?'media':'cerrada',.912,2.258]),
   ledges:[[.5,17.402,3.038,.226,.387,cream]]}],
 // Shop identities are uncertain behind the canopies, so the two
 // fascias and cases are modelled without introducing POIs.
 [19858,1,'-974.8,-28.3/-981.2,-28.9/3','F5562',{...folded,ground:[[.227,2.419,'vidrio',.179,2.427],[.693,2.821,'vitrinas',.24,2.431]],
   upper:panes.map(t=>[t,1.47,'carbon',.105,2.219]),belt:cream}],
 [19858,2,'-981.2,-28.9/-981,-32.7/3','2ex',{...folded,ground:[[.288,1.724,'vitrinas',.198,2.397],[.736,1.454,'carbon',.443,2.412]],
   upper:[[.281,1.478,'vidrio',.129,2.305],[.713,1.222,'carbon',.152,2.346]],
   cornerSlab:{size:[6.426,3.797],depth:[.592,.61],lip:.264,guard:'mate',rail:frost,post:steel,colour:cream,
     mullions:[[1,.336],[1,.649],[2,.45]]}}],
 [19859,2,'-980.3,-32.7/-980.1,-35.7/4','2ex',{...folded,teja:false,ground:[[.496,2.258,'vidrio',.079,2.493]],
   upper:[[.518,1.107,'lamas',.036,2.719,'#393e44']],strips:[[.518,1.17,'#303638']],plain:true}],
 [19861,1,'-980.7,-35.7/-980.5,-38.7/3','2dr',{...folded,ground:[[.493,2.418,'vitrinas',.222,2.364]],displays:[[0,'#e1e3cc','#406596']],
   ledges:[[.5,2.953,2.48,.481,.147,'#eee8df'],[.937,.193,.165,2.359,.167,'#27578b']],
   upper:[[.498,2.219,'carbon',.103,2.417]],rails:[[.502,2.967,.639,'mate',frost]]}],
 [19859,4,'-979.9,-38.7/-979.7,-41.2/4','2dr',{...folded,ground:[[.497,2.012,'vitrinas',.18,2.488]],dado:['#686b6b',3.079],upper:[]}],
 // The steel frame in 2fb is newer than F5626. The delivery truck
 // prevents attribution of the shop under the temporary green net.
 [20053,1,'-997.7,-58.6/-998.2,-53/3','2fb',{...plain,storeys:[2,6.657],tone:'#d6c6b3',ground:undefined,
   roofFrame:[.5,5.296,2.816,4.657,steel,4],
   panels:[[.498,5.243,3.451,2.601,.194,'galeria','#34353b','#87a893']],
   fins:[.054,.94,9,3.527,2.512,.289,'#44605b',.048]}],
 // Retain the round BU wall and follow its nine small sections. A
 // narrow covered passage protects the recessed plaster below the bow.
 [20077,0,'-1002,-6.1/-1001,-6/2','2ey',{...flank,whole:[18,1,-1001,-6,11,-1003,.1,17,-1002.5,-.8],rest:flank}],
 [20077,1,'-1001,-6/-1001.5,-0.7/2','2ey',{...rounded,strips:stripe.map(t=>screen(t,1.492)),upper:stripe.map(shutter),
   ledges:rail(5.334),crosses:terrace(6,5.323),loggias:[{from:0,to:0,t:.507,w:4.768,d:.867,walkIn:true,guard:0,wall:0,
     inside:'#e8dccb',lining:corner,posts:[[.068,.339,.026]],slots:[]}]}],
 [20077,11,'-1003,0.1/-1014.5,-6.6/2','2dm',{...rounded,
   ground:[[.333,1.412,'carbon',.063,2.377,white,'tijera'],[.561,2.131,'persiana',.069,2.385]],
   patches:[[.345,8.474,-.235,.923,'#aa6654'],[.32,8.161,2.648,.207,'#ad7653','ladrillo']],
   upper:[.142,.367,.65,.862].map(shutter),
   strips:[.142,.367,.65,.862].map(t=>screen(t,1.613)),ledges:rail(13.294),crosses:terrace(13,13.284)}],
 [20075,3,'-1001.7,-10.7/-1002,-6.7/3','2ey',{tone:cream,trim:ivory,plain:true,storeys:[2,6.673],align:[-1001.7,-10.7],
   upper:[[.499,.973,'mallorquin',.127,2.384]],gable:[1.526,4.831,ivory,'#bc6b52',beam],
   ledges:[[.5,1.831,3.278,.14,.583,cream]],crosses:[[.5,1.739,3.433,.862,brown,.557]]}],
 [20074,5,'-1001.3,-14.6/-1001.7,-10.7/2','2eh',{tone:ivory,trim:ivory,teja:true,frame:cream,
   upper:stripe.map(t=>[t,1.072,'mallorquin',.125,2.387]),patches:stripe.map(vents),
   rails:stripe.map(t=>[t,1.221,.133,'barras',black])}],
 [20072,0,'-1001.2,-16.3/-1001.3,-14.6/2','2eh',{...plain,teja:true,plain:false,ground:undefined,upper:[[.514,.973,'nogal',.132,2.347]],
   rails:[[.514,1.161,.178,'barras',steel]]}],
 [20072,14,'-1001,-18.3/-1001.2,-16.3/2','2eh',{...plain,teja:true,plain:false,ground:undefined,upper:[[.493,1.104,'nogal',.132,2.347]],
   rails:[[.496,1.284,.182,'barras',steel]]}]
]
